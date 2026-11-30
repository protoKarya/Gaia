/**
 * ouroboros-orthogonal-hud.js
 *
 * Unifies, compresses, and orthogonalizes the Gaia / ecoPrimals HUD inside ONE Eternal Outer Cron Ring:
 *   "TIME IS A FLAT CIRCLE — THE TOTALITY OF OUROBOROS AS A CROSS-SECTION"
 *
 * Orthogonal Axes & Unified Layers:
 *   1. · DOT (0D Impulse / Pin / Particle)  ⟂  ⊞ GRID MATRIX (2D 8×8 Layer × Cron-Octant Lattice)
 *   2. ◯ SPHERE / OUROBOROS CROSS-SECTION (r, θ Polar)  ⟂  ⊞ CONFORMAL MERCATOR MAP (λ, ln tan(π/4 + φ/2))
 *   3. ☀️→🌈→🔊 SOLAR COLOR SPECTRUM (380–700 nm Planck/Fraunhofer → 40th-Octave Web Audio Harmonics)
 *   4. ☁️ FLEET OF CLOUDS METEOROLOGY (11-Gate / 6-VPS Sovereign Mesh as a Live Synoptic Weather System:
 *        hPa Isobars, H/L Pressure Centers, WMO Wind Barbs, Jet-Stream Packet Flow, Nephology Cloud Cover)
 *   5. HUD GEOMETRIC ALIGNMENT: Locks #hud-one, #ng-hook-chain, and #hud-stage onto one crisp 1280px grid.
 */
(function (W) {
  'use strict';
  if (W.GaiaOuroborosHUD) return;

  var D = document;
  var DEG = Math.PI / 180;
  var MAX_MERC_LAT = 83.5;

  // ── 1. 8 Orthogonal Body / Atmospheric Layers (Rows i = 0..7 of Matrix) ──
  var LAYERS = [
    { idx: 0, id: 'skin',       short: 'L8 SKIN',   atm: 'Exosphere · Solar', color: '#5aad72', rFrac: 0.80 },
    { idx: 1, id: 'head',       short: 'L7 HEAD',   atm: 'Ionosphere · Eye',  color: '#ff8c6b', rFrac: 0.71 },
    { idx: 2, id: 'brain',      short: 'L6 BRAIN',  atm: 'Mesosphere · Fold', color: '#9b7ed4', rFrac: 0.62 },
    { idx: 3, id: 'heart',      short: 'L5 HEART',  atm: 'Jet Stream · Band', color: '#e056fd', rFrac: 0.53 },
    { idx: 4, id: 'guts',       short: 'L4 GUTS',   atm: 'Troposphere · Mix', color: '#ffd93d', rFrac: 0.44 },
    { idx: 5, id: 'metabolism', short: 'L3 METAB',  atm: 'Boundary · Cron',   color: '#f0883e', rFrac: 0.35 },
    { idx: 6, id: 'muscle',     short: 'L2 MUSCLE', atm: 'Crust · 17-APU',    color: '#d45b5b', rFrac: 0.26 },
    { idx: 7, id: 'ground',     short: 'L1 GROUND', atm: 'Core · Null 0.00',  color: '#58a6ff', rFrac: 0.16 }
  ];

  // ── 2. 8 Orthogonal Cron / Synodic Octants (Cols j = 0..7 of Matrix, 45° each around Ouroboros) ──
  var OCTANTS = [
    { idx: 0, code: '00h·N',  deg: -180, label: '00:00 · North Clasp' },
    { idx: 1, code: '03h·NE', deg: -135, label: '03:00 · West Cloud' },
    { idx: 2, code: '06h·E',  deg: -90,  label: '06:00 · Home Michigan' },
    { idx: 3, code: '09h·SE', deg: -45,  label: '09:00 · Atlantic Jet' },
    { idx: 4, code: '12h·S',  deg: 0,    label: '12:00 · Greenwich / IE' },
    { idx: 5, code: '15h·SW', deg: 45,   label: '15:00 · Alexandria' },
    { idx: 6, code: '18h·W',  deg: 90,   label: '18:00 · East Dusk' },
    { idx: 7, code: '21h·NW', deg: 135,  label: '21:00 · Pacific Rim' }
  ];

  // ── 3. Eternal Outer Cron Harmonics (Ouroboros 7 Concentric Rings) ──
  var CRON_RINGS = [
    { idx: 0, code: 'R0', periodSec: 1,       label: '1s lub-DUB',      color: '#e056fd' },
    { idx: 1, code: 'R1', periodSec: 4,       label: '4s breath',       color: '#f778ba' },
    { idx: 2, code: 'R2', periodSec: 60,      label: '60s squirrel',    color: '#5aad72' },
    { idx: 3, code: 'R3', periodSec: 360,     label: '6m scan',         color: '#ffd93d' },
    { idx: 4, code: 'R4', periodSec: 1800,    label: '30m thymus',      color: '#f0883e' },
    { idx: 5, code: 'R5', periodSec: 3600,    label: '1h braid',        color: '#9b7ed4' },
    { idx: 6, code: 'R6', periodSec: 86164.1, label: '23h56m sidereal', color: '#58a6ff' }
  ];

  // ── 4. 12-Band Solar Visible Spectrum (380–700 nm → 40th-Octave Audio Pitch f = (c/λ)/2^40) ──
  var SOLAR_BANDS = [
    { nm: 700, name: 'Red · Hα',        note: 'G4',  hz: 389.6, hex: '#ef4444', irrad: 0.74 },
    { nm: 660, name: 'Crimson',         note: 'G#4', hz: 413.2, hex: '#f97316', irrad: 0.82 },
    { nm: 625, name: 'Orange',          note: 'A4',  hz: 436.3, hex: '#fb923c', irrad: 0.89 },
    { nm: 590, name: 'Sodium D · Gold', note: 'Bb4', hz: 462.2, hex: '#facc15', irrad: 0.96 },
    { nm: 565, name: 'Solar Peak Y-G',  note: 'B4',  hz: 482.7, hex: '#a3e635', irrad: 1.00 },
    { nm: 535, name: 'Green · Mg b',    note: 'C5',  hz: 509.7, hex: '#4ade80', irrad: 0.99 },
    { nm: 505, name: 'Solar Max Cyan',  note: 'C#5', hz: 540.0, hex: '#2dd4bf', irrad: 0.98 },
    { nm: 486, name: 'Sky · Hβ',        note: 'D5',  hz: 561.1, hex: '#38bdf8', irrad: 0.95 },
    { nm: 460, name: 'Cobalt Blue',     note: 'D#5', hz: 592.8, hex: '#60a5fa', irrad: 0.90 },
    { nm: 435, name: 'Indigo · Hg/G',   note: 'E5',  hz: 626.9, hex: '#818cf8', irrad: 0.82 },
    { nm: 410, name: 'Violet · Hδ',     note: 'F5',  hz: 665.1, hex: '#a78bfa', irrad: 0.72 },
    { nm: 393, name: 'UV-Edge · Ca K',  note: 'F#5', hz: 693.9, hex: '#c084fc', irrad: 0.62 }
  ];

  // ── 5. Sovereign Fleet of Clouds (11 Mesh Gates / Synoptic Weather Stations) ──
  var FLEET_CLOUDS = [
    { id: 'northGate',     name: 'northGate · Lansing',    role: 'Primary Core · Home',    lat: 42.733, lon: -84.555, row: 7, col: 2, baseHpa: 1018.4, windDeg: 245, windKt: 18, cloudPct: 28, tempC: 11.4, hook: '??', organ: 'signal' },
    { id: 'southGate',     name: 'southGate · Detroit',    role: 'Wayne Mirror · Chiasm',  lat: 42.331, lon: -83.046, row: 1, col: 2, baseHpa: 1016.2, windDeg: 235, windKt: 22, cloudPct: 36, tempC: 12.1, hook: '?',  organ: 'windows' },
    { id: 'picturedRocks', name: 'chipmunk · Upper MI',    role: 'Big Band · Sorter',      lat: 46.560, lon: -86.350, row: 0, col: 2, baseHpa: 1008.6, windDeg: 295, windKt: 32, cloudPct: 64, tempC: 6.8,  hook: '???',organ: 'chipmunk' },
    { id: 'yellowstone',   name: 'wetSpring · West',       role: 'HotSpring · Plume',      lat: 44.460, lon: -110.83, row: 2, col: 1, baseHpa: 1004.2, windDeg: 265, windKt: 28, cloudPct: 72, tempC: 4.2,  hook: '?',  organ: 'neurons' },
    { id: 'menloCloud',    name: 'pacific · Far West',     role: 'Pacific Edge Relay',     lat: 37.453, lon: -122.18, row: 6, col: 1, baseHpa: 1021.0, windDeg: 310, windKt: 15, cloudPct: 18, tempC: 16.5, hook: '??', organ: 'dock' },
    { id: 'eastCloud',     name: 'golgiBody · OVH VA',     role: 'Public periplasm · VA',  lat: 38.748, lon: -77.675, row: 3, col: 3, baseHpa: 1014.8, windDeg: 255, windKt: 38, cloudPct: 45, tempC: 14.2, hook: 'O',  organ: 'hotp' },
    { id: 'skellig',       name: 'skellig · Sun Edge',     role: 'Atlantic Prism Rock',    lat: 51.771, lon: -10.540, row: 5, col: 4, baseHpa: 999.5,  windDeg: 260, windKt: 48, cloudPct: 84, tempC: 10.9, hook: '?',  organ: 'ghost' },
    { id: 'dublin',        name: 'farWitness · Dublin',    role: 'EU Sovereign Witness',   lat: 53.350, lon: -6.260,  row: 6, col: 4, baseHpa: 1002.8, windDeg: 250, windKt: 35, cloudPct: 68, tempC: 11.3, hook: '??', organ: 'dock' },
    { id: 'alexandria',    name: 'library · Alexandria',   role: 'Backscatter · APU',      lat: 31.200, lon: 29.918,  row: 4, col: 5, baseHpa: 1022.6, windDeg: 330, windKt: 14, cloudPct: 12, tempC: 23.4, hook: '???',organ: 'reedit' },
    { id: 'tokyo',         name: 'golgiBodyVultr · Tokyo', role: 'Public periplasm · NRT', lat: 35.676, lon: 139.650, row: 5, col: 7, baseHpa: 1015.4, windDeg: 75,  windKt: 24, cloudPct: 42, tempC: 17.8, hook: 'O',  organ: 'crons' },
    { id: 'sydney',        name: 'golgiSydney · DO syd1', role: 'Public periplasm · SYD', lat: -33.8688, lon: 151.2093, row: 4, col: 7, baseHpa: 1016.0, windDeg: 200, windKt: 18, cloudPct: 40, tempC: 18.0, hook: 'O',  organ: 'south' },
    { id: 'golgiHetzner',  name: 'golgi · Falkenstein',    role: 'Public periplasm · FSN', lat: 50.476, lon: 12.370,  row: 4, col: 4, baseHpa: 1012.0, windDeg: 240, windKt: 20, cloudPct: 50, tempC: 8.4,  hook: 'O',  organ: 'relay' },
    { id: 'nullAnchor',    name: 'nullPlumb · equator under crust', role: 'plumb from surface null to equator', lat: 0.000,  lon: -84.543, row: 7, col: 0, baseHpa: 1011.0, windDeg: 90,  windKt: 12, cloudPct: 54, tempC: 26.8, hook: 'O',  organ: 'klein' },
    { id: 'surfaceNull',   name: 'SURFACE NULL · 42.6890°N 84.5431°W', role: 'crust null · 4422 Southgate', lat: 42.6890, lon: -84.5431, row: 7, col: 2, baseHpa: 1018.0, windDeg: 245, windKt: 10, cloudPct: 30, tempC: 11.0, hook: 'O',  organ: 'null' }
  ];

  // Jet-Stream / Encrypted WireGuard Corridors across the Fleet
  var JET_CORRIDORS = [
    ['menloCloud', 'yellowstone'],
    ['yellowstone', 'picturedRocks'],
    ['picturedRocks', 'northGate'],
    ['northGate', 'southGate'],
    ['southGate', 'eastCloud'],
    ['eastCloud', 'skellig'],
    ['skellig', 'dublin'],
    ['dublin', 'alexandria'],
    ['alexandria', 'tokyo'],
    ['eastCloud', 'golgiHetzner'],
    ['golgiHetzner', 'tokyo'],
    ['tokyo', 'eastCloud'],
    ['tokyo', 'sydney'],
    ['northGate', 'nullAnchor']
  ];

  var state = {
    mode: 'dual',          // globe + map + orrery in one space · 'dual' | 'ouroboros' | 'mercator' | 'matrix'
    showCron: true,
    showMeteo: true,
    showSpectrum: true,
    showBeacons: true,
    soundArmed: false,
    droneActive: false,
    liveWeatherSynced: false,
    selectedIdx: 0,        // index into FLEET_CLOUDS (0 = northGate · Lansing)
    activeBeacon: null,    // selected Reality / OSINT Geo-Beacon (overrides active target for Google Earth & ///3words)
    beacons: [],
    osintStats: { total_nodes: 12817, total_edges: 113552 },
    hoverCell: null,       // { row, col }
    mercZoom: 1.0,
    mercCenterLon: 20,     // GIS/GPS HUD · VA–FSN–Tokyo public triangle
    mercCenterY: 0.44,
    skyBodies: [],
    gisPins: [],
    draggingMerc: false,
    dragStart: null,
    earth: null,
    pins: [],
    animPhase: 0,
    audioCtx: null,
    droneNodes: null
  };

  // ── 5B. Sovereign Inner 3-Words GIS (///word.word.word) & Reality / OSINT Geo-Beacons ──
  var TRI_WORDS_64_A = [
    'tuebor','primal','gaia','klein','north','east','south','graft','iron','spore','diamond','aurora',
    'polaris','luna','apollo','meridian','plumb','ouroboros','helix','synapse','chiasm','thymus','cortex','hearth',
    'cedar','pine','birch','maple','oak','willow','moss','lichen','fern','sweetgrass','reed','lotus',
    'quartz','granite','basalt','amber','copper','cobalt','silver','gold','obsidian','flint','jade','coral',
    'falcon','heron','chipmunk','otter','wolf','bear','salmon','raven','owl','lynx','bison','crane',
    'thunder','frost','tide','surge'
  ];
  var TRI_WORDS_64_B = [
    'northgate','eastgate','graphene','tideglass','anderson','hotspring','wetspring','loamspine','rhizocrypt','barracuda','songbird','skunkbat',
    'swarmvine','toadstool','coralreef','nestgate','squirrel','bingocube','dromedary','kenshi','addrc','wells','capitol','courthouse',
    'canfield','townsend','mcnichols','southfield','pontiac','warren','annarbor','holland','lansing','detroit','wayne','ingham',
    'huron','michigan','superior','erie','ontario','mackinac','grand','redcedar','saginaw','auSable','manistee','tahquamenon',
    'skellig','dublin','alexandria','olympus','yellowstone','sandia','ithaca','tokyo','atlantic','pacific','arctic','antarctic',
    'zenith','nadir','equator','solstice'
  ];
  // 512-word sovereign vocabulary (64 × 8) => 512^3 = 134,217,728 bijective global cells + exact canonical beacons!
  var TRI_SYL = ['', 'gate', 'stone', 'brook', 'ridge', 'field', 'crest', 'harbor'];
  function word512(idx) {
    idx = ((idx % 512) + 512) % 512;
    var base = (idx < 256 ? TRI_WORDS_64_A[idx % 64] : TRI_WORDS_64_B[idx % 64]).toLowerCase();
    var suf = TRI_SYL[Math.floor(idx / 64)];
    return suf && base.indexOf(suf) < 0 ? (base + suf) : base;
  }
  var WORD512_MAP = {};
  for (var wi = 0; wi < 512; wi++) WORD512_MAP[word512(wi)] = wi;

  // Canonical Reality, π-Body, Science & OSINT Geo-Beacons (locked to sub-meter WGS84 coordinates)
  var DEFAULT_BEACONS = [
    { id: 'pi-northgate',   kind: 'pi',      tri: '///tuebor.northgate.hearth',   label: 'SURFACE NULL · 42.6890°N 84.5431°W',    lat: 42.6890, lon: -84.5431, note: 'crust null · 4422 Southgate Ave · Gaia null is the molten core' },
    { id: 'pi-graphene',    kind: 'pi',      tri: '///diamond.graphene.lens',     label: 'grapheneGate · Pixel 8a (π[50] .9.217)',lat: 42.7318, lon: -84.5548, note: 'First Mobile Peripheral · GrapheneOS · Tensor G3 · 37 sensors' },
    { id: 'pi-eastgate',    kind: 'pi',      tri: '///cortex.eastgate.brain',     label: 'eastGate · π[49] (192.168.4.248)',     lat: 42.7327, lon: -84.5551, note: 'House 1 Brain · Forgejo · dromedary · 64GB' },
    { id: 'sci-addrc',      kind: 'science', tri: '///tideglass.addrc.msu',       label: 'MSU ADDRC · Pharmacology (Gonzales)',  lat: 42.7226, lon: -84.4748, note: 'tideGlass GPS Cell 2026 rebuild · 220 Rust tests · NF1' },
    { id: 'sci-wells',      kind: 'science', tri: '///anderson.wells.msu',        label: 'Wells Hall MSU · Anderson-QS',         lat: 42.7313, lon: -84.4833, note: 'Immunological Anderson localization · 359/359 checks' },
    { id: 'sci-capitol',    kind: 'science', tri: '///tuebor.capitol.shield',     label: 'Michigan State Capitol · TUEBOR',      lat: 42.7335, lon: -84.5553, note: 'I Will Defend · Public Record Anchor' },
    { id: 'osint-dykema',   kind: 'osint',   tri: '///osint.townsend.dykema',     label: 'OSINT: 201 Townsend St, Lansing',      lat: 42.7335, lon: -84.5553, note: 'Dykema Gossett PLLC · 464 graph edges (Wave 233)' },
    { id: 'osint-canfield', kind: 'osint',   tri: '///osint.canfield.witness',    label: 'OSINT: 10101 E. Canfield, Detroit',    lat: 42.3903, lon: -82.9829, note: 'Detroit Cash-for-Kids 2 primary evidence location' },
    { id: 'osint-mcnichols',kind: 'osint',   tri: '///osint.mcnichols.record',    label: 'OSINT: 13560 E. McNichols, Detroit',   lat: 42.4188, lon: -82.9860, note: 'Investigation entity address · Detroit corridor' },
    { id: 'osint-southfld', kind: 'osint',   tri: '///osint.townesquare.link',    label: 'OSINT: One Towne Square, Southfield',  lat: 42.4734, lon: -83.2130, note: 'Southfield legal/entity cluster (16500 North Park / 9 Mile)' },
    { id: 'osint-pontiac',  kind: 'osint',   tri: '///osint.saginaw.pontiac',     label: 'OSINT: 91 N Saginaw St, Pontiac',      lat: 42.6389, lon: -83.2910, note: 'Oakland County corridor node' },
    { id: 'osint-annarbor', kind: 'osint',   tri: '///osint.state.annarbor',      label: 'OSINT: 2723 S State St, Ann Arbor',    lat: 42.2508, lon: -83.7407, note: 'Ann Arbor office node in investigation-gis.json' }
  ];
  state.beacons = DEFAULT_BEACONS.slice();

  function feistel27(n, inv) {
    // 4-round reversible 27-bit Feistel network (L=13 bits, R=14 bits) so adjacent coordinates get distinct 3-word names!
    var L = (n >> 14) & 0x1fff, R = n & 0x3fff;
    var keys = [0x2b99, 0x1d53, 0x37a1, 0x0f8d];
    for (var i = 0; i < 4; i++) {
      var k = keys[inv ? (3 - i) : i];
      if (!inv) {
        var F = (((R * 0x1b3d) ^ (R >> 5) ^ k) & 0x1fff);
        var nL = R & 0x1fff;
        var nR = ((L ^ F) << 1) | ((R >> 13) & 1);
        L = nL; R = nR & 0x3fff;
      } else {
        var rTop = R & 1;
        var lXorF = (R >> 1) & 0x1fff;
        var origR = (rTop << 13) | L;
        var F2 = (((origR * 0x1b3d) ^ (origR >> 5) ^ k) & 0x1fff);
        var origL = lXorF ^ F2;
        L = origL & 0x1fff; R = origR & 0x3fff;
      }
    }
    return ((L & 0x1fff) << 14) | (R & 0x3fff);
  }

  function encodeTriWord(lat, lon) {
    // Check if within ~25 meters of a canonical sovereign beacon first
    for (var i = 0; i < state.beacons.length; i++) {
      var b = state.beacons[i];
      if (Math.abs(b.lat - lat) < 0.00025 && Math.abs(b.lon - lon) < 0.00025 && b.tri) return b.tri;
    }
    var ilat = clamp(Math.round(((lat + 90) / 180) * 11585), 0, 11584);
    var ilon = clamp(Math.round(((wrapLon(lon) + 180) / 360) * 11585), 0, 11584);
    var cell = (ilat * 11585 + ilon) & 0x7ffffff;
    var perm = feistel27(cell, false);
    var w1 = word512((perm >> 18) & 511);
    var w2 = word512((perm >> 9) & 511);
    var w3 = word512(perm & 511);
    return '///' + w1 + '.' + w2 + '.' + w3;
  }

  function decodeTriWord(input) {
    var clean = String(input || '').trim().replace(/^\/+/, '').toLowerCase();
    for (var i = 0; i < state.beacons.length; i++) {
      var b = state.beacons[i];
      if (b.tri && b.tri.replace(/^\/+/, '').toLowerCase() === clean) {
        return { lat: b.lat, lon: b.lon, beacon: b };
      }
    }
    var parts = clean.split(/[.\s/]+/);
    if (parts.length === 3 && WORD512_MAP[parts[0]] != null && WORD512_MAP[parts[1]] != null && WORD512_MAP[parts[2]] != null) {
      var perm = ((WORD512_MAP[parts[0]] & 511) << 18) | ((WORD512_MAP[parts[1]] & 511) << 9) | (WORD512_MAP[parts[2]] & 511);
      var cell = feistel27(perm, true);
      var ilat = Math.floor(cell / 11585);
      var ilon = cell % 11585;
      if (ilat <= 11584) {
        return { lat: (ilat / 11585) * 180 - 90, lon: (ilon / 11585) * 360 - 180, beacon: null };
      }
    }
    // Also accept raw "lat, lon"
    var m = /^\s*(-?\d+(?:\.\d+)?)\s*[,\s]\s*(-?\d+(?:\.\d+)?)\s*$/.exec(String(input || ''));
    if (m) return { lat: clamp(+m[1], -89.9, 89.9), lon: wrapLon(+m[2]), beacon: null };
    return null;
  }

  function googleEarth3dUrl(lat, lon, rangeM) {
    var r = rangeM || 520;
    return 'https://earth.google.com/web/@' + lat.toFixed(6) + ',' + lon.toFixed(6) + ',260a,' + r + 'd,35y,0h,55t,0r';
  }

  function googleStreetViewUrl(lat, lon) {
    return 'https://www.google.com/maps/@?api=1&map_action=pano&viewpoint=' + lat.toFixed(6) + ',' + lon.toFixed(6);
  }

  function exportGaiaKml() {
    var esc = function (s) { return String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); };
    var placemarks = state.beacons.map(function (b) {
      var tri = b.tri || encodeTriWord(b.lat, b.lon);
      return '    <Placemark>\n' +
        '      <name>' + esc(b.label) + ' (' + esc(tri) + ')</name>\n' +
        '      <description>' + esc((b.note || '') + ' | Inner GIS: ' + tri) + '</description>\n' +
        '      <Point><coordinates>' + b.lon.toFixed(6) + ',' + b.lat.toFixed(6) + ',260</coordinates></Point>\n' +
        '    </Placemark>';
    }).concat(FLEET_CLOUDS.map(function (c) {
      var tri = encodeTriWord(c.lat, c.lon);
      return '    <Placemark>\n' +
        '      <name>[CLOUD] ' + esc(c.name) + ' (' + esc(tri) + ')</name>\n' +
        '      <description>' + esc(c.role + ' | ' + tri) + '</description>\n' +
        '      <Point><coordinates>' + c.lon.toFixed(6) + ',' + c.lat.toFixed(6) + ',300</coordinates></Point>\n' +
        '    </Placemark>';
    })).join('\n');

    var kml = '<?xml version="1.0" encoding="UTF-8"?>\n' +
      '<kml xmlns="http://www.opengis.net/kml/2.2">\n' +
      '  <Document>\n' +
      '    <name>Gaia Sovereign Reality, π-Body, grapheneGate &amp; OSINT Geo-Beacons</name>\n' +
      '    <description>Import into Google Earth Web/Pro (Projects → New Project → Import KML) to supercharge Street View, building footprints, utilities &amp; 3D OSINT layers.</description>\n' +
      placemarks + '\n' +
      '  </Document>\n' +
      '</kml>\n';

    var blob = new Blob([kml], { type: 'application/vnd.google-earth.kml+xml' });
    var a = D.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'gaia-osint-geobeacons.kml';
    D.body.appendChild(a);
    a.click();
    setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 800);
  }

  // ── 6. Mercator & Spherical Math ─────────────────────────────────────────
  function clamp(v, lo, hi) { return Math.max(lo, Math.min(hi, v)); }
  function wrapLon(lon) {
    var x = ((lon + 180) % 360 + 360) % 360 - 180;
    return x;
  }

  // Conformal Spherical Mercator normalized y in [0..1] for lat in [-MAX_MERC_LAT..+MAX_MERC_LAT]
  var MAX_MERC_Y = Math.log(Math.tan(Math.PI / 4 + (MAX_MERC_LAT * DEG) / 2));
  function latToMercNorm(lat) {
    var c = clamp(lat, -MAX_MERC_LAT, MAX_MERC_LAT) * DEG;
    var y = Math.log(Math.tan(Math.PI / 4 + c / 2));
    return 0.5 - (y / (2 * MAX_MERC_Y));
  }
  function mercNormToLat(ny) {
    var y = (0.5 - clamp(ny, 0, 1)) * 2 * MAX_MERC_Y;
    return (2 * Math.atan(Math.exp(y)) - Math.PI / 2) / DEG;
  }

  function projectMercator(lat, lon, rect) {
    var dLon = wrapLon(lon - state.mercCenterLon);
    var nx = 0.5 + (dLon / 360) * state.mercZoom;
    var rawY = latToMercNorm(lat);
    var ny = 0.5 + (rawY - state.mercCenterY) * state.mercZoom;
    return {
      x: rect.x + nx * rect.w,
      y: rect.y + ny * rect.h,
      nx: nx,
      ny: ny,
      inside: nx >= -0.05 && nx <= 1.05 && ny >= -0.05 && ny <= 1.05
    };
  }

  function unprojectMercator(px, py, rect) {
    var nx = (px - rect.x) / rect.w;
    var ny = (py - rect.y) / rect.h;
    var lon = wrapLon(state.mercCenterLon + ((nx - 0.5) / state.mercZoom) * 360);
    var rawY = state.mercCenterY + (ny - 0.5) / state.mercZoom;
    return { lat: mercNormToLat(rawY), lon: lon };
  }

  // Ouroboros Flat-Circle Cross-Section Projection:
  // Azimuthal Equidistant / Cron Cross-Section:
  //   Center (r = 0) = +90°N North Pole / Null Plumb Axis
  //   r = 0.42R = Equator (0°), r = 0.82R = Antarctic Rim (-90°S), r = 0.84..0.98R = Eternal Outer Cron Ouroboros!
  //   Angle θ: Top (-π/2) = 00:00 UTC / -180° Date Line Clasp (or Sun-relative); θ = (lon + 180°) so Mercator x unrolls θ!
  function projectOuroboros(lat, lon, cx, cy, R) {
    var innerR = R * 0.81;
    var colat = (90 - clamp(lat, -89.9, 90)) / 180; // 0 at +90°N, 0.5 at 0°, 1.0 at -90°S
    var r = colat * innerR;
    var theta = (wrapLon(lon) + 180) * DEG - Math.PI / 2; // -180° at top (12 o'clock Ouroboros clasp), clockwise!
    return {
      x: cx + r * Math.cos(theta),
      y: cy + r * Math.sin(theta),
      r: r,
      theta: theta
    };
  }

  // Dual Totality globe: orthographic from GOES nadir (matches NOAA full-disk). R = Earth limb radius. Back-face → null.
  function nadirLon() {
    var lon = (state && state.mercCenterLon) || -75;
    return (lon < -110 || lon > 40) ? -137 : -75.2;
  }
  function projectGlobe(lat, lon, cx, cy, R) {
    var φ = lat * DEG, λ = wrapLon(lon - nadirLon()) * DEG;
    var cosc = Math.cos(φ) * Math.cos(λ);
    if (cosc < -0.02) return null;
    var x = R * Math.cos(φ) * Math.sin(λ), y = -R * Math.sin(φ);
    return { x: cx + x, y: cy + y, z: cosc, r: Math.sqrt(x * x + y * y), theta: Math.atan2(x, -y) };
  }

  function greatCirclePoints(a, b, steps) {
    var lat1 = a.lat * DEG, lon1 = a.lon * DEG;
    var lat2 = b.lat * DEG, lon2 = b.lon * DEG;
    var v1 = [Math.cos(lat1) * Math.cos(lon1), Math.cos(lat1) * Math.sin(lon1), Math.sin(lat1)];
    var v2 = [Math.cos(lat2) * Math.cos(lon2), Math.cos(lat2) * Math.sin(lon2), Math.sin(lat2)];
    var dot = clamp(v1[0] * v2[0] + v1[1] * v2[1] + v1[2] * v2[2], -1, 1);
    var omega = Math.acos(dot);
    var sinO = Math.sin(omega);
    var pts = [];
    for (var i = 0; i <= steps; i++) {
      var t = i / steps;
      var f1 = sinO > 1e-6 ? Math.sin((1 - t) * omega) / sinO : 1 - t;
      var f2 = sinO > 1e-6 ? Math.sin(t * omega) / sinO : t;
      var x = v1[0] * f1 + v2[0] * f2;
      var y = v1[1] * f1 + v2[1] * f2;
      var z = v1[2] * f1 + v2[2] * f2;
      var n = Math.hypot(x, y, z) || 1;
      pts.push({
        lat: Math.asin(z / n) / DEG,
        lon: Math.atan2(y, x) / DEG
      });
    }
    return pts;
  }

  function nowMs() {
    var O = W.gaiaOne;
    var ahead = (O && O.state && typeof O.state.ahead === 'number') ? O.state.ahead : 0;
    return Date.now() + ahead;
  }

  function getSunMoon(ms) {
    if (W.gaiaSky) {
      try { return W.gaiaSky(ms); } catch (e) {}
    }
    // Analytic fallback if sky.js hasn't loaded yet
    var d = ms / 86400000;
    var utHours = ((ms % 86400000) + 86400000) % 86400000 / 3600000;
    var sunLon = wrapLon((12 - utHours) * 15);
    var sunLat = 23.44 * Math.sin(((d - 80) / 365.2425) * 2 * Math.PI);
    return {
      sun: { lat: sunLat, lon: sunLon },
      moon: { lat: -sunLat * 0.6, lon: wrapLon(sunLon + 112) },
      lit: 0.68
    };
  }

  function solarAltitudeDeg(lat, lon, sun) {
    var s = Math.sin(lat * DEG) * Math.sin(sun.lat * DEG) +
            Math.cos(lat * DEG) * Math.cos(sun.lat * DEG) * Math.cos((lon - sun.lon) * DEG);
    return Math.asin(clamp(s, -1, 1)) / DEG;
  }

  function bandForAltitude(altDeg) {
    // High noon sun -> short blue/cyan peak (505–460nm); golden hour -> 590nm; twilight/night -> deep H-alpha 700nm / UV-violet 393nm
    var norm = clamp((altDeg + 25) / 95, 0, 1);
    var idx = Math.round((1 - norm) * (SOLAR_BANDS.length - 1));
    return SOLAR_BANDS[clamp(idx, 0, SOLAR_BANDS.length - 1)];
  }

  // ── 7. Web Audio Solar Color Spectrum Synthesizer ────────────────────────
  function ensureAudio() {
    if (!state.audioCtx) {
      var AC = W.AudioContext || W.webkitAudioContext;
      if (AC) state.audioCtx = new AC();
    }
    if (state.audioCtx && state.audioCtx.state === 'suspended') {
      state.audioCtx.resume();
    }
    return state.audioCtx;
  }

  function playSolarBand(band, durationSec) {
    var ctx = ensureAudio();
    if (!ctx || !band) return;
    var now = ctx.currentTime;
    var dur = durationSec || 0.65;
    var osc1 = ctx.createOscillator();
    var osc2 = ctx.createOscillator();
    var gain = ctx.createGain();
    var filt = ctx.createBiquadFilter();

    osc1.type = 'sine';
    osc2.type = 'triangle';
    osc1.frequency.setValueAtTime(band.hz, now);
    osc2.frequency.setValueAtTime(band.hz * 0.5, now); // 1 octave warm sub-harmonic

    filt.type = 'lowpass';
    filt.frequency.setValueAtTime(band.hz * 3.2, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(0.11 * (band.irrad || 0.8), now + 0.03);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + dur);

    osc1.connect(filt);
    osc2.connect(filt);
    filt.connect(gain);
    gain.connect(ctx.destination);

    osc1.start(now);
    osc2.start(now);
    osc1.stop(now + dur + 0.02);
    osc2.stop(now + dur + 0.02);
  }

  function playSolarChord() {
    var ms = nowMs();
    var sm = getSunMoon(ms);
    state.soundArmed = true;
    // Play a 4-voice arpeggiated solar chord derived from live Fleet Cloud solar elevations!
    var picks = [FLEET_CLOUDS[0], FLEET_CLOUDS[6], FLEET_CLOUDS[8], FLEET_CLOUDS[state.selectedIdx]];
    picks.forEach(function (node, i) {
      var alt = solarAltitudeDeg(node.lat, node.lon, sm.sun);
      var b = bandForAltitude(alt);
      setTimeout(function () { playSolarBand(b, 0.95); }, i * 110);
    });
    updateControlPills();
  }

  // ── 8. Live Synoptic Meteorology Sync (Open-Meteo + Deterministic Barometric Physics) ──
  function computeStationWeather(st, ms) {
    // Smooth synoptic Rossby wave modulation around each station's barometric state
    var hr = ms / 3600000;
    var wave = Math.sin(hr * 0.22 + st.lon * 0.04) * 3.8 + Math.cos(hr * 0.11 + st.lat * 0.06) * 2.1;
    var hpa = +(st.liveHpa != null ? st.liveHpa : (st.baseHpa + wave)).toFixed(1);
    var kt = Math.max(4, Math.round(st.liveKt != null ? st.liveKt : (st.windKt + wave * 1.4)));
    var wdeg = Math.round(((st.liveDeg != null ? st.liveDeg : (st.windDeg + wave * 4)) % 360 + 360) % 360);
    var clouds = clamp(Math.round(st.liveCloud != null ? st.liveCloud : (st.cloudPct - wave * 4.5)), 0, 100);
    var temp = +(st.liveTemp != null ? st.liveTemp : (st.tempC + Math.sin((hr - 14) * 0.26) * 2.5)).toFixed(1);
    var glyph = clouds < 22 ? '☀️' : clouds < 50 ? '⛅' : clouds < 78 ? '☁️' : (hpa < 1004 ? '⛈️' : '🌧️');
    var sys = hpa >= 1018 ? 'H' : hpa <= 1005 ? 'L' : '·';
    return { hpa: hpa, kt: kt, deg: wdeg, clouds: clouds, temp: temp, glyph: glyph, sys: sys };
  }

  function syncLiveMeteorology() {
    var lats = FLEET_CLOUDS.map(function (c) { return c.lat.toFixed(2); }).join(',');
    var lons = FLEET_CLOUDS.map(function (c) { return c.lon.toFixed(2); }).join(',');
    var url = 'https://api.open-meteo.com/v1/forecast?latitude=' + lats + '&longitude=' + lons +
              '&current=temperature_2m,cloud_cover,surface_pressure,wind_speed_10m,wind_direction_10m&wind_speed_unit=kn';
    fetch(url)
      .then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); })
      .then(function (arr) {
        var list = Array.isArray(arr) ? arr : [arr];
        list.forEach(function (item, idx) {
          var cur = item && item.current;
          var st = FLEET_CLOUDS[idx];
          if (!cur || !st) return;
          if (typeof cur.surface_pressure === 'number') st.liveHpa = cur.surface_pressure;
          if (typeof cur.wind_speed_10m === 'number') st.liveKt = cur.wind_speed_10m;
          if (typeof cur.wind_direction_10m === 'number') st.liveDeg = cur.wind_direction_10m;
          if (typeof cur.cloud_cover === 'number') st.liveCloud = cur.cloud_cover;
          if (typeof cur.temperature_2m === 'number') st.liveTemp = cur.temperature_2m;
        });
        state.liveWeatherSynced = true;
        updateControlPills();
      })
      .catch(function () {
        state.liveWeatherSynced = false;
        updateControlPills();
      });
  }

  // ── 9. Inject HUD Alignment & Orthogonal Totality Styles ─────────────────

  W.__GaiaOuroBase = {
    DEG: DEG, MAX_MERC_LAT: MAX_MERC_LAT, LAYERS: LAYERS, OCTANTS: OCTANTS, CRON_RINGS: CRON_RINGS,
    SOLAR_BANDS: SOLAR_BANDS, FLEET_CLOUDS: FLEET_CLOUDS, JET_CORRIDORS: JET_CORRIDORS,
    state: state, DEFAULT_BEACONS: DEFAULT_BEACONS, word512: word512, feistel27: feistel27,
    encodeTriWord: encodeTriWord, decodeTriWord: decodeTriWord, googleEarth3dUrl: googleEarth3dUrl,
    googleStreetViewUrl: googleStreetViewUrl, exportGaiaKml: exportGaiaKml, clamp: clamp,
    wrapLon: wrapLon, latToMercNorm: latToMercNorm, mercNormToLat: mercNormToLat,
    projectMercator: projectMercator, unprojectMercator: unprojectMercator,
    projectOuroboros: projectOuroboros, projectGlobe: projectGlobe, nadirLon: nadirLon,
    greatCirclePoints: greatCirclePoints, nowMs: nowMs,
    getSunMoon: getSunMoon, solarAltitudeDeg: solarAltitudeDeg, bandForAltitude: bandForAltitude,
    ensureAudio: ensureAudio, playSolarBand: playSolarBand, playSolarChord: playSolarChord,
    computeStationWeather: computeStationWeather, syncLiveMeteorology: syncLiveMeteorology
  };
})(window);
