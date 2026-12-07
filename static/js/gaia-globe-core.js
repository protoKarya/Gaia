// G = shared state for all modules. 1.000.null = max 1000 lines per file.
// WAVE 18 redox START: seed/locality/project → redox/globe-core (TS in footPrint hud-redox).
// Each module reads/writes G. The dots are π drains — section splits.
// DOGFOOD: Earth lithosphere / NODE atomic → gaia-pt-host.js (petalTongue WASM).
// This file remains the organism HUD chassis (2d). GIS Earth is NOT owned here.
window.G = {
  PI: Math.PI, TAU: Math.PI * 2, DEG: Math.PI / 180,
  cx: 0, cy: 0, R: 0, W: 0, H: 0,
  breathT: 0, face: 'outside', rotX: 0, rotY: 0,
  canvas: null, ctx: null,
  SEED: 0, IS_LOCAL: false, LOCALITY_DEPTH: 1.0, LOCALITY_TIER: 'remote',
  metalBands: [], golgiR: 0,
  drawModules: [] // registered draw functions
};
(function() {
  'use strict';
  // Pull NODE atomic WASM host for plate/quake drawModules (non-blocking)
  if (!window.GaiaPtHost) {
    var _pt = document.createElement('script');
    _pt.src = '/static/js/gaia-pt-host.js?v=56';
    _pt.async = true;
    document.head.appendChild(_pt);
  }
  if (!window.GaiaLithosphere) {
    var _li = document.createElement('script');
    _li.src = '/static/js/globe-lithosphere.js?v=71';
    _li.async = true;
    document.head.appendChild(_li);
  }
  var PI = Math.PI, TAU = PI * 2, DEG = PI / 180;

  // ═══════════════════════════════════════════════════════════
  // WAVE 18 PEEL — seed + locality live in redox/globe-core (TS→JS).
  // Sync-load peels if HTML forgot them; then drink from G / GaiaGlobeRedox.
  // ═══════════════════════════════════════════════════════════
  (function __gaiaGlobeEnsurePeels() {
    if (window.GaiaGlobeRedox && window.GaiaGlobeRedox.resolveSeed && window.__GAIA_GLOBE_PEEL1__) return;
    var base = '/static/js/redox/globe-core/';
    var files = [
      'gaia-globe-seed.js', 'gaia-globe-locality.js', 'gaia-globe-project.js', 'gaia-globe-boot.js',
      'gaia-globe-pins.js', 'gaia-globe-probes.js',
      'gaia-globe-paint-glass.js', 'gaia-globe-paint-life.js', 'gaia-globe-paint-reach.js',
      'gaia-globe-tick.js', 'gaia-globe-pointer.js', 'gaia-globe-membrane-io.js'
    ];
    function loadSync(src) {
      try {
        var xhr = new XMLHttpRequest();
        xhr.open('GET', src, false);
        xhr.send(null);
        if (xhr.status >= 200 && xhr.status < 300) {
          (0, eval)(xhr.responseText);
          return true;
        }
      } catch (e) {}
      return false;
    }
    for (var fi = 0; fi < files.length; fi++) {
      if (!loadSync(base + files[fi] + '?v=wave18')) {
        // alt path used by some HUD mounts
        loadSync('/js/redox/globe-core/' + files[fi] + '?v=wave18');
      }
    }
  })();

  var _peel = window.GaiaGlobeRedox;
  if (_peel && _peel.resolveSeed && !window.__GAIA_GLOBE_PEEL1__ && _peel.ensureG) {
    // peels loaded but boot skipped — run boot logic inline
    try {
      var _g0 = _peel.ensureG();
      var _res = _peel.resolveSeed();
      var _bag = _peel.makeRngBag(_res.seed);
      _g0.SEED = _res.seed; _g0.IS_LOCAL = _res.isLocalHost; _g0.rng = _bag.rng;
      _g0._rngRange = _bag.rngRange; _g0._rngInt = _bag.rngInt; _g0._rngPick = _bag.rngPick;
      var _loc0 = _peel.senseLocality(_res.seed, _res.isLocalHost, _res.fromUrl);
      var _d0 = _peel.computeLocalityDepth(_loc0);
      _g0.LOCALITY_DEPTH = _d0.depth; _g0.LOCALITY_TIER = _d0.tier;
      _loc0.depth = _d0.depth; _loc0.tier = _d0.tier; _loc0.isLocal = _d0.isLocal;
      window.GAIA_LOCALITY = _loc0; window.LOCALITY_DEPTH = _d0.depth; window.LOCALITY_TIER = _d0.tier;
      window.GAIA_SIBLINGS = _peel.bootLocalityChannels({ seed: _res.seed, locality: _loc0, isLocalHost: _res.isLocalHost });
      if (_peel.bindProjectToG) _peel.bindProjectToG();
      window.__GAIA_GLOBE_PEEL1__ = { seed: _res.seed, depth: _d0.depth, tier: _d0.tier, version: _peel.VERSION || 'wave18' };
    } catch (ePeel) { console.warn('[gaia-globe-core] peel boot', ePeel); }
  }
  var _peelBoot = window.__GAIA_GLOBE_PEEL1__;
  var _isLocalHost = (window.G && window.G.IS_LOCAL) || location.hostname === 'localhost' || location.hostname === '127.0.0.1';
  var SEED = (window.G && window.G.SEED) || (_peelBoot && _peelBoot.seed) || 0;
  var rng = (window.G && window.G.rng) || (_peel && _peel.makeRngBag ? _peel.makeRngBag(SEED).rng : function(){ return Math.random(); });
  function rngRange(lo, hi) {
    if (window.G && window.G._rngRange) return window.G._rngRange(lo, hi);
    return lo + rng() * (hi - lo);
  }
  function rngInt(lo, hi) { return Math.floor(rngRange(lo, hi)); }
  function rngPick(arr) { return arr[rngInt(0, arr.length)]; }

  var locality = window.GAIA_LOCALITY || { tabId: 0, seed: SEED, born: Date.now(), loadMs: 0, rtt: 0, tzOffset: 0, isLocal: _isLocalHost };
  var TAB_ID = locality.tabId || 0;
  var TAB_BORN = locality.born || Date.now();
  var TAB_LOAD_MS = locality.loadMs || 0;
  var siblingTabs = window.GAIA_SIBLINGS || {};
  var gaiaChannel = null; // peels own BroadcastChannel
  var hardwareLatency = window.GAIA_HARDWARE_LATENCY || 0;
  var urlSeed = new URLSearchParams(location.search).get('seed');
  // Early depth for orientation (peel1) — must exist before rotX/rotY blend
  var IS_LOCAL = _isLocalHost;
  var LOCALITY_DEPTH = (window.G && typeof window.G.LOCALITY_DEPTH === 'number')
    ? window.G.LOCALITY_DEPTH
    : (typeof window.LOCALITY_DEPTH === 'number' ? window.LOCALITY_DEPTH : (_peelBoot && typeof _peelBoot.depth === 'number' ? _peelBoot.depth : 1.0));
  var LOCALITY_TIER = (window.G && window.G.LOCALITY_TIER) || window.LOCALITY_TIER || (_peelBoot && _peelBoot.tier) || 'remote';

  // ═══════════════════════════════════════════════════════════
  // METALOCAL TENSE: I = IS. The viewer is always present tense.
  // WAS = what was here before I arrived.  NOW = what I'm about to see.
  // END = the asymptote I'll never reach.
  // Each viewer's seed shifts what counts as IS vs WAS vs NOW.
  // The medieval era IS now if you're standing in it.
  // ═══════════════════════════════════════════════════════════
  var VIEWER_EPOCH = Date.now();
  var TENSE_PHASE = (SEED % 1000) / 1000; // 0..1 — viewer's temporal offset

  var canvas = document.getElementById('kn-globe');
  if (!canvas) return;
  var ctx = canvas.getContext('2d');
  var W, H, cx, cy, R;

  // ═══════════════════════════════════════════════════════════
  // ORIENTATION — null is straight DOWN. Look UP at 45°/π.
  // rotX = tilt (0=equator, PI/2=north pole, -PI/2=south pole)
  // rotY = spin (longitude rotation)
  // LOCAL: always look UP at PI/4 (45°), MSU facing front
  // PUBLIC: seed-derived random face
  // ═══════════════════════════════════════════════════════════
  // Orientation blends with locality depth: closer = Kevin's view, farther = randomized
  // HYPER-LOCAL: 45° look-up, MSU facing front, slow spin
  // REMOTE: random orientation, faster spin
  // IN BETWEEN: weighted blend toward Kevin's perspective
  var localBlend = 1.0 - LOCALITY_DEPTH; // 1 = hyperlocal, 0 = remote
  var rotX = PI / 4 * localBlend + rngRange(0.1, 0.7) * LOCALITY_DEPTH;
  var rotY = -84.5 * DEG * localBlend + rngRange(-PI, PI) * LOCALITY_DEPTH;
  var autoRotate = true, rotSpeed = 0.0003 * localBlend + rngRange(0.0004, 0.0012) * LOCALITY_DEPTH;
  var face = 'outside';
  var dragging = false, dragX = 0, dragY = 0, dragRX = 0, dragRY = 0;
  var breathT = rng() * TAU; // start at random breath phase
  var baseR = 0;
  var breathAmp = rngRange(0.04, 0.08);
  var breathRate = rngRange(0.006, 0.010);
  var heartPhase = rng() * TAU; // start at random heartbeat phase

  // Map each HUD organ to a lat/lon on the globe
  // TENSE x VOXEL DISTANCE SORT — Gaia's senses of our distance from her
  // tense: 'was'(0.9),'is'(0.1),'now'(0.3),'end'(1.0) — temporal distance
  // voxel: 'touch'(0),'local'(1),'solar'(2),'zodiac'(3),'deep'(4) — spatial distance
  // distance = sqrt(tense^2 + voxel^2) — perception manifold
  // lower distance = Gaia attends MORE (brighter, larger, more detail)
  // WAVE 18 peel2 — pins/arcs/feeds from redox/globe-core/gaia-globe-pins.js
  var _pinsBag = (window.GaiaGlobeRedox && window.GaiaGlobeRedox.bootPins)
    ? window.GaiaGlobeRedox.bootPins()
    : null;
  if (!_pinsBag) {
    console.error('[gaia-globe-core] bootPins peel missing');
    return;
  }
  var TENSE_WEIGHT = { was: 0.9, is: 0.1, now: 0.3, end: 1.0 };
  var VOXEL_WEIGHT = { touch: 0, local: 0.2, solar: 0.5, zodiac: 0.8, deep: 1.0 };
  var PINS = _pinsBag.PINS;
  var ARCS = _pinsBag.ARCS;
  var ROOM_IDS = _pinsBag.ROOM_IDS;
  var ORGAN_IDS = _pinsBag.ORGAN_IDS;
  var pinById = _pinsBag.pinById;
  window.PINS = PINS;
  window.pinById = pinById;

  function project(lat, lon) {
    // Wave 18 — sync live chassis bag into G, then peel project
    if (window.G) {
      window.G.cx = cx; window.G.cy = cy; window.G.R = R;
      window.G.rotX = rotX; window.G.rotY = rotY; window.G.face = face;
      if (typeof window.G.project === 'function') return window.G.project(lat, lon);
      if (window.GaiaGlobeRedox && window.GaiaGlobeRedox.project) {
        return window.GaiaGlobeRedox.project(lat, lon, {
          cx: cx, cy: cy, R: R, rotX: rotX, rotY: rotY, face: face, DEG: DEG
        });
      }
    }
    // emergency inline (should not run once peels mount)
    var phi = lat * DEG, lam = lon * DEG;
    var cp = Math.cos(phi), sp = Math.sin(phi);
    var cl = Math.cos(lam + rotY), sl = Math.sin(lam + rotY);
    var x = cp * sl;
    var y = sp * Math.cos(rotX) - cp * cl * Math.sin(rotX);
    var z = sp * Math.sin(rotX) + cp * cl * Math.cos(rotX);
    if (face === 'inside') z = -z;
    var perspD = 2.8;
    var scale = perspD / (perspD - z * 0.7);
    return { x: cx + x * R * scale, y: cy - y * R * scale, z: z, scale: scale, visible: z > -0.2, depth: (1 + z) / 2 };
  }


  // ═══════════════════════════════════════════════════════════
  // LOCALITY DEPTH — peel1 already computed; refresh from G / window.
  // ═══════════════════════════════════════════════════════════
  var IS_LOCAL = (window.G && window.G.IS_LOCAL) || location.hostname === 'localhost' || location.hostname === '127.0.0.1';
  var LOCALITY_DEPTH = (window.G && typeof window.G.LOCALITY_DEPTH === 'number') ? window.G.LOCALITY_DEPTH : (typeof window.LOCALITY_DEPTH === 'number' ? window.LOCALITY_DEPTH : 1.0);
  var LOCALITY_TIER = (window.G && window.G.LOCALITY_TIER) || window.LOCALITY_TIER || 'remote';
  if (window.GaiaGlobeRedox && window.GaiaGlobeRedox.computeLocalityDepth && locality) {
    var _d = window.GaiaGlobeRedox.computeLocalityDepth(locality);
    LOCALITY_DEPTH = _d.depth;
    LOCALITY_TIER = _d.tier;
    IS_LOCAL = _d.isLocal;
  }
  window.LOCALITY_DEPTH = LOCALITY_DEPTH;
  window.LOCALITY_TIER = LOCALITY_TIER;
  if (window.G) { window.G.LOCALITY_DEPTH = LOCALITY_DEPTH; window.G.LOCALITY_TIER = LOCALITY_TIER; window.G.IS_LOCAL = IS_LOCAL; window.G.SEED = SEED; }
  locality.depth = LOCALITY_DEPTH;
  locality.tier = LOCALITY_TIER;


  // WAVE 18 peel — probes (membrane · ZK · golgi · era)
  var membraneProbes = [];
  var zkAnchors = [];
  var VIEWER_ERA = null;
  var VIEWER_HUE = 0;
  if (window.GaiaGlobeRedox && window.GaiaGlobeRedox.bootProbes) {
    var _probeS = {
      locality: locality,
      IS_LOCAL: IS_LOCAL,
      LOCALITY_DEPTH: LOCALITY_DEPTH,
      LOCALITY_TIER: LOCALITY_TIER,
      SEED: SEED,
      rng: rng,
      rngRange: rngRange,
      rngPick: rngPick
    };
    window.GaiaGlobeRedox.bootProbes(_probeS);
    membraneProbes = _probeS.membraneProbes || [];
    zkAnchors = _probeS.zkAnchors || [];
    VIEWER_ERA = _probeS.VIEWER_ERA;
    VIEWER_HUE = _probeS.VIEWER_HUE || 0;
    LOCALITY_DEPTH = _probeS.LOCALITY_DEPTH;
    LOCALITY_TIER = _probeS.LOCALITY_TIER;
    window.LOCALITY_DEPTH = LOCALITY_DEPTH;
    window.LOCALITY_TIER = LOCALITY_TIER;
    if (window.G) {
      window.G.LOCALITY_DEPTH = LOCALITY_DEPTH;
      window.G.LOCALITY_TIER = LOCALITY_TIER;
    }
  }

  function resize() {
    var par = canvas.parentElement;
    W = canvas.width = par.clientWidth;
    H = canvas.height = par.clientHeight;
    cx = W / 2; cy = H / 2;
    R = Math.min(W, H) * 0.38;
    // Sync to G for external modules
    G.W = W; G.H = H; G.cx = cx; G.cy = cy; G.R = R;
    G.canvas = canvas; G.ctx = ctx;
  }

  // ═══════════════════════════════════════════════════════════
  // THE GLASS: your screen = one facet of Gaia's geodesic dome.
  // The HUD is not something you look AT. It's the glass you
  // look THROUGH. The null plane. It never moves. You move.
  // Every browser window = another facet. All facets = the sphere.
  // ═══════════════════════════════════════════════════════════
  var glassAge = 0; // ticks since render started — glass fades in
  var GLASS_FADE_TICKS = 90; // ~1.5 seconds of null before seed fills

  function render() {
    if (!ctx) return;
    try { _renderInner(); } catch(e) {
      // If render crashes, log it and keep ticking — don't lock the HUD
      if (window.console) console.warn('GAIA render error (HUD still alive):', e.message || e);
    }
  }
  function _renderInner() {
    glassAge++;
    if (!ctx) return;
    // Wave 18 — paint peels drink bag; jelly fossilized wave183
    var env = {
      ctx: ctx, cx: cx, cy: cy, R: R, W: W, H: H,
      PI: PI, TAU: TAU, DEG: DEG,
      rotX: rotX, rotY: rotY, face: face,
      breathT: breathT, breathAmp: breathAmp, breathRate: breathRate, baseR: baseR,
      SEED: SEED, PINS: PINS, ARCS: ARCS, pinById: pinById,
      IS_LOCAL: IS_LOCAL, LOCALITY_DEPTH: LOCALITY_DEPTH, LOCALITY_TIER: LOCALITY_TIER,
      TENSE_WEIGHT: TENSE_WEIGHT, VOXEL_WEIGHT: VOXEL_WEIGHT,
      glassAge: glassAge, GLASS_FADE_TICKS: GLASS_FADE_TICKS,
      siblingTabs: siblingTabs, TAB_ID: TAB_ID, hardwareLatency: hardwareLatency,
      VIEWER_ERA: VIEWER_ERA, VIEWER_HUE: VIEWER_HUE, TENSE_PHASE: TENSE_PHASE,
      membraneProbes: typeof membraneProbes !== 'undefined' ? membraneProbes : [],
      zkAnchors: typeof zkAnchors !== 'undefined' ? zkAnchors : [],
      golgiDistances: typeof golgiDistances !== 'undefined' ? golgiDistances : null,
      autoRotate: autoRotate, dragging: dragging, heartPhase: heartPhase,
      gaiaTouch: typeof gaiaTouch !== 'undefined' ? gaiaTouch : null,
      followTarget: typeof followTarget !== 'undefined' ? followTarget : null,
      followSpeed: typeof followSpeed !== 'undefined' ? followSpeed : 0.08,
      blinkState: typeof blinkState !== 'undefined' ? blinkState : null,
      liveWeather: window.liveWeather, liveQuakes: window.liveQuakes,
      realWorldFeed: window.realWorldFeed, scatterBorders: window.scatterBorders
    };
    if (window.G) {
      window.G.cx = cx; window.G.cy = cy; window.G.R = R;
      window.G.rotX = rotX; window.G.rotY = rotY; window.G.face = face;
      window.G.breathT = breathT; window.G.ctx = ctx; window.G.canvas = canvas;
      window.G.PINS = PINS;
    }
    var Rdx = window.GaiaGlobeRedox || {};
    if (Rdx.paintGlass) Rdx.paintGlass(env);
    if (Rdx.paintLife) Rdx.paintLife(env);
    if (Rdx.paintReach) Rdx.paintReach(env);
    // writebacks from peels (scalars they may have advanced)
    if (typeof env.breathT === 'number') breathT = env.breathT;
    if (typeof env.heartPhase === 'number') heartPhase = env.heartPhase;
    if (typeof env.rotX === 'number') rotX = env.rotX;
    if (typeof env.rotY === 'number') rotY = env.rotY;
    if (typeof env.R === 'number') R = env.R;
    if (env.face) face = env.face;
  }

  // WAVE 18 — blink+tick peel
  var blinkState = { blinking: false, blinkT: 0, blinkInterval: 180 + rng() * 120, framesSinceBlink: 0 };
  var _rotSyncCounter = 0;
  var _rotSyncLeader = false;
  if (window.GaiaGlobeRedox && window.GaiaGlobeRedox.bindTick) {
    var _tickS = {
      PI: PI, TAU: TAU, DEG: DEG, rng: rng, canvas: canvas, ctx: ctx,
      project: project, PINS: PINS, render: render, G: window.G,
      blinkState: blinkState
    };
    function _tp(obj, key, get, set) {
      Object.defineProperty(obj, key, { get: get, set: set, configurable: true, enumerable: true });
    }
    _tp(_tickS, 'rotX', function(){ return rotX; }, function(v){ rotX = v; });
    _tp(_tickS, 'rotY', function(){ return rotY; }, function(v){ rotY = v; });
    _tp(_tickS, 'rotSpeed', function(){ return rotSpeed; }, function(v){ rotSpeed = v; });
    _tp(_tickS, 'autoRotate', function(){ return autoRotate; }, function(v){ autoRotate = v; });
    _tp(_tickS, 'dragging', function(){ return dragging; }, function(v){ dragging = v; });
    _tp(_tickS, 'breathT', function(){ return breathT; }, function(v){ breathT = v; });
    _tp(_tickS, 'breathAmp', function(){ return breathAmp; }, function(v){ breathAmp = v; });
    _tp(_tickS, 'breathRate', function(){ return breathRate; }, function(v){ breathRate = v; });
    _tp(_tickS, 'baseR', function(){ return baseR; }, function(v){ baseR = v; });
    _tp(_tickS, 'R', function(){ return R; }, function(v){ R = v; });
    _tp(_tickS, 'face', function(){ return face; }, function(v){ face = v; });
    _tp(_tickS, 'heartPhase', function(){ return heartPhase; }, function(v){ heartPhase = v; });
    _tp(_tickS, 'cx', function(){ return cx; }, function(v){ cx = v; });
    _tp(_tickS, 'cy', function(){ return cy; }, function(v){ cy = v; });
    _tp(_tickS, 'W', function(){ return W; }, function(v){ W = v; });
    _tp(_tickS, 'H', function(){ return H; }, function(v){ H = v; });
    _tp(_tickS, 'ctx', function(){ return ctx; }, function(v){ ctx = v; });
    window.GaiaGlobeRedox.bindTick(_tickS);
    var tick = _tickS.tick;
  } else {
    function tick() { requestAnimationFrame(tick); }
  }


  // WAVE 18 — pointer + membrane IO peels (JS jelly → TS/Rust)
  var gaiaTouch = { holding: false, x: 0, y: 0, startTime: 0, ripples: [], message: '' };
  var followTarget = null;
  var followSpeed = 0.08;
  var keyRipples = [];
  var keyHistory = [];
  var _ioS = {
    canvas: canvas, PI: PI, TAU: TAU, DEG: DEG,
    project: project, PINS: PINS, pinById: pinById, SEED: SEED
  };
  function _ioProp(obj, key, get, set) {
    Object.defineProperty(obj, key, { get: get, set: set, configurable: true, enumerable: true });
  }
  _ioProp(_ioS, 'dragging', function(){ return dragging; }, function(v){ dragging = v; });
  _ioProp(_ioS, 'autoRotate', function(){ return autoRotate; }, function(v){ autoRotate = v; });
  _ioProp(_ioS, 'dragX', function(){ return dragX; }, function(v){ dragX = v; });
  _ioProp(_ioS, 'dragY', function(){ return dragY; }, function(v){ dragY = v; });
  _ioProp(_ioS, 'dragRX', function(){ return dragRX; }, function(v){ dragRX = v; });
  _ioProp(_ioS, 'dragRY', function(){ return dragRY; }, function(v){ dragRY = v; });
  _ioProp(_ioS, 'rotX', function(){ return rotX; }, function(v){ rotX = v; });
  _ioProp(_ioS, 'rotY', function(){ return rotY; }, function(v){ rotY = v; });
  _ioProp(_ioS, 'R', function(){ return R; }, function(v){ R = v; });
  _ioProp(_ioS, 'W', function(){ return W; }, function(v){ W = v; });
  _ioProp(_ioS, 'H', function(){ return H; }, function(v){ H = v; });
  _ioProp(_ioS, 'cx', function(){ return cx; }, function(v){ cx = v; });
  _ioProp(_ioS, 'cy', function(){ return cy; }, function(v){ cy = v; });
  _ioProp(_ioS, 'face', function(){ return face; }, function(v){ face = v; });
  _ioProp(_ioS, 'breathT', function(){ return breathT; }, function(v){ breathT = v; });
  _ioProp(_ioS, 'gaiaTouch', function(){ return gaiaTouch; }, function(v){ gaiaTouch = v; });
  _ioProp(_ioS, 'followTarget', function(){ return followTarget; }, function(v){ followTarget = v; });
  _ioProp(_ioS, 'followSpeed', function(){ return followSpeed; }, function(v){ followSpeed = v; });
  _ioProp(_ioS, 'keyRipples', function(){ return keyRipples; }, function(v){ keyRipples = v; });
  _ioProp(_ioS, 'keyHistory', function(){ return keyHistory; }, function(v){ keyHistory = v; });
  if (window.GaiaGlobeRedox && window.GaiaGlobeRedox.bindPointer) window.GaiaGlobeRedox.bindPointer(_ioS);
  if (window.GaiaGlobeRedox && window.GaiaGlobeRedox.bindMembraneIO) window.GaiaGlobeRedox.bindMembraneIO(_ioS);

  // Boot
  resize();
  window.addEventListener('resize', resize);
  tick();
})();
