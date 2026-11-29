// redox/earth-amalgam.js — One Earth. Every GIS/globe/spore map feeds this Mercator. (<100L)
(function () {
  if (window.GaiaEarthAmalgam) return;
  function pin(id, lat, lon, col) { return { id: id, lat: lat, lon: lon, col: col || '#4ade80' }; }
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
    const cv = document.getElementById('ob-merc-cv'); if (!cv) return;
    const cssW = cv.clientWidth || 820;
    const cssH = Math.round(cssW / 2.1);
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = Math.max(720, Math.round(cssW * dpr));
    const h = Math.max(340, Math.round(cssH * dpr));
    if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; }
  }
  function boot() {
    if (document.documentElement.dataset.face !== 'human') document.documentElement.dataset.face = 'gis';
    if (!document.getElementById('sn-earth-css')) {
      const s = document.createElement('style'); s.id = 'sn-earth-css';
      s.textContent = '#hud-ouroboros .ob-matrix-card,#hud-ouroboros .ob-left-col,#hud-ouroboros .ob-spectrum-strip,#hud-ouroboros .ob-topbar,#hud-ouroboros .ob-geolock-bar,#sn-hubble-lock,#sn-gis-hud,#sn-sky,body::before,#sn-pi-globe,#geo-atlas-stage,#sn-pi-orbit{display:none!important}#hud-one{max-width:none!important;width:calc(100vw - 2*var(--rail,56px))!important}#ob-merc-cv{width:100%!important;height:auto!important;aspect-ratio:2.1/1!important;min-height:220px!important}';
      document.head.appendChild(s);
    }
    size(); window.addEventListener('resize', size);
    setInterval(size, 2000);
    Promise.all([
      fetch('/api/gis/cloud', { cache: 'no-store' }).then((r) => r.json()).catch(() => ({})),
      fetch('/static/atlas-earth.json').then((r) => r.ok ? r.json() : null).catch(() => null)
    ]).then(([cloud, earth]) => {
      const pins = [];
      const nodes = (cloud.cloud && cloud.cloud.nodes) || cloud.nodes || [];
      nodes.forEach((n) => {
        if (typeof n.lat === 'number' && n.vis !== 'lan') pins.push(pin(n.id || n.region, n.lat, n.lon, '#86efac'));
      });
      const sn = cloud.surface_null;
      if (sn && typeof sn.lat === 'number') pins.push(pin('SURFACE', sn.lat, sn.lon, '#fde047'));
      (function apply(n) {
        const B = window.__GaiaOuroBase;
        if (!B || !B.state) { if (n < 40) setTimeout(() => apply(n + 1), 100); return; }
        if (earth && earth.land) B.state.earth = earth;
        merge(pins);
        if (window.GaiaOuroborosHUD) {
          window.GaiaOuroborosHUD.setMode('mercator');
          if (window.GaiaOuroborosHUD.kick) window.GaiaOuroborosHUD.kick();
        }
        size();
      }(0));
    });
  }
  window.GaiaEarthAmalgam = { merge, size };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();
