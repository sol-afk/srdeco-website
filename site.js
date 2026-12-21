// Fills the page from config.js and highlights any value still in [brackets].
{
  const S = window.SITE || {};
  const get = path => path.split('.').reduce((o, k) => (o == null ? o : o[k]), S);
  const isPh = v => typeof v === 'string' && (v.includes('[') || v.trim() === '');
  const put = (el, v) => { el.textContent = v === '' ? '[ ]' : v; el.classList.toggle('ph', isPh(v)); };

  document.querySelectorAll('[data-k]').forEach(el => {
    const v = get(el.dataset.k);
    if (v == null) return;
    put(el, v);
    if (el.dataset.href === 'mailto' && !isPh(v)) el.href = 'mailto:' + v;
  });

  const btn = document.getElementById('menuBtn'), nav = document.getElementById('nav');
  if (btn && nav) {
    btn.addEventListener('click', () => btn.setAttribute('aria-expanded', nav.classList.toggle('open')));
    nav.addEventListener('click', e => { if (e.target.tagName === 'A') { nav.classList.remove('open'); btn.setAttribute('aria-expanded', false); } });
  }
  const yr = document.getElementById('yr'); if (yr) yr.textContent = new Date().getFullYear();
}
