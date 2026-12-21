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

  // Equipment cards
  const eq = document.getElementById('equip');
  if (eq && S.equipment) {
    eq.innerHTML = '';
    S.equipment.forEach(m => {
      const d = document.createElement('div');
      const n = document.createElement('div'); n.className = 'num'; put(n, m.count);
      const h = document.createElement('h3'); h.textContent = m.name;
      const p = document.createElement('p'); put(p, m.detail);
      d.append(n, h, p); eq.append(d);
    });
  }

  // Price tables with tabs
  const table = document.getElementById('priceTable');
  const note = document.getElementById('priceNote');
  const draw = key => {
    const t = S.pricing && S.pricing[key];
    if (!t || !table) return;
    table.innerHTML = '';
    const cap = table.createCaption(); cap.textContent = t.title; cap.style.cssText = 'text-align:left;font-weight:700;padding:0 0 10px';
    const hr = table.createTHead().insertRow();
    ['Quantity', ...t.cols].forEach(c => { const th = document.createElement('th'); th.textContent = c; hr.append(th); });
    const tb = table.createTBody();
    t.rows.forEach(r => {
      const tr = tb.insertRow();
      const q = tr.insertCell(); q.textContent = r.qty;
      r.prices.forEach(p => put(tr.insertCell(), p));
    });
    if (note) put(note, t.note || '');
  };
  const tabs = document.querySelectorAll('.tabs [role=tab]');
  tabs.forEach(b => b.addEventListener('click', () => {
    tabs.forEach(x => x.setAttribute('aria-selected', x === b));
    draw(b.id.replace('tab-', ''));
  }));
  draw('screen');
  const pdf = document.getElementById('pdfBtn');
  if (pdf && S.priceSheetPdf) pdf.href = S.priceSheetPdf;

  // Mobile menu
  const btn = document.getElementById('menuBtn'), nav = document.getElementById('nav');
  if (btn && nav) {
    btn.addEventListener('click', () => btn.setAttribute('aria-expanded', nav.classList.toggle('open')));
    nav.addEventListener('click', e => { if (e.target.tagName === 'A') { nav.classList.remove('open'); btn.setAttribute('aria-expanded', false); } });
  }
  const yr = document.getElementById('yr'); if (yr) yr.textContent = new Date().getFullYear();
}
