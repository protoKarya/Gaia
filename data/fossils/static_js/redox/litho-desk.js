// redox/litho-desk.js — LITHO DESK boot · events (protein · <100L)
// splits: litho-data · litho-table · litho-rhythm
(function () {
  if (window.GaiaLithoDesk && window.GaiaLithoDesk.v >= 2) return;
  function ensure(src) {
    const tip = src.split('/').pop().split('?')[0];
    if (document.querySelector('script[src*="' + tip + '"]')) return;
    const s = document.createElement('script'); s.src = src; s.async = false; document.head.appendChild(s);
  }
  ensure('/static/js/redox/amalgam-bus.js?v=1');
  ensure('/static/js/redox/litho-data.js?v=1');
  ensure('/static/js/redox/litho-table.js?v=1');
  ensure('/static/js/redox/litho-rhythm.js?v=1');
  function T() { return window.GaiaLithoTable; }
  function D() { return window.GaiaLithoData || {}; }

  function wire() {
    const table = T(); if (!table) return setTimeout(wire, 40);
    let addr = 'desk';
    const addrEl = document.getElementById('addr');
    if (addrEl) addrEl.onclick = (e) => {
      const b = e.target.closest('button[data-addr]'); if (!b) return;
      addr = b.dataset.addr;
      document.querySelectorAll('#addr button').forEach((x) => x.classList.toggle('on', x === b));
      if (addr === 'hand') { const z = document.getElementById('hand-zone'); if (z) z.scrollIntoView({ behavior: 'smooth', block: 'end' }); }
    };
    const orbit = document.getElementById('orbit');
    if (orbit) orbit.onclick = (e) => {
      const b = e.target.closest('button[data-band]'); if (!b) return;
      table.st.band = b.dataset.band;
      table.setBandChrome(table.st.band === 'all' ? ((table.st.focus && table.st.focus.band) || 'all') : table.st.band);
      table.renderOrbit(); table.renderPlay(); table.renderHandPaint();
    };
    const ov = document.getElementById('ov-toggles');
    if (ov) ov.onclick = (e) => {
      const b = e.target.closest('.ov-toggle'); if (!b) return;
      b.classList.toggle('on');
      const pane = document.getElementById('ov-' + b.dataset.ov);
      if (pane) pane.classList.toggle('hidden', !b.classList.contains('on'));
    };
    function pick(sel, kind) {
      const el = document.getElementById(sel); if (!el) return;
      el.addEventListener('click', (e) => {
        const c = e.target.closest(kind); if (!c) return; e.stopPropagation();
        const p = table.st.ALL.find((x) => x.idx === +c.dataset.idx); if (p) table.focusCard(p, e);
      });
    }
    pick('play', '.card'); pick('paint-hand', '.mini');
    const prow = document.getElementById('primal-row');
    if (prow) prow.addEventListener('click', (e) => {
      const c = e.target.closest('.primal'); if (!c) return; e.stopPropagation();
      const wb = document.getElementById('work-body'); if (wb) wb.textContent = 'primal ' + c.dataset.name + ' in hand · imaginary + real + physical = complete · Chipmunk eats the interaction';
      const mb = document.getElementById('mantra-body'); if (mb) mb.textContent = 'primals = elements · humans = cards · ' + c.dataset.name + ' factorializes through π-sort';
      table.splatAt(e.clientX, e.clientY, (D().BANDS || {})[{ red: 'red', ox: 'ox', blue: 'blue' }[c.dataset.rx] || 'all'].hex);
    });
    const seats = document.getElementById('seats');
    if (seats) seats.addEventListener('click', (e) => {
      const s = e.target.closest('.seat'); if (!s) return; e.stopPropagation();
      document.querySelectorAll('.seat').forEach((x) => x.classList.toggle('on', x === s));
      const g = (D().GAZE || {})[s.dataset.id] || ('seat · ' + s.dataset.id);
      const fb = document.getElementById('feel-body'); if (fb) fb.innerHTML = g.replace(/ · /g, '<br/>');
      const mb = document.getElementById('mantra-body'); if (mb) mb.textContent = 'WINDOW PANE · human ⟷ agent ⟷ Gaia · ' + (s.dataset.id || '') + ' · same desk';
      const wb = document.getElementById('work-body'); if (wb) wb.textContent = g;
    });
    const core = document.getElementById('gaia-core');
    if (core) core.onclick = (e) => { e.stopPropagation(); const mb = document.getElementById('mantra-body'); if (mb) mb.textContent = 'GAIA OBSERVES · RECORDS · hyperlocality = everyone plays at their own table but sees the same game'; table.splatAt(e.clientX, e.clientY, '#e0b45a'); };
    const desk = document.getElementById('desk');
    if (desk) desk.addEventListener('pointerdown', (e) => {
      if (e.target.closest('.addr,.orbit,.ov,.ov-toggles,.converse,.hand,.seat,.card,.primal,.mini,.gaia,.whisper a')) return;
      table.pickNear(e);
    });
  }

  async function boot() {
    const table = T(); if (!table) return setTimeout(boot, 40);
    table.renderPrimals(); table.renderSeats();
    const data = await fetch('/api/paintings?band=all', { headers: { Accept: 'application/json' }, cache: 'no-store' }).then((r) => r.json());
    table.st.ALL = data.paintings || [];
    const meta = document.getElementById('hud-meta');
    if (meta) meta.textContent = (data.total_eaten || table.st.ALL.length) + ' paintings · ring ' + (data.orbital_ring || 'R6') + ' · π ' + (data.pi_selectivity || '') + ' · cards on the table';
    const pi = document.getElementById('pi-read'); if (pi) pi.textContent = 'π ' + (data.pi_selectivity || '0.31831');
    table.renderOrbit();
    const want = ['gallery engagement', 'hyperlocal table', 'mendeleev', 'touch splatter', 'outer membrane', 'the surface', 'the table'];
    table.st.play = [];
    for (const w of want) { const p = table.st.ALL.find((x) => x.title.toLowerCase().includes(w)); if (p) table.st.play.push(p); }
    if (table.st.play.length < 8) table.st.play = table.st.play.concat(table.st.ALL.slice(0, 12)).filter((p, i, a) => a.findIndex((x) => x.idx === p.idx) === i).slice(0, 12);
    table.st.handPaint = table.st.ALL.slice(0, 24);
    table.renderPlay(); table.renderHandPaint();
    try {
      const prev = JSON.parse(localStorage.getItem('desk-image-focus') || 'null');
      if (prev && prev.idx) { const p = table.st.ALL.find((x) => x.idx === prev.idx); if (p) table.focusCard(p, null); }
      else if (table.st.play[0]) table.focusCard(table.st.play[0], null);
    } catch (_) { if (table.st.play[0]) table.focusCard(table.st.play[0], null); }
  }

  const api = { v: 2, boot: boot, legacyGlobal: 'GaiaLithoDesk' };
  window.GaiaLithoDesk = api;
  if (window.GaiaAmalgam && window.GaiaAmalgam.register) window.GaiaAmalgam.register('litho-desk', api);
  function go() { wire(); boot().catch((e) => { const m = document.getElementById('hud-meta'); if (m) m.textContent = 'desk quiet: ' + e; }); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', go); else go();
})();
