// redox/amalgam-bus.js — unify window.Gaia* petals → one register (protein · <100L)
(function () {
  if (window.GaiaAmalgam && window.GaiaAmalgam.v >= 11) return;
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
  function bridgeHard() {
    Object.keys(reg).forEach(function (id) {
      const g = reg[id] && reg[id].legacyGlobal; if (!g) return;
      try { try { delete window[g]; } catch (_) {}
        Object.defineProperty(window, g, { configurable: true, enumerable: false,
          get: function () { return reg[id]; }, set: function (v) { reg[id] = v; if (v) v.legacyGlobal = g; } });
      } catch (_) {}
    });
  }
  function cutover(mode) {
    totality = mode === 'hard'; document.documentElement.dataset.amalgam = mode || 'meitou';
    document.documentElement.dataset.totality = totality ? 'hard' : 'dual';
    if (totality) bridgeHard();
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
  function loadBody() { loadWave([R('mobile-anchor'), R('mic-petaltongue-chipmunk'), R('io-bus')]); }
  function loadWood() {
    'campfire-skin:1,campfire-stories:4,senses-shell,desk-p-np:1,nest-unify:1,peace-trefoil,selective-perm,pi-windows,aperture-pair,aperture-shannon,desk-book:1,desk-knn,kevin-desk,kenshi-desk,hud-head:1,epitope-sort:1,footprint-live,gis-vcad,hibiscus,history-atlas,layers-data:1,nestgate-corona,planet-water,read-type:1,reagent-mise,reedit,street-town,tetra-knn:1,tube-feet,core-wheel,bench-cicd:1,cad-osint:1'
      .split(',').forEach(function (x) { const p = x.split(':'); ensure(R(p[0], p[1] ? +p[1] : 2)); });
  }
  function loadEmitted() {
    // Prefer RNA protein: one index loads every emitted petal (EMIT-manifest twin).
    ensure('/static/js/redox/emitted/_all.js?v=5');
  }
  function absorb() {
    'globe-live-feeds:GaiaGlobeLiveFeeds,chiasm-core:GaiaChiasmCore,senses-views:GaiaSensesViews,rr-cube:GaiaRrCube,desk-p-np:GaiaDeskPNP,campfire:GaiaCampfire,campfire-skin:GaiaCampfireSkin,biomegate-heart:GaiaBiomeHeart,outer-heart:GaiaOuterHeart,neutrino-mesh-pass:GaiaNeutrinoPass,catch-release-drop:GaiaCatchRelease,nest-unify:GaiaNestUnify,ide-tri:GaiaIdeTri,desks-eyes:GaiaDesksEyes,mesh-crosstalk:GaiaMeshCrosstalk,litho-data:GaiaLithoData,litho-table:GaiaLithoTable,litho-desk:GaiaLithoDesk,litho-rhythm:GaiaLithoRhythm,earth-amalgam:GaiaEarthAmalgam,membrane-earth:GaiaMembraneEarth,pi-senses:GaiaPiSenses,mercator-globe:GaiaMercGlobe,hubble-nadir:GaiaHubbleNadir,atlas-geodesic:GaiaAtlasGeodesic,at-home:GaiaAtHome,minimap:GaiaMinimap,vine-gossip:GaiaVineGossipDeck,signal-atomic:GaiaSignalAtomic,ectoderm-skin:GaiaEctodermSkin,ectoderm-lightbox:GaiaEctodermLightbox,tube-renvois:GaiaTubeRenvois,rain-surface:GaiaRainSurface,guidestone-spectrum:GaiaSpectrum,anderson-rebalance:GaiaAndersonRebalance,mobile-anchor:GaiaMobileAnchor,mic-petaltongue:GaiaPetalMic,io-bus:GaiaIO,peace-trefoil:GaiaPeaceKnot,selective-perm:GaiaPerm,pi-windows:GaiaPiWindows,aperture-pair:GaiaAperturePair,aperture-shannon:GaiaAperture,desk-book:GaiaDeskBook,desk-knn:GaiaDeskKnn,kevin-desk:GaiaKevinDesk,kenshi-desk:GaiaKenshiDesk,hud-head:GaiaHudHead,epitope-sort:GaiaEpitope,footprint-live:GaiaFootLive,gis-vcad:GaiaVcad,hibiscus:GaiaHibiscus,history-atlas:GaiaHistory,layers-data:GaiaRedoxLayers,nestgate-corona:GaiaNestGateCorona,planet-water:GaiaPlanetWater,read-type:GaiaReadType,reagent-mise:GaiaReagents,reedit:GaiaReedit,street-town:GaiaStreet,tetra-knn:GaiaTetraKnn,tube-feet:GaiaTubeFeet,core-wheel:GaiaCoreWheel,bench-cicd:GaiaBenchCI,cad-osint:GaiaCadOsint'
      .split(',').forEach(function (pair) {
        const p = pair.split(':'), api = window[p[1]];
        if (api && !reg[p[0]]) { api.legacyGlobal = api.legacyGlobal || p[1]; register(p[0], api); }
      });
  }
  window.GaiaAmalgam = {
    v: 11, register: register, get: get, mount: mount, list: list, ensure: ensure, loadWave: loadWave,
    loadEarth: loadEarth, loadDesk: loadDesk, loadGut: loadGut, loadBody: loadBody, loadWood: loadWood,
    loadEmitted: loadEmitted, cutover: cutover, absorb: absorb
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', absorb);
  else setTimeout(absorb, 0);
})();
