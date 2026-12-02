// redox/litho-table.js — LITHO DESK render · focus · play/hand (<100L)
(function () {
  if (window.GaiaLithoTable) return;
  const D = () => window.GaiaLithoData || {};
  const st = { ALL: [], band: 'all', focus: null, play: [], handPaint: [] };
  function esc(s) { return String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
  function filtered() { return st.ALL.filter((p) => st.band === 'all' || p.band === st.band); }
  function place(i, n, r) { const a = (i / n) * Math.PI * 2 - Math.PI / 2; return { left: (50 + Math.cos(a) * r) + '%', top: (50 + Math.sin(a) * r) + '%' }; }
  function workText(p) { const b = (D().BANDS || {})[p.band] || {}; return (b.verb || p.band) + ' · ' + (b.work || '') + '. tissue ' + (p.tissue || '?') + '. “' + p.title + '” — desk + overlays inherit this. not a file: a card on the table.'; }
  function setBandChrome(b) { const desk = document.getElementById('desk'); if (desk) desk.style.setProperty('--band', ((D().BANDS || {})[b] || D().BANDS.all).hex); }
  function paintSkin(p) {
    const img = document.getElementById('skin-img'); if (!img) return;
    img.style.opacity = '.3'; const next = new Image(); next.onload = () => { img.src = p.url; img.style.opacity = '1'; }; next.src = p.url;
  }
  function splatAt(x, y, color) {
    const host = document.getElementById('splats'); if (!host) return;
    const b = document.createElement('div'); b.className = 'blob'; b.style.left = x + 'px'; b.style.top = y + 'px'; b.style.setProperty('--c', color || '#e0b45a');
    host.appendChild(b); setTimeout(() => b.remove(), 750);
  }
  function updateOverlays(p, touch) {
    const wb = document.getElementById('work-body'); if (wb) wb.textContent = workText(p);
    const wd = document.getElementById('work-dim'); if (wd) wd.textContent = (p.canonical || '') + ' · ' + (p.dim || '') + ' · ' + p.band;
    const mb = document.getElementById('mantra-body'); if (mb) mb.textContent = p.title + ' · the splatter IS the conversation · input/output all things';
    const sb = document.getElementById('smell-body');
    if (sb) sb.innerHTML = esc((D().SMELL || {})[p.band] || 'material waiting') + '<br/>band ' + esc(p.band) + ' · ' + (((D().BANDS || {})[p.band] || {}).verb || '');
    if (touch) { const fb = document.getElementById('feel-body'); if (fb) fb.innerHTML = 'intent · curious<br/>force · ' + touch.force + '<br/>timing · ' + touch.ms + 's<br/>location · x:' + touch.x + ' y:' + touch.y; }
  }
  function renderPlay() {
    const el = document.getElementById('play'); if (!el) return;
    const cards = st.play.length ? st.play : filtered().slice(0, 12);
    el.innerHTML = cards.map((p, i) => { const pos = place(i, Math.max(cards.length, 1), 38); return '<button class="card' + (st.focus && st.focus.idx === p.idx ? ' hot' : '') + '" data-idx="' + p.idx + '" style="left:' + pos.left + ';top:' + pos.top + '" title="' + esc(p.title) + '"><img loading="lazy" src="' + esc(p.url) + '" alt=""/><div class="tag"><b>' + esc((p.canonical || '').split('-').slice(0, 2).join('-')) + '</b>' + esc(p.title) + '</div></button>'; }).join('');
  }
  function renderHandPaint() {
    const el = document.getElementById('paint-hand'); if (!el) return;
    const pool = st.handPaint.length ? st.handPaint : filtered().slice(0, 24);
    el.innerHTML = pool.map((p) => '<button class="mini' + (st.focus && st.focus.idx === p.idx ? ' on' : '') + '" data-idx="' + p.idx + '" title="' + esc(p.title) + '"><img loading="lazy" src="' + esc(p.url) + '" alt=""/></button>').join('');
  }
  function renderPrimals() {
    const row = document.getElementById('primal-row'); if (!row) return;
    row.innerHTML = (D().PRIMALS || []).map((p) => '<button class="primal" data-rx="' + p.rx + '" data-name="' + p.name + '" title="' + p.name + '"><span class="sym">' + p.sym + '</span><span class="code">' + p.code + '</span><span class="rx"></span></button>').join('');
  }
  function renderSeats() {
    const box = document.getElementById('seats'); if (!box) return;
    box.innerHTML = (D().SEATS || []).map((s) => { const rad = s.ang * Math.PI / 180; return '<div class="seat" data-id="' + s.id + '" style="left:' + (50 + Math.cos(rad) * 42) + '%;top:' + (48 + Math.sin(rad) * 42 * 0.92) + '%"><div class="orb">' + s.icon + '</div><div class="who">' + s.who + '<br/>' + s.where + '</div></div>'; }).join('');
  }
  function renderOrbit() {
    const orbit = document.getElementById('orbit'); if (!orbit) return;
    const counts = {}, BANDS = D().BANDS || {};
    st.ALL.forEach((p) => { counts[p.band] = (counts[p.band] | 0) + 1; });
    orbit.innerHTML = Object.keys(BANDS).map((k) => { const n = k === 'all' ? st.ALL.length : (counts[k] | 0); return '<button data-band="' + k + '" class="' + (st.band === k ? 'on' : '') + '" style="' + (st.band === k ? '' : 'border-color:' + BANDS[k].hex) + '">' + BANDS[k].label + ' · ' + n + '</button>'; }).join('');
  }
  function focusCard(p, ev) {
    st.focus = p; setBandChrome(p.band); paintSkin(p);
    const touch = ev ? { force: (ev.pressure && ev.pressure > 0) ? ev.pressure.toFixed(2) : 'medium', ms: '0.68', x: (ev.clientX / window.innerWidth).toFixed(2), y: (ev.clientY / window.innerHeight).toFixed(2) } : null;
    if (ev) splatAt(ev.clientX, ev.clientY, ((D().BANDS || {})[p.band] || {}).hex);
    updateOverlays(p, touch);
    st.play = [p].concat(st.play.filter((x) => x.idx !== p.idx)).slice(0, 12);
    st.handPaint = [p].concat(st.handPaint.filter((x) => x.idx !== p.idx)).slice(0, 24);
    renderPlay(); renderHandPaint();
    try { localStorage.setItem('desk-image-focus', JSON.stringify({ idx: p.idx, title: p.title, url: p.url, band: p.band, ts: Date.now() })); } catch (_) {}
    fetch('/data/gut/desk-image-focus.json', { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ ts: new Date().toISOString(), focus: { idx: p.idx, title: p.title, band: p.band, url: p.url }, work: workText(p) }) }).catch(() => {});
  }
  function pickNear(ev) {
    const pool = filtered(); if (!pool.length) return;
    const t = (ev.clientX * 0.618 + ev.clientY * 0.314 + Date.now() * 0.001) % 1;
    focusCard(pool[Math.floor(t * pool.length) % pool.length], ev);
  }
  const api = { st: st, workText: workText, setBandChrome: setBandChrome, splatAt: splatAt, renderPlay: renderPlay, renderHandPaint: renderHandPaint, renderPrimals: renderPrimals, renderSeats: renderSeats, renderOrbit: renderOrbit, focusCard: focusCard, pickNear: pickNear, legacyGlobal: 'GaiaLithoTable' };
  window.GaiaLithoTable = api;
  if (window.GaiaAmalgam && window.GaiaAmalgam.register) window.GaiaAmalgam.register('litho-table', api);
})();
