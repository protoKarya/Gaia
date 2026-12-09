/* MEITOU protein · emitted from RNA petals/ouroboros-data-math.ts · do not hand-edit */
"use strict";
(() => {
  // shim:amalgam-shim
  function register(id, api2) {
    const w = window;
    if (!w.GaiaAmalgam || !w.GaiaAmalgam.register) {
      console.warn("[emit] GaiaAmalgam missing for", id);
      return { ok: false, err: "no-bus" };
    }
    api2.rna = true;
    api2.emit = true;
    return w.GaiaAmalgam.register(id, api2);
  }

  // ../../../../../../Development/FORGE/sporeGarden/rustscript/src/option.ts
  var NONE = Object.freeze({ some: false });

  // src/types/common.ts
  var STACK_LAW = "github>hud-skin>nest-body~primals";

  // src/petals/ouroboros-data-math.ts
  var boot = () => {
  };
  (function() {
    let W = window;
    "use strict";
    if (W.GaiaOuroborosHUD) return;
    let D = document;
    let DEG = Math.PI / 180;
    let MAX_MERC_LAT = 83.5;
    let LAYERS = [
      { idx: 0, id: "skin", short: "L8 SKIN", atm: "Exosphere \xB7 Solar", color: "#5aad72", rFrac: 0.8 },
      { idx: 1, id: "head", short: "L7 HEAD", atm: "Ionosphere \xB7 Eye", color: "#ff8c6b", rFrac: 0.71 },
      { idx: 2, id: "brain", short: "L6 BRAIN", atm: "Mesosphere \xB7 Fold", color: "#9b7ed4", rFrac: 0.62 },
      { idx: 3, id: "heart", short: "L5 HEART", atm: "Jet Stream \xB7 Band", color: "#e056fd", rFrac: 0.53 },
      { idx: 4, id: "guts", short: "L4 GUTS", atm: "Troposphere \xB7 Mix", color: "#ffd93d", rFrac: 0.44 },
      { idx: 5, id: "metabolism", short: "L3 METAB", atm: "Boundary \xB7 Cron", color: "#f0883e", rFrac: 0.35 },
      { idx: 6, id: "muscle", short: "L2 MUSCLE", atm: "Crust \xB7 17-APU", color: "#d45b5b", rFrac: 0.26 },
      { idx: 7, id: "ground", short: "L1 GROUND", atm: "Core \xB7 Null 0.00", color: "#58a6ff", rFrac: 0.16 }
    ];
    let OCTANTS = [
      { idx: 0, code: "00h\xB7N", deg: -180, label: "00:00 \xB7 North Clasp" },
      { idx: 1, code: "03h\xB7NE", deg: -135, label: "03:00 \xB7 West Cloud" },
      { idx: 2, code: "06h\xB7E", deg: -90, label: "06:00 \xB7 Home Michigan" },
      { idx: 3, code: "09h\xB7SE", deg: -45, label: "09:00 \xB7 Atlantic Jet" },
      { idx: 4, code: "12h\xB7S", deg: 0, label: "12:00 \xB7 Greenwich / IE" },
      { idx: 5, code: "15h\xB7SW", deg: 45, label: "15:00 \xB7 Alexandria" },
      { idx: 6, code: "18h\xB7W", deg: 90, label: "18:00 \xB7 East Dusk" },
      { idx: 7, code: "21h\xB7NW", deg: 135, label: "21:00 \xB7 Pacific Rim" }
    ];
    let CRON_RINGS = [
      { idx: 0, code: "R0", periodSec: 1, label: "1s lub-DUB", color: "#e056fd" },
      { idx: 1, code: "R1", periodSec: 4, label: "4s breath", color: "#f778ba" },
      { idx: 2, code: "R2", periodSec: 60, label: "60s squirrel", color: "#5aad72" },
      { idx: 3, code: "R3", periodSec: 360, label: "6m scan", color: "#ffd93d" },
      { idx: 4, code: "R4", periodSec: 1800, label: "30m thymus", color: "#f0883e" },
      { idx: 5, code: "R5", periodSec: 3600, label: "1h braid", color: "#9b7ed4" },
      { idx: 6, code: "R6", periodSec: 86164.1, label: "23h56m sidereal", color: "#58a6ff" }
    ];
    let SOLAR_BANDS = [
      { nm: 700, name: "Red \xB7 H\u03B1", note: "G4", hz: 389.6, hex: "#ef4444", irrad: 0.74 },
      { nm: 660, name: "Crimson", note: "G#4", hz: 413.2, hex: "#f97316", irrad: 0.82 },
      { nm: 625, name: "Orange", note: "A4", hz: 436.3, hex: "#fb923c", irrad: 0.89 },
      { nm: 590, name: "Sodium D \xB7 Gold", note: "Bb4", hz: 462.2, hex: "#facc15", irrad: 0.96 },
      { nm: 565, name: "Solar Peak Y-G", note: "B4", hz: 482.7, hex: "#a3e635", irrad: 1 },
      { nm: 535, name: "Green \xB7 Mg b", note: "C5", hz: 509.7, hex: "#4ade80", irrad: 0.99 },
      { nm: 505, name: "Solar Max Cyan", note: "C#5", hz: 540, hex: "#2dd4bf", irrad: 0.98 },
      { nm: 486, name: "Sky \xB7 H\u03B2", note: "D5", hz: 561.1, hex: "#38bdf8", irrad: 0.95 },
      { nm: 460, name: "Cobalt Blue", note: "D#5", hz: 592.8, hex: "#60a5fa", irrad: 0.9 },
      { nm: 435, name: "Indigo \xB7 Hg/G", note: "E5", hz: 626.9, hex: "#818cf8", irrad: 0.82 },
      { nm: 410, name: "Violet \xB7 H\u03B4", note: "F5", hz: 665.1, hex: "#a78bfa", irrad: 0.72 },
      { nm: 393, name: "UV-Edge \xB7 Ca K", note: "F#5", hz: 693.9, hex: "#c084fc", irrad: 0.62 }
    ];
    let FLEET_CLOUDS = [
      { id: "northGate", name: "northGate \xB7 Lansing", role: "Primary Core \xB7 Home", lat: 42.733, lon: -84.555, row: 7, col: 2, baseHpa: 1018.4, windDeg: 245, windKt: 18, cloudPct: 28, tempC: 11.4, hook: "??", organ: "signal" },
      { id: "southGate", name: "southGate \xB7 Detroit", role: "Wayne Mirror \xB7 Chiasm", lat: 42.331, lon: -83.046, row: 1, col: 2, baseHpa: 1016.2, windDeg: 235, windKt: 22, cloudPct: 36, tempC: 12.1, hook: "?", organ: "windows" },
      { id: "picturedRocks", name: "chipmunk \xB7 Upper MI", role: "Big Band \xB7 Sorter", lat: 46.56, lon: -86.35, row: 0, col: 2, baseHpa: 1008.6, windDeg: 295, windKt: 32, cloudPct: 64, tempC: 6.8, hook: "???", organ: "chipmunk" },
      { id: "yellowstone", name: "wetSpring \xB7 West", role: "HotSpring \xB7 Plume", lat: 44.46, lon: -110.83, row: 2, col: 1, baseHpa: 1004.2, windDeg: 265, windKt: 28, cloudPct: 72, tempC: 4.2, hook: "?", organ: "neurons" },
      { id: "menloCloud", name: "pacific \xB7 Far West", role: "Pacific Edge Relay", lat: 37.453, lon: -122.18, row: 6, col: 1, baseHpa: 1021, windDeg: 310, windKt: 15, cloudPct: 18, tempC: 16.5, hook: "??", organ: "dock" },
      { id: "eastCloud", name: "golgiBody \xB7 OVH VA", role: "Public periplasm \xB7 VA", lat: 38.748, lon: -77.675, row: 3, col: 3, baseHpa: 1014.8, windDeg: 255, windKt: 38, cloudPct: 45, tempC: 14.2, hook: "O", organ: "hotp" },
      { id: "skellig", name: "skellig \xB7 Sun Edge", role: "Atlantic Prism Rock", lat: 51.771, lon: -10.54, row: 5, col: 4, baseHpa: 999.5, windDeg: 260, windKt: 48, cloudPct: 84, tempC: 10.9, hook: "?", organ: "ghost" },
      { id: "dublin", name: "farWitness \xB7 Dublin", role: "EU Sovereign Witness", lat: 53.35, lon: -6.26, row: 6, col: 4, baseHpa: 1002.8, windDeg: 250, windKt: 35, cloudPct: 68, tempC: 11.3, hook: "??", organ: "dock" },
      { id: "alexandria", name: "library \xB7 Alexandria", role: "Backscatter \xB7 APU", lat: 31.2, lon: 29.918, row: 4, col: 5, baseHpa: 1022.6, windDeg: 330, windKt: 14, cloudPct: 12, tempC: 23.4, hook: "???", organ: "reedit" },
      { id: "tokyo", name: "golgiBodyVultr \xB7 Tokyo", role: "Public periplasm \xB7 NRT", lat: 35.676, lon: 139.65, row: 5, col: 7, baseHpa: 1015.4, windDeg: 75, windKt: 24, cloudPct: 42, tempC: 17.8, hook: "O", organ: "crons" },
      { id: "sydney", name: "golgiSydney \xB7 DO syd1", role: "Public periplasm \xB7 SYD", lat: -33.8688, lon: 151.2093, row: 4, col: 7, baseHpa: 1016, windDeg: 200, windKt: 18, cloudPct: 40, tempC: 18, hook: "O", organ: "south" },
      { id: "golgiHetzner", name: "golgi \xB7 Falkenstein", role: "Public periplasm \xB7 FSN", lat: 50.476, lon: 12.37, row: 4, col: 4, baseHpa: 1012, windDeg: 240, windKt: 20, cloudPct: 50, tempC: 8.4, hook: "O", organ: "relay" },
      { id: "nullAnchor", name: "nullPlumb \xB7 equator under crust", role: "plumb from surface null to equator", lat: 0, lon: -84.543, row: 7, col: 0, baseHpa: 1011, windDeg: 90, windKt: 12, cloudPct: 54, tempC: 26.8, hook: "O", organ: "klein" },
      { id: "surfaceNull", name: "SURFACE NULL \xB7 42.6890\xB0N 84.5431\xB0W", role: "crust null \xB7 4422 Southgate", lat: 42.689, lon: -84.5431, row: 7, col: 2, baseHpa: 1018, windDeg: 245, windKt: 10, cloudPct: 30, tempC: 11, hook: "O", organ: "null" }
    ];
    let JET_CORRIDORS = [
      ["menloCloud", "yellowstone"],
      ["yellowstone", "picturedRocks"],
      ["picturedRocks", "northGate"],
      ["northGate", "southGate"],
      ["southGate", "eastCloud"],
      ["eastCloud", "skellig"],
      ["skellig", "dublin"],
      ["dublin", "alexandria"],
      ["alexandria", "tokyo"],
      ["eastCloud", "golgiHetzner"],
      ["golgiHetzner", "tokyo"],
      ["tokyo", "eastCloud"],
      ["tokyo", "sydney"],
      ["northGate", "nullAnchor"]
    ];
    let state = {
      mode: "dual",
      // globe + map + orrery in one space · 'dual' | 'ouroboros' | 'mercator' | 'matrix'
      showCron: true,
      showMeteo: true,
      showSpectrum: true,
      showBeacons: true,
      soundArmed: false,
      droneActive: false,
      liveWeatherSynced: false,
      selectedIdx: 0,
      // locked to SURFACE NULL when found (shared by ALL HUD views)
      activeBeacon: null,
      // selected Reality / OSINT Geo-Beacon (overrides active target for Google Earth & ///3words)
      beacons: [],
      osintStats: { total_nodes: 12817, total_edges: 113552 },
      hoverCell: null,
      // { row, col }
      mercZoom: 2.15,
      // SHARED NULL · 42.6890292°N 84.5431238°W · same point in every HUD view
      mercCenterLon: -84.5431238,
      mercCenterY: 0.38,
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
    let TRI_WORDS_64_A = [
      "tuebor",
      "primal",
      "gaia",
      "klein",
      "north",
      "east",
      "south",
      "graft",
      "iron",
      "spore",
      "diamond",
      "aurora",
      "polaris",
      "luna",
      "apollo",
      "meridian",
      "plumb",
      "ouroboros",
      "helix",
      "synapse",
      "chiasm",
      "thymus",
      "cortex",
      "hearth",
      "cedar",
      "pine",
      "birch",
      "maple",
      "oak",
      "willow",
      "moss",
      "lichen",
      "fern",
      "sweetgrass",
      "reed",
      "lotus",
      "quartz",
      "granite",
      "basalt",
      "amber",
      "copper",
      "cobalt",
      "silver",
      "gold",
      "obsidian",
      "flint",
      "jade",
      "coral",
      "falcon",
      "heron",
      "chipmunk",
      "otter",
      "wolf",
      "bear",
      "salmon",
      "raven",
      "owl",
      "lynx",
      "bison",
      "crane",
      "thunder",
      "frost",
      "tide",
      "surge"
    ];
    let TRI_WORDS_64_B = [
      "northgate",
      "eastgate",
      "graphene",
      "tideglass",
      "anderson",
      "hotspring",
      "wetspring",
      "loamspine",
      "rhizocrypt",
      "barracuda",
      "songbird",
      "skunkbat",
      "swarmvine",
      "toadstool",
      "coralreef",
      "nestgate",
      "squirrel",
      "bingocube",
      "dromedary",
      "kenshi",
      "addrc",
      "wells",
      "capitol",
      "courthouse",
      "canfield",
      "townsend",
      "mcnichols",
      "southfield",
      "pontiac",
      "warren",
      "annarbor",
      "holland",
      "lansing",
      "detroit",
      "wayne",
      "ingham",
      "huron",
      "michigan",
      "superior",
      "erie",
      "ontario",
      "mackinac",
      "grand",
      "redcedar",
      "saginaw",
      "auSable",
      "manistee",
      "tahquamenon",
      "skellig",
      "dublin",
      "alexandria",
      "olympus",
      "yellowstone",
      "sandia",
      "ithaca",
      "tokyo",
      "atlantic",
      "pacific",
      "arctic",
      "antarctic",
      "zenith",
      "nadir",
      "equator",
      "solstice"
    ];
    let TRI_SYL = ["", "gate", "stone", "brook", "ridge", "field", "crest", "harbor"];
    function word512(idx) {
      idx = (idx % 512 + 512) % 512;
      let base = (idx < 256 ? TRI_WORDS_64_A[idx % 64] : TRI_WORDS_64_B[idx % 64]).toLowerCase();
      let suf = TRI_SYL[Math.floor(idx / 64)];
      return suf && base.indexOf(suf) < 0 ? base + suf : base;
    }
    let WORD512_MAP = {};
    for (let wi = 0; wi < 512; wi++) WORD512_MAP[word512(wi)] = wi;
    let DEFAULT_BEACONS = [
      { id: "pi-northgate", kind: "pi", tri: "///tuebor.northgate.hearth", label: "SURFACE NULL \xB7 42.6890\xB0N 84.5431\xB0W", lat: 42.689, lon: -84.5431, note: "crust null \xB7 4422 Southgate Ave \xB7 Gaia null is the molten core" },
      { id: "pi-graphene", kind: "pi", tri: "///diamond.graphene.lens", label: "grapheneGate \xB7 Pixel 8a \xB7 \u03C0.50.28.84", lat: 42.7318, lon: -84.5548, note: "First Mobile Peripheral \xB7 GrapheneOS \xB7 Tensor G3 \xB7 37 sensors" },
      { id: "pi-eastgate", kind: "pi", tri: "///cortex.eastgate.brain", label: "eastFace \xB7 \u03C0.house \xB7 GAIA@HOME", lat: 42.7327, lon: -84.5551, note: "House 1 Brain \xB7 Forgejo \xB7 dromedary \xB7 nestgate.io BODY" },
      { id: "sci-addrc", kind: "science", tri: "///tideglass.addrc.msu", label: "MSU ADDRC \xB7 Pharmacology (Gonzales)", lat: 42.7226, lon: -84.4748, note: "tideGlass GPS Cell 2026 rebuild \xB7 220 Rust tests \xB7 NF1" },
      { id: "uni-msu", kind: "science", tri: "///gaiau.msu.forehead", label: "Gaia University \xB7 FOREHEAD over MSU", lat: 42.701, lon: -84.4822, note: "gaia.primals.eco \xB7 FootPrint origin \xB7 sporePrint birth \xB7 land-grant" },
      { id: "sci-wells", kind: "science", tri: "///anderson.wells.msu", label: "Wells Hall MSU \xB7 Anderson-QS", lat: 42.7313, lon: -84.4833, note: "Immunological Anderson localization \xB7 359/359 checks" },
      { id: "sci-capitol", kind: "science", tri: "///tuebor.capitol.shield", label: "Michigan State Capitol \xB7 TUEBOR", lat: 42.7335, lon: -84.5553, note: "I Will Defend \xB7 Public Record Anchor" },
      { id: "osint-dykema", kind: "osint", tri: "///osint.townsend.dykema", label: "OSINT: 201 Townsend St, Lansing", lat: 42.7335, lon: -84.5553, note: "Dykema Gossett PLLC \xB7 464 graph edges (Wave 233)" },
      { id: "osint-canfield", kind: "osint", tri: "///osint.canfield.witness", label: "OSINT: 10101 E. Canfield, Detroit", lat: 42.3903, lon: -82.9829, note: "Detroit Cash-for-Kids 2 primary evidence location" },
      { id: "osint-mcnichols", kind: "osint", tri: "///osint.mcnichols.record", label: "OSINT: 13560 E. McNichols, Detroit", lat: 42.4188, lon: -82.986, note: "Investigation entity address \xB7 Detroit corridor" },
      { id: "osint-southfld", kind: "osint", tri: "///osint.townesquare.link", label: "OSINT: One Towne Square, Southfield", lat: 42.4734, lon: -83.213, note: "Southfield legal/entity cluster (16500 North Park / 9 Mile)" },
      { id: "osint-pontiac", kind: "osint", tri: "///osint.saginaw.pontiac", label: "OSINT: 91 N Saginaw St, Pontiac", lat: 42.6389, lon: -83.291, note: "Oakland County corridor node" },
      { id: "osint-annarbor", kind: "osint", tri: "///osint.state.annarbor", label: "OSINT: 2723 S State St, Ann Arbor", lat: 42.2508, lon: -83.7407, note: "Ann Arbor office node in investigation-gis.json" }
    ];
    state.beacons = DEFAULT_BEACONS.slice();
    function feistel27(n, inv) {
      let L = n >> 14 & 8191, R = n & 16383;
      let keys = [11161, 7507, 14241, 3981];
      for (let i = 0; i < 4; i++) {
        let k = keys[inv ? 3 - i : i];
        if (!inv) {
          let F = (R * 6973 ^ R >> 5 ^ k) & 8191;
          let nL = R & 8191;
          let nR = (L ^ F) << 1 | R >> 13 & 1;
          L = nL;
          R = nR & 16383;
        } else {
          let rTop = R & 1;
          let lXorF = R >> 1 & 8191;
          let origR = rTop << 13 | L;
          let F2 = (origR * 6973 ^ origR >> 5 ^ k) & 8191;
          let origL = lXorF ^ F2;
          L = origL & 8191;
          R = origR & 16383;
        }
      }
      return (L & 8191) << 14 | R & 16383;
    }
    function encodeTriWord(lat, lon) {
      for (let i = 0; i < state.beacons.length; i++) {
        let b = state.beacons[i];
        if (Math.abs(b.lat - lat) < 25e-5 && Math.abs(b.lon - lon) < 25e-5 && b.tri) return b.tri;
      }
      let ilat = clamp(Math.round((lat + 90) / 180 * 11585), 0, 11584);
      let ilon = clamp(Math.round((wrapLon(lon) + 180) / 360 * 11585), 0, 11584);
      let cell = ilat * 11585 + ilon & 134217727;
      let perm = feistel27(cell, false);
      let w1 = word512(perm >> 18 & 511);
      let w2 = word512(perm >> 9 & 511);
      let w3 = word512(perm & 511);
      return "///" + w1 + "." + w2 + "." + w3;
    }
    function decodeTriWord(input) {
      let clean = String(input || "").trim().replace(/^\/+/, "").toLowerCase();
      for (let i = 0; i < state.beacons.length; i++) {
        let b = state.beacons[i];
        if (b.tri && b.tri.replace(/^\/+/, "").toLowerCase() === clean) {
          return { lat: b.lat, lon: b.lon, beacon: b };
        }
      }
      let parts = clean.split(/[.\s/]+/);
      if (parts.length === 3 && WORD512_MAP[parts[0]] != null && WORD512_MAP[parts[1]] != null && WORD512_MAP[parts[2]] != null) {
        let perm = (WORD512_MAP[parts[0]] & 511) << 18 | (WORD512_MAP[parts[1]] & 511) << 9 | WORD512_MAP[parts[2]] & 511;
        let cell = feistel27(perm, true);
        let ilat = Math.floor(cell / 11585);
        let ilon = cell % 11585;
        if (ilat <= 11584) {
          return { lat: ilat / 11585 * 180 - 90, lon: ilon / 11585 * 360 - 180, beacon: null };
        }
      }
      let m = /^\s*(-?\d+(?:\.\d+)?)\s*[,\s]\s*(-?\d+(?:\.\d+)?)\s*$/.exec(String(input || ""));
      if (m) return { lat: clamp(+m[1], -89.9, 89.9), lon: wrapLon(+m[2]), beacon: null };
      return null;
    }
    function googleEarth3dUrl(lat, lon, rangeM) {
      let r = rangeM || 520;
      return "https://earth.google.com/web/@" + lat.toFixed(6) + "," + lon.toFixed(6) + ",260a," + r + "d,35y,0h,55t,0r";
    }
    function googleStreetViewUrl(lat, lon) {
      return "https://www.google.com/maps/@?api=1&map_action=pano&viewpoint=" + lat.toFixed(6) + "," + lon.toFixed(6);
    }
    function exportGaiaKml() {
      let esc = function(s) {
        return String(s || "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
      };
      let placemarks = state.beacons.map(function(b) {
        let tri = b.tri || encodeTriWord(b.lat, b.lon);
        return "    <Placemark>\n      <name>" + esc(b.label) + " (" + esc(tri) + ")</name>\n      <description>" + esc((b.note || "") + " | Inner GIS: " + tri) + "</description>\n      <Point><coordinates>" + b.lon.toFixed(6) + "," + b.lat.toFixed(6) + ",260</coordinates></Point>\n    </Placemark>";
      }).concat(FLEET_CLOUDS.map(function(c) {
        let tri = encodeTriWord(c.lat, c.lon);
        return "    <Placemark>\n      <name>[CLOUD] " + esc(c.name) + " (" + esc(tri) + ")</name>\n      <description>" + esc(c.role + " | " + tri) + "</description>\n      <Point><coordinates>" + c.lon.toFixed(6) + "," + c.lat.toFixed(6) + ",300</coordinates></Point>\n    </Placemark>";
      })).join("\n");
      let kml = '<?xml version="1.0" encoding="UTF-8"?>\n<kml xmlns="http://www.opengis.net/kml/2.2">\n  <Document>\n    <name>Gaia Sovereign Reality, \u03C0-Body, grapheneGate &amp; OSINT Geo-Beacons</name>\n    <description>Import into Google Earth Web/Pro (Projects \u2192 New Project \u2192 Import KML) to supercharge Street View, building footprints, utilities &amp; 3D OSINT layers.</description>\n' + placemarks + "\n  </Document>\n</kml>\n";
      let blob = new Blob([kml], { type: "application/vnd.google-earth.kml+xml" });
      let a = D.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = "gaia-osint-geobeacons.kml";
      D.body.appendChild(a);
      a.click();
      setTimeout(function() {
        URL.revokeObjectURL(a.href);
        a.remove();
      }, 800);
    }
    function clamp(v, lo, hi) {
      return Math.max(lo, Math.min(hi, v));
    }
    function wrapLon(lon) {
      let x = ((lon + 180) % 360 + 360) % 360 - 180;
      return x;
    }
    let MAX_MERC_Y = Math.log(Math.tan(Math.PI / 4 + MAX_MERC_LAT * DEG / 2));
    function latToMercNorm(lat) {
      let c = clamp(lat, -MAX_MERC_LAT, MAX_MERC_LAT) * DEG;
      let y = Math.log(Math.tan(Math.PI / 4 + c / 2));
      return 0.5 - y / (2 * MAX_MERC_Y);
    }
    function mercNormToLat(ny) {
      let y = (0.5 - clamp(ny, 0, 1)) * 2 * MAX_MERC_Y;
      return (2 * Math.atan(Math.exp(y)) - Math.PI / 2) / DEG;
    }
    function projectMercator(lat, lon, rect) {
      let dLon = wrapLon(lon - state.mercCenterLon);
      let nx = 0.5 + dLon / 360 * state.mercZoom;
      let rawY = latToMercNorm(lat);
      let ny = 0.5 + (rawY - state.mercCenterY) * state.mercZoom;
      return {
        x: rect.x + nx * rect.w,
        y: rect.y + ny * rect.h,
        nx,
        ny,
        inside: nx >= -0.05 && nx <= 1.05 && ny >= -0.05 && ny <= 1.05
      };
    }
    function unprojectMercator(px, py, rect) {
      let nx = (px - rect.x) / rect.w;
      let ny = (py - rect.y) / rect.h;
      let lon = wrapLon(state.mercCenterLon + (nx - 0.5) / state.mercZoom * 360);
      let rawY = state.mercCenterY + (ny - 0.5) / state.mercZoom;
      return { lat: mercNormToLat(rawY), lon };
    }
    function projectOuroboros(lat, lon, cx, cy, R) {
      let innerR = R * 0.81;
      let colat = (90 - clamp(lat, -89.9, 90)) / 180;
      let r = colat * innerR;
      let theta = (wrapLon(lon) + 180) * DEG - Math.PI / 2;
      return {
        x: cx + r * Math.cos(theta),
        y: cy + r * Math.sin(theta),
        r,
        theta
      };
    }
    function nadirLon() {
      return state && typeof state.mercCenterLon === "number" ? state.mercCenterLon : -75.2;
    }
    function projectGlobe(lat, lon, cx, cy, R) {
      let \u03C6 = lat * DEG, \u03BB = wrapLon(lon - nadirLon()) * DEG;
      let cosc = Math.cos(\u03C6) * Math.cos(\u03BB);
      if (cosc < -0.02) return null;
      let x = R * Math.cos(\u03C6) * Math.sin(\u03BB), y = -R * Math.sin(\u03C6);
      return { x: cx + x, y: cy + y, z: cosc, r: Math.sqrt(x * x + y * y), theta: Math.atan2(x, -y) };
    }
    function greatCirclePoints(a, b, steps) {
      let lat1 = a.lat * DEG, lon1 = a.lon * DEG;
      let lat2 = b.lat * DEG, lon2 = b.lon * DEG;
      let v1 = [Math.cos(lat1) * Math.cos(lon1), Math.cos(lat1) * Math.sin(lon1), Math.sin(lat1)];
      let v2 = [Math.cos(lat2) * Math.cos(lon2), Math.cos(lat2) * Math.sin(lon2), Math.sin(lat2)];
      let dot = clamp(v1[0] * v2[0] + v1[1] * v2[1] + v1[2] * v2[2], -1, 1);
      let omega = Math.acos(dot);
      let sinO = Math.sin(omega);
      let pts = [];
      for (let i = 0; i <= steps; i++) {
        let t = i / steps;
        let f1 = sinO > 1e-6 ? Math.sin((1 - t) * omega) / sinO : 1 - t;
        let f2 = sinO > 1e-6 ? Math.sin(t * omega) / sinO : t;
        let x = v1[0] * f1 + v2[0] * f2;
        let y = v1[1] * f1 + v2[1] * f2;
        let z = v1[2] * f1 + v2[2] * f2;
        let n = Math.hypot(x, y, z) || 1;
        pts.push({
          lat: Math.asin(z / n) / DEG,
          lon: Math.atan2(y, x) / DEG
        });
      }
      return pts;
    }
    function nowMs() {
      let O = W.gaiaOne;
      let ahead = O && O.state && typeof O.state.ahead === "number" ? O.state.ahead : 0;
      return Date.now() + ahead;
    }
    function getSunMoon(ms) {
      if (W.gaiaSky) {
        try {
          return W.gaiaSky(ms);
        } catch (e) {
        }
      }
      let d = ms / 864e5;
      let utHours = (ms % 864e5 + 864e5) % 864e5 / 36e5;
      let sunLon = wrapLon((12 - utHours) * 15);
      let sunLat = 23.44 * Math.sin((d - 80) / 365.2425 * 2 * Math.PI);
      return {
        sun: { lat: sunLat, lon: sunLon },
        moon: { lat: -sunLat * 0.6, lon: wrapLon(sunLon + 112) },
        lit: 0.68
      };
    }
    function solarAltitudeDeg(lat, lon, sun) {
      let s = Math.sin(lat * DEG) * Math.sin(sun.lat * DEG) + Math.cos(lat * DEG) * Math.cos(sun.lat * DEG) * Math.cos((lon - sun.lon) * DEG);
      return Math.asin(clamp(s, -1, 1)) / DEG;
    }
    function bandForAltitude(altDeg) {
      let norm = clamp((altDeg + 25) / 95, 0, 1);
      let idx = Math.round((1 - norm) * (SOLAR_BANDS.length - 1));
      return SOLAR_BANDS[clamp(idx, 0, SOLAR_BANDS.length - 1)];
    }
    function ensureAudio() {
      if (!state.audioCtx) {
        let AC = W.AudioContext || W.webkitAudioContext;
        if (AC) state.audioCtx = new AC();
      }
      if (state.audioCtx && state.audioCtx.state === "suspended") {
        state.audioCtx.resume();
      }
      return state.audioCtx;
    }
    function playSolarBand(band, durationSec) {
      let ctx = ensureAudio();
      if (!ctx || !band) return;
      let now = ctx.currentTime;
      let dur = durationSec || 0.65;
      let osc1 = ctx.createOscillator();
      let osc2 = ctx.createOscillator();
      let gain = ctx.createGain();
      let filt = ctx.createBiquadFilter();
      osc1.type = "sine";
      osc2.type = "triangle";
      osc1.frequency.setValueAtTime(band.hz, now);
      osc2.frequency.setValueAtTime(band.hz * 0.5, now);
      filt.type = "lowpass";
      filt.frequency.setValueAtTime(band.hz * 3.2, now);
      gain.gain.setValueAtTime(1e-4, now);
      gain.gain.exponentialRampToValueAtTime(0.11 * (band.irrad || 0.8), now + 0.03);
      gain.gain.exponentialRampToValueAtTime(1e-4, now + dur);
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
      let ms = nowMs();
      let sm = getSunMoon(ms);
      state.soundArmed = true;
      let picks = [FLEET_CLOUDS[0], FLEET_CLOUDS[6], FLEET_CLOUDS[8], FLEET_CLOUDS[state.selectedIdx]];
      picks.forEach(function(node, i) {
        let alt = solarAltitudeDeg(node.lat, node.lon, sm.sun);
        let b = bandForAltitude(alt);
        setTimeout(function() {
          playSolarBand(b, 0.95);
        }, i * 110);
      });
      updateControlPills();
    }
    function computeStationWeather(st, ms) {
      let hr = ms / 36e5;
      let wave = Math.sin(hr * 0.22 + st.lon * 0.04) * 3.8 + Math.cos(hr * 0.11 + st.lat * 0.06) * 2.1;
      let hpa = +(st.liveHpa != null ? st.liveHpa : st.baseHpa + wave).toFixed(1);
      let kt = Math.max(4, Math.round(st.liveKt != null ? st.liveKt : st.windKt + wave * 1.4));
      let wdeg = Math.round(((st.liveDeg != null ? st.liveDeg : st.windDeg + wave * 4) % 360 + 360) % 360);
      let clouds = clamp(Math.round(st.liveCloud != null ? st.liveCloud : st.cloudPct - wave * 4.5), 0, 100);
      let temp = +(st.liveTemp != null ? st.liveTemp : st.tempC + Math.sin((hr - 14) * 0.26) * 2.5).toFixed(1);
      let glyph = clouds < 22 ? "\u2600\uFE0F" : clouds < 50 ? "\u26C5" : clouds < 78 ? "\u2601\uFE0F" : hpa < 1004 ? "\u26C8\uFE0F" : "\u{1F327}\uFE0F";
      let sys = hpa >= 1018 ? "H" : hpa <= 1005 ? "L" : "\xB7";
      return { hpa, kt, deg: wdeg, clouds, temp, glyph, sys };
    }
    function syncLiveMeteorology() {
      let lats = FLEET_CLOUDS.map(function(c) {
        return c.lat.toFixed(2);
      }).join(",");
      let lons = FLEET_CLOUDS.map(function(c) {
        return c.lon.toFixed(2);
      }).join(",");
      let url = "https://api.open-meteo.com/v1/forecast?latitude=" + lats + "&longitude=" + lons + "&current=temperature_2m,cloud_cover,surface_pressure,wind_speed_10m,wind_direction_10m&wind_speed_unit=kn";
      fetch(url).then(function(r) {
        if (!r.ok) throw new Error(r.status);
        return r.json();
      }).then(function(arr) {
        let list = Array.isArray(arr) ? arr : [arr];
        list.forEach(function(item, idx) {
          let cur = item && item.current;
          let st = FLEET_CLOUDS[idx];
          if (!cur || !st) return;
          if (typeof cur.surface_pressure === "number") st.liveHpa = cur.surface_pressure;
          if (typeof cur.wind_speed_10m === "number") st.liveKt = cur.wind_speed_10m;
          if (typeof cur.wind_direction_10m === "number") st.liveDeg = cur.wind_direction_10m;
          if (typeof cur.cloud_cover === "number") st.liveCloud = cur.cloud_cover;
          if (typeof cur.temperature_2m === "number") st.liveTemp = cur.temperature_2m;
        });
        state.liveWeatherSynced = true;
        updateControlPills();
      }).catch(function() {
        state.liveWeatherSynced = false;
        updateControlPills();
      });
    }
    (function lockSharedNull() {
      let i, sn = null;
      for (i = 0; i < FLEET_CLOUDS.length; i++) {
        if (FLEET_CLOUDS[i].id === "surfaceNull" || FLEET_CLOUDS[i].organ === "null") {
          sn = i;
          break;
        }
      }
      if (sn != null) {
        state.selectedIdx = sn;
        state.activeBeacon = {
          id: "surface-null",
          lat: FLEET_CLOUDS[sn].lat,
          lon: FLEET_CLOUDS[sn].lon,
          label: FLEET_CLOUDS[sn].name,
          tri: "///tuebor.northgate.hearth"
        };
        state.mercCenterLon = FLEET_CLOUDS[sn].lon;
        state.mercCenterY = latToMercNorm(FLEET_CLOUDS[sn].lat);
      }
    })();
    W.__GaiaOuroState = state;
    W.__GaiaOuroBase = {
      DEG,
      MAX_MERC_LAT,
      LAYERS,
      OCTANTS,
      CRON_RINGS,
      SOLAR_BANDS,
      FLEET_CLOUDS,
      JET_CORRIDORS,
      state,
      DEFAULT_BEACONS,
      word512,
      feistel27,
      encodeTriWord,
      decodeTriWord,
      googleEarth3dUrl,
      googleStreetViewUrl,
      exportGaiaKml,
      clamp,
      wrapLon,
      latToMercNorm,
      mercNormToLat,
      projectMercator,
      unprojectMercator,
      projectOuroboros,
      projectGlobe,
      nadirLon,
      greatCirclePoints,
      nowMs,
      getSunMoon,
      solarAltitudeDeg,
      bandForAltitude,
      ensureAudio,
      playSolarBand,
      playSolarChord,
      computeStationWeather,
      syncLiveMeteorology
    };
    boot = function() {
    };
  })();
  var api = {
    v: 2,
    rna: true,
    boot: () => boot(),
    stack: STACK_LAW
  };
  register("ouroboros-data-math", api);
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", () => boot());
  else boot();
})();
