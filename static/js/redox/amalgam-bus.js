// redox/amalgam-bus.js — MEITOU protein bus · hand JS fossilized · emitted-only waves (v12 · <100L)
(function () {
  if (window.GaiaAmalgam && window.GaiaAmalgam.v >= 12) return;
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
    document.documentElement.dataset.protein = 'emitted';
    if (totality) bridgeHard();
    return { ok: true, mode: mode || 'meitou', totality: totality, protein: 'emitted' };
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
  // Emitted RNA protein only — hand redox JS moved to data/fossils/static_js/redox/
  function E(n, v) { return '/static/js/redox/emitted/' + n + '.js?v=' + (v || 6); }
  function loadEarth() {
    loadWave([E('earth-amalgam'), E('membrane-earth'), E('pi-senses'), E('mercator-globe'), E('hubble-nadir'), E('atlas-geodesic'), E('at-home'), E('minimap')]);
  }
  function loadDesk() {
    loadWave([E('ide-tri'), E('desks-eyes'), E('mesh-crosstalk'), E('litho-data'), E('litho-table'), E('litho-rhythm'), E('litho-desk')]);
  }
  function loadGut() {
    loadWave([E('vine-gossip'), E('signal-atomic'), E('ectoderm-skin'), E('ectoderm-lightbox'), E('tube-renvois'), E('rain-surface'), E('guidestone-spectrum'), E('anderson-rebalance')]);
  }
  function loadBody() { loadWave([E('mobile-anchor'), E('mic-petaltongue'), E('io-bus')]); }
  function loadWood() {
    'campfire-skin,campfire,senses-views,desk-p-np,nest-unify,peace-trefoil,selective-perm,pi-windows,aperture-pair,aperture-shannon,desk-book,desk-knn,kevin-desk,kenshi-desk,hud-head,epitope-sort,footprint-live,gis-vcad,hibiscus,history-atlas,layers-data,nestgate-corona,planet-water,read-type,reagent-mise,reedit,street-town,tetra-knn,tube-feet,core-wheel,bench-cicd,cad-osint,outer-heart,neutrino-mesh-pass,catch-release-drop,biomegate-heart,chiasm-core,rr-cube,globe-live-feeds'
      .split(',').forEach(function (n) { ensure(E(n)); });
  }
  function loadEmitted() { ensure('/static/js/redox/emitted/_all.js?v=6'); }
  function absorb() {
    'globe-live-feeds:GaiaGlobeLiveFeeds,chiasm-core:GaiaChiasmCore,senses-views:GaiaSensesViews,rr-cube:GaiaRrCube,desk-p-np:GaiaDeskPNP,campfire:GaiaCampfire,campfire-skin:GaiaCampfireSkin,biomegate-heart:GaiaBiomeHeart,outer-heart:GaiaOuterHeart,neutrino-mesh-pass:GaiaNeutrinoPass,catch-release-drop:GaiaCatchRelease,nest-unify:GaiaNestUnify,ide-tri:GaiaIdeTri,desks-eyes:GaiaDesksEyes,mesh-crosstalk:GaiaMeshCrosstalk,litho-data:GaiaLithoData,litho-table:GaiaLithoTable,litho-desk:GaiaLithoDesk,litho-rhythm:GaiaLithoRhythm,earth-amalgam:GaiaEarthAmalgam,membrane-earth:GaiaMembraneEarth,pi-senses:GaiaPiSenses,mercator-globe:GaiaMercGlobe,hubble-nadir:GaiaHubbleNadir,atlas-geodesic:GaiaAtlasGeodesic,at-home:GaiaAtHome,minimap:GaiaMinimap,vine-gossip:GaiaVineGossipDeck,signal-atomic:GaiaSignalAtomic,ectoderm-skin:GaiaEctodermSkin,ectoderm-lightbox:GaiaEctodermLightbox,tube-renvois:GaiaTubeRenvois,rain-surface:GaiaRainSurface,guidestone-spectrum:GaiaSpectrum,anderson-rebalance:GaiaAndersonRebalance,mobile-anchor:GaiaMobileAnchor,mic-petaltongue:GaiaPetalMic,io-bus:GaiaIO,peace-trefoil:GaiaPeaceKnot,selective-perm:GaiaPerm,pi-windows:GaiaPiWindows,aperture-pair:GaiaAperturePair,aperture-shannon:GaiaAperture,desk-book:GaiaDeskBook,desk-knn:GaiaDeskKnn,kevin-desk:GaiaKevinDesk,kenshi-desk:GaiaKenshiDesk,hud-head:GaiaHudHead,epitope-sort:GaiaEpitope,footprint-live:GaiaFootLive,gis-vcad:GaiaVcad,hibiscus:GaiaHibiscus,history-atlas:GaiaHistory,layers-data:GaiaRedoxLayers,nestgate-corona:GaiaNestGateCorona,planet-water:GaiaPlanetWater,read-type:GaiaReadType,reagent-mise:GaiaReagents,reedit:GaiaReedit,street-town:GaiaStreet,tetra-knn:GaiaTetraKnn,tube-feet:GaiaTubeFeet,core-wheel:GaiaCoreWheel,bench-cicd:GaiaBenchCI,cad-osint:GaiaCadOsint'
      .split(',').forEach(function (pair) {
        const p = pair.split(':'), api = window[p[1]];
        if (api && !reg[p[0]]) { api.legacyGlobal = api.legacyGlobal || p[1]; register(p[0], api); }
      });
  }
  window.GaiaAmalgam = {
    v: 12, register: register, get: get, mount: mount, list: list, ensure: ensure, loadWave: loadWave,
    loadEarth: loadEarth, loadDesk: loadDesk, loadGut: loadGut, loadBody: loadBody, loadWood: loadWood,
    loadEmitted: loadEmitted, cutover: cutover, absorb: absorb, fossil: '/data/fossils/static_js/redox/'
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', absorb);
  else setTimeout(absorb, 0);
})();
