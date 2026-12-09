import { read, save, download } from './device.js';
const links = [...document.querySelectorAll('[data-essay-link]')],
  panels = [...document.querySelectorAll('[data-essay]')];
let selected = panels[0]?.dataset.essay,
  saved = read('notebook:reading-list', []);
if (!Array.isArray(saved)) saved = [];
const input = document.getElementById('essay-search'),
  only = document.getElementById('saved-essays'),
  button = document.getElementById('save-essay');
function filter() {
  let count = 0;
  for (const a of links) {
    a.hidden =
      !a.textContent.toLowerCase().includes(input.value.toLowerCase()) ||
      (only.checked && !saved.includes(a.dataset.essayLink));
    if (!a.hidden) count++;
  }
  document.getElementById('essay-empty').hidden = count > 0;
}
function select(id) {
  selected = id;
  for (const p of panels) p.hidden = p.dataset.essay !== id;
  for (const a of links)
    a.setAttribute(
      'aria-current',
      a.dataset.essayLink === id ? 'page' : 'false',
    );
  button.setAttribute('aria-pressed', String(saved.includes(id)));
  button.textContent = saved.includes(id)
    ? 'Saved to reading list'
    : 'Save for later';
}
for (const a of links)
  a.addEventListener('click', (e) => {
    e.preventDefault();
    select(a.dataset.essayLink);
  });
input.addEventListener('input', filter);
only.addEventListener('change', filter);
button.addEventListener('click', () => {
  saved = saved.includes(selected)
    ? saved.filter((s) => s !== selected)
    : [...saved, selected];
  save('notebook:reading-list', saved);
  select(selected);
  filter();
});
const size = document.getElementById('reader-size');
const old = String(read('notebook:text-size', '18'));
size.value = ['18', '21', '24'].includes(old) ? old : '18';
function resize() {
  document
    .querySelector('.essay-reader')
    .style.setProperty('--reader-size', size.value + 'px');
  save('notebook:text-size', size.value);
}
size.addEventListener('change', resize);
resize();
document.getElementById('reader-focus').addEventListener('click', (e) => {
  const on = document.body.classList.toggle('reader-focus');
  e.currentTarget.setAttribute('aria-pressed', String(on));
  e.currentTarget.textContent = on ? 'Show essay index' : 'Focus mode';
});
window.addEventListener(
  'scroll',
  () => {
    const article = panels.find((p) => !p.hidden);
    if (!article) return;
    const r = article.getBoundingClientRect(),
      percent = Math.max(
        0,
        Math.min(
          100,
          Math.round(((innerHeight - r.top) / Math.max(r.height, 1)) * 100),
        ),
      );
    document.getElementById('reading-position').textContent =
      percent + '% of this essay in view';
  },
  { passive: true },
);
if (selected) select(selected);
