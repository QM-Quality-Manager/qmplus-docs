/* global FlexSearch */
(() => {
  const modal = document.getElementById('finder');
  const input = document.getElementById('docs-search');
  const results = document.getElementById('suggestions');
  const no = document.documentElement.lang.toLowerCase().startsWith('nb');
  // The earlier guides share a section with the current handbooks.
  {{- $older := slice -}}
  {{- range where site.Data.navigation "id" "in" (slice "earlier-tasks" "older") -}}
    {{- $older = $older | append .pages -}}
  {{- end }}
  const data = [
    {{- range where .Site.Pages "Section" "in" (slice "docs" "blog") }}
    { title: {{ if and .IsPage (eq .Type "handbook") }}{{ .Title | jsonify }}{{ else }}{{ partial "ui/title.html" . | jsonify }}{{ end }}, href: {{ .RelPermalink | jsonify }},
      {{ if or .Params.earlier (and .IsPage (eq .CurrentSection (.Site.GetPage "docs/userguide")) (in $older .File.ContentBaseName)) }}earlier: true,{{ end }}
      section: {{ .Parent.Title | jsonify }}, description: {{ .Description | jsonify }},
      {{ if or .Params.permission_reference .Params.tutorial .Params.search_terms (eq .Section "blog") (and .IsSection (eq .Type "handbook")) }}
      guideNames: [{{ .Title | jsonify }}{{ if .Params.tutorial }}, {{ .LinkTitle | jsonify }}{{ end }}{{ range .Params.search_terms }}, {{ . | jsonify }}{{ end }}],
      {{ end }}
      content: {{ printf "%s %s" .Title .Plain | jsonify }} },
    {{- if .File }}
    {{- $page := . }}
    {{- $id := .Params.article_id | default (replaceRE "(/_index)?[.]md$" "" .File.Path) }}
    {{- range $anchor, $terms := index site.Data.sectionSearch $id }}
    {{- with index $terms $page.Lang }}
    { title: {{ . | jsonify }}, href: {{ printf "%s#%s" $page.RelPermalink $anchor | jsonify }},
      section: {{ $page.Title | jsonify }}, description: "", content: "", guideNames: [{{ . | jsonify }}] },
    {{- end }}
    {{- end }}
    {{- end }}
    {{- if .Params.permission_reference }}
    {{- $reference := . }}
    {{- range site.Data.privileges.groups }}{{ $group := index .label $reference.Lang }}
      {{- range .roles }}
      { title: {{ index .label $reference.Lang | jsonify }},
        href: {{ printf "%s#role-%s" $reference.RelPermalink .id | jsonify }},
        section: {{ printf "%s · %s · ID %s" $reference.LinkTitle $group .id | jsonify }},
        description: {{ .key | jsonify }}, content: {{ index .effect $reference.Lang | jsonify }},
        roleKeys: [{{ .id | jsonify }}, {{ .key | jsonify }}{{ range .aliases }}, {{ . | jsonify }}{{ end }}] },
      {{- end }}
    {{- end }}
    {{- end }}
    {{- end }}
  ];
  const index = new FlexSearch.Document({
    tokenize: 'forward',
    document: { id: 'id', index: ['title', 'description', 'content'] },
  });
  const normalize = value => value.toLowerCase().trim().replace(/[?!.]+$/, '')
    .replace(/[’‘]/g, "'").replace(/\s+/g, ' ').replace(/\s+%/g, '%');
  // A direct question and its short task name should reach the same steps.
  const taskName = key => no
    ? key.replace(/^hvordan (?:kan|skal) (?:jeg|vi) /, '').replace(/^hvordan (opprett|lag|tildel|bekreft|velg|finn|bytt)er (?:jeg|vi) /, '$1 ')
    : key.replace(/^how (?:to|(?:do|can|should) (?:i|we)) /, '');
  const guides = new Map();
  const roleKeys = new Map();
  data.forEach((doc, id) => {
    index.add({ id, title: doc.title, description: doc.description, content: doc.content });
    (doc.roleKeys || []).forEach(key => roleKeys.set(key.toLowerCase(), id));
    (doc.guideNames || []).forEach(name => {
      const key = normalize(name);
      if (!guides.has(key)) guides.set(key, new Set());
      guides.get(key).add(id);
    });
  });
  const defaults = ['prologue/introduction', 'userguide/workflow-designer', 'userguide/rules-workspace', 'userguide/tokens-workspace', 'userguide/security', 'userguide/reading-lists', 'userguide/case-handling', 'userguide/document-lifecycle'];
  let selected = 0;
  const navigate = position => {
    const links = Array.from(results.querySelectorAll('a'));
    if (!links.length) return;
    selected = (position + links.length) % links.length;
    links.forEach((link, i) => link.classList.toggle('selected', selected === i));
    links[selected].scrollIntoView({ block: 'nearest' });
  };
  function render() {
    const query = input.value.trim();
    const ids = new Set();
    if (query) {
      // Keep direct matches ahead of earlier articles that share the same name.
      const key = normalize(query);
      const role = roleKeys.get(key.replace(/^id\s+(?=\d+$)/, ''));
      if (role !== undefined) ids.add(role);
      guides.get(key)?.forEach(id => ids.add(id));
      const task = taskName(key);
      if (task !== key) guides.get(task)?.forEach(id => ids.add(id));
      index.search(key, { limit: 24 }).forEach(group => group.result.forEach(id => ids.add(id)));
      if (task && task !== key) {
        index.search(task, { limit: 12 }).forEach(group => group.result.forEach(id => ids.add(id)));
      }
    } else {
      defaults.forEach(path => {
        const id = data.findIndex(doc => doc.href.endsWith('/docs/' + path + '/'));
        if (id >= 0) ids.add(id);
      });
    }
    const label = document.createElement('p');
    label.textContent = query ? (no ? 'Søkeresultater' : 'Search results') : (no ? 'Snarveier' : 'Quick links');
    results.replaceChildren(label);
    if (query && !ids.size) label.textContent = (no ? 'Ingen treff for ' : 'No results for ') + '“' + query + '”';
    // Keep the search order within each edition, including direct permission IDs.
    const ranked = Array.from(ids).sort((a, b) => Number(!!data[a].earlier) - Number(!!data[b].earlier));
    ranked.slice(0, 12).forEach(id => {
      const item = data[id];
      const row = document.createElement('a');
      const section = document.createElement('small');
      row.href = item.href;
      row.textContent = item.title;
      section.textContent = item.section;
      row.append(section);
      results.append(row);
    });
    navigate(0);
  }
  results.addEventListener('click', event => {
    if (event.target.closest('a')) modal.close();
  });
  input.addEventListener('input', render);
  input.addEventListener('focus', render);
  modal.addEventListener('close', () => { input.value = ''; });
  document.addEventListener('keydown', event => {
    const slash = event.key === '/' && !event.altKey && !event.ctrlKey && !event.metaKey &&
      !event.target.isContentEditable && !event.target.closest('input,textarea,select,video,[role="textbox"]') &&
      !document.querySelector('dialog[open]');
    if (slash || ((event.metaKey || event.ctrlKey) && ['k', '/'].includes(event.key.toLowerCase()))) {
      event.preventDefault();
      if (!modal.open) modal.showModal();
      input.focus();
    }
    if (modal.open && event.key === 'Escape') {
      event.preventDefault();
      modal.close();
      return;
    }
    if (!modal.open || event.target !== input) return;
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault();
      navigate(selected + (event.key === 'ArrowDown' ? 1 : -1));
    } else if (event.key === 'Enter') {
      const link = results.querySelector('.selected');
      if (link) link.click();
    }
  });
  if (!/Mac|iPhone|iPad/.test(navigator.platform)) {
    document.querySelectorAll('[data-open="finder"] kbd[data-platform]').forEach(key => { key.textContent = 'Ctrl K'; });
  }
})();
