const root = document.documentElement;
const toggle = document.getElementById('mode');
function applyMode(dark) {
  root.toggleAttribute('data-dark-mode', dark);
  toggle.setAttribute('aria-pressed', String(dark));
}
applyMode(root.hasAttribute('data-dark-mode'));
toggle.addEventListener('click', () => {
  const dark = !root.hasAttribute('data-dark-mode');
  localStorage.setItem('theme', dark ? 'dark' : 'light');
  applyMode(dark);
});
window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', event => {
  if (!localStorage.getItem('theme')) applyMode(event.matches);
});
