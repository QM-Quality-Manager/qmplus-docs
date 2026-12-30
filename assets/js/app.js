(() => {
  const language = document.querySelector('.lang-menu');
  const picker = document.querySelector('.area-picker');
  const viewer = document.getElementById('viewer');
  const picture = viewer.querySelector('img');
  const zoom = viewer.querySelector('.viewer-zoom');
  const navigation = document.getElementById('navigation');

  document.addEventListener('click', event => {
    if (!language.contains(event.target)) language.open = false;
    if (picker?.open && (!picker.contains(event.target) || event.target.closest('a'))) {
      picker.open = false;
    }
    const trigger = event.target.closest('[data-open]');
    if (trigger) document.getElementById(trigger.dataset.open).showModal();
    const modal = event.target.closest('dialog');
    if (modal && event.target.closest('[data-close]')) modal.close();
    if (modal === event.target) {
      const box = modal.getBoundingClientRect();
      if (event.clientX < box.left || event.clientX > box.right ||
          event.clientY < box.top || event.clientY > box.bottom) modal.close();
    }
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && picker?.open) {
      picker.open = false;
      picker.querySelector('summary').focus();
    }
    if (event.key === 'Escape' && language.open) {
      language.open = false;
      language.querySelector('summary').focus();
    }
  });
  navigation.addEventListener('click', event => {
    if (event.target.closest('a')) navigation.close();
  });

  document.querySelectorAll('.prose figure a').forEach(link => {
    const img = link.querySelector('img');
    if (!img || !/\.(png|jpe?g|gif|webp|svg)$/i.test(link.pathname)) return;
    link.addEventListener('click', event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      picture.src = link.href;
      picture.alt = img.alt;
      viewer.classList.remove('full');
      zoom.textContent = zoom.dataset.full;
      viewer.showModal();
      picture.parentElement.scrollTo(0, 0);
    });
  });
  // Keep the point the reader tapped in view when opening the original image.
  const toggleZoom = event => {
    const frame = picture.parentElement;
    const x = event.target === picture ? event.offsetX / picture.clientWidth : 0.5;
    const y = event.target === picture ? event.offsetY / picture.clientHeight : 0.5;
    const full = viewer.classList.toggle('full');
    zoom.textContent = full ? zoom.dataset.fit : zoom.dataset.full;
    frame.scrollTo(
      full ? x * picture.clientWidth - frame.clientWidth / 2 : 0,
      full ? y * picture.clientHeight - frame.clientHeight / 2 : 0
    );
  };
  zoom.addEventListener('click', toggleZoom);
  picture.addEventListener('click', toggleZoom);
  document.querySelectorAll('.prose table').forEach(table => {
    const wrap = document.createElement('div');
    wrap.className = 'table-scroll';
    table.parentElement.insertBefore(wrap, table);
    wrap.append(table);
    if (wrap.scrollWidth > wrap.clientWidth) wrap.tabIndex = 0;
  });

  const catalog = document.querySelector('.permission-list');
  if (catalog) {
    const tools = catalog.querySelector('.permission-tools');
    const query = tools.querySelector('input');
    const group = tools.querySelector('[data-group]');
    const feature = tools.querySelector('[data-feature]');
    const reset = tools.querySelector('button');
    const count = tools.querySelector('b');
    const empty = catalog.querySelector('[data-empty]');
    const normalize = value => value.toLowerCase().replace(/[_-]/g, ' ');
    const codes = new Map();
    catalog.querySelectorAll('.permission-keys code').forEach(code => {
      codes.set(code.textContent.trim().toLowerCase(), code.closest('.permission-row'));
    });
    const groups = Array.from(catalog.querySelectorAll('.permission-group'), section => ({
      section,
      link: document.querySelector('.right a[href="#' + section.id + '"]'),
      rows: Array.from(section.querySelectorAll('.permission-row'), item => ({
        item,
        text: normalize(section.querySelector('h2').textContent + ' ' + item.textContent + ' ' + item.dataset.features),
        features: item.dataset.features.split(' ').filter(Boolean),
      })),
    }));
    const apply = () => {
      const value = query.value.trim();
      const exact = codes.get(value.toLowerCase());
      const term = normalize(value);
      const words = term.split(/\s+/);
      const numeric = /^(?:id\s*)?(\d+)$/.exec(term);
      const f = feature.value;
      let total = 0;
      groups.forEach(({section, rows, link}) => {
        const before = total;
        rows.forEach(({item, text, features}) => {
          const fits = !f || features.includes(f) ||
            (f === 'linked' && features.length > 0) || (f === 'plain' && features.length === 0) ||
            (f === 'restriction' && item.hasAttribute('data-restricts')) ||
            (f === 'reserved' && item.hasAttribute('data-reserved'));
          item.hidden = !fits || (group.value && section.dataset.category !== group.value) ||
            (numeric ? item.dataset.id !== numeric[1] :
              exact ? item !== exact : !words.every(word => text.includes(word)));
          if (!item.hidden) total++;
        });
        section.hidden = total === before;
        if (link) link.parentElement.hidden = section.hidden;
      });
      count.textContent = total;
      empty.hidden = total > 0;
      reset.disabled = !(term || group.value || f);
    };
    const clear = () => {
      query.value = group.value = feature.value = '';
      apply();
    };
    const filter = () => {
      const scrolled = catalog.getBoundingClientRect().top < tools.getBoundingClientRect().top - 1;
      if (location.hash) history.replaceState(null, '', location.pathname + location.search);
      apply();
      if (scrolled) catalog.scrollIntoView();
    };
    tools.hidden = false;
    tools.addEventListener('input', filter);
    reset.addEventListener('click', () => {
      query.value = group.value = feature.value = '';
      filter();
      query.focus();
    });
    const showTarget = () => {
      const anchor = document.querySelector(':target');
      const target = anchor?.closest('.permission-row, .permission-group') || anchor;
      if (!target || !catalog.contains(target)) return;
      if (target.closest('[hidden]')) clear();
      target.scrollIntoView();
    };
    window.addEventListener('hashchange', showTarget);
    window.addEventListener('pageshow', () => { apply(); showTarget(); });
    language.addEventListener('click', () => {
      language.querySelectorAll('a[hreflang]').forEach(link => { link.hash = document.querySelector('.bookmark:target')?.parentElement.id || location.hash; });
    });
  }

  const copy = document.querySelector('[data-copy-link]');
  if (copy) {
    const label = copy.querySelector('span');
    const original = label.textContent;
    copy.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(catalog ? location.href : location.href.split('#')[0]);
        label.textContent = copy.dataset.success;
        window.setTimeout(() => { label.textContent = original; }, 1800);
      } catch (error) {
        window.prompt(original, location.href);
      }
    });
  }
  const active = document.querySelector('.left [aria-current]');
  if (active && active.offsetTop > window.innerHeight - 160) {
    active.closest('.left').scrollTop = active.offsetTop - 160;
  }
  const entries = Array.from(document.querySelectorAll('.right .toc a')).map(link => ({
    link,
    heading: document.getElementById(decodeURIComponent(link.hash.slice(1))),
  })).filter(item => item.heading);
  if (!entries.length) return;

  let current;
  const syncPosition = () => {
    const nearBottom = window.innerHeight + window.scrollY >= document.body.scrollHeight - 4;
    const visible = catalog ? entries.filter(item => !item.heading.hidden) : entries;
    if (!visible.length) return;
    const top = catalog ? catalog.querySelector('.permission-tools').getBoundingClientRect().bottom + 30 : 130;
    const next = nearBottom ? visible[visible.length - 1] :
      visible.filter(item => item.heading.getBoundingClientRect().top <= top).pop() || visible[0];
    if (next === current) return;
    if (current) current.link.removeAttribute('aria-current');
    next.link.setAttribute('aria-current', 'location');
    current = next;
    const rail = next.link.closest('.right');
    const y = next.link.getBoundingClientRect().top - rail.getBoundingClientRect().top;
    if (y < 0 || y > rail.clientHeight - 55) rail.scrollTop += y - 70;
  };
  syncPosition();
  window.addEventListener('scroll', syncPosition, { passive: true });
})();
