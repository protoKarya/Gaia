/* MEITOU protein · emitted from RNA petals/pi-orient.ts · do not hand-edit */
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

  // src/petals/pi-orient.ts
  var boot = () => {
  };
  (function() {
    "use strict";
    let R = 6371;
    let C = 299792.458;
    let HALF_CIRC = Math.PI * R;
    let FULL_CIRC = 2 * Math.PI * R;
    let LIGHT_HALF = HALF_CIRC / C;
    let LANDMARKS = {
      // ── STONE: ancient observatories ──
      "stonehenge": {
        name: "Stonehenge",
        lat: 51.1789,
        lon: -1.8262,
        kind: "stone",
        era: -3e3,
        note: "Solstice alignment. 5000 years of continuous astronomical observation. Sarsen stones oriented to midsummer sunrise and midwinter sunset."
      },
      "easter_island": {
        name: "Rapa Nui (Easter Island)",
        lat: -27.1127,
        lon: -109.3497,
        kind: "stone",
        era: -400,
        note: "Most remote inhabited place on Earth. Moai face INWARD, watching the island. 887 statues. The lichen of human presence on volcanic stone."
      },
      "uluru": {
        name: "Uluru (Ayers Rock)",
        lat: -25.3444,
        lon: 131.0369,
        kind: "stone",
        era: -65e3,
        note: "Oldest continuous civilization. Anangu Dreaming tracks. 600 million years of sandstone. The stone IS the story."
      },
      "giza": {
        name: "Great Pyramid of Giza",
        lat: 29.9792,
        lon: 31.1342,
        kind: "stone",
        era: -2560,
        note: "Oriented to true north within 3/60th of a degree. Base perimeter / height = 2\u03C0 to 0.05% accuracy. \u03C0 in stone."
      },
      "chichen_itza": {
        name: "Chich\xE9n Itz\xE1 (El Castillo)",
        lat: 20.6843,
        lon: -88.5678,
        kind: "stone",
        era: -600,
        note: "91 steps \xD7 4 sides + platform = 365. Equinox serpent shadow. Time carved in limestone."
      },
      // ── WATER: orientation by flow ──
      "detroit": {
        name: "Detroit (the center)",
        lat: 42.3314,
        lon: -83.0458,
        kind: "water",
        era: 1701,
        note: "Le D\xE9troit \u2014 the strait. Water connects Lake Huron to Lake Erie. The investigation sits here. The watering hole."
      },
      "confluence": {
        name: "Cahokia (Mississippi confluence)",
        lat: 38.6551,
        lon: -90.0615,
        kind: "water",
        era: -700,
        note: "Largest pre-Columbian city north of Mexico. Where Missouri meets Mississippi. Monks Mound: largest earthwork in the Americas."
      },
      "ganges_source": {
        name: "Gaumukh (Ganges source)",
        lat: 30.9267,
        lon: 79.0833,
        kind: "water",
        era: -1500,
        note: "Cow's mouth. Gangotri glacier at 4,000m. Source of irrigation for 400 million people. Water is core."
      },
      // ── SKY: celestial orientation ──
      "polaris": {
        name: "Polaris (via North Pole)",
        lat: 90,
        lon: 0,
        kind: "sky",
        era: null,
        note: "The one star that doesn't move. Your angle to Polaris IS your latitude. Navigation constant. The barre the dancer holds."
      },
      "south_celestial": {
        name: "South Celestial Pole (via South Pole)",
        lat: -90,
        lon: 0,
        kind: "sky",
        era: null,
        note: "No bright pole star in the south. The Southern Cross points the way. Absence as navigation \u2014 the null that orients."
      },
      // ── SIGNAL: communication landmarks ──
      "greenwich": {
        name: "Greenwich (Prime Meridian)",
        lat: 51.4769,
        lon: 0,
        kind: "signal",
        era: 1884,
        note: "Zero longitude. Time starts here. GMT/UTC origin. The arbitrary line the whole world agreed to use."
      },
      "date_line": {
        name: "International Date Line",
        lat: 0,
        lon: 180,
        kind: "signal",
        era: 1884,
        note: "Where today becomes yesterday. \u03C0 radians from Greenwich. The anti-meridian. Cross it and time jumps."
      }
    };
    function toRad(deg) {
      return deg * Math.PI / 180;
    }
    function toDeg(rad) {
      return rad * 180 / Math.PI;
    }
    function angularDistance(lat1, lon1, lat2, lon2) {
      let \u03C61 = toRad(lat1), \u03C62 = toRad(lat2);
      let \u0394\u03BB = toRad(lon2 - lon1);
      let sin\u03C61 = Math.sin(\u03C61), cos\u03C61 = Math.cos(\u03C61);
      let sin\u03C62 = Math.sin(\u03C62), cos\u03C62 = Math.cos(\u03C62);
      let sin\u0394\u03BB = Math.sin(\u0394\u03BB), cos\u0394\u03BB = Math.cos(\u0394\u03BB);
      let num = Math.sqrt(
        Math.pow(cos\u03C62 * sin\u0394\u03BB, 2) + Math.pow(cos\u03C61 * sin\u03C62 - sin\u03C61 * cos\u03C62 * cos\u0394\u03BB, 2)
      );
      let den = sin\u03C61 * sin\u03C62 + cos\u03C61 * cos\u03C62 * cos\u0394\u03BB;
      return Math.atan2(num, den);
    }
    function photonLine(id1, id2) {
      let a = LANDMARKS[id1], b = LANDMARKS[id2];
      if (!a || !b) return null;
      let \u03C3 = angularDistance(a.lat, a.lon, b.lat, b.lon);
      let arc = \u03C3 * R;
      let lightTime = arc / C;
      let piFraction = \u03C3 / Math.PI;
      return {
        from: id1,
        to: id2,
        fromName: a.name,
        toName: b.name,
        angular_rad: \u03C3,
        angular_deg: toDeg(\u03C3),
        arc_km: arc,
        light_s: lightTime,
        light_ms: lightTime * 1e3,
        light_\u03BCs: lightTime * 1e6,
        pi_fraction: piFraction,
        // σ/π — how much of half-Earth
        pi_multiple: \u03C3 / Math.PI,
        // same thing, for clarity
        bearing: initialBearing(a.lat, a.lon, b.lat, b.lon)
      };
    }
    function initialBearing(lat1, lon1, lat2, lon2) {
      let \u03C61 = toRad(lat1), \u03C62 = toRad(lat2);
      let \u0394\u03BB = toRad(lon2 - lon1);
      let y = Math.sin(\u0394\u03BB) * Math.cos(\u03C62);
      let x = Math.cos(\u03C61) * Math.sin(\u03C62) - Math.sin(\u03C61) * Math.cos(\u03C62) * Math.cos(\u0394\u03BB);
      return (toDeg(Math.atan2(y, x)) + 360) % 360;
    }
    function orient(centerId) {
      centerId = centerId || "detroit";
      let center = LANDMARKS[centerId];
      if (!center) return null;
      let bearings = [];
      for (let id in LANDMARKS) {
        if (id === centerId) continue;
        let line = photonLine(centerId, id);
        bearings.push({
          id,
          name: line.toName,
          kind: LANDMARKS[id].kind,
          bearing_deg: line.bearing,
          arc_km: line.arc_km,
          light_ms: line.light_ms,
          pi_fraction: line.pi_fraction,
          era: LANDMARKS[id].era
        });
      }
      bearings.sort(function(a, b) {
        return a.bearing_deg - b.bearing_deg;
      });
      return {
        center: centerId,
        centerName: center.name,
        lat: center.lat,
        lon: center.lon,
        landmarks: bearings,
        // π summary
        halfEarth_km: HALF_CIRC,
        lightHalfEarth_ms: LIGHT_HALF * 1e3,
        // the farthest landmark gives the widest angle
        maxArc: bearings.reduce(function(m, b) {
          return b.arc_km > m ? b.arc_km : m;
        }, 0),
        // total π-fraction covered (sum of all arcs / half-circ)
        coverage: bearings.reduce(function(s, b) {
          return s + b.pi_fraction;
        }, 0)
      };
    }
    function timeBraid(centerId) {
      let o = orient(centerId);
      if (!o) return null;
      let pi2_s = Math.PI * Math.PI;
      let pi2_ms = pi2_s * 1e3;
      return {
        center: o.centerName,
        photon_lines: o.landmarks.map(function(lm) {
          return {
            to: lm.name,
            light_ms: Math.round(lm.light_ms * 1e3) / 1e3,
            pi_fraction: Math.round(lm.pi_fraction * 1e4) / 1e4,
            // how many photon trips fit in one π² bus cycle
            trips_per_pi2: Math.round(pi2_ms / lm.light_ms),
            kind: lm.kind
          };
        }),
        constants: {
          half_earth_ms: Math.round(LIGHT_HALF * 1e3 * 1e3) / 1e3,
          full_earth_ms: Math.round(LIGHT_HALF * 2 * 1e3 * 1e3) / 1e3,
          pi2_bus_ms: Math.round(pi2_ms),
          pi3_bus_ms: Math.round(pi2_s * Math.PI * 1e3),
          pi4_bus_ms: Math.round(pi2_s * Math.PI * Math.PI * 1e3),
          // π² bus cycle / half-Earth photon = how many times light
          // crosses half the planet in one bus tick
          pi2_over_halfEarth: Math.round(pi2_ms / (LIGHT_HALF * 1e3))
        }
      };
    }
    function polarisAngle(id) {
      let lm = LANDMARKS[id];
      if (!lm) return null;
      return {
        landmark: lm.name,
        latitude: lm.lat,
        polaris_elevation: lm.lat,
        // degrees above horizon
        quarter_earth_fraction: Math.abs(lm.lat) / 90,
        pi_half_fraction: toRad(Math.abs(lm.lat)) / (Math.PI / 2),
        hemisphere: lm.lat >= 0 ? "north" : "south",
        note: lm.lat >= 0 ? "Polaris sits " + lm.lat.toFixed(1) + "\xB0 above your horizon" : "Polaris is " + Math.abs(lm.lat).toFixed(1) + "\xB0 below your horizon (use Southern Cross)"
      };
    }
    window.PiOrient = {
      landmarks: LANDMARKS,
      photonLine,
      orient,
      timeBraid,
      polarisAngle,
      angularDistance,
      constants: {
        R,
        // Earth radius (km)
        C,
        // speed of light (km/s)
        halfCirc: HALF_CIRC,
        // π × R (km)
        fullCirc: FULL_CIRC,
        // 2π × R (km)
        lightHalf_s: LIGHT_HALF,
        // photon time for half-Earth
        lightFull_s: LIGHT_HALF * 2
        // photon time for full-Earth
      }
    };
    console.log("[pi-orient] " + Object.keys(LANDMARKS).length + " landmarks loaded \xB7 half-Earth = " + Math.round(HALF_CIRC) + " km \xB7 photon half = " + (LIGHT_HALF * 1e3).toFixed(1) + " ms \xB7 \u03C0\xB2 bus = " + Math.round(Math.PI * Math.PI * 1e3) + " ms");
    boot = function() {
    };
  })();
  var api = {
    v: 2,
    rna: true,
    boot: () => boot(),
    stack: STACK_LAW
  };
  register("pi-orient", api);
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", () => boot());
  else boot();
})();
