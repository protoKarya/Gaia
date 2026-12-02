// redox/amalgam-bus.js — unify window.Gaia* petals → one register (protein · <100L)
(function () {
  if (window.GaiaAmalgam && window.GaiaAmalgam.v >= 8) return;
  const reg = Object.create(null);
  let totality = false;
  function register(id, api) {
    if (!id || !api) return { ok: false, err: 'bad' };
    if (reg[id]) {
      if (api.rna || api.emit) { Object.assign(reg[id], api); return { ok: true, id: id, upgraded: true }; }
      return { ok: false, err: 'dup', id: id };
    }
    reg[id] = api;
    if (api.legacyGlobal && !window[api.legacyGlobal] && !totality) window[api.legacyGlobal] = api;
    return { ok: true, id: id };
  }
  function cutover(mode) {
    totality = mode === 'hard'; document.documentElement.dataset.amalgam = mode || 'meitou';
    document.documentElement.dataset.totality = totality ? 'hard' : 'dual';
    return { ok: true, mode: mode || 'meitou', totality: totality };
  }
  function get(id) { return reg[id] || null; }
  function list() { return Object.keys(reg); }
  function mount(id, host) {
    const p = reg[id]; if (!p) return { ok: false, err: 'missing', id: id };
    if (host && p.mount) p.mount(host); return { ok: true };
  }
  function ensure(src) {
    const tip = src.split('/').pop().split('?')[0];
    if (document.querySelector('script[src*="' + tip + '"]')) return;
    const s = document.createElement('script'); s.src = src; s.async = false; document.head.appendChild(s);
  }
  function loadWave(urls) { (urls || []).forEach(ensure); }
  function R(n, v) { return '/static/js/redox/' + n + '.js?v=' + (v || 2); }
  function loadEarth() {
    loadWave([R('earth-amalgam'), R('membrane-earth'), R('pi-senses-globe'), R('mercator-globe'), R('hubble-nadir'), R('atlas-geodesic'), R('gaia-athome'), R('minimap-compass')]);
  }
  function loadDesk() {
    loadWave([R('ide-tri'), R('desks-eyes'), R('mesh-crosstalk-ide'), R('litho-data', 1), R('litho-table', 1), R('litho-rhythm', 1), R('litho-desk')]);
  }
  function loadGut() {
    loadWave([R('vine-gossip-deck'), R('signal-atomic'), R('ectoderm-skin'), R('ectoderm-lightbox'), R('tube-renvois'), R('rain-surface'), R('guidestone-spectrum'), R('anderson-rebalance')]);
  }
  function loadBody() {
    loadWave([R('mobile-anchor'), R('mic-petaltongue-chipmunk'), R('io-bus')]);
  }
  function loadWood() {
    loadWave([
      R('campfire-skin', 1), R('campfire-stories', 4), R('senses-shell'), R('desk-p-np', 1), R('nest-unify', 1),
      R('peace-trefoil'), R('selective-perm'), R('pi-windows'), R('aperture-pair'), R('aperture-shannon'),
      R('desk-book', 1), R('desk-knn'), R('kevin-desk'), R('kenshi-desk'), R('hud-head', 1),
      R('epitope-sort', 1), R('footprint-live'), R('gis-vcad'), R('hibiscus'), R('history-atlas'),
      R('layers-data', 1), R('nestgate-corona'), R('planet-water'), R('read-type', 1), R('reagent-mise'),
      R('reedit'), R('street-town'), R('tetra-knn', 1), R('tube-feet'), R('core-wheel'),
      R('bench-cicd', 1), R('cad-osint', 1)
    ]);
  }
  function loadEmitted() {
    const E = function (n) { return '/static/js/redox/emitted/' + n + '.js?v=2'; };
    'nest-unify,ide-tri,litho-data,io-bus,mobile-anchor,mic-petaltongue,vine-gossip,signal-atomic,globe-live-feeds,chiasm-core,earth-amalgam,membrane-earth,layers-data,desk-p-np,desks-eyes,mesh-crosstalk,rain-surface,selective-perm,pi-windows,campfire'
      .split(',').forEach(function (n) { ensure(E(n)); });
  }
  function absorb() {
    const map = [
      ['globe-live-feeds', 'GaiaGlobeLiveFeeds'], ['chiasm-core', 'GaiaChiasmCore'], ['senses-views', 'GaiaSensesViews'],
      ['rr-cube', 'GaiaRrCube'], ['desk-p-np', 'GaiaDeskPNP'], ['campfire', 'GaiaCampfire'], ['campfire-skin', 'GaiaCampfireSkin'],
      ['biomegate-heart', 'GaiaBiomeHeart'], ['outer-heart', 'GaiaOuterHeart'], ['nest-unify', 'GaiaNestUnify'], ['ide-tri', 'GaiaIdeTri'],
      ['desks-eyes', 'GaiaDesksEyes'], ['mesh-crosstalk', 'GaiaMeshCrosstalk'], ['litho-data', 'GaiaLithoData'],
      ['litho-table', 'GaiaLithoTable'], ['litho-desk', 'GaiaLithoDesk'], ['litho-rhythm', 'GaiaLithoRhythm'],
      ['earth-amalgam', 'GaiaEarthAmalgam'], ['membrane-earth', 'GaiaMembraneEarth'], ['pi-senses', 'GaiaPiSenses'],
      ['mercator-globe', 'GaiaMercGlobe'], ['hubble-nadir', 'GaiaHubbleNadir'], ['atlas-geodesic', 'GaiaAtlasGeodesic'],
      ['at-home', 'GaiaAtHome'], ['minimap', 'GaiaMinimap'], ['vine-gossip', 'GaiaVineGossipDeck'],
      ['signal-atomic', 'GaiaSignalAtomic'], ['ectoderm-skin', 'GaiaEctodermSkin'], ['ectoderm-lightbox', 'GaiaEctodermLightbox'],
      ['tube-renvois', 'GaiaTubeRenvois'], ['rain-surface', 'GaiaRainSurface'], ['guidestone-spectrum', 'GaiaSpectrum'],
      ['anderson-rebalance', 'GaiaAndersonRebalance'], ['mobile-anchor', 'GaiaMobileAnchor'],
      ['mic-petaltongue', 'GaiaPetalMic'], ['io-bus', 'GaiaIO'], ['peace-trefoil', 'GaiaPeaceKnot'],
      ['selective-perm', 'GaiaPerm'], ['pi-windows', 'GaiaPiWindows'], ['aperture-pair', 'GaiaAperturePair'],
      ['aperture-shannon', 'GaiaAperture'], ['desk-book', 'GaiaDeskBook'], ['desk-knn', 'GaiaDeskKnn'],
      ['kevin-desk', 'GaiaKevinDesk'], ['kenshi-desk', 'GaiaKenshiDesk'], ['hud-head', 'GaiaHudHead'],
      ['epitope-sort', 'GaiaEpitope'], ['footprint-live', 'GaiaFootLive'], ['gis-vcad', 'GaiaVcad'],
      ['hibiscus', 'GaiaHibiscus'], ['history-atlas', 'GaiaHistory'], ['layers-data', 'GaiaRedoxLayers'],
      ['nestgate-corona', 'GaiaNestGateCorona'], ['planet-water', 'GaiaPlanetWater'], ['read-type', 'GaiaReadType'],
      ['reagent-mise', 'GaiaReagents'], ['reedit', 'GaiaReedit'], ['street-town', 'GaiaStreet'],
      ['tetra-knn', 'GaiaTetraKnn'], ['tube-feet', 'GaiaTubeFeet'], ['core-wheel', 'GaiaCoreWheel'],
      ['bench-cicd', 'GaiaBenchCI'], ['cad-osint', 'GaiaCadOsint']
    ];
    map.forEach(function (row) {
      const api = window[row[1]];
      if (api && !reg[row[0]]) { api.legacyGlobal = api.legacyGlobal || row[1]; register(row[0], api); }
    });
  }
  window.GaiaAmalgam = {
    v: 8, register: register, get: get, mount: mount, list: list, ensure: ensure, loadWave: loadWave,
    loadEarth: loadEarth, loadDesk: loadDesk, loadGut: loadGut, loadBody: loadBody, loadWood: loadWood,
    loadEmitted: loadEmitted, cutover: cutover, absorb: absorb
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', absorb);
  else setTimeout(absorb, 0);
})();
