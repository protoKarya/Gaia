// redox/amalgam-bus.js — unify window.Gaia* petals → one register (protein · <100L)
(function () {
  if (window.GaiaAmalgam && window.GaiaAmalgam.v >= 3) return;
  const reg = Object.create(null);

  function register(id, api) {
    if (!id || !api) return { ok: false, err: 'bad' };
    if (reg[id]) return { ok: false, err: 'dup', id: id };
    reg[id] = api;
    if (api.legacyGlobal && !window[api.legacyGlobal]) window[api.legacyGlobal] = api;
    return { ok: true, id: id };
  }
  function get(id) { return reg[id] || null; }
  function mount(id, host) {
    const p = reg[id];
    if (!p) return { ok: false, err: 'missing', id: id };
    if (host && p.mount) p.mount(host);
    return { ok: true };
  }
  function list() { return Object.keys(reg); }
  function ensure(src) {
    const tip = src.split('/').pop().split('?')[0];
    if (document.querySelector('script[src*="' + tip + '"]')) return;
    const s = document.createElement('script'); s.src = src; s.async = false; document.head.appendChild(s);
  }
  function loadWave(urls) { (urls || []).forEach(ensure); }
  function loadEarth() {
    loadWave([
      '/static/js/redox/earth-amalgam.js?v=2', '/static/js/redox/membrane-earth.js?v=2',
      '/static/js/redox/pi-senses-globe.js?v=2', '/static/js/redox/mercator-globe.js?v=2',
      '/static/js/redox/hubble-nadir.js?v=2', '/static/js/redox/atlas-geodesic.js?v=2',
      '/static/js/redox/gaia-athome.js?v=2', '/static/js/redox/minimap-compass.js?v=2'
    ]);
  }
  function loadDesk() {
    loadWave([
      '/static/js/redox/ide-tri.js?v=2', '/static/js/redox/desks-eyes.js?v=2',
      '/static/js/redox/mesh-crosstalk-ide.js?v=2',
      '/static/js/redox/litho-data.js?v=1', '/static/js/redox/litho-table.js?v=1',
      '/static/js/redox/litho-rhythm.js?v=1', '/static/js/redox/litho-desk.js?v=2'
    ]);
  }

  function absorb() {
    const map = [
      ['globe-live-feeds', 'GaiaGlobeLiveFeeds'], ['chiasm-core', 'GaiaChiasmCore'],
      ['senses-views', 'GaiaSensesViews'], ['rr-cube', 'GaiaRrCube'], ['desk-p-np', 'GaiaDeskPNP'],
      ['campfire', 'GaiaCampfire'], ['biomegate-heart', 'GaiaBiomeHeart'], ['nest-unify', 'GaiaNestUnify'],
      ['ide-tri', 'GaiaIdeTri'], ['desks-eyes', 'GaiaDesksEyes'], ['mesh-crosstalk', 'GaiaMeshCrosstalk'],
      ['litho-data', 'GaiaLithoData'], ['litho-table', 'GaiaLithoTable'],
      ['litho-desk', 'GaiaLithoDesk'], ['litho-rhythm', 'GaiaLithoRhythm'],
      ['earth-amalgam', 'GaiaEarthAmalgam'], ['membrane-earth', 'GaiaMembraneEarth'],
      ['pi-senses', 'GaiaPiSenses'], ['mercator-globe', 'GaiaMercGlobe'],
      ['hubble-nadir', 'GaiaHubbleNadir'], ['atlas-geodesic', 'GaiaAtlasGeodesic'],
      ['at-home', 'GaiaAtHome'], ['minimap', 'GaiaMinimap']
    ];
    map.forEach(function (row) {
      const api = window[row[1]];
      if (api && !reg[row[0]]) {
        api.legacyGlobal = api.legacyGlobal || row[1];
        register(row[0], api);
      }
    });
  }

  window.GaiaAmalgam = { v: 3, register: register, get: get, mount: mount, list: list, ensure: ensure, loadWave: loadWave, loadEarth: loadEarth, loadDesk: loadDesk, absorb: absorb };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', absorb);
  else setTimeout(absorb, 0);
})();
