// redox/earth-amalgam.js — One Earth. Every GIS/globe/spore map feeds this Mercator. (<100L)
(function () {
  if (window.GaiaEarthAmalgam) return;
  function pin(id, lat, lon, col, href) { return { id: id, lat: lat, lon: lon, col: col || '#4ade80', href: href }; }
  function merge(list) {
    const B = window.__GaiaOuroBase; if (!B || !B.state) return;
    const have = {}; const out = [];
    (B.state.gisPins || []).concat(list || []).forEach((p) => {
      if (!p || typeof p.lat !== 'number' || typeof p.lon !== 'number') return;
      const k = String(p.id || '') + ':' + p.lat.toFixed(2) + ',' + p.lon.toFixed(2);
      if (have[k]) return; have[k] = 1; out.push(p);
    });
    B.state.gisPins = out;
  }
  function size() {
    const dpr = Math.min(window.devicePixelRatio || 1, document.documentElement.dataset.die === 'hot' ? 1 : 2);
    const circ = document.getElementById('ob-circle-cv');
    if (circ) { const box = circ.clientWidth || (circ.parentElement && circ.parentElement.clientWidth) || 0; const side = Math.round((box > 40 ? box : Math.min(640, window.innerHeight * 0.78)) * dpr); if (circ.width !== side) { circ.width = side; circ.height = side; } }
    const cv = document.getElementById('ob-merc-cv');
    if (cv) { const box = document.getElementById('sn-merc-host') || cv.parentElement; const cw = cv.clientWidth || (box && box.clientWidth) || 520; const w = Math.max(320, Math.round(cw * dpr)), h = Math.max(160, Math.round(w / 2)); if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; } }
  }
  function boot() {
    if (document.documentElement.dataset.face !== 'human') document.documentElement.dataset.face = 'gis';
    if (!document.getElementById('sn-earth-css')) {
      const s = document.createElement('style'); s.id = 'sn-earth-css';
      s.textContent = '#hud-one{max-width:none!important;width:calc(100vw - 2*var(--rail,56px))!important}html[data-face=gis] #hud-klein-split{display:grid!important;grid-template-columns:minmax(0,1fr) 8px minmax(0,1fr) minmax(0,1fr)!important}html[data-face=gis] #hud-trans,html[data-face=gis] #hud-klein-fold,#sn-bounty{display:block!important}';
      document.head.appendChild(s);
    }
    size(); window.addEventListener('resize', size);
    let drag = null;
    function wrap(x) { return ((x + 540) % 360) - 180; }
    document.addEventListener('pointerdown', function (ev) {
      const cv = document.getElementById('ob-circle-cv'); const B = window.__GaiaOuroBase;
      if (!cv || !B || !B.state || !cv.contains(ev.target)) return;
      if (B.state.outerLon == null) B.state.outerLon = B.state.mercCenterLon;
      const r = cv.getBoundingClientRect(), px = (ev.clientX - r.left) * cv.width / r.width, py = (ev.clientY - r.top) * cv.height / r.height;
      const ring = Math.hypot(px - cv.width / 2, py - cv.height / 2) > cv.width * 0.46;
      drag = { x: ev.clientX, y: ev.clientY, lon: B.state.mercCenterLon, outer: B.state.outerLon, cy: B.state.mercCenterY, ring: ring, moved: false }; B.state.ribLock = 1;
      try { cv.setPointerCapture(ev.pointerId); } catch (_) {}
    });
    document.addEventListener('pointermove', function (ev) {
      const B = window.__GaiaOuroBase; if (!drag || !B || !B.state) return;
      const dx = ev.clientX - drag.x, dy = ev.clientY - drag.y, d = dx * 0.35;
      if (Math.hypot(dx, dy) > 4) drag.moved = true;
      if (drag.ring) { B.state.outerLon = wrap(drag.outer - d); B.state.mercCenterLon = wrap(drag.lon + d); }
      else { B.state.mercCenterLon = wrap(drag.lon - d); B.state.outerLon = wrap(drag.outer + d); B.state.mercCenterY = Math.max(0.12, Math.min(0.88, drag.cy + dy * 0.0012)); }
    });
    document.addEventListener('pointerup', function (ev) {
      const cv = document.getElementById('ob-circle-cv'); const B = window.__GaiaOuroBase; const was = drag; drag = null; if (B && B.state) B.state.ribLock = 0;
      if (!was || was.moved || !cv || !B || !B.projectGlobe || !cv.contains(ev.target)) return;
      const r = cv.getBoundingClientRect(), px = (ev.clientX - r.left) * cv.width / r.width, py = (ev.clientY - r.top) * cv.height / r.height;
      const cx = cv.width / 2, cy = cv.height / 2, R = cx * 0.92;
      let best = null, bd = 22;
      (B.state.gisPins || []).concat(B.state.skyBodies || []).forEach(function (p) {
        const q = B.projectGlobe(p.lat, p.lon, cx, cy, R); if (!q) return;
        const d = Math.hypot(q.x - px, q.y - py); if (d < bd) { bd = d; best = p; }
      });
      if (!best) return;
      if (ev.shiftKey && best.href) location.href = best.href;
      else if (window.GaiaGisHud && window.GaiaGisHud.fly) window.GaiaGisHud.fly(best);
    });
    /* wheel = core rotation. owned by core-wheel.js */
    Promise.all([
      fetch('/api/gis/cloud', { cache: 'no-store' }).then((r) => r.json()).catch(() => ({})),
      fetch('/static/atlas-earth.json').then((r) => r.ok ? r.json() : null).catch(() => null),
      fetch('/api/graph.json', { cache: 'no-store' }).then((r) => r.json()).catch(() => ({})),
      fetch('/api/history', { cache: 'no-store' }).then((r) => r.json()).catch(() => ({}))
    ]).then(([cloud, earth, graph, hist]) => {
      const pins = [];
      const nodes = (cloud.cloud && cloud.cloud.nodes) || cloud.nodes || [];
      nodes.forEach((n) => {
        if (typeof n.lat === 'number' && n.vis !== 'lan') pins.push(pin(n.id || n.region, n.lat, n.lon, '#86efac'));
      });
      const sn = cloud.surface_null;
      if (sn && typeof sn.lat === 'number') pins.push(pin('SURFACE', sn.lat, sn.lon, '#fde047'));
      (graph.nodes || []).forEach((n) => {
        if (typeof n.lat === 'number') pins.push(pin(n.id || n.label, n.lat, n.lon, n.id === 'clutch' ? '#f472b6' : '#f87171'));
      });
      ((hist && hist.then) || []).concat((hist && hist.now) || []).forEach((p) => {
        if (typeof p.lat === 'number') pins.push(pin(p.id, p.lat, p.lon, p.layer === 'then' ? '#d4a574' : '#4ade80', p.href));
      });
      (function apply(n) {
        const B = window.__GaiaOuroBase;
        if (!B || !B.state) { if (n < 40) setTimeout(() => apply(n + 1), 100); return; }
        if (earth && earth.land) B.state.earth = earth;
        merge(pins); size();
        if (window.GaiaOuroborosHUD) { window.GaiaOuroborosHUD.setMode('dual'); if (window.GaiaOuroborosHUD.kick) window.GaiaOuroborosHUD.kick(); }
      }(0));
    });
  }
  const api = { merge: merge, size: size, boot: boot, pin: pin, legacyGlobal: 'GaiaEarthAmalgam', v: 2 };
  window.GaiaEarthAmalgam = api;
  if (window.GaiaAmalgam && window.GaiaAmalgam.register) window.GaiaAmalgam.register('earth-amalgam', api);
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();
