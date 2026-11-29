// redox/gis-hud.js — GIS/GPS IS THE HUD. Mercator live. Sky outer. Zoom public VPS. (<100L)
(function () {
  if (window.GaiaGisHud) return;
  const GIS = [
    { id: 'VA', lat: 38.748, lon: -77.675, col: '#4ade80' },
    { id: 'FSN', lat: 50.476, lon: 12.370, col: '#c084fc' },
    { id: 'NRT', lat: 35.676, lon: 139.650, col: '#fb7185' },
    { id: 'ATL', lat: 33.749, lon: -84.388, col: '#86efac' }
  ];
  const COL = { sun: '#fde047', moon: '#93c5fd', mercury: '#f8fafc', venus: '#fde68a', mars: '#fb7185', jupiter: '#fdba74', saturn: '#fcd34d', uranus: '#67e8f9', neptune: '#60a5fa' };

  function wrap(lon) { return ((lon + 540) % 360) - 180; }

  function skyTick() {
    const B = window.__GaiaOuroBase;
    if (!B || !B.state) return;
    const G = window.gaiaSky;
    const bodies = [];
    const sm = B.getSunMoon ? B.getSunMoon(Date.now()) : { sun: { lat: 0, lon: 0 }, moon: { lat: 0, lon: 0 } };
    bodies.push({ id: 'Sun', lat: sm.sun.lat, lon: sm.sun.lon, col: COL.sun, kind: 'star' });
    if (G && typeof G.wander === 'function') {
      const w = G.wander(Date.now(), 0);
      bodies.push({ id: 'Luna', lat: sm.moon.lat || 0, lon: w.moon, col: COL.moon, kind: 'moon' });
      ['mercury', 'venus', 'mars', 'jupiter', 'saturn', 'uranus', 'neptune'].forEach((n) => {
        if (typeof w[n] !== 'number') return;
        bodies.push({ id: n, lat: sm.sun.lat * 0.25, lon: wrap(sm.sun.lon + (w[n] - w.sun)), col: COL[n], kind: 'planet' });
      });
    }
    B.state.skyBodies = bodies;
    B.state.gisPins = GIS.slice();
  }

  function zoomGis(which) {
    const B = window.__GaiaOuroBase;
    const Ob = window.GaiaOuroborosHUD;
    if (!B || !B.state) return;
    const st = B.state;
    st.mode = 'mercator';
    const pin = GIS.filter((g) => g.id.toLowerCase() === String(which).toLowerCase())[0];
    if (which === 'world') { st.mercZoom = 1; st.mercCenterLon = 20; st.mercCenterY = 0.44; }
    else if (pin) { st.mercZoom = 4.2; st.mercCenterLon = pin.lon; st.mercCenterY = B.latToMercNorm(pin.lat); }
    else { st.mercZoom = 2.15; st.mercCenterLon = 20; st.mercCenterY = 0.42; }
    if (Ob && Ob.setMode) Ob.setMode('mercator');
    else if (window.hudOne) window.hudOne.show('ouroboros');
  }

  function bar() {
    let el = document.getElementById('sn-gis-hud');
    if (el) return el;
    el = document.createElement('div');
    el.id = 'sn-gis-hud';
    el.className = 'sn-box';
    el.style.cssText = 'margin:8px 0;border-color:#4ade80';
    el.innerHTML = `<h3><span>⊞ GIS/GPS IS THE HUD</span><span class="sn-pill" id="sn-gis-cov">4 live · 8.2% sphere · south 0%</span></h3>
      <div class="sn-kv">LAN private · VPS public · next SYD·GRU·JNB · evening CF backend + Google Earth external</div>
      <div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:6px">
        <button class="grx-vbtn active" data-gis="world">🌍 world</button>
        <button class="grx-vbtn" data-gis="tri">△ triangle</button>
        <button class="grx-vbtn" data-gis="va">VA</button>
        <button class="grx-vbtn" data-gis="fsn">FSN</button>
        <button class="grx-vbtn" data-gis="nrt">NRT</button>
        <button class="grx-vbtn" data-gis="atl">ATL</button>
        <a class="grx-vbtn" id="sn-gis-earth" href="https://earth.google.com/web/@41.633,24.782,12000000a,0d,35y,0h,0t,0r" target="_blank" rel="noopener">🌍 Earth ↗</a>
      </div>`;
    el.addEventListener('click', (e) => {
      const b = e.target.closest('[data-gis]');
      if (b) zoomGis(b.dataset.gis);
    });
    const host = document.getElementById('hud-ouroboros');
    if (host) host.prepend(el);
    return el;
  }

  function boot() {
    bar();
    skyTick();
    setInterval(skyTick, 8000);
    setTimeout(() => zoomGis('world'), 280);
    fetch('/api/gis/cloud', { cache: 'no-store' }).then((r) => r.json()).then((d) => {
      const nodes = (d.cloud && d.cloud.nodes) || [];
      const cov = d.coverage || {};
      const pill = document.getElementById('sn-gis-cov');
      if (pill) pill.textContent = `${d.live || nodes.length} live · ${cov.sphere_pct || 8.2}% sphere · south ${cov.south_pct || 0}%`;
      const a = document.getElementById('sn-gis-earth');
      if (a && d.earth) a.href = d.earth;
      if (!window.__GaiaOuroBase) return;
      const live = nodes.filter((n) => n.status && String(n.status).indexOf('live') >= 0);
      const nxt = (d.cloud && d.cloud.next) || d.next || [];
      window.__GaiaOuroBase.state.gisPins = live.concat(nxt).map((n) => ({
        id: n.id || n.name, lat: +n.lat, lon: +n.lon, col: n.want ? '#64748b' : '#4ade80'
      })).filter((n) => isFinite(n.lat) && isFinite(n.lon));
    }).catch(() => {});
  }

  window.GaiaGisHud = { zoomGis, skyTick };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
