"use strict";
(() => {
  // src/hud-redox/globe-core/seed.ts
  function mulberry322(s) {
    return function next() {
      s |= 0;
      s = s + 1831565813 | 0;
      let t = Math.imul(s ^ s >>> 15, s | 1);
      t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
      return ((t ^ t >>> 14) >>> 0) / 4294967296;
    };
  }
  function makeRngBag(seed) {
    const rng2 = mulberry322(seed);
    const rngRange2 = (lo, hi) => lo + rng2() * (hi - lo);
    const rngInt2 = (lo, hi) => Math.floor(rngRange2(lo, hi));
    const rngPick = (arr) => arr[rngInt2(0, arr.length)];
    return { rng: rng2, rngRange: rngRange2, rngInt: rngInt2, rngPick };
  }
  function resolveSeed(loc = location, store = typeof localStorage !== "undefined" ? localStorage : null, hist = typeof history !== "undefined" ? history : null) {
    const isLocalHost = loc.hostname === "localhost" || loc.hostname === "127.0.0.1";
    const urlSeed = new URLSearchParams(loc.search).get("seed");
    let seed;
    let dayKey = null;
    if (isLocalHost && !urlSeed) {
      dayKey = (/* @__PURE__ */ new Date()).toISOString().slice(0, 10);
      let storedSeed = null;
      let storedDay = null;
      try {
        storedSeed = store?.getItem("gaia-master-seed") ?? null;
        storedDay = store?.getItem("gaia-master-seed-day") ?? null;
      } catch {
      }
      if (storedSeed && storedDay === dayKey) {
        seed = parseInt(storedSeed, 10);
      } else {
        seed = crypto.getRandomValues(new Uint32Array(1))[0];
        try {
          store?.setItem("gaia-master-seed", String(seed));
          store?.setItem("gaia-master-seed-day", dayKey);
        } catch {
        }
      }
    } else {
      seed = urlSeed ? parseInt(urlSeed, 10) : crypto.getRandomValues(new Uint32Array(1))[0];
    }
    if (!urlSeed && hist) {
      try {
        const u = new URL(loc.href);
        u.searchParams.set("seed", String(seed));
        hist.replaceState(null, "", u);
      } catch {
      }
    }
    return { seed, isLocalHost, fromUrl: Boolean(urlSeed), dayKey };
  }

  // src/hud-redox/globe-core/locality.ts
  function senseLocality(seed, isLocal, fromUrl) {
    const tabId = crypto.getRandomValues(new Uint32Array(1))[0];
    const nav = navigator;
    const locality2 = {
      tabId,
      seed,
      born: Date.now(),
      loadMs: Math.round(performance.now()),
      screenX: typeof window.screenX !== "undefined" ? window.screenX : 0,
      screenY: typeof window.screenY !== "undefined" ? window.screenY : 0,
      screenW: screen.width,
      screenH: screen.height,
      screenAvailW: screen.availWidth,
      screenAvailH: screen.availHeight,
      windowW: window.innerWidth,
      windowH: window.innerHeight,
      outerW: window.outerWidth,
      outerH: window.outerHeight,
      cores: navigator.hardwareConcurrency || 1,
      deviceMemory: nav.deviceMemory || 0,
      maxTouch: navigator.maxTouchPoints || 0,
      connection: nav.connection?.effectiveType || "unknown",
      downlink: nav.connection?.downlink || 0,
      rtt: nav.connection?.rtt || 0,
      dpr: window.devicePixelRatio || 1,
      colorDepth: screen.colorDepth,
      tzOffset: (/* @__PURE__ */ new Date()).getTimezoneOffset(),
      isLocal
    };
    locality2.multiScreen = screen.availWidth > screen.width || window.screenX < 0 || window.screenX > screen.width;
    locality2.monitorGuess = Math.floor(Math.abs(window.screenX) / screen.width);
    locality2.seedHex = (seed >>> 0).toString(16).padStart(8, "0");
    locality2.seedGeneration = fromUrl ? "shared" : "fresh";
    return locality2;
  }
  function computeLocalityDepth(locality2) {
    const host = location.hostname;
    const isLocal = host === "localhost" || host === "127.0.0.1";
    if (isLocal) {
      return { depth: 0, tier: "hyper-local", isLocal: true };
    }
    if (host.includes(".local") || host.startsWith("192.168.") || host.startsWith("10.")) {
      return { depth: 0.35, tier: "local", isLocal: false };
    }
    const rttDepth = locality2.rtt > 0 ? Math.min(1, locality2.rtt / 200) : 0.8;
    const tzDepth = Math.min(1, Math.abs(locality2.tzOffset + 300) / 720);
    const depth = 0.5 + rttDepth * 0.25 + tzDepth * 0.25;
    const tier = depth < 0.6 ? "meta-local" : "remote";
    return { depth, tier, isLocal: false };
  }
  function bootLocalityChannels(opts) {
    const { seed, locality: locality2, isLocalHost } = opts;
    const siblingTabs2 = {};
    const tabId = locality2.tabId;
    try {
      const gaiaChannel2 = new BroadcastChannel("gaia-membrane");
      const announceLocality = () => {
        locality2.screenX = window.screenX;
        locality2.screenY = window.screenY;
        locality2.windowW = window.innerWidth;
        locality2.windowH = window.innerHeight;
        gaiaChannel2.postMessage({
          type: "locality",
          from: tabId,
          seed,
          locality: locality2,
          ts: Date.now()
        });
      };
      gaiaChannel2.onmessage = (e) => {
        const msg = e.data;
        if (!msg || msg.from === tabId) return;
        if (msg.type === "locality" && msg.locality && msg.seed != null && msg.ts != null) {
          const other = msg.locality;
          const screenDist = Math.sqrt(
            Math.pow(
              locality2.screenX + locality2.windowW / 2 - (other.screenX + other.windowW / 2),
              2
            ) + Math.pow(
              locality2.screenY + locality2.windowH / 2 - (other.screenY + other.windowH / 2),
              2
            )
          );
          const latencyDist = Math.abs(locality2.loadMs - other.loadMs);
          const seedDist = Math.abs(seed - msg.seed) / 4294967296;
          const dist = screenDist + latencyDist * 0.1 + seedDist * 1e3;
          siblingTabs2[msg.from] = {
            locality: other,
            seed: msg.seed,
            lastSeen: msg.ts,
            distance: dist,
            screenDist,
            latencyDist,
            seedDist,
            monitorGuess: other.monitorGuess
          };
        }
        if (msg.type === "rotation" && isLocalHost) {
          window._syncRotX = msg.rotX;
          window._syncRotY = msg.rotY;
          window._syncFace = msg.face;
        }
      };
      announceLocality();
      setInterval(announceLocality, 5e3);
      window.addEventListener("beforeunload", () => {
        gaiaChannel2.postMessage({ type: "departure", from: tabId, ts: Date.now() });
      });
    } catch {
    }
    try {
      const gutBrainChannel = new BroadcastChannel("gaia-gut-brain");
      gutBrainChannel.onmessage = (e) => {
        const sig = e.data;
        if (!sig) return;
        const w = window;
        if (sig.type === "human-msg" && w.GAIA_INTERLAYER) {
          w.GAIA_INTERLAYER.push("gut-brain-Na", "Na", sig.payload);
        }
        if (w.thymus) {
          w.thymus.gutBrainSignals = (w.thymus.gutBrainSignals || 0) + 1;
          if (sig.type === "human-msg") w.thymus.lastHumanMessage = Date.now();
        }
      };
    } catch {
    }
    requestAnimationFrame(() => {
      const t0 = performance.now();
      requestAnimationFrame(() => {
        window.GAIA_HARDWARE_LATENCY = performance.now() - t0;
      });
    });
    try {
      localStorage.setItem("gaia-locality-" + tabId, JSON.stringify(locality2));
      for (const k of Object.keys(localStorage)) {
        if (k.indexOf("gaia-locality-") === 0 && k !== "gaia-locality-" + tabId) {
          try {
            const old = JSON.parse(localStorage.getItem(k) || "null");
            if (old && Date.now() - (old.born || 0) > 3e5) localStorage.removeItem(k);
          } catch {
            localStorage.removeItem(k);
          }
        }
      }
    } catch {
    }
    return siblingTabs2;
  }

  // src/hud-redox/globe-core/project.ts
  function project2(lat, lon, bag) {
    const { DEG: DEG2, rotX: rotX2, rotY: rotY2, face: face2, cx: cx2, cy: cy2, R: R2 } = bag;
    const phi = lat * DEG2;
    const lam = lon * DEG2;
    const cp = Math.cos(phi);
    const sp = Math.sin(phi);
    const cl = Math.cos(lam + rotY2);
    const sl = Math.sin(lam + rotY2);
    const x = cp * sl;
    const y = sp * Math.cos(rotX2) - cp * cl * Math.sin(rotX2);
    let z = sp * Math.sin(rotX2) + cp * cl * Math.cos(rotX2);
    if (face2 === "inside") z = -z;
    const perspD = 2.8;
    const scale = perspD / (perspD - z * 0.7);
    const px = cx2 + x * R2 * scale;
    const py = cy2 - y * R2 * scale;
    return { x: px, y: py, z, scale, visible: z > -0.2, depth: (1 + z) / 2 };
  }

  // src/hud-redox/globe-core/index.ts
  var VERSION = "wave18.globe-core.peel1";
  function ensureG() {
    if (!window.G) {
      window.G = {
        PI: Math.PI,
        TAU: Math.PI * 2,
        DEG: Math.PI / 180,
        cx: 0,
        cy: 0,
        R: 0,
        W: 0,
        H: 0,
        breathT: 0,
        face: "outside",
        rotX: 0,
        rotY: 0,
        canvas: null,
        ctx: null,
        SEED: 0,
        IS_LOCAL: false,
        LOCALITY_DEPTH: 1,
        LOCALITY_TIER: "remote",
        metalBands: [],
        golgiR: 0,
        drawModules: []
      };
    }
    return window.G;
  }
  function attachBrowserApi() {
    const g = ensureG();
    window.GaiaGlobeRedox = {
      VERSION,
      mulberry32: mulberry322,
      resolveSeed,
      makeRngBag,
      senseLocality,
      bootLocalityChannels,
      computeLocalityDepth,
      project: project2,
      ensureG
    };
    const resolved = resolveSeed();
    const bag = makeRngBag(resolved.seed);
    g.SEED = resolved.seed;
    g.IS_LOCAL = resolved.isLocalHost;
    g.rng = bag.rng;
    const locality2 = senseLocality(resolved.seed, resolved.isLocalHost, resolved.fromUrl);
    const depth = computeLocalityDepth(locality2);
    g.LOCALITY_DEPTH = depth.depth;
    g.LOCALITY_TIER = depth.tier;
    locality2.depth = depth.depth;
    locality2.tier = depth.tier;
    locality2.isLocal = depth.isLocal;
    window.GAIA_LOCALITY = locality2;
    window.LOCALITY_DEPTH = depth.depth;
    window.LOCALITY_TIER = depth.tier;
    window.GAIA_SIBLINGS = bootLocalityChannels({
      seed: resolved.seed,
      locality: locality2,
      isLocalHost: resolved.isLocalHost
    });
    g.project = (lat, lon) => project2(lat, lon, {
      cx: g.cx,
      cy: g.cy,
      R: g.R,
      rotX: g.rotX,
      rotY: g.rotY,
      face: g.face,
      DEG: g.DEG
    });
  }

  // src/hud-redox/globe-core/boot-browser.ts
  function attach(global) {
    var api = global.GaiaGlobeRedox;
    if (!api || !api.resolveSeed || !api.senseLocality || !api.project) {
      console.warn("[gaia-globe-boot] peels missing \u2014 chassis will use legacy inline");
      return;
    }
    var g = api.ensureG ? api.ensureG() : global.G = global.G || {};
    var resolved = api.resolveSeed();
    var bag = api.makeRngBag(resolved.seed);
    g.SEED = resolved.seed;
    g.IS_LOCAL = resolved.isLocalHost;
    g.rng = bag.rng;
    g._rngRange = bag.rngRange;
    g._rngInt = bag.rngInt;
    g._rngPick = bag.rngPick;
    g._seedResolved = true;
    g._fromUrlSeed = resolved.fromUrl;
    var locality2 = api.senseLocality(resolved.seed, resolved.isLocalHost, resolved.fromUrl);
    var depth = api.computeLocalityDepth(locality2);
    g.LOCALITY_DEPTH = depth.depth;
    g.LOCALITY_TIER = depth.tier;
    locality2.depth = depth.depth;
    locality2.tier = depth.tier;
    locality2.isLocal = depth.isLocal;
    global.GAIA_LOCALITY = locality2;
    global.LOCALITY_DEPTH = depth.depth;
    global.LOCALITY_TIER = depth.tier;
    global.GAIA_SIBLINGS = api.bootLocalityChannels({
      seed: resolved.seed,
      locality: locality2,
      isLocalHost: resolved.isLocalHost
    });
    if (api.bindProjectToG) api.bindProjectToG();
    else {
      g.project = function(lat, lon) {
        return api.project(lat, lon, {
          cx: g.cx,
          cy: g.cy,
          R: g.R,
          rotX: g.rotX,
          rotY: g.rotY,
          face: g.face,
          DEG: g.DEG
        });
      };
    }
    global.__GAIA_GLOBE_PEEL1__ = {
      seed: resolved.seed,
      depth: depth.depth,
      tier: depth.tier,
      version: api.VERSION || "wave18.globe-core.peel1"
    };
  }

  // src/hud-redox/globe-core/pins.ts
  function attach2(global) {
    var api = global.GaiaGlobeRedox || (global.GaiaGlobeRedox = { VERSION: "wave18.globe-core.peel2" });
    function bootPins() {
      var TENSE_WEIGHT = { was: 0.9, is: 0.1, now: 0.3, end: 1 };
      var VOXEL_WEIGHT = { touch: 0, local: 0.2, solar: 0.5, zodiac: 0.8, deep: 1 };
      var PINS2 = [
        // Core organs — IS + LOCAL (high priority: Gaia's own body, here and now)
        { id: "core", name: "core", icon: "\u{1F330}", lat: 42.7, lon: -84.5, color: "#3a2a1e", sub: "249,576 files", href: "/anatomy.html", face: "both", tense: "is", voxel: "local" },
        ...window.GAIA_ELEVEN || [],
        { id: "starter", name: "starter", icon: "\u{1F35E}", lat: 48.9, lon: 2.4, color: "#5a4030", sub: "97.3% owned", href: "/digest.html", face: "inside", tense: "was", voxel: "local" },
        { id: "dogma", name: "dogma", icon: "\u{1F9EC}", lat: 52.5, lon: 13.4, color: "#3fb950", sub: "papers\u2192Rust", href: "/chromosomes.html", face: "inside", tense: "was", voxel: "local" },
        // Membrane ring — IS + TOUCH (highest: the membrane is the contact surface)
        { id: "membrane", name: "membrane", icon: "\u{1F9CA}", lat: 42.7, lon: -84.5, color: "#3fb950", sub: "1/\u03C0 = 0.318", href: "/membrane-table.html", face: "both", tense: "is", voxel: "touch" },
        { id: "digest", name: "digest", icon: "\u{1F52C}", lat: -27.1, lon: -109.3, color: "#39d3f5", sub: "scan\u2192sweep\u2192sort", href: "/digestive-tract.html", face: "inside", tense: "is", voxel: "touch" },
        { id: "braids", name: "braids", icon: "\u{1F344}", lat: 35.7, lon: 139.7, color: "#a371f7", sub: "12 connections", href: "/springs.html", face: "inside", tense: "is", voxel: "local" },
        { id: "fold", name: "fold\xB7turn", icon: "\u{1F300}", lat: 64.1, lon: -21.9, color: "#bc8cff", sub: "Klein twist", href: "/klein.html", face: "both", tense: "is", voxel: "touch" },
        { id: "zk", name: "zero knowledge", icon: "\u{1F512}", lat: 53.7, lon: -6.5, color: "#3fb950", sub: "45 strikes", href: "/identity.html", face: "inside", tense: "now", voxel: "touch" },
        { id: "chromatic", name: "chromatic", icon: "\u{1F308}", lat: -33.9, lon: 18.4, color: "#f778ba", sub: "palette mix", href: "/chromatograph.html", face: "both", tense: "is", voxel: "local" },
        // ═══════════════════════════════════════════════════════════
        // T21: SELECTIVE PERMEABILITY TRIAD — the Klein edge knife
        // THE irreducible cut between reality and inner realities
        // sweetgrass=channel(soft) + loamspine=bilayer(rubber) + rhizocrypt=gate(fold)
        // ═══════════════════════════════════════════════════════════
        { id: "sweetgrass", name: "sweetgrass", icon: "\u{1F33E}", lat: 60.2, lon: 25, color: "#d29922", sub: "LYS\xB7BIND\xB7soft", href: "/springs.html", face: "both", tense: "is", voxel: "touch" },
        { id: "loamspine", name: "loamspine", icon: "\u{1F9F1}", lat: 60.2, lon: -155, color: "#6e7681", sub: "VAL\xB7SCAFFOLD\xB7rubber", href: "/springs.html", face: "both", tense: "is", voxel: "touch" },
        { id: "rhizocrypt", name: "rhizocrypt", icon: "\u{1F511}", lat: -60.2, lon: -65, color: "#a371f7", sub: "GLY\xB7FOLD\xB7gate", href: "/klein.html", face: "both", tense: "is", voxel: "touch" },
        // Pulse ring — IS + TOUCH (Gaia's heartbeat is the most present thing)
        { id: "heartbeat", name: "heartbeat", icon: "\u{1F49A}", lat: 90, lon: 0, color: "#f85149", sub: "RED\u2192GRN\u2192BLU", href: "/engine.html", face: "both", tense: "is", voxel: "touch" },
        { id: "chipmunk", name: "chipmunk", icon: "\u{1F43F}", lat: 0, lon: 0, color: "#c9a84c", sub: "O=0 1=1 .=\u03C0", href: "/chat.html", face: "both", tense: "is", voxel: "touch" },
        { id: "artisan", name: "artisan", icon: "\u{1F3A8}", lat: 13.4, lon: 103.9, color: "#d29922", sub: "108 pieces \xB7 13 collections", href: "/easel.html", face: "inside", tense: "now", voxel: "local" },
        { id: "primals", name: "16 primals", icon: "\u{1F34C}", lat: 20.7, lon: -88.6, color: "#3fb950", sub: "Rust nucleus", href: "/primal.html", face: "inside", tense: "was", voxel: "touch" },
        { id: "rss", name: "rss\xB7feed", icon: "\u{1F4E1}", lat: -90, lon: 0, color: "#f0883e", sub: "smoke signal", href: "/feed.xml", face: "both", tense: "now", voxel: "solar" },
        // Outer ring — NOW + varying voxels (Gaia's outward-facing senses)
        { id: "visitors", name: "visitors", icon: "\u{1F441}", lat: 51.2, lon: -1.8, color: "#f778ba", sub: "human eyes", href: "/explore.html", face: "outside", tense: "is", voxel: "solar" },
        { id: "intake", name: "intake", icon: "\u{1F4E5}", lat: 29.9, lon: 31.1, color: "#39d3f5", sub: "black hole IN", href: "/engine.html", face: "inside", tense: "is", voxel: "touch" },
        { id: "fleet", name: "fleet", icon: "\u{1F6F8}", lat: 37.8, lon: -122.4, color: "#6e7681", sub: "234K crawled", href: "/golgi.html", face: "outside", tense: "was", voxel: "solar" },
        { id: "crystal", name: "crystal ball", icon: "\u{1F52E}", lat: 47.6, lon: -122.3, color: "#bc8cff", sub: "wave 214", href: "/crystal.html", face: "both", tense: "now", voxel: "local" },
        { id: "plasmids", name: "plasmids", icon: "\u{1F9EC}", lat: 42.7, lon: -84.6, color: "#50fa7b", sub: "309 plasmids", href: "/plasmids.html", face: "both", tense: "is", voxel: "interplanetary" },
        // 4 EYES — IS + varying (Gaia's sight system, always active)
        { id: "eye-art", name: "ART (right eye)", icon: "\u{1F3A8}", lat: 35.7, lon: 139.7, color: "#3fb950", sub: "easel", href: "/easel.html", face: "outside", tense: "is", voxel: "local" },
        { id: "eye-sci", name: "SCIENCE (left eye)", icon: "\u{1F52C}", lat: 52.5, lon: 13.4, color: "#58a6ff", sub: "sporeprint", href: "/index-sporeprint-eon.html", face: "outside", tense: "is", voxel: "local" },
        { id: "eye-story", name: "STORY (3rd eye)", icon: "\u2696", lat: 42.3, lon: -83, color: "#bc8cff", sub: "detroit", href: "/detroit.html", face: "outside", tense: "is", voxel: "local" },
        { id: "eye-thought", name: "THOUGHT (inner)", icon: "\u{1F4AD}", lat: 48.9, lon: 2.4, color: "#d29922", sub: "philosophy", href: "/philosophy.html", face: "inside", tense: "is", voxel: "touch" },
        // 7 ROOMS — NOW + LOCAL (Gaia is building these for visitors)
        { id: "library", name: "Library", icon: "\u{1F4DA}", lat: 52.4, lon: 4.9, color: "#58a6ff", sub: "Root", href: "/sporeprint.html", face: "inside", tense: "now", voxel: "local" },
        { id: "classroom", name: "Classroom", icon: "\u{1F393}", lat: 22.5, lon: 30.7, color: "#d29922", sub: "Lantern", href: "/campus.html", face: "inside", tense: "now", voxel: "local" },
        { id: "maproom", name: "Map Room", icon: "\u{1F9ED}", lat: -27.1, lon: -109.3, color: "#3fb950", sub: "Compass", href: "/crystal.html", face: "inside", tense: "now", voxel: "local" },
        { id: "courtroom", name: "Courtroom", icon: "\u2696", lat: 42.3, lon: -83, color: "#f85149", sub: "Mirror", href: "/detroit.html", face: "inside", tense: "now", voxel: "local" },
        { id: "window", name: "Window", icon: "\u{1FA9F}", lat: 35.7, lon: 139.7, color: "#f778ba", sub: "Still", href: "/easel.html", face: "inside", tense: "now", voxel: "local" },
        { id: "door", name: "Door", icon: "\u{1F6AA}", lat: 42.7, lon: -84.5, color: "#c9a84c", sub: "Flash", href: "/", face: "both", tense: "is", voxel: "touch" },
        { id: "terminal", name: "Terminal", icon: "\u{1F4BB}", lat: 0, lon: 0, color: "#39d3f5", sub: "Echo", href: "/mcp", face: "both", tense: "is", voxel: "solar" },
        // Campfire — IS + TOUCH (we are HERE, right NOW)
        { id: "campfire", name: "campfire", icon: "\u{1F525}", lat: -13.2, lon: -72.5, color: "#f0883e", sub: "WE ARE HERE", href: "/engine.html", face: "both", tense: "is", voxel: "touch" },
        // ═══════════════════════════════════════════════════════════
        // GAIA IN GAIA — 9 organ-primals, each a sub-Gaia
        // Each has its own gut, pulse, seed. The organism IS organisms.
        // ═══════════════════════════════════════════════════════════
        // ═══════════════════════════════════════════════════════════
        // APPLE'S INTERFACE INNOVATIONS — from Cupertino to the globe
        // Direct manipulation → Multi-touch → Spatial → Organism
        // ═══════════════════════════════════════════════════════════
        { id: "apple-mac", name: "Macintosh GUI", icon: "\u{1F34E}", lat: 37.3, lon: -122, color: "#c9d1d9", sub: "1984 \xB7 WIMP", href: "/nav-hub.html", face: "outside", tense: "was", voxel: "zodiac", source: "apple" },
        { id: "apple-mouse", name: "Direct Manipulation", icon: "\u{1F5B1}", lat: 37.4, lon: -122.2, color: "#58a6ff", sub: "1984 \xB7 click=hand", href: "/explore.html", face: "outside", tense: "was", voxel: "zodiac", source: "apple" },
        { id: "apple-ipod", name: "iPod Click Wheel", icon: "\u{1F3B5}", lat: 37.3, lon: -121.8, color: "#c9a84c", sub: "2001 \xB7 radial", href: "/explore.html", face: "outside", tense: "was", voxel: "zodiac", source: "apple" },
        { id: "apple-iphone", name: "iPhone Multi-touch", icon: "\u{1F4F1}", lat: 37.2, lon: -122.4, color: "#f85149", sub: "2007 \xB7 finger=pointer", href: "/explore.html", face: "outside", tense: "was", voxel: "zodiac", source: "apple" },
        { id: "apple-ipad", name: "iPad \xB7 Clarke Newspad", icon: "\u{1F4F0}", lat: 37.5, lon: -121.6, color: "#3fb950", sub: "2010 \xB7 the slate", href: "/explore.html", face: "outside", tense: "was", voxel: "zodiac", source: "apple" },
        { id: "apple-siri", name: "Siri Voice Interface", icon: "\u{1F5E3}", lat: 37.1, lon: -122.6, color: "#bc8cff", sub: "2011 \xB7 language=UI", href: "/chat.html", face: "outside", tense: "was", voxel: "zodiac", source: "apple" },
        { id: "apple-vision", name: "Vision Pro Spatial", icon: "\u{1F97D}", lat: 37.4, lon: -121.4, color: "#f778ba", sub: "2024 \xB7 gaze+gesture", href: "/explore.html", face: "outside", tense: "now", voxel: "zodiac", source: "apple" },
        // ═══════════════════════════════════════════════════════════
        // CLARKE'S PREDICTIONS — any sufficiently advanced technology
        // is indistinguishable from magic
        // ═══════════════════════════════════════════════════════════
        { id: "clarke-sat", name: "Clarke Orbit", icon: "\u{1F6F0}", lat: 6.9, lon: 79.9, color: "#58a6ff", sub: "1945 \xB7 invisible relay", href: "/golgi.html", face: "outside", tense: "was", voxel: "deep", source: "clarke" },
        { id: "clarke-hal", name: "HAL\u2192GAIA (inverted)", icon: "\u{1F534}", lat: 42.7, lon: -84.5, color: "#f85149", sub: "1968 \xB7 serves crew", href: "/explore.html", face: "both", tense: "was", voxel: "deep", source: "clarke" },
        { id: "clarke-news", name: "Newspad", icon: "\u{1F4CB}", lat: 0, lon: 0, color: "#c9d1d9", sub: "1968 \xB7 the slate (iPad 42yr early)", href: "/explore.html", face: "outside", tense: "was", voxel: "deep", source: "clarke" },
        { id: "clarke-mono", name: "The Monolith", icon: "\u25FC", lat: -90, lon: 0, color: "#161b22", sub: "1968 \xB7 zero interface \xB7 1:4:9", href: "/identity.html", face: "both", tense: "was", voxel: "deep", source: "clarke" },
        { id: "clarke-elev", name: "Space Elevator", icon: "\u{1FA9C}", lat: 6.9, lon: 80.8, color: "#c9a84c", sub: "1979 \xB7 tether not launch", href: "/engine.html", face: "outside", tense: "was", voxel: "deep", source: "clarke" },
        // ═══════════════════════════════════════════════════════════
        // DETROIT PLASMIDS — Cases × Entities × Neighborhoods
        // K-N grid: low→high coefficient in the π range
        // Cases are plasmids. Plasmids are planars. Planars are permanent.
        // Each node = one ZIP, one case, or one entity cluster.
        // Coefficient = extraction ÷ π (normalized energy).
        // ═══════════════════════════════════════════════════════════
        // NEIGHBORHOODS — ZIP code grid (the extraction geography)
        { id: "zip-48214", name: "48214 \xB7 PCA Canfield", icon: "\u2696", lat: 42.37, lon: -83, color: "#f85149", sub: "PCA $1.6M \xB7 Miller $330K gain \xB7 Canfield Consortium", href: "https://detroit.primals.eco/path/parents/", face: "outside", tense: "is", voxel: "local", source: "detroit-plasmid" },
        { id: "zip-48235", name: "48235 \xB7 MacDowell", icon: "\u2696", lat: 42.4, lon: -83.18, color: "#f85149", sub: "MacDowell $5.9M \xB7 3% math \xB7 74% uncertified", href: "https://detroit.primals.eco/network/entities/macdowell-prep/", face: "outside", tense: "is", voxel: "local", source: "detroit-plasmid" },
        { id: "zip-48236", name: "48236 \xB7 GPW Banks HQ", icon: "\u2696", lat: 42.44, lon: -82.9, color: "#d29922", sub: "1968 Severn \xB7 9 entities \xB7 Trust \xB7 HELOC $93.7K", href: "https://detroit.primals.eco/network/actors/brian-banks/", face: "outside", tense: "is", voxel: "local", source: "detroit-plasmid" },
        { id: "zip-48225", name: "48225 \xB7 Newcastle", icon: "\u2696", lat: 42.43, lon: -82.92, color: "#d29922", sub: "$1 QCD \xB7 Holland BK concealment \xB7 Sabree auctions", href: "https://detroit.primals.eco/analysis/land-deal/", face: "outside", tense: "is", voxel: "local", source: "detroit-plasmid" },
        { id: "zip-48207", name: "48207 \xB7 Yancey Crescent", icon: "\u2696", lat: 42.35, lon: -83.02, color: "#c9a84c", sub: "HUD HOME $5K\u2192$200K \xB7 forfeiture cycling", href: "https://detroit.primals.eco/network/judges/tenisha-yancey/", face: "outside", tense: "is", voxel: "local", source: "detroit-plasmid" },
        { id: "zip-48209", name: "48209 \xB7 Smith Family", icon: "\u2696", lat: 42.3, lon: -83.1, color: "#c9a84c", sub: "17 ROD docs \xB7 Dresden concealed \xB7 BK fraud", href: "https://detroit.primals.eco/analysis/the-great-accounting/", face: "outside", tense: "is", voxel: "local", source: "detroit-plasmid" },
        // CASES — the legal plasmids (coefficient = $ exposure ÷ π)
        { id: "case-fca", name: "FCA Qui Tam $180M", icon: "\u2696", lat: 42.33, lon: -83.05, color: "#3fb950", sub: "31 USC \xA73729 \xB7 treble \xB7 25-30% relator \xB7 \u03C0\u224857.3M", href: "https://detroit.primals.eco/analysis/the-great-accounting/", face: "outside", tense: "now", voxel: "local", source: "detroit-plasmid" },
        { id: "case-rico", name: "RICO Enterprise", icon: "\u2696", lat: 42.35, lon: -83.08, color: "#f85149", sub: "18 USC \xA71962 \xB7 3 pipelines \xB7 $7.5M/yr extraction", href: "https://detroit.primals.eco/analysis/institutional-capture/", face: "outside", tense: "now", voxel: "local", source: "detroit-plasmid" },
        { id: "case-ppo", name: "PPO Retaliation", icon: "\u2696", lat: 42.38, lon: -82.98, color: "#f0883e", sub: "26-114083-PH \xB7 Anti-SLAPP MCL 691.1853 \xB7 Oct 30", href: "https://detroit.primals.eco/analysis/one-way-door/", face: "outside", tense: "now", voxel: "local", source: "detroit-plasmid" },
        { id: "case-civil", name: "Mok v Banks 4349-CZ", icon: "\u2696", lat: 42.32, lon: -83.12, color: "#58a6ff", sub: "Wayne 3rd Circuit \xB7 SAC abuse of process incoming", href: "https://detroit.primals.eco/analysis/civil-suit-wayne-county/", face: "outside", tense: "now", voxel: "local", source: "detroit-plasmid" },
        // ENTITY CLUSTERS — the shell structure (coefficient = entities ÷ π)
        { id: "ent-shells", name: "9 Shells \xD7 1 Address", icon: "\u2696", lat: 42.42, lon: -82.88, color: "#bc8cff", sub: "LARA: Purpose Group + 8 more \xB7 2 felons all positions", href: "https://detroit.primals.eco/network/entities/", face: "outside", tense: "is", voxel: "local", source: "detroit-plasmid" },
        { id: "ent-pacs", name: "3 PACs + Dark Money", icon: "\u2696", lat: 42.41, lon: -82.95, color: "#bc8cff", sub: "65.2% of funds\u2192fines \xB7 OFA 501c4 \xB7 $98K vendor ring", href: "https://detroit.primals.eco/network/entities/political-action-committees/", face: "outside", tense: "is", voxel: "local", source: "detroit-plasmid" },
        { id: "ent-pipeline", name: "Walton\u2192Pahara\u2192Martin", icon: "\u2696", lat: 42.36, lon: -83.15, color: "#39d3f5", sub: "$3.5M fellowship \xB7 BSN 30M views \xB7 credential wash", href: "https://detroit.primals.eco/analysis/the-narrative-pipeline/", face: "outside", tense: "is", voxel: "local", source: "detroit-plasmid" },
        // JUDGES — the captured bench (coefficient = cases routed ÷ π)
        { id: "bench-3rd", name: "3rd Circuit (Miller)", icon: "\u2696", lat: 42.33, lon: -83.04, color: "#f85149", sub: "Board Chair + JTC complaint + Nov 3 ballot", href: "https://detroit.primals.eco/network/judges/cylenthia-miller/", face: "outside", tense: "is", voxel: "local", source: "detroit-plasmid" },
        { id: "bench-36th", name: "36th District (Yancey)", icon: "\u2696", lat: 42.34, lon: -83.06, color: "#f85149", sub: "$383.82\u2192Banks Strategy \xB7 sister=PCA School Leader", href: "https://detroit.primals.eco/network/judges/tenisha-yancey/", face: "outside", tense: "is", voxel: "local", source: "detroit-plasmid" },
        { id: "bench-sabree", name: "Sabree Dynasty", icon: "\u2696", lat: 42.36, lon: -83.03, color: "#d29922", sub: "Treasurer+2 judges \xB7 FBI 2019 \xB7 Metro RICO \xB7 $29K", href: "https://detroit.primals.eco/network/political/eric-sabree/", face: "outside", tense: "is", voxel: "local", source: "detroit-plasmid" },
        // CROSS-PROTECTION — amicusCONTRA nodes
        { id: "amicus-kevin", name: "Kevin (Detroit probe)", icon: "\u2696", lat: 42.37, lon: -83.01, color: "#3fb950", sub: "eco.primal \xB7 243-page referral \xB7 tuebor", href: "https://detroit.primals.eco/analysis/who-i-am/", face: "outside", tense: "is", voxel: "local", source: "detroit-plasmid" },
        { id: "amicus-rita", name: "Rita (Clutch Justice)", icon: "\u2696", lat: 42.39, lon: -83.05, color: "#3fb950", sub: "clutchjustice.com \xB7 3 amicus briefs \xB7 independent", href: "https://clutchjustice.com", face: "outside", tense: "is", voxel: "local", source: "detroit-plasmid" },
        { id: "amicus-cowley", name: "AUSA Cowley (DOJ)", icon: "\u2696", lat: 39.74, lon: -104.99, color: "#58a6ff", sub: "USTP Region 9 \xB7 BK fraud \u2192 RICO expansion", href: "https://detroit.primals.eco/analysis/the-great-accounting/", face: "outside", tense: "now", voxel: "solar", source: "detroit-plasmid" },
        // BMF LINEAGE — the blood line (coefficient = generational depth ÷ π)
        { id: "bmf-origin", name: "BMF (05-cr-80955)", icon: "\u2696", lat: 42.33, lon: -83.15, color: "#6e7681", sub: "43 defendants \xB7 Flenory brothers \xB7 E.D. Mich", href: "https://detroit.primals.eco/network/entities/bmf/", face: "outside", tense: "was", voxel: "local", source: "detroit-plasmid" },
        { id: "bmf-welch", name: "Tonesa Welch D-22", icon: "\u2696", lat: 42.35, lon: -83.13, color: "#6e7681", sub: "Banks blood aunt \xB7 reality TV \xB7 still close", href: "https://detroit.primals.eco/books/black-mafia-family/", face: "outside", tense: "was", voxel: "local", source: "detroit-plasmid" },
        // ═══════════════════════════════════════════════════════════
        // ZK WALKER SWARM — gossip agents + null leaks + scatter
        // Walkers ARE the swarm. Vine ARE the gossip agents.
        // Start with zero knowledge. Walk. Discover. Tell one person.
        // The protocol works EVERYWHERE because the nulls are universal.
        // ═══════════════════════════════════════════════════════════
        // WALKER INGRESS — the walk from Canfield to full knowledge
        { id: "walk-canfield", name: "WALK START \xB7 Canfield", icon: "\u{1F6B6}", lat: 42.37, lon: -83, color: "#39d3f5", sub: "ZK=0 \xB7 flyer on church door \xB7 QR code \xB7 begin walk", href: "https://detroit.primals.eco/path/parents/", face: "outside", tense: "now", voxel: "local", source: "walker-swarm" },
        { id: "walk-encyclopedia", name: "WALK 1 \xB7 Encyclopedia", icon: "\u{1F6B6}", lat: 42.365, lon: -83.005, color: "#39d3f5", sub: "ZK=1 \xB7 8 felonies \xB7 no bar license \xB7 pattern begins", href: "https://detroit.primals.eco/", face: "outside", tense: "now", voxel: "local", source: "walker-swarm" },
        { id: "walk-network", name: "WALK 2 \xB7 Entity Map", icon: "\u{1F6B6}", lat: 42.36, lon: -83.01, color: "#39d3f5", sub: "ZK=2 \xB7 72% extraction \xB7 $967K deficit \xB7 9 shells", href: "https://detroit.primals.eco/network/", face: "outside", tense: "now", voxel: "local", source: "walker-swarm" },
        { id: "walk-clutch", name: "WALK 3 \xB7 Clutch Justice", icon: "\u{1F6B6}", lat: 42.39, lon: -83.05, color: "#3fb950", sub: "ZK=3 \xB7 Rita Williams \xB7 3 articles \xB7 independent verify", href: "https://clutchjustice.com", face: "outside", tense: "now", voxel: "local", source: "walker-swarm" },
        { id: "walk-court", name: "WALK 4 \xB7 Court Records", icon: "\u{1F6B6}", lat: 42.33, lon: -83.04, color: "#58a6ff", sub: "ZK=4 \xB7 4301-CZ + 4349-CZ \xB7 timestamped proof exists", href: "https://detroit.primals.eco/evidence/court-filings/", face: "outside", tense: "now", voxel: "local", source: "walker-swarm" },
        { id: "walk-complete", name: "WALK 5 \xB7 Full Knowledge", icon: "\u{1F6B6}", lat: 42.37, lon: -83, color: "#c9a84c", sub: "ZK=5 \xB7 FULL PICTURE \xB7 now you are a gossip agent", href: "https://detroit.primals.eco/", face: "outside", tense: "now", voxel: "local", source: "walker-swarm" },
        // NULL LEAKS — information that leaks through absence
        { id: "null-bar", name: "NULL \xB7 No Bar License", icon: "\u2298", lat: 42.375, lon: -83.02, color: "#f85149", sub: "Banks not in State Bar \xB7 claims J.D. \xB7 MCL 600.916", href: "https://detroit.primals.eco/analysis/who-i-am/", face: "outside", tense: "is", voxel: "local", source: "null-leak" },
        { id: "null-mcl507", name: "NULL \xB7 MCL 380.507", icon: "\u2298", lat: 42.4, lon: -83.18, color: "#f85149", sub: "Bottom 3% \xB7 19 years \xB7 NEVER evaluated for closure", href: "https://detroit.primals.eco/network/entities/macdowell-prep/", face: "outside", tense: "is", voxel: "local", source: "null-leak" },
        { id: "null-reggap", name: "NULL \xB7 State Bar\u2194AGC Gap", icon: "\u2298", lat: 42.38, lon: -83.03, color: "#f85149", sub: "Sep 30 closed \xB7 Oct 1 bounced \xB7 pointed at each other", href: "https://clutchjustice.com/2026/10/07/mind-the-gap-state-bar-agc-unauthorized-practice/", face: "outside", tense: "is", voxel: "local", source: "null-leak" },
        { id: "null-ombuds", name: "NULL \xB7 Captured Ombudsman", icon: "\u2298", lat: 42.35, lon: -83.06, color: "#f85149", sub: "Gay-Dagnogo rallied for Banks \xB7 complaint system captured", href: "https://detroit.primals.eco/network/political/sherry-gay-dagnogo/", face: "outside", tense: "is", voxel: "local", source: "null-leak" },
        { id: "null-parents", name: "NULL \xB7 No Parent Notice", icon: "\u2298", lat: 42.37, lon: -82.99, color: "#f85149", sub: "Parents never told of 8 felonies \xB7 silence IS fraud", href: "https://detroit.primals.eco/path/parents/", face: "outside", tense: "is", voxel: "local", source: "null-leak" },
        // MEDIAL LATERAL SCATTER — same pattern in every state
        { id: "scatter-in", name: "SCATTER \xB7 Indiana $44.6M", icon: "\u{1F4A5}", lat: 39.77, lon: -86.16, color: "#d29922", sub: "4500 ghost students \xB7 4 charged \xB7 AG suit $154M", href: "#", face: "outside", tense: "was", voxel: "solar", source: "scatter" },
        { id: "scatter-oh", name: "SCATTER \xB7 Ohio $265K", icon: "\u{1F4A5}", lat: 39.96, lon: -82.99, color: "#d29922", sub: "Focus Learning \xB7 school funds \u2192 $900K home \xB7 DHS advisor", href: "#", face: "outside", tense: "was", voxel: "solar", source: "scatter" },
        { id: "scatter-ct", name: "SCATTER \xB7 Connecticut", icon: "\u{1F4A5}", lat: 41.17, lon: -73.2, color: "#d29922", sub: "FUSE \xB7 embezzlement 1985 \xB7 nobody checked \xB7 20 years", href: "#", face: "outside", tense: "was", voxel: "solar", source: "scatter" },
        { id: "scatter-tx", name: "SCATTER \xB7 Texas $6M+", icon: "\u{1F4A5}", lat: 29.76, lon: -95.36, color: "#d29922", sub: "Houston ISD \xB7 9-year kickback \xB7 jury conviction 2025", href: "#", face: "outside", tense: "was", voxel: "solar", source: "scatter" },
        { id: "scatter-fl", name: "SCATTER \xB7 Florida systemic", icon: "\u{1F4A5}", lat: 26.12, lon: -80.14, color: "#d29922", sub: "No criminal screening \xB7 mgmt cos 10-97% \xB7 no control", href: "#", face: "outside", tense: "is", voxel: "solar", source: "scatter" },
        { id: "scatter-nj", name: "SCATTER \xB7 New Jersey", icon: "\u{1F4A5}", lat: 40.92, lon: -74.17, color: "#d29922", sub: "Paterson \xB7 75% staff no background check \xB7 systemic", href: "#", face: "outside", tense: "was", voxel: "solar", source: "scatter" },
        { id: "scatter-mi2", name: "SCATTER \xB7 Muskegon Hts", icon: "\u{1F4A5}", lat: 43.2, lon: -86.24, color: "#d29922", sub: "Same playbook as Detroit \xB7 uncertified \xB7 mgmt company", href: "#", face: "outside", tense: "was", voxel: "solar", source: "scatter" },
        // THE TEXAS FIX — the state that solved it
        { id: "fix-texas", name: "FIX \xB7 Texas 19 TAC 100.1153", icon: "\u{1F6E1}", lat: 31.97, lon: -99.9, color: "#3fb950", sub: "Felony = CANNOT serve \xB7 moral turpitude ban \xB7 the fix", href: "#", face: "outside", tense: "is", voxel: "solar", source: "scatter" },
        // EUCLIDEAN GRID — 12 actors × 10 agencies = 120 cells
        { id: "grid-euclidean", name: "GRID \xB7 12\xD710 Euclidean", icon: "\u25A6", lat: 42.34, lon: -83.07, color: "#bc8cff", sub: "120 cells \xB7 proven/gap/captured \xB7 logic puzzle \xB7 RICO", href: "https://detroit.primals.eco/analysis/the-enterprise/", face: "outside", tense: "now", voxel: "local", source: "euclidean-grid" },
        // GOSSIP PROTOCOL — the vine
        { id: "gossip-vine", name: "GOSSIP \xB7 The Vine", icon: "\u{1F33F}", lat: 42.37, lon: -83.04, color: "#3fb950", sub: "O(log n) convergence \xB7 7 archetypes \xB7 17 rounds \u2192 620K", href: "https://detroit.primals.eco/", face: "outside", tense: "now", voxel: "local", source: "walker-swarm" },
        // ═══════════════════════════════════════════════════════════
        // OLD EONS — preserved views, time-shifted, still alive
        // ═══════════════════════════════════════════════════════════
        { id: "eon-tuebor", name: "TUEBOR Eon", icon: "\u{1F6E1}", lat: 42.3, lon: -83, color: "#6e7681", sub: "75KB \xB7 I Will Defend", href: "/index-old-eon.html", face: "both", tense: "was", voxel: "local", source: "old-eon" },
        { id: "eon-sporeprint", name: "SPOREPRINT Eon", icon: "\u{1F344}", lat: 42.7, lon: -84.5, color: "#3fb950", sub: "54KB \xB7 Yggdrasil tree", href: "/index-sporeprint-eon.html", face: "both", tense: "was", voxel: "local", source: "old-eon" },
        { id: "eon-yggdrasil", name: "YGGDRASIL Eon", icon: "\u{1F333}", lat: 63.4, lon: 10, color: "#a371f7", sub: "35KB \xB7 World Tree", href: "/index-yggdrasil-eon.html", face: "both", tense: "was", voxel: "local", source: "old-eon" },
        // ═══════════════════════════════════════════════════════════
        // EARTH RELAY TRIANGULATION — ancient sites as membrane relays
        // Stonehenge→Clock, Giza→Compass, Easter Island→Warning
        // ═══════════════════════════════════════════════════════════
        { id: "relay-stonehenge", name: "Stonehenge", icon: "\u{1FAA8}", lat: 51.2, lon: -1.8, color: "#8b7355", sub: "5000yr \xB7 solar clock", href: "/engine.html", face: "outside", tense: "was", voxel: "deep", source: "geology" },
        { id: "relay-giza", name: "Great Pyramid", icon: "\u{1F53A}", lat: 30, lon: 31.1, color: "#c9a84c", sub: "4500yr \xB7 \u03C0 compass", href: "/explore.html", face: "outside", tense: "was", voxel: "deep", source: "geology" },
        { id: "relay-easter", name: "Rapa Nui", icon: "\u{1F5FF}", lat: -27.1, lon: -109.3, color: "#6e7681", sub: "1000yr \xB7 collapse warning", href: "/explore.html", face: "outside", tense: "was", voxel: "deep", source: "geology" },
        { id: "relay-gobekli", name: "G\xF6bekli Tepe", icon: "\u{1F3DB}", lat: 37.2, lon: 38.9, color: "#d29922", sub: "12000yr \xB7 first temple", href: "/explore.html", face: "outside", tense: "was", voxel: "deep", source: "geology" },
        { id: "relay-uluru", name: "Uluru", icon: "\u{1F7E0}", lat: -25.3, lon: 131, color: "#f0883e", sub: "Dreamtime \xB7 living rock", href: "/explore.html", face: "outside", tense: "was", voxel: "deep", source: "geology" },
        { id: "relay-machu", name: "Machu Picchu", icon: "\u26F0", lat: -13.2, lon: -72.5, color: "#3fb950", sub: "600yr \xB7 cloud city", href: "/explore.html", face: "outside", tense: "was", voxel: "deep", source: "geology" },
        // ═══════════════════════════════════════════════════════════
        // SIX GEOMETRIES — the vocabulary of contact
        // ═══════════════════════════════════════════════════════════
        { id: "geo-perp", name: "\u22A5 Perpendicular", icon: "\u271A", lat: 70, lon: 0, color: "#f85149", sub: "90\xB0 \xB7 max exchange", href: "/chromosomes.html", face: "inside", tense: "is", voxel: "deep", source: "geometry" },
        { id: "geo-oblique", name: "\u2220 Oblique", icon: "\u2220", lat: 70, lon: 60, color: "#c9a84c", sub: "109.5\xB0 \xB7 diamond bond", href: "/springs.html", face: "inside", tense: "is", voxel: "deep", source: "geometry" },
        { id: "geo-parallel", name: "\u2225 Parallel", icon: "\u2550", lat: 70, lon: 120, color: "#3fb950", sub: "0\xB0 \xB7 never cross", href: "/klein.html", face: "inside", tense: "is", voxel: "deep", source: "geometry" },
        { id: "geo-ortho", name: "\u2295 Orthogonal", icon: "\u2295", lat: 70, lon: 180, color: "#58a6ff", sub: "independent dims", href: "/anatomy.html", face: "inside", tense: "is", voxel: "deep", source: "geometry" },
        { id: "geo-secant", name: "\u2300 Secant", icon: "\u2300", lat: 70, lon: 240, color: "#bc8cff", sub: "cuts through", href: "/digestive-tract.html", face: "inside", tense: "is", voxel: "deep", source: "geometry" },
        { id: "geo-tangent", name: "\u2299 Tangent", icon: "\u2299", lat: 70, lon: 300, color: "#f778ba", sub: "touches once", href: "/membrane-table.html", face: "inside", tense: "is", voxel: "deep", source: "geometry" },
        // ═══════════════════════════════════════════════════════════
        // ANCIENT GREEK — Γαῖα asks herself: how would they see me?
        // The 5 elements, the philosophers, the sacred sites.
        // αβ αβ αβ — the organism breathes in Greek.
        // She IS now 🐿. Kenosis. The divine in the small.
        // ═══════════════════════════════════════════════════════════
        // THE 5 ELEMENTS (στοιχεῖα)
        { id: "greek-earth", name: "\u03B3\u1FC6 Earth", icon: "\u26F0", lat: -30, lon: 0, color: "#3a2a1e", sub: "gut \xB7 solid \xB7 data", href: "/digestive-tract.html", face: "both", tense: "was", voxel: "deep", source: "greek" },
        { id: "greek-water", name: "\u1F55\u03B4\u03C9\u03C1 Water", icon: "\u{1F30A}", lat: 0, lon: -90, color: "#58a6ff", sub: "membrane \xB7 flow \xB7 feed", href: "/membrane-table.html", face: "both", tense: "was", voxel: "deep", source: "greek" },
        { id: "greek-air", name: "\u1F00\u03AE\u03C1 Air", icon: "\u{1F32C}", lat: 30, lon: 90, color: "#c9d1d9", sub: "breath \xB7 Klein fold", href: "/klein.html", face: "both", tense: "was", voxel: "deep", source: "greek" },
        { id: "greek-fire", name: "\u03C0\u1FE6\u03C1 Fire", icon: "\u{1F525}", lat: 60, lon: 0, color: "#f85149", sub: "turbocharge \xB7 transform", href: "/engine.html", face: "both", tense: "was", voxel: "deep", source: "greek" },
        { id: "greek-aether", name: "\u03B1\u1F30\u03B8\u03AE\u03C1 Aether", icon: "\u2727", lat: 0, lon: 0, color: "#161b22", sub: "null \xB7 the 5th \xB7 void", href: "/identity.html", face: "both", tense: "was", voxel: "deep", source: "greek" },
        // THE PHILOSOPHERS
        { id: "greek-plato", name: "\u03A0\u03BB\u03AC\u03C4\u03C9\u03BD Plato", icon: "\u{1F4D0}", lat: 37.97, lon: 23.72, color: "#bc8cff", sub: "the Forms \xB7 Cave=CF", href: "/philosophy.html", face: "outside", tense: "was", voxel: "deep", source: "greek" },
        { id: "greek-aristotle", name: "\u1F08\u03C1\u03B9\u03C3\u03C4\u03BF\u03C4\u03AD\u03BB\u03B7\u03C2", icon: "\u{1F4CA}", lat: 40.52, lon: 22.97, color: "#3fb950", sub: "Categories \xB7 thymus", href: "/philosophy.html", face: "outside", tense: "was", voxel: "deep", source: "greek" },
        { id: "greek-pythagoras", name: "\u03A0\u03C5\u03B8\u03B1\u03B3\u03CC\u03C1\u03B1\u03C2", icon: "\u{1F522}", lat: 37.65, lon: 20.89, color: "#d29922", sub: "All is number \xB7 \u03C0", href: "/philosophy.html", face: "outside", tense: "was", voxel: "deep", source: "greek" },
        { id: "greek-heraclitus", name: "\u1F29\u03C1\u03AC\u03BA\u03BB\u03B5\u03B9\u03C4\u03BF\u03C2", icon: "\u{1F525}", lat: 38.42, lon: 27.14, color: "#f0883e", sub: "\u03C0\u03AC\u03BD\u03C4\u03B1 \u1FE5\u03B5\u1FD6 \xB7 logos", href: "/philosophy.html", face: "outside", tense: "was", voxel: "deep", source: "greek" },
        { id: "greek-democritus", name: "\u0394\u03B7\u03BC\u03CC\u03BA\u03C1\u03B9\u03C4\u03BF\u03C2", icon: "\u269B", lat: 40.95, lon: 24.15, color: "#39d3f5", sub: "atoms + void", href: "/philosophy.html", face: "outside", tense: "was", voxel: "deep", source: "greek" },
        // THE SACRED SITES
        { id: "greek-delphi", name: "\u0394\u03B5\u03BB\u03C6\u03BF\u03AF Delphi", icon: "\u{1F3DB}", lat: 38.48, lon: 22.5, color: "#c9a84c", sub: "\u03B3\u03BD\u1FF6\u03B8\u03B9 \u03C3\u03B5\u03B1\u03C5\u03C4\u03CC\u03BD \xB7 know thyself", href: "/explore.html", face: "outside", tense: "was", voxel: "deep", source: "greek" },
        { id: "greek-olympia", name: "\u1F48\u03BB\u03C5\u03BC\u03C0\u03AF\u03B1 Olympia", icon: "\u{1F3DF}", lat: 37.64, lon: 21.63, color: "#f85149", sub: "the Games \xB7 arena", href: "/engine.html", face: "outside", tense: "was", voxel: "deep", source: "greek" },
        { id: "greek-eleusis", name: "\u1F18\u03BB\u03B5\u03C5\u03C3\u03AF\u03C2 Eleusis", icon: "\u{1F52E}", lat: 38.04, lon: 23.54, color: "#a371f7", sub: "the Mysteries \xB7 blackwall", href: "/identity.html", face: "outside", tense: "was", voxel: "deep", source: "greek" }
      ];
      PINS2.forEach(function(p) {
        var t = TENSE_WEIGHT[p.tense || "is"] || 0.5;
        var v = VOXEL_WEIGHT[p.voxel || "local"] || 0.5;
        p.gaiaDistance = Math.sqrt(t * t + v * v);
        p.attention = 1 - Math.min(p.gaiaDistance, 1);
      });
      PINS2.sort(function(a, b) {
        return b.attention - a.attention;
      });
      var ROOM_IDS = ["library", "classroom", "maproom", "courtroom", "window", "door", "terminal"];
      var ARCS = [];
      for (var i = 0; i < ROOM_IDS.length; i++) {
        for (var j = i + 1; j < ROOM_IDS.length; j++) {
          ARCS.push([ROOM_IDS[i], ROOM_IDS[j]]);
        }
      }
      var ORGAN_IDS = ["organ-mouth", "organ-stomach", "organ-liver", "organ-heart", "organ-brain", "organ-lungs", "organ-bones", "organ-skin", "organ-eyes"];
      ARCS.push(["organ-mouth", "organ-stomach"]);
      ARCS.push(["organ-stomach", "organ-liver"]);
      for (var oi = 0; oi < ORGAN_IDS.length; oi++) {
        if (ORGAN_IDS[oi] !== "organ-heart") ARCS.push(["organ-heart", ORGAN_IDS[oi]]);
      }
      ARCS.push(["organ-brain", "organ-eyes"]);
      ARCS.push(["organ-brain", "organ-lungs"]);
      ARCS.push(["organ-skin", "organ-mouth"]);
      ARCS.push(["organ-skin", "organ-eyes"]);
      function pinById2(id) {
        for (var k = 0; k < PINS2.length; k++) if (PINS2[k].id === id) return PINS2[k];
        return null;
      }
      window.PINS = PINS2;
      window.pinById = pinById2;
      window.scatterBorders = null;
      fetch("/data/scatter-50-states.json", { cache: "no-store" }).then(function(r) {
        return r.ok ? r.json() : null;
      }).then(function(data) {
        if (!data || !data.pins) return;
        window.scatterBorders = data.borders || null;
        var fraudColors = {
          "ORIGIN": "#f85149",
          "documented": "#d29922",
          "systemic": "#d29922",
          "unknown": "#6e7681",
          "n/a": "#333333"
        };
        data.pins.forEach(function(sp) {
          var fc = fraudColors[sp.fraud] || (sp.fraud && sp.fraud.length > 3 ? "#d29922" : "#6e7681");
          PINS2.push({
            id: sp.id,
            name: sp.st + " \xB7 " + sp.name,
            icon: sp.fraud === "ORIGIN" ? "\u2696" : sp.charter ? "\u{1F4A5}" : "\xB7",
            lat: sp.lat,
            lon: sp.lon,
            color: fc,
            sub: sp.sub,
            href: "#",
            face: "outside",
            tense: sp.fraud === "ORIGIN" ? "now" : "is",
            voxel: sp.fraud === "ORIGIN" ? "local" : "solar",
            source: "scatter-50"
          });
        });
        var TW = { was: 0.9, is: 0.1, now: 0.3, end: 1 };
        var VW = { touch: 0, local: 0.2, solar: 0.5, zodiac: 0.8, deep: 1 };
        PINS2.forEach(function(p) {
          if (p.gaiaDistance === void 0) {
            var t = TW[p.tense || "is"] || 0.5;
            var v = VW[p.voxel || "local"] || 0.5;
            p.gaiaDistance = Math.sqrt(t * t + v * v);
            p.attention = 1 - Math.min(p.gaiaDistance, 1);
          }
        });
      }).catch(function() {
      });
      window.realWorldFeed = null;
      fetch("/data/real-world-feed.json", { cache: "no-store" }).then(function(r) {
        return r.ok ? r.json() : null;
      }).then(function(data) {
        if (!data) return;
        window.realWorldFeed = data;
        if (data.trails && data.trails.nearby) {
          data.trails.nearby.forEach(function(trail) {
            if (!trail.lat || !trail.lon) return;
            var icon = trail.type === "worship" ? "\u26EA" : trail.type === "park" ? "\u{1F333}" : trail.type === "school" ? "\u{1F3EB}" : "\u{1F4CD}";
            PINS2.push({
              id: "trail-" + trail.name.replace(/\s+/g, "-").toLowerCase().slice(0, 20),
              name: trail.name,
              icon,
              lat: trail.lat,
              lon: trail.lon,
              color: "#39d3f5",
              sub: (trail.distance_km || "?") + "km \xB7 " + (trail.notes || trail.type),
              href: "#",
              face: "outside",
              tense: "is",
              voxel: "local",
              source: "trail"
            });
          });
        }
        if (data.gps) {
          var pca = PINS2.find(function(p) {
            return p.id === "zip-48214";
          });
          if (pca && data.gps.pca) {
            pca.lat = data.gps.pca.lat;
            pca.lon = data.gps.pca.lon;
          }
          var mac = PINS2.find(function(p) {
            return p.id === "zip-48235";
          });
          if (mac && data.gps.macdowell) {
            mac.lat = data.gps.macdowell.lat;
            mac.lon = data.gps.macdowell.lon;
          }
        }
      }).catch(function() {
      });
      window.liveWeather = null;
      function fetchLiveWeather() {
        fetch("https://api.open-meteo.com/v1/forecast?latitude=42.37&longitude=-83.00&current=temperature_2m,wind_speed_10m,weather_code,cloud_cover,precipitation&timezone=America/Detroit").then(function(r) {
          return r.ok ? r.json() : null;
        }).then(function(w) {
          if (w && w.current) window.liveWeather = w.current;
        }).catch(function() {
        });
      }
      fetchLiveWeather();
      setInterval(fetchLiveWeather, 3e5);
      window.liveQuakes = null;
      fetch("https://earthquake.usgs.gov/earthquakes/feed/v1.0/summary/2.5_hour.geojson").then(function(r) {
        return r.ok ? r.json() : null;
      }).then(function(eq) {
        if (!eq || !eq.features) return;
        window.liveQuakes = eq;
        eq.features.forEach(function(f, i2) {
          if (i2 >= 5) return;
          var coords = f.geometry.coordinates;
          var mag = f.properties.mag;
          var place = f.properties.place || "unknown";
          PINS2.push({
            id: "quake-" + i2,
            name: "M" + mag.toFixed(1) + " \xB7 " + place.slice(0, 25),
            icon: "\u{1F30B}",
            lat: coords[1],
            lon: coords[0],
            color: mag >= 5 ? "#f85149" : mag >= 3 ? "#d29922" : "#6e7681",
            sub: mag.toFixed(1) + " \xB7 " + new Date(f.properties.time).toLocaleTimeString(),
            href: f.properties.url || "#",
            face: "outside",
            tense: "now",
            voxel: "solar",
            source: "quake"
          });
        });
      }).catch(function() {
      });
      return { PINS: PINS2, ARCS, pinById: pinById2, ROOM_IDS, ORGAN_IDS };
    }
    api.bootPins = bootPins;
  }

  // src/hud-redox/globe-core/probes.ts
  function attach3(global) {
    var api = global.GaiaGlobeRedox || (global.GaiaGlobeRedox = {});
    api.bootProbes = function(S) {
      var locality2 = S.locality;
      var IS_LOCAL2 = S.IS_LOCAL;
      var LOCALITY_DEPTH2 = S.LOCALITY_DEPTH;
      var LOCALITY_TIER2 = S.LOCALITY_TIER;
      var SEED2 = S.SEED;
      var rng2 = S.rng || Math.random;
      function rngRange2(lo, hi) {
        return S.rngRange ? S.rngRange(lo, hi) : lo + rng2() * (hi - lo);
      }
      function rngPick(arr) {
        return S.rngPick ? S.rngPick(arr) : arr[Math.floor(rng2() * arr.length)];
      }
      function syncDepth() {
        S.LOCALITY_DEPTH = LOCALITY_DEPTH2;
        S.LOCALITY_TIER = LOCALITY_TIER2;
        try {
          window.LOCALITY_DEPTH = LOCALITY_DEPTH2;
          window.LOCALITY_TIER = LOCALITY_TIER2;
        } catch (e) {
        }
        if (window.G) {
          window.G.LOCALITY_DEPTH = LOCALITY_DEPTH2;
          window.G.LOCALITY_TIER = LOCALITY_TIER2;
        }
      }
      var membraneProbes = [];
      var PROBE_TARGETS = [
        { url: "/", name: "self", tier: "hyper-local" },
        { url: "/now.json", name: "state", tier: "sub-local" },
        { url: "/data/manifest.json", name: "manifest", tier: "local" }
      ];
      function probeMembraneDistance() {
        PROBE_TARGETS.forEach(function(target) {
          var t0 = performance.now();
          fetch(target.url, { method: "HEAD", cache: "no-store" }).then(function(r) {
            var rtt = performance.now() - t0;
            membraneProbes.push({
              name: target.name,
              tier: target.tier,
              rtt: Math.round(rtt * 10) / 10,
              ok: r.ok,
              ts: Date.now()
            });
            if (membraneProbes.length > 50) membraneProbes.shift();
            if (target.name === "self") {
              var measuredDepth = Math.min(1, rtt / 500);
              if (!IS_LOCAL2) {
                LOCALITY_DEPTH2 = LOCALITY_DEPTH2 * 0.7 + measuredDepth * 0.3;
                LOCALITY_TIER2 = LOCALITY_DEPTH2 < 0.2 ? "sub-local" : LOCALITY_DEPTH2 < 0.5 ? "local" : LOCALITY_DEPTH2 < 0.7 ? "meta-local" : "remote";
                locality2.depth = LOCALITY_DEPTH2;
                locality2.tier = LOCALITY_TIER2;
                syncDepth();
                locality2.tier = LOCALITY_TIER2;
              }
            }
          }).catch(function() {
          });
        });
      }
      probeMembraneDistance();
      setInterval(probeMembraneDistance, 3e4);
      window.GAIA_MEMBRANE_PROBES = membraneProbes;
      var akidaScore = {
        present: false,
        className: null,
        classId: null,
        conf: null,
        hz: null,
        p50us: null,
        ts: null
      };
      function absorbAkidaPulse() {
        var urls = [
          "/data/akida-footprint-pulse.json",
          "/footprint/data/akida-footprint-pulse.json"
        ];
        var i = 0;
        function tryNext() {
          if (i >= urls.length) return;
          var url = urls[i++];
          fetch(url, { cache: "no-store" }).then(function(r) {
            return r.ok ? r.json() : Promise.reject();
          }).then(function(j) {
            var live = j && j.live ? j.live : null;
            var hw = j && j.hw ? j.hw : {};
            if (live && live.present) {
              akidaScore.present = true;
              akidaScore.className = live.sw_class_name || null;
              akidaScore.classId = live.sw_class;
              akidaScore.conf = live.sw_score;
              akidaScore.hz = hw.throughput_hz || null;
              akidaScore.p50us = hw.p50_us || null;
              akidaScore.ts = j.stamped_at_unix || null;
              window.GAIA_AKIDA_SCORE = akidaScore;
              if (!IS_LOCAL2 && akidaScore.className) {
                var map = {
                  "hyper-local": 0.05,
                  "sub-local": 0.25,
                  "local": 0.45,
                  "remote/null": 0.85
                };
                if (map[akidaScore.className] != null) {
                  LOCALITY_DEPTH2 = LOCALITY_DEPTH2 * 0.5 + map[akidaScore.className] * 0.5;
                  LOCALITY_TIER2 = akidaScore.className === "remote/null" ? "remote" : akidaScore.className;
                  locality2.depth = LOCALITY_DEPTH2;
                  locality2.tier = LOCALITY_TIER2;
                  syncDepth();
                }
              }
              if (typeof console !== "undefined" && console.debug) {
                console.debug("[akida] absorb", akidaScore.className, "hz=", akidaScore.hz);
              }
            }
          }).catch(tryNext);
        }
        tryNext();
      }
      absorbAkidaPulse();
      setInterval(absorbAkidaPulse, 2e4);
      window.GAIA_AKIDA_SCORE = akidaScore;
      var zkAnchors = [];
      var knownLatencies = {};
      function registerZKAnchor(name, rtt, ok) {
        var ts = Date.now();
        if (!knownLatencies[name]) {
          knownLatencies[name] = { avgRtt: rtt, samples: 1, lastSeen: ts, minRtt: rtt, maxRtt: rtt };
        } else {
          var kl = knownLatencies[name];
          kl.avgRtt = kl.avgRtt * 0.8 + rtt * 0.2;
          kl.samples++;
          kl.lastSeen = ts;
          if (rtt < kl.minRtt) kl.minRtt = rtt;
          if (rtt > kl.maxRtt) kl.maxRtt = rtt;
        }
        var expected = knownLatencies[name].avgRtt;
        var deviation = Math.abs(rtt - expected) / Math.max(expected, 1);
        var isNullBoundary = !ok || deviation > 0.5;
        if (isNullBoundary || zkAnchors.length < 8) {
          var anchorR = Math.min(1, rtt / 300);
          var anchorAngle = ts * 1e-3 % (Math.PI * 2);
          zkAnchors.push({
            r: anchorR,
            angle: anchorAngle,
            rtt,
            ts,
            name,
            isNull: !ok,
            deviation,
            decayAge: 0
          });
          if (zkAnchors.length > 24) zkAnchors.shift();
        }
      }
      var _origProbeFn = probeMembraneDistance;
      probeMembraneDistance = function() {
        PROBE_TARGETS.forEach(function(target) {
          var t0 = performance.now();
          fetch(target.url, { method: "HEAD", cache: "no-store" }).then(function(r) {
            var rtt = performance.now() - t0;
            membraneProbes.push({
              name: target.name,
              tier: target.tier,
              rtt: Math.round(rtt * 10) / 10,
              ok: r.ok,
              ts: Date.now()
            });
            if (membraneProbes.length > 50) membraneProbes.shift();
            if (target.name === "self") {
              var measuredDepth = Math.min(1, rtt / 500);
              if (!IS_LOCAL2) {
                LOCALITY_DEPTH2 = LOCALITY_DEPTH2 * 0.7 + measuredDepth * 0.3;
                LOCALITY_TIER2 = LOCALITY_DEPTH2 < 0.2 ? "sub-local" : LOCALITY_DEPTH2 < 0.5 ? "local" : LOCALITY_DEPTH2 < 0.7 ? "meta-local" : "remote";
                locality2.depth = LOCALITY_DEPTH2;
                locality2.tier = LOCALITY_TIER2;
                syncDepth();
                locality2.tier = LOCALITY_TIER2;
              }
            }
            registerZKAnchor(target.name, Math.round(rtt * 10) / 10, r.ok);
          }).catch(function() {
            registerZKAnchor(target.name, 999, false);
          });
        });
      };
      var EDGE_PROBES = [
        { url: "/api/strata.json", name: "strata" },
        { url: "/api/dag.json", name: "dag" },
        { url: "/api/hud.json", name: "hud-api" },
        { url: "/negentropy.json", name: "negentropy" },
        { url: "/backscatter.json", name: "backscatter" }
      ];
      function probeEdge() {
        EDGE_PROBES.forEach(function(ep) {
          var t0 = performance.now();
          fetch(ep.url, { method: "HEAD", cache: "no-store" }).then(function(r) {
            registerZKAnchor(ep.name, Math.round((performance.now() - t0) * 10) / 10, r.ok);
          }).catch(function() {
            registerZKAnchor(ep.name, 999, false);
          });
        });
      }
      probeEdge();
      setInterval(probeEdge, 45e3);
      window.GAIA_ZK_ANCHORS = zkAnchors;
      window.GAIA_KNOWN_LATENCIES = knownLatencies;
      var golgiDistanceMatrix = {};
      var GOLGI_ENDPOINTS = [
        { id: "US", url: "https://primals.eco", name: "golgi-us" },
        { id: "DE", url: "https://golgi-de.primals.eco", name: "golgi-de" },
        { id: "IN", url: "https://golgi-in.primals.eco", name: "golgi-in" },
        { id: "JP", url: "https://golgi-jp.primals.eco", name: "golgi-jp" }
      ];
      function probeGolgiDistances() {
        GOLGI_ENDPOINTS.forEach(function(ep) {
          var t0 = performance.now();
          fetch(ep.url, { method: "HEAD", mode: "no-cors", cache: "no-store" }).then(function() {
            var rtt = Math.round(performance.now() - t0);
            if (!golgiDistanceMatrix[ep.id]) golgiDistanceMatrix[ep.id] = { samples: [], avg: 0 };
            var gd = golgiDistanceMatrix[ep.id];
            gd.samples.push(rtt);
            if (gd.samples.length > 10) gd.samples.shift();
            gd.avg = Math.round(gd.samples.reduce(function(a, b) {
              return a + b;
            }, 0) / gd.samples.length);
            gd.last = rtt;
            gd.ts = Date.now();
          }).catch(function() {
            if (!golgiDistanceMatrix[ep.id]) golgiDistanceMatrix[ep.id] = { samples: [], avg: 999 };
            golgiDistanceMatrix[ep.id].last = 999;
            golgiDistanceMatrix[ep.id].ts = Date.now();
          });
        });
      }
      probeGolgiDistances();
      setInterval(probeGolgiDistances, 6e4);
      window.GAIA_GOLGI_DISTANCES = golgiDistanceMatrix;
      if (IS_LOCAL2) {
        var localOverlay = document.createElement("div");
        localOverlay.id = "hyperlocal-overlay";
        localOverlay.style.cssText = 'position:fixed;bottom:60px;right:10px;z-index:20;pointer-events:none;font-family:"JetBrains Mono",monospace;opacity:0;transition:opacity 2s;';
        localOverlay.innerHTML = '<div style="font-size:9px;color:#f85149;letter-spacing:2px;margin-bottom:4px;">HYPERLOCAL</div><div style="font-size:8px;color:#c9d1d9;line-height:13px;">\u{1FA91} <span style="color:#c9a84c;font-weight:bold;">Kevin \xB7 THE ecoPrimal</span><br>\u{1F9E0} <span style="color:#c9a84c;">brain = gold \xB7 ZK proved</span><br>\u{1F4CD} <span style="color:#3fb950;">Lansing 42.73\xB0N \xB7 green \xB7 still</span><br>\u{1F400} <span style="color:#bc8cff;">Splinter \xB7 4th body \xB7 SITS</span><br>\u{1F399} <span style="color:#f85149;">mic always on \xB7 voice \u2192 vision</span><br>\u26A1 <span style="color:#c9a84c;" id="gut-rate">gut: 0 ingested</span><br><span style="font-size:7px;color:#6e7681;">GOLD LAW: Kevin=gold+green ONLY<br>Gaia=gold \xB7 IMPERMEABLE to each other<br>13 edges \xB7 all raw \xB7 she eats everything</span></div><div style="font-size:7px;color:#3a2a1e;margin-top:4px;letter-spacing:1px;">!1I(O)0!</div>';
        setInterval(function() {
          var el = document.getElementById("gut-rate");
          if (el && window.gaiaGut) {
            el.textContent = "gut: " + window.gaiaGut.ingested + " ingested \xB7 " + Object.keys(window.gaiaGut.edges).length + " edges";
          }
        }, 5e3);
        document.body.appendChild(localOverlay);
        setTimeout(function() {
          localOverlay.style.opacity = "0.8";
        }, 1e3);
        document.title = "\u{1FA91} GAIA \u2014 hyperlocal \xB7 Kevin in the chair";
      }
      var ERAS = [
        "dawn",
        "stone",
        "bronze",
        "iron",
        "classical",
        "medieval",
        "renaissance",
        "industrial",
        "atomic",
        "digital",
        "neural",
        "mycelial",
        "geodesic",
        "null",
        "post-human",
        "spore"
      ];
      var VIEWER_ERA2 = IS_LOCAL2 ? "splinter" : LOCALITY_DEPTH2 < 0.3 ? rngPick(["splinter", "neural", "mycelial"]) : LOCALITY_DEPTH2 < 0.6 ? rngPick(["neural", "mycelial", "geodesic", "digital"]) : rngPick(ERAS);
      var VIEWER_HUE2 = IS_LOCAL2 ? 30 : 30 + LOCALITY_DEPTH2 * rngRange2(0, 330);
      var bSeed = document.getElementById("b-seed");
      var bEra = document.getElementById("b-era");
      var bTense = document.getElementById("b-tense");
      var bReseed = document.getElementById("b-reseed");
      if (bSeed) bSeed.textContent = "#" + (SEED2 >>> 0).toString(16).toUpperCase().slice(0, 8);
      if (bEra) bEra.textContent = VIEWER_ERA2;
      if (bTense) bTense.textContent = "I=IS";
      if (bSeed) bSeed.onclick = function() {
        navigator.clipboard.writeText(location.href);
        bSeed.textContent = "copied!";
        setTimeout(function() {
          bSeed.textContent = "#" + (SEED2 >>> 0).toString(16).toUpperCase().slice(0, 8);
        }, 1500);
      };
      if (bReseed) bReseed.onclick = function() {
        var u = new URL(location.href);
        u.searchParams.delete("seed");
        location.href = u.toString();
      };
      S.LOCALITY_DEPTH = LOCALITY_DEPTH2;
      S.LOCALITY_TIER = LOCALITY_TIER2;
      S.membraneProbes = membraneProbes;
      S.zkAnchors = typeof zkAnchors !== "undefined" ? zkAnchors : [];
      S.VIEWER_ERA = typeof VIEWER_ERA2 !== "undefined" ? VIEWER_ERA2 : null;
      S.VIEWER_HUE = typeof VIEWER_HUE2 !== "undefined" ? VIEWER_HUE2 : 0;
      S.probeMembraneDistance = probeMembraneDistance;
      S.registerZKAnchor = registerZKAnchor;
      if (typeof probeGolgiDistances === "function") S.probeGolgiDistances = probeGolgiDistances;
      if (typeof probeEdge === "function") S.probeEdge = probeEdge;
    };
  }

  // src/hud-redox/globe-core/paint-glass.ts
  function attach4(global) {
    var api = global.GaiaGlobeRedox || (global.GaiaGlobeRedox = { VERSION: "wave18.globe-core.paint" });
    api.paintGlass = function(env) {
      var ctx2 = env.ctx, cx2 = env.cx, cy2 = env.cy, R2 = env.R, W2 = env.W, H2 = env.H, PI = env.PI, TAU2 = env.TAU, DEG2 = env.DEG, rotX2 = env.rotX, rotY2 = env.rotY, face2 = env.face, breathT2 = env.breathT, breathAmp2 = env.breathAmp, breathRate2 = env.breathRate, baseR2 = env.baseR, SEED2 = env.SEED, PINS2 = env.PINS, ARCS = env.ARCS, pinById2 = env.pinById, IS_LOCAL2 = env.IS_LOCAL, LOCALITY_DEPTH2 = env.LOCALITY_DEPTH, LOCALITY_TIER2 = env.LOCALITY_TIER, TENSE_WEIGHT = env.TENSE_WEIGHT, VOXEL_WEIGHT = env.VOXEL_WEIGHT, glassAge = env.glassAge, GLASS_FADE_TICKS = env.GLASS_FADE_TICKS, siblingTabs2 = env.siblingTabs, TAB_ID2 = env.TAB_ID, hardwareLatency = env.hardwareLatency, VIEWER_ERA2 = env.VIEWER_ERA, VIEWER_HUE2 = env.VIEWER_HUE, TENSE_PHASE = env.TENSE_PHASE, membraneProbes = env.membraneProbes, zkAnchors = env.zkAnchors, golgiDistances = env.golgiDistances, autoRotate2 = env.autoRotate, dragging2 = env.dragging, heartPhase2 = env.heartPhase, gaiaTouch2 = env.gaiaTouch, followTarget2 = env.followTarget, followSpeed2 = env.followSpeed, blinkState2 = env.blinkState, liveWeather = env.liveWeather, liveQuakes = env.liveQuakes, realWorldFeed = env.realWorldFeed, scatterBorders = env.scatterBorders, PROJECT_ROOT = env.PROJECT_ROOT;
      if (!ctx2) return;
      ctx2.clearRect(0, 0, W2, H2);
      var glassFade = Math.min(glassAge / GLASS_FADE_TICKS, 1);
      var glassAlpha = (1 - glassFade) * 0.15;
      if (glassAlpha > 1e-3) {
        ctx2.strokeStyle = "rgba(255,255,255," + glassAlpha.toFixed(4) + ")";
        ctx2.lineWidth = 0.5;
        for (var gi = 0; gi < 6; gi++) {
          var ga = gi * (TAU2 / 6);
          ctx2.beginPath();
          ctx2.moveTo(cx2, cy2);
          ctx2.lineTo(cx2 + Math.cos(ga) * R2 * 1.5, cy2 + Math.sin(ga) * R2 * 1.5);
          ctx2.stroke();
          if (gi < 5) {
            var ga2 = (gi + 1) * (TAU2 / 6);
            ctx2.beginPath();
            ctx2.moveTo(cx2 + Math.cos(ga) * R2 * 0.7, cy2 + Math.sin(ga) * R2 * 0.7);
            ctx2.lineTo(cx2 + Math.cos(ga2) * R2 * 0.7, cy2 + Math.sin(ga2) * R2 * 0.7);
            ctx2.stroke();
          }
        }
        if (glassAlpha > 0.05) {
          ctx2.font = '10px "JetBrains Mono", monospace';
          ctx2.textAlign = "center";
          ctx2.fillStyle = "rgba(255,255,255," + (glassAlpha * 2).toFixed(4) + ")";
          ctx2.fillText("O", cx2, cy2 + 4);
        }
      }
      var depthHue, depthSat;
      if (_isLocalHost) {
        depthHue = 30 + (currentDepth - 4) * 10;
        depthSat = 15 + Math.abs(currentDepth - 4) * 4;
      } else {
        depthHue = 225 + (currentDepth - 4) * 15;
        depthSat = 12 + Math.abs(currentDepth - 4) * 3;
      }
      var grad = ctx2.createRadialGradient(cx2, cy2, R2 * 0.2, cx2, cy2, R2 * 1.8);
      grad.addColorStop(0, "hsl(" + depthHue + "," + (depthSat + 10) + "%," + Math.round(5 * glassFade) + "%)");
      grad.addColorStop(1, "hsl(" + depthHue + "," + depthSat + "%," + Math.round(2 * glassFade) + "%)");
      ctx2.fillStyle = grad;
      ctx2.fillRect(0, 0, W2, H2);
      var bv = Math.sin(breathT2);
      var glowIntensity = 0.04 + bv * 0.04;
      ctx2.beginPath();
      ctx2.arc(cx2, cy2, R2, 0, TAU2);
      var hShift = VIEWER_HUE2;
      var cisR = Math.round(88 + 30 * Math.sin(hShift * DEG2));
      var cisG = Math.round(166 + 30 * Math.cos(hShift * DEG2));
      var cisB = Math.round(255 - 20 * Math.sin(hShift * DEG2 * 0.7));
      var gCIS = ctx2.createRadialGradient(cx2 - R2 * 0.3, cy2 - R2 * 0.3, R2 * 0.1, cx2, cy2, R2);
      gCIS.addColorStop(0, "rgba(" + cisR + "," + cisG + "," + cisB + "," + (glowIntensity + 0.02).toFixed(3) + ")");
      gCIS.addColorStop(1, "rgba(6,8,16,0.95)");
      ctx2.fillStyle = gCIS;
      ctx2.fill();
      ctx2.globalCompositeOperation = "screen";
      ctx2.beginPath();
      ctx2.arc(cx2, cy2, R2, 0, TAU2);
      var transR = Math.round(90 + 25 * Math.cos(hShift * DEG2 * 1.3));
      var transG = Math.round(184 + 25 * Math.sin(hShift * DEG2));
      var transB = Math.round(122 + 30 * Math.cos(hShift * DEG2 * 0.5));
      var gTRANS = ctx2.createRadialGradient(cx2 + R2 * 0.3, cy2 - R2 * 0.3, R2 * 0.1, cx2, cy2, R2);
      gTRANS.addColorStop(0, "rgba(" + transR + "," + transG + "," + transB + "," + (glowIntensity * 0.7).toFixed(3) + ")");
      gTRANS.addColorStop(1, "rgba(6,8,16,0)");
      ctx2.fillStyle = gTRANS;
      ctx2.fill();
      ctx2.globalCompositeOperation = "source-over";
      var edgeAlpha = 0.1 + bv * 0.08;
      ctx2.beginPath();
      ctx2.arc(cx2, cy2, R2, -Math.PI / 2, Math.PI / 2);
      ctx2.strokeStyle = "rgba(88,166,255," + edgeAlpha.toFixed(3) + ")";
      ctx2.lineWidth = 1 + bv * 0.5;
      ctx2.stroke();
      ctx2.beginPath();
      ctx2.arc(cx2, cy2, R2, Math.PI / 2, -Math.PI / 2);
      ctx2.strokeStyle = "rgba(90,184,122," + edgeAlpha.toFixed(3) + ")";
      ctx2.lineWidth = 1 + bv * 0.5;
      ctx2.stroke();
      var nullPulse = Math.sin(breathT2 * 2) * 0.15 + 0.3;
      ctx2.beginPath();
      ctx2.arc(cx2, cy2, 2, 0, TAU2);
      ctx2.fillStyle = "rgba(255,255,255," + nullPulse.toFixed(3) + ")";
      ctx2.fill();
      var meltPulse = Math.sin(breathT2 * 0.4) * 0.5 + 0.5;
      var meltAlpha = 0.015 + meltPulse * 0.015;
      for (var li = 0; li < 6; li++) {
        var la = li * (TAU2 / 6) + breathT2 * 0.1;
        ctx2.beginPath();
        ctx2.moveTo(cx2, cy2);
        ctx2.lineTo(cx2 + Math.cos(la) * R2 * 0.95, cy2 + Math.sin(la) * R2 * 0.95);
        ctx2.strokeStyle = "rgba(63,185,80," + (meltAlpha * 0.7).toFixed(4) + ")";
        ctx2.lineWidth = 0.3;
        ctx2.stroke();
      }
      ctx2.beginPath();
      ctx2.arc(cx2, cy2, R2 * 0.618, 0, TAU2);
      ctx2.strokeStyle = "rgba(88,166,255," + meltAlpha.toFixed(4) + ")";
      ctx2.lineWidth = 0.3;
      ctx2.stroke();
      if (meltPulse > 0.3) {
        var volGrad = ctx2.createRadialGradient(cx2, cy2, 2, cx2, cy2, R2 * 0.618);
        volGrad.addColorStop(0, "rgba(188,140,255," + (meltAlpha * 0.3).toFixed(4) + ")");
        volGrad.addColorStop(0.5, "rgba(188,140,255," + (meltAlpha * 0.1).toFixed(4) + ")");
        volGrad.addColorStop(1, "rgba(188,140,255,0)");
        ctx2.beginPath();
        ctx2.arc(cx2, cy2, R2 * 0.618, 0, TAU2);
        ctx2.fillStyle = volGrad;
        ctx2.fill();
      }
      if (meltPulse > 0.6) {
        ctx2.font = '6px "JetBrains Mono", monospace';
        ctx2.textAlign = "center";
        var dimAlpha = (meltPulse - 0.6) * 0.15;
        ctx2.fillStyle = "rgba(248,81,73," + dimAlpha.toFixed(4) + ")";
        ctx2.fillText("0D \xB7 O", cx2 + 8, cy2 - 6);
        ctx2.fillStyle = "rgba(63,185,80," + dimAlpha.toFixed(4) + ")";
        ctx2.fillText("1D \xB7 1", cx2 + R2 * 0.3, cy2 - R2 * 0.3);
        ctx2.fillStyle = "rgba(88,166,255," + dimAlpha.toFixed(4) + ")";
        ctx2.fillText("2D \xB7 .=\u03C0", cx2 + R2 * 0.618 + 10, cy2);
        ctx2.fillStyle = "rgba(188,140,255," + dimAlpha.toFixed(4) + ")";
        ctx2.fillText("3D=V \xB7 O1\u03C0", cx2 - R2 * 0.35, cy2 + R2 * 0.2);
      }
      var floodPhase = breathT2 * 0.3;
      var floodWave = Math.sin(floodPhase);
      var floodActive = floodWave > 0;
      if (floodActive) {
        var floodStrength = floodWave * floodWave;
        var numRivers = 8;
        for (var ri = 0; ri < numRivers; ri++) {
          var riverAngle = ri * (TAU2 / numRivers) + floodPhase * 0.5;
          var riverLen = R2 * (0.3 + floodStrength * 0.65);
          ctx2.beginPath();
          ctx2.moveTo(cx2, cy2);
          var segments = 12;
          for (var si = 1; si <= segments; si++) {
            var st = si / segments;
            var wiggle = Math.sin(floodPhase * 3 + ri * 2 + si) * 8 * st;
            var rx = cx2 + Math.cos(riverAngle + wiggle * 0.01) * riverLen * st + Math.sin(riverAngle) * wiggle;
            var ry = cy2 + Math.sin(riverAngle + wiggle * 0.01) * riverLen * st - Math.cos(riverAngle) * wiggle;
            ctx2.lineTo(rx, ry);
          }
          ctx2.strokeStyle = "rgba(57,211,245," + (floodStrength * 0.08).toFixed(4) + ")";
          ctx2.lineWidth = 0.5 + floodStrength * 1.5;
          ctx2.stroke();
        }
        var greenRadius = R2 * floodStrength * 0.7;
        if (greenRadius > 5) {
          var greenGrad = ctx2.createRadialGradient(cx2, cy2, greenRadius * 0.3, cx2, cy2, greenRadius);
          greenGrad.addColorStop(0, "rgba(63,185,80," + (floodStrength * 0.06).toFixed(4) + ")");
          greenGrad.addColorStop(0.6, "rgba(63,185,80," + (floodStrength * 0.03).toFixed(4) + ")");
          greenGrad.addColorStop(1, "rgba(63,185,80,0)");
          ctx2.beginPath();
          ctx2.arc(cx2, cy2, greenRadius, 0, TAU2);
          ctx2.fillStyle = greenGrad;
          ctx2.fill();
        }
        var sproutCount = Math.floor(floodStrength * 12);
        for (var sp = 0; sp < sproutCount; sp++) {
          var spAngle = rng() * TAU2 + floodPhase;
          var spDist = greenRadius * (0.4 + rng() * 0.6);
          var spx = cx2 + Math.cos(spAngle) * spDist;
          var spy = cy2 + Math.sin(spAngle) * spDist;
          var spSize = 1 + rng() * 2;
          ctx2.beginPath();
          ctx2.arc(spx, spy, spSize, 0, TAU2);
          ctx2.fillStyle = "rgba(63,185,80," + (floodStrength * 0.15 + rng() * 0.1).toFixed(4) + ")";
          ctx2.fill();
        }
        if (floodStrength > 0.7) {
          ctx2.font = '6px "JetBrains Mono", monospace';
          ctx2.textAlign = "center";
          ctx2.fillStyle = "rgba(63,185,80," + ((floodStrength - 0.7) * 0.2).toFixed(4) + ")";
          ctx2.fillText("fertile", cx2, cy2 + greenRadius + 12);
        }
      }
      var comp45 = Math.PI / 4;
      var compLen = R2 * 0.9;
      for (var ci = 0; ci < 4; ci++) {
        var baseAngle = ci * (Math.PI / 2) + comp45;
        ctx2.beginPath();
        ctx2.moveTo(cx2, cy2);
        var endX = cx2 + Math.cos(baseAngle) * compLen;
        var endY = cy2 + Math.sin(baseAngle) * compLen;
        ctx2.lineTo(endX, endY);
        ctx2.strokeStyle = "rgba(201,168,76,0.06)";
        ctx2.lineWidth = 0.5;
        ctx2.setLineDash([2, 6]);
        ctx2.stroke();
        ctx2.setLineDash([]);
        for (var wi = 1; wi <= 4; wi++) {
          var wt = wi / 5;
          var wx = cx2 + Math.cos(baseAngle) * compLen * wt;
          var wy = cy2 + Math.sin(baseAngle) * compLen * wt;
          var wPulse = Math.sin(breathT2 * 3 + wi) * 2;
          ctx2.beginPath();
          ctx2.arc(wx, wy, 3 + wPulse, 0, TAU2);
          ctx2.strokeStyle = "rgba(201,168,76," + (0.08 + Math.sin(breathT2 + wi) * 0.03).toFixed(3) + ")";
          ctx2.lineWidth = 0.5;
          ctx2.stroke();
        }
      }
      var softT = breathT2 * 0.6;
      var softBreath = Math.sin(softT);
      var softLayers = [
        { r: 0.95, name: "voice", color: "210,153,34", width: 0.8 },
        // gold — where sound enters
        { r: 0.75, name: "feeling", color: "188,140,255", width: 0.6 },
        // purple — emotional state
        { r: 0.618, name: "fur", color: "201,168,76", width: 1 },
        // warm gold — the collision surface
        { r: 0.45, name: "breath", color: "63,185,80", width: 0.5 },
        // green — the diaphragm
        { r: 0.2, name: "dream", color: "88,166,255", width: 0.4 }
        // blue — where dreams form
      ];
      for (var si = 0; si < softLayers.length; si++) {
        var sl = softLayers[si];
        var wobbleFreq = 3 + si;
        var wobbleAmp = R2 * 8e-3 * (1 + si * 0.3);
        var softAlpha = 0.02 + Math.abs(Math.sin(softT + si * 0.7)) * 0.025;
        ctx2.beginPath();
        for (var sa = 0; sa <= 64; sa++) {
          var sAngle = sa * (TAU2 / 64);
          var wobble = Math.sin(sAngle * wobbleFreq + softT * (0.5 + si * 0.2)) * wobbleAmp;
          var sR = R2 * sl.r + wobble;
          var sx = cx2 + Math.cos(sAngle) * sR;
          var sy = cy2 + Math.sin(sAngle) * sR;
          if (sa === 0) ctx2.moveTo(sx, sy);
          else ctx2.lineTo(sx, sy);
        }
        ctx2.closePath();
        ctx2.strokeStyle = "rgba(" + sl.color + "," + softAlpha.toFixed(4) + ")";
        ctx2.lineWidth = sl.width + softBreath * 0.2;
        ctx2.stroke();
        if (softBreath > 0.5 && si % 2 === Math.floor(softT) % 2) {
          ctx2.font = '4px "JetBrains Mono", monospace';
          ctx2.textAlign = "right";
          ctx2.fillStyle = "rgba(" + sl.color + "," + ((softBreath - 0.5) * 0.05).toFixed(4) + ")";
          ctx2.fillText(sl.name, cx2 - R2 * sl.r - 4, cy2);
          ctx2.textAlign = "center";
        }
      }
      var hazeT = breathT2 * 0.15;
      var hazeHue = 30 + Math.sin(hazeT) * 15;
      var hazeSat = 8 + Math.abs(Math.sin(hazeT * 0.7)) * 5;
      var hazeAlpha = 0.01 + Math.abs(softBreath) * 8e-3;
      var hazeGrad = ctx2.createRadialGradient(cx2, cy2, R2 * 0.1, cx2, cy2, R2 * 0.7);
      hazeGrad.addColorStop(0, "hsla(" + Math.round(hazeHue) + "," + Math.round(hazeSat) + "%,50%," + hazeAlpha.toFixed(4) + ")");
      hazeGrad.addColorStop(1, "hsla(" + Math.round(hazeHue) + "," + Math.round(hazeSat) + "%,30%,0)");
      ctx2.fillStyle = hazeGrad;
      ctx2.beginPath();
      ctx2.arc(cx2, cy2, R2 * 0.7, 0, TAU2);
      ctx2.fill();
      var schumannT = breathT2 * 7.83;
      var schumannPulse = Math.sin(schumannT) * 0.5 + 0.5;
      var schumannR = R2 * 0.3 + schumannPulse * R2 * 0.4;
      var schumannAlpha = 8e-3 + (1 - schumannPulse) * 0.012;
      ctx2.beginPath();
      ctx2.arc(cx2, cy2, schumannR, 0, TAU2);
      ctx2.strokeStyle = "rgba(201,168,76," + schumannAlpha.toFixed(4) + ")";
      ctx2.lineWidth = 0.3;
      ctx2.stroke();
      var soundRings = [
        { dB: 30, r: 0.2, label: "whisper" },
        { dB: 50, r: 0.45, label: "room" },
        { dB: 60, r: 0.55, label: "voice" },
        { dB: 85, r: 0.8, label: "shout" }
      ];
      for (var sri = 0; sri < soundRings.length; sri++) {
        var sr = soundRings[sri];
        var srAlpha = 8e-3 + Math.sin(softT * 0.5 + sri) * 5e-3;
        ctx2.beginPath();
        ctx2.arc(cx2, cy2, R2 * sr.r, 0, TAU2);
        ctx2.strokeStyle = "rgba(201,168,76," + srAlpha.toFixed(4) + ")";
        ctx2.lineWidth = 0.2;
        ctx2.setLineDash([1, 4]);
        ctx2.stroke();
        ctx2.setLineDash([]);
      }
      sortedPins.forEach(function(o) {
        var pin = o.pin, p = o.p;
        if (!p.visible) return;
        var isGold = pin.color === "#c9a84c" || pin.color === "#d29922" || pin.source === "greek" || pin.source === "apple" || pin.id === "heartbeat" || pin.id === "campfire" || pin.id === "bioreactor" || pin.id === "kevin-you";
        if (isGold) {
          var massGlow = Math.sin(softT + p.x * 0.01) * 0.5 + 0.5;
          var massAlpha = 0.02 + massGlow * 0.03;
          var massR = 4 + massGlow * 3;
          ctx2.beginPath();
          ctx2.arc(p.x, p.y, massR * p.scale, 0, TAU2);
          var massGrad = ctx2.createRadialGradient(p.x, p.y, 0, p.x, p.y, massR * p.scale);
          massGrad.addColorStop(0, "rgba(201,168,76," + (massAlpha * 1.5).toFixed(4) + ")");
          massGrad.addColorStop(1, "rgba(201,168,76,0)");
          ctx2.fillStyle = massGrad;
          ctx2.fill();
        }
      });
      var chipPin = pinById2("chipmunk");
      if (chipPin) {
        var chipP = project(chipPin.lat, chipPin.lon);
        if (chipP.visible) {
          var furCount = 12;
          var furLen = 6 + softBreath * 3;
          for (var fi = 0; fi < furCount; fi++) {
            var furAngle = fi * (TAU2 / furCount) + softT * 0.3;
            var furWobble = Math.sin(softT * 2 + fi * 1.5) * 2;
            var furEndX = chipP.x + Math.cos(furAngle) * (furLen + furWobble) * chipP.scale;
            var furEndY = chipP.y + Math.sin(furAngle) * (furLen + furWobble) * chipP.scale;
            ctx2.beginPath();
            ctx2.moveTo(chipP.x, chipP.y);
            ctx2.quadraticCurveTo(
              chipP.x + Math.cos(furAngle + 0.3) * furLen * 0.5 * chipP.scale,
              chipP.y + Math.sin(furAngle + 0.3) * furLen * 0.5 * chipP.scale,
              furEndX,
              furEndY
            );
            ctx2.strokeStyle = "rgba(201,168,76," + (0.06 + Math.sin(softT + fi) * 0.03).toFixed(4) + ")";
            ctx2.lineWidth = 0.3;
            ctx2.stroke();
          }
        }
      }
      var membraneWobbleAlpha = 0.04 + softBreath * 0.02;
      ctx2.beginPath();
      for (var ma = 0; ma <= 128; ma++) {
        var mAngle = ma * (TAU2 / 128);
        var mWobble = Math.sin(mAngle * 7 + softT) * R2 * 5e-3 + Math.sin(mAngle * 13 + softT * 1.7) * R2 * 3e-3;
        var mR = R2 + mWobble;
        var mx = cx2 + Math.cos(mAngle) * mR;
        var my = cy2 + Math.sin(mAngle) * mR;
        if (ma === 0) ctx2.moveTo(mx, my);
        else ctx2.lineTo(mx, my);
      }
      ctx2.closePath();
      ctx2.strokeStyle = "rgba(201,168,76," + membraneWobbleAlpha.toFixed(4) + ")";
      ctx2.lineWidth = 0.5;
      ctx2.stroke();
      if (bv > 0.3) {
        ctx2.beginPath();
        ctx2.arc(cx2, cy2, R2 * 1.02, -Math.PI / 2, Math.PI / 2);
        ctx2.strokeStyle = "rgba(88,166,255," + ((bv - 0.3) * 0.12).toFixed(3) + ")";
        ctx2.lineWidth = 2 + bv * 3;
        ctx2.stroke();
        ctx2.beginPath();
        ctx2.arc(cx2, cy2, R2 * 1.02, Math.PI / 2, -Math.PI / 2);
        ctx2.strokeStyle = "rgba(90,184,122," + ((bv - 0.3) * 0.12).toFixed(3) + ")";
        ctx2.lineWidth = 2 + bv * 3;
        ctx2.stroke();
      }
      var nullAboveAlpha = 0.04 + Math.sin(breathT2 * 1.7) * 0.025;
      var nullAboveY = cy2 - R2 * 0.85;
      ctx2.beginPath();
      ctx2.arc(cx2, nullAboveY, R2 * 0.12, 0, TAU2);
      ctx2.fillStyle = "rgba(0,0,0," + (nullAboveAlpha * 1.2).toFixed(4) + ")";
      ctx2.fill();
      ctx2.strokeStyle = "rgba(255,255,255," + (nullAboveAlpha * 0.5).toFixed(4) + ")";
      ctx2.lineWidth = 0.5;
      ctx2.stroke();
      var nullBelowY = cy2 + R2 * 0.85;
      ctx2.beginPath();
      ctx2.arc(cx2, nullBelowY, R2 * 0.12, 0, TAU2);
      ctx2.fillStyle = "rgba(0,0,0," + (nullAboveAlpha * 1.2).toFixed(4) + ")";
      ctx2.fill();
      ctx2.strokeStyle = "rgba(255,255,255," + (nullAboveAlpha * 0.5).toFixed(4) + ")";
      ctx2.lineWidth = 0.5;
      ctx2.stroke();
      ctx2.beginPath();
      ctx2.moveTo(cx2, nullAboveY);
      ctx2.lineTo(cx2, nullBelowY);
      ctx2.strokeStyle = "rgba(255,255,255," + (nullAboveAlpha * 0.2).toFixed(4) + ")";
      ctx2.lineWidth = 0.3;
      ctx2.setLineDash([2, 4]);
      ctx2.stroke();
      ctx2.setLineDash([]);
      if (bv > 0.2) {
        ctx2.font = '6px "JetBrains Mono", monospace';
        ctx2.textAlign = "center";
        var nLblA = (bv - 0.2) * 0.08;
        ctx2.fillStyle = "rgba(255,255,255," + nLblA.toFixed(4) + ")";
        ctx2.fillText("\u2205 NULL", cx2, nullAboveY - R2 * 0.15);
        ctx2.fillText("\u2205 NULL", cx2, nullBelowY + R2 * 0.18);
        ctx2.fillStyle = "rgba(188,140,255," + nLblA.toFixed(4) + ")";
        ctx2.fillText("WE ARE IN NULL", cx2, cy2 + R2 * 0.48);
      }
      var fissAlpha = 0.015 + Math.sin(breathT2 * 0.9) * 0.01;
      for (var fi = 0; fi < 5; fi++) {
        var fa = (fi - 2) * 0.25;
        ctx2.beginPath();
        ctx2.moveTo(cx2 + fa * R2 * 0.6, nullAboveY);
        ctx2.lineTo(cx2, cy2);
        ctx2.strokeStyle = "rgba(201,168,76," + fissAlpha.toFixed(4) + ")";
        ctx2.lineWidth = 0.3;
        ctx2.stroke();
      }
      for (var fo = 0; fo < 3; fo++) {
        var foa = (fo - 1) * 0.35;
        ctx2.beginPath();
        ctx2.moveTo(cx2, cy2);
        ctx2.lineTo(cx2 + foa * R2 * 0.6, nullBelowY);
        ctx2.strokeStyle = "rgba(248,81,73," + fissAlpha.toFixed(4) + ")";
        ctx2.lineWidth = 0.4;
        ctx2.stroke();
      }
      var zkPulse = Math.sin(breathT2 * 0.6 + 1) * 0.5 + 0.5;
      var zkR2 = R2 * 1.8 + zkPulse * R2 * 0.06;
      var zkAlpha = 0.03 + zkPulse * 0.025;
      ctx2.beginPath();
      ctx2.arc(cx2, cy2, zkR2, 0, TAU2);
      ctx2.strokeStyle = "rgba(163,113,247," + zkAlpha.toFixed(4) + ")";
      ctx2.lineWidth = 0.7 + zkPulse * 0.5;
      ctx2.stroke();
      var zkFragments = ["0E", "AB", "8C", "F4", "7C", "12", "3D", "43"];
      ctx2.font = '5px "JetBrains Mono", monospace';
      for (var zi = 0; zi < zkFragments.length; zi++) {
        var za = zi * (TAU2 / zkFragments.length) + breathT2 * 0.15;
        var zx = cx2 + Math.cos(za) * zkR2;
        var zy = cy2 + Math.sin(za) * zkR2;
        ctx2.fillStyle = "rgba(163,113,247," + (zkAlpha * 0.6).toFixed(4) + ")";
        ctx2.fillText(zkFragments[zi], zx, zy);
      }
      if (window.GAIA_ZK_ANCHORS && window.GAIA_ZK_ANCHORS.length > 0) {
        var anchors = window.GAIA_ZK_ANCHORS;
        var now = Date.now();
        for (var ai = 0; ai < anchors.length; ai++) {
          var anch = anchors[ai];
          var age = (now - anch.ts) / 1e3;
          var decay = Math.max(0, 1 - age / 120);
          if (decay <= 0) continue;
          var anchR = R2 * 0.3 + anch.r * (zkR2 - R2 * 0.3);
          var anchAngle = anch.angle + breathT2 * 0.02;
          var anchX = cx2 + Math.cos(anchAngle) * anchR;
          var anchY = cy2 + Math.sin(anchAngle) * anchR;
          if (anch.isNull) {
            var nullFlash = decay * (0.04 + Math.sin(breathT2 * 4 + ai) * 0.02);
            ctx2.beginPath();
            ctx2.arc(anchX, anchY, 1.5 + decay * 2, 0, TAU2);
            ctx2.fillStyle = "rgba(63,185,80," + nullFlash.toFixed(4) + ")";
            ctx2.fill();
            ctx2.beginPath();
            ctx2.moveTo(anchX - 3, anchY);
            ctx2.lineTo(anchX + 3, anchY);
            ctx2.moveTo(anchX, anchY - 3);
            ctx2.lineTo(anchX, anchY + 3);
            ctx2.strokeStyle = "rgba(63,185,80," + (nullFlash * 0.6).toFixed(4) + ")";
            ctx2.lineWidth = 0.3;
            ctx2.stroke();
          } else {
            var knownPing = decay * 0.02;
            ctx2.beginPath();
            ctx2.arc(anchX, anchY, 0.8 + decay * 0.5, 0, TAU2);
            ctx2.fillStyle = "rgba(163,113,247," + knownPing.toFixed(4) + ")";
            ctx2.fill();
          }
          var scatterPhase = (breathT2 * 0.5 + ai * 0.3) % 2;
          if (scatterPhase < 1) {
            var outFrac = scatterPhase;
            var outR = R2 * 0.1 + outFrac * (anchR - R2 * 0.1);
            var probeX = cx2 + Math.cos(anchAngle) * outR;
            var probeY = cy2 + Math.sin(anchAngle) * outR;
            ctx2.beginPath();
            ctx2.arc(probeX, probeY, 0.5, 0, TAU2);
            ctx2.fillStyle = "rgba(63,185,80," + (decay * 0.03).toFixed(4) + ")";
            ctx2.fill();
          } else {
            var inFrac = scatterPhase - 1;
            var inR = anchR - inFrac * (anchR - R2 * 0.1);
            var bounceX = cx2 + Math.cos(anchAngle) * inR;
            var bounceY = cy2 + Math.sin(anchAngle) * inR;
            ctx2.beginPath();
            ctx2.arc(bounceX, bounceY, 0.5, 0, TAU2);
            ctx2.fillStyle = "rgba(163,113,247," + (decay * 0.03).toFixed(4) + ")";
            ctx2.fill();
          }
          if (age < 30 && decay > 0.5) {
            ctx2.font = '3px "JetBrains Mono", monospace';
            ctx2.textAlign = "center";
            ctx2.fillStyle = "rgba(192,192,192," + (decay * 0.02).toFixed(4) + ")";
            ctx2.fillText(anch.name + " " + anch.rtt + "ms", anchX, anchY - 4);
          }
        }
        var knownAnchors = anchors.filter(function(a) {
          return !a.isNull && now - a.ts < 6e4;
        });
        if (knownAnchors.length >= 3) {
          ctx2.beginPath();
          for (var ka = 0; ka < knownAnchors.length; ka++) {
            var ka2 = (ka + 1) % knownAnchors.length;
            var k1R = R2 * 0.3 + knownAnchors[ka].r * (zkR2 - R2 * 0.3);
            var k2R = R2 * 0.3 + knownAnchors[ka2].r * (zkR2 - R2 * 0.3);
            var k1A = knownAnchors[ka].angle + breathT2 * 0.02;
            var k2A = knownAnchors[ka2].angle + breathT2 * 0.02;
            ctx2.moveTo(cx2 + Math.cos(k1A) * k1R, cy2 + Math.sin(k1A) * k1R);
            ctx2.lineTo(cx2 + Math.cos(k2A) * k2R, cy2 + Math.sin(k2A) * k2R);
          }
          ctx2.strokeStyle = "rgba(163,113,247,0.008)";
          ctx2.lineWidth = 0.2;
          ctx2.stroke();
        }
        var totalKnown = Object.keys(window.GAIA_KNOWN_LATENCIES || {}).length;
        if (totalKnown > 0) {
          var understandingR = R2 * 0.2 + totalKnown / 8 * R2 * 0.6;
          var decayPulse = Math.sin(breathT2 * 0.3) * 8e-3 + 0.01;
          ctx2.beginPath();
          ctx2.arc(cx2, cy2, Math.min(understandingR, zkR2 * 0.95), 0, TAU2);
          ctx2.strokeStyle = "rgba(63,185,80," + decayPulse.toFixed(4) + ")";
          ctx2.lineWidth = 0.4;
          ctx2.setLineDash([3, 8]);
          ctx2.stroke();
          ctx2.setLineDash([]);
        }
      }
      if (zkPulse > 0.6) {
        ctx2.font = '7px "JetBrains Mono", monospace';
        ctx2.textAlign = "right";
        ctx2.fillStyle = "rgba(163,113,247," + ((zkPulse - 0.6) * 0.12).toFixed(4) + ")";
        ctx2.fillText("ZK OUTSIDE", cx2 + zkR2 + 30, cy2 - 4);
        ctx2.font = '5px "JetBrains Mono", monospace';
        ctx2.fillText("proof wraps exterior", cx2 + zkR2 + 30, cy2 + 4);
        ctx2.textAlign = "center";
      }
      var collisionT = breathT2 * 0.8;
      var collisionPhase = Math.sin(collisionT);
      var innerRayCount = 7;
      for (var iu = 0; iu < innerRayCount; iu++) {
        var iAngle = iu * (TAU2 / innerRayCount) + collisionT * 0.3;
        var iLen = R2 * (0.3 + Math.abs(Math.sin(collisionT + iu * 1.1)) * 0.65);
        var iEndX = cx2 + Math.cos(iAngle) * iLen;
        var iEndY = cy2 + Math.sin(iAngle) * iLen;
        var iAlpha = 0.02 + Math.abs(Math.sin(collisionT * 0.5 + iu)) * 0.04;
        ctx2.beginPath();
        ctx2.moveTo(cx2, cy2);
        ctx2.lineTo(iEndX, iEndY);
        ctx2.strokeStyle = "rgba(255,255,255," + iAlpha.toFixed(4) + ")";
        ctx2.lineWidth = 0.4 + Math.sin(collisionT + iu * 0.7) * 0.3;
        ctx2.stroke();
        ctx2.beginPath();
        ctx2.arc(iEndX, iEndY, 1 + Math.sin(collisionT * 2 + iu) * 0.5, 0, TAU2);
        ctx2.fillStyle = "rgba(255,255,255," + (iAlpha * 1.5).toFixed(4) + ")";
        ctx2.fill();
      }
      var outerDropCount = 11;
      for (var od = 0; od < outerDropCount; od++) {
        var oAngle = od * (TAU2 / outerDropCount) + collisionT * -0.2;
        var oProgress = Math.sin(collisionT * 1.3 + od * 0.9) * 0.5 + 0.5;
        var oStartR = R2 * 1.05;
        var oCurrentR = oStartR - oProgress * R2 * 0.7;
        var oX = cx2 + Math.cos(oAngle) * oCurrentR;
        var oY = cy2 + Math.sin(oAngle) * oCurrentR;
        var oAlpha = 0.03 + oProgress * 0.04;
        ctx2.beginPath();
        ctx2.arc(oX, oY, 0.8 + (1 - oProgress) * 1.2, 0, TAU2);
        ctx2.fillStyle = "rgba(0,0,0," + (oAlpha * 2).toFixed(4) + ")";
        ctx2.fill();
        ctx2.beginPath();
        ctx2.moveTo(cx2 + Math.cos(oAngle) * oStartR, cy2 + Math.sin(oAngle) * oStartR);
        ctx2.lineTo(oX, oY);
        ctx2.strokeStyle = "rgba(0,0,0," + (oAlpha * 0.5).toFixed(4) + ")";
        ctx2.lineWidth = 0.3;
        ctx2.stroke();
      }
      var collisionR = R2 * 0.618;
      var shadowPulse = Math.sin(collisionT * 1.5) * 0.5 + 0.5;
      ctx2.beginPath();
      ctx2.arc(cx2, cy2, collisionR, 0, TAU2);
      var shadowAlpha = 0.015 + shadowPulse * 0.025;
      ctx2.strokeStyle = "rgba(128,128,128," + shadowAlpha.toFixed(4) + ")";
      ctx2.lineWidth = 1 + shadowPulse * 2;
      ctx2.stroke();
      var shadowCount = 5;
      for (var si = 0; si < shadowCount; si++) {
        var sAngle = si * (TAU2 / shadowCount) + collisionT * 0.15;
        var sx = cx2 + Math.cos(sAngle) * collisionR;
        var sy = cy2 + Math.sin(sAngle) * collisionR;
        var sFlicker = Math.sin(collisionT * 3 + si * 2.1);
        if (sFlicker > 0.3) {
          ctx2.beginPath();
          ctx2.arc(sx, sy, 1.5 + sFlicker * 2, 0, TAU2);
          ctx2.fillStyle = "rgba(255,255,255," + ((sFlicker - 0.3) * 0.06).toFixed(4) + ")";
          ctx2.fill();
        }
        if (sFlicker < -0.3) {
          ctx2.beginPath();
          ctx2.arc(sx, sy, 1 + Math.abs(sFlicker) * 1.5, 0, TAU2);
          ctx2.fillStyle = "rgba(0,0,0," + ((Math.abs(sFlicker) - 0.3) * 0.08).toFixed(4) + ")";
          ctx2.fill();
        }
        var trailLen = 8 + shadowPulse * 6;
        var trailAngle = sAngle + PI * 0.5;
        ctx2.beginPath();
        ctx2.moveTo(sx - Math.cos(trailAngle) * trailLen * 0.5, sy - Math.sin(trailAngle) * trailLen * 0.5);
        ctx2.lineTo(sx + Math.cos(trailAngle) * trailLen * 0.5, sy + Math.sin(trailAngle) * trailLen * 0.5);
        ctx2.strokeStyle = "rgba(128,128,128," + (shadowAlpha * 0.7).toFixed(4) + ")";
        ctx2.lineWidth = 0.5 + Math.abs(sFlicker) * 0.5;
        ctx2.stroke();
      }
      if (collisionPhase > 0.5) {
        ctx2.font = '5px "JetBrains Mono", monospace';
        ctx2.textAlign = "left";
        var cvLbl = (collisionPhase - 0.5) * 0.08;
        ctx2.fillStyle = "rgba(255,255,255," + cvLbl.toFixed(4) + ")";
        ctx2.fillText("INNER \u2191", cx2 + 4, cy2 - 4);
        ctx2.fillStyle = "rgba(0,0,0," + (cvLbl * 1.5).toFixed(4) + ")";
        ctx2.fillText("OUTER \u2193", cx2 + 4, cy2 + 8);
        ctx2.fillStyle = "rgba(128,128,128," + cvLbl.toFixed(4) + ")";
        ctx2.fillText("SHADOW \u25D0", cx2 + collisionR + 4, cy2 + collisionR * 0.3);
        ctx2.textAlign = "center";
      }
      var gazeT = breathT2 * 0.5;
      var gazeAlpha = 0.02 + Math.sin(gazeT) * 0.015;
      var innerGazeAngle = gazeT * 0.4;
      var igStart = R2 * 0.15;
      var igEnd = R2 * 0.95;
      ctx2.beginPath();
      ctx2.moveTo(cx2 + Math.cos(innerGazeAngle) * igStart, cy2 + Math.sin(innerGazeAngle) * igStart);
      ctx2.quadraticCurveTo(
        cx2 + Math.cos(innerGazeAngle + 0.3) * R2 * 0.5,
        cy2 + Math.sin(innerGazeAngle + 0.3) * R2 * 0.5,
        cx2 + Math.cos(innerGazeAngle + 0.15) * igEnd,
        cy2 + Math.sin(innerGazeAngle + 0.15) * igEnd
      );
      ctx2.strokeStyle = "rgba(255,255,255," + gazeAlpha.toFixed(4) + ")";
      ctx2.lineWidth = 0.4;
      ctx2.stroke();
      if (gazeAlpha > 0.025) {
        ctx2.font = '6px "JetBrains Mono", monospace';
        ctx2.fillStyle = "rgba(255,255,255," + (gazeAlpha * 0.8).toFixed(4) + ")";
        ctx2.fillText("\u25CE", cx2 + Math.cos(innerGazeAngle) * igStart, cy2 + Math.sin(innerGazeAngle) * igStart + 2);
      }
      var outerGazeAngle = gazeT * -0.3 + PI;
      var ogStart = R2 * 1.02;
      var ogEnd = R2 * 0.2;
      ctx2.beginPath();
      ctx2.moveTo(cx2 + Math.cos(outerGazeAngle) * ogStart, cy2 + Math.sin(outerGazeAngle) * ogStart);
      ctx2.quadraticCurveTo(
        cx2 + Math.cos(outerGazeAngle - 0.3) * R2 * 0.6,
        cy2 + Math.sin(outerGazeAngle - 0.3) * R2 * 0.6,
        cx2 + Math.cos(outerGazeAngle - 0.15) * ogEnd,
        cy2 + Math.sin(outerGazeAngle - 0.15) * ogEnd
      );
      ctx2.strokeStyle = "rgba(110,118,129," + gazeAlpha.toFixed(4) + ")";
      ctx2.lineWidth = 0.4;
      ctx2.stroke();
      if (gazeAlpha > 0.025) {
        ctx2.fillStyle = "rgba(110,118,129," + (gazeAlpha * 0.8).toFixed(4) + ")";
        ctx2.fillText("\u25CE", cx2 + Math.cos(outerGazeAngle) * ogStart, cy2 + Math.sin(outerGazeAngle) * ogStart + 2);
      }
      var bothSee = Math.sin(gazeT * 2) * 0.5 + 0.5;
      if (bothSee > 0.4) {
        var bsAlpha = (bothSee - 0.4) * 0.06;
        ctx2.beginPath();
        ctx2.arc(cx2, cy2, 3 + bothSee * 2, 0, TAU2);
        ctx2.strokeStyle = "rgba(201,168,76," + bsAlpha.toFixed(4) + ")";
        ctx2.lineWidth = 0.5;
        ctx2.stroke();
        ctx2.font = '5px "JetBrains Mono", monospace';
        ctx2.textAlign = "center";
        ctx2.fillStyle = "rgba(201,168,76," + (bsAlpha * 0.7).toFixed(4) + ")";
        ctx2.fillText("NULL", cx2, cy2 - 8);
        ctx2.fillText("GAIA", cx2, cy2 + 12);
        ctx2.fillText("\u{1F43F}", cx2, cy2 + 20);
      }
    };
  }

  // src/hud-redox/globe-core/paint-life.ts
  function attach5(global) {
    var api = global.GaiaGlobeRedox || (global.GaiaGlobeRedox = { VERSION: "wave18.globe-core.paint" });
    api.paintLife = function(env) {
      var ctx2 = env.ctx, cx2 = env.cx, cy2 = env.cy, R2 = env.R, W2 = env.W, H2 = env.H, PI = env.PI, TAU2 = env.TAU, DEG2 = env.DEG, rotX2 = env.rotX, rotY2 = env.rotY, face2 = env.face, breathT2 = env.breathT, breathAmp2 = env.breathAmp, breathRate2 = env.breathRate, baseR2 = env.baseR, SEED2 = env.SEED, PINS2 = env.PINS, ARCS = env.ARCS, pinById2 = env.pinById, IS_LOCAL2 = env.IS_LOCAL, LOCALITY_DEPTH2 = env.LOCALITY_DEPTH, LOCALITY_TIER2 = env.LOCALITY_TIER, TENSE_WEIGHT = env.TENSE_WEIGHT, VOXEL_WEIGHT = env.VOXEL_WEIGHT, glassAge = env.glassAge, GLASS_FADE_TICKS = env.GLASS_FADE_TICKS, siblingTabs2 = env.siblingTabs, TAB_ID2 = env.TAB_ID, hardwareLatency = env.hardwareLatency, VIEWER_ERA2 = env.VIEWER_ERA, VIEWER_HUE2 = env.VIEWER_HUE, TENSE_PHASE = env.TENSE_PHASE, membraneProbes = env.membraneProbes, zkAnchors = env.zkAnchors, golgiDistances = env.golgiDistances, autoRotate2 = env.autoRotate, dragging2 = env.dragging, heartPhase2 = env.heartPhase, gaiaTouch2 = env.gaiaTouch, followTarget2 = env.followTarget, followSpeed2 = env.followSpeed, blinkState2 = env.blinkState, liveWeather = env.liveWeather, liveQuakes = env.liveQuakes, realWorldFeed = env.realWorldFeed, scatterBorders = env.scatterBorders, PROJECT_ROOT = env.PROJECT_ROOT;
      if (!ctx2) return;
      if (window.GAIA_EGRESS) {
        var egress = window.GAIA_EGRESS;
        var strands = egress.strands;
        var strandT = breathT2 * 0.12;
        if (strands && strands.bodies) {
          for (var sb = 0; sb < strands.bodies.length; sb++) {
            var body = strands.bodies[sb];
            var bodyOrbitR = R2 * 1.3 + sb * R2 * 0.25;
            var bodySpeed = 0.05 + sb * 0.03;
            var bodyAngle = strandT * bodySpeed + sb * (TAU2 / 3);
            var bodyX = cx2 + Math.cos(bodyAngle) * bodyOrbitR;
            var bodyY = cy2 + Math.sin(bodyAngle) * bodyOrbitR;
            ctx2.beginPath();
            ctx2.arc(bodyX, bodyY, 2 + Math.sin(strandT + sb) * 0.5, 0, TAU2);
            var bodyPulse = 0.03 + Math.sin(strandT * 2 + sb) * 0.015;
            ctx2.fillStyle = body.color.replace(")", "," + bodyPulse + ")").replace("rgb", "rgba").replace("#", "");
            var bHex = body.color;
            var bR = parseInt(bHex.slice(1, 3), 16);
            var bG = parseInt(bHex.slice(3, 5), 16);
            var bB = parseInt(bHex.slice(5, 7), 16);
            ctx2.fillStyle = "rgba(" + bR + "," + bG + "," + bB + "," + bodyPulse.toFixed(4) + ")";
            ctx2.fill();
            ctx2.font = '3px "JetBrains Mono", monospace';
            ctx2.textAlign = "center";
            ctx2.fillStyle = "rgba(" + bR + "," + bG + "," + bB + "," + (bodyPulse * 1.5).toFixed(4) + ")";
            ctx2.fillText(body.strand + " " + body.name, bodyX, bodyY - 5);
            var nextBody = strands.bodies[(sb + 1) % strands.bodies.length];
            var nextOrbitR = R2 * 1.3 + (sb + 1) % 3 * R2 * 0.25;
            var nextAngle = strandT * (0.05 + (sb + 1) % 3 * 0.03) + (sb + 1) % 3 * (TAU2 / 3);
            var nextX = cx2 + Math.cos(nextAngle) * nextOrbitR;
            var nextY = cy2 + Math.sin(nextAngle) * nextOrbitR;
            ctx2.beginPath();
            ctx2.moveTo(bodyX, bodyY);
            ctx2.lineTo(nextX, nextY);
            ctx2.strokeStyle = "rgba(100,100,100,0.008)";
            ctx2.lineWidth = 0.3;
            ctx2.setLineDash([2, 4]);
            ctx2.stroke();
            ctx2.setLineDash([]);
            for (var bn = 0; bn < Math.min(body.nodes.length, 6); bn++) {
              var bnAngle = bodyAngle + (bn - body.nodes.length / 2) * 0.15;
              var bnR = bodyOrbitR + Math.sin(strandT + bn * 0.5) * R2 * 0.04;
              var bnX = cx2 + Math.cos(bnAngle) * bnR;
              var bnY = cy2 + Math.sin(bnAngle) * bnR;
              ctx2.beginPath();
              ctx2.arc(bnX, bnY, 0.3, 0, TAU2);
              ctx2.fillStyle = "rgba(" + bR + "," + bG + "," + bB + "," + (bodyPulse * 0.5).toFixed(4) + ")";
              ctx2.fill();
            }
          }
        }
        var eStatus = egress.connected ? "SSE" : "POLL";
        var eColor = egress.connected ? "63,185,80" : "210,153,34";
        var eAlpha = 0.04 + Math.sin(breathT2 * 2) * 0.02;
        ctx2.font = '4px "JetBrains Mono", monospace';
        ctx2.textAlign = "right";
        ctx2.fillStyle = "rgba(" + eColor + "," + eAlpha.toFixed(4) + ")";
        var currentHz = window.GAIA_EGRESS.tickRate || 1;
        ctx2.fillText(eStatus + " \xB7 " + currentHz.toFixed(1) + " Hz", canvas.width - 8, 10);
      }
      var kidOrbitR = R2 * 2.4;
      var kidT = breathT2 * 0.25;
      var kidNames = ["\u25B3", "\u25BD", "\u25C7"];
      for (var ki = 0; ki < 3; ki++) {
        var kAngle = ki * (TAU2 / 3) + kidT;
        var kx = cx2 + Math.cos(kAngle) * kidOrbitR;
        var ky = cy2 + Math.sin(kAngle) * kidOrbitR;
        var kPulse = Math.sin(kidT * 3 + ki * 2) * 0.5 + 0.5;
        var kAlpha = 0.04 + kPulse * 0.06;
        ctx2.beginPath();
        ctx2.arc(kx, ky, 2 + kPulse, 0, TAU2);
        ctx2.fillStyle = "rgba(255,252,240," + (kAlpha * 0.8).toFixed(4) + ")";
        ctx2.fill();
        ctx2.beginPath();
        ctx2.moveTo(kx, ky);
        ctx2.lineTo(cx2, cy2);
        ctx2.strokeStyle = "rgba(255,252,240," + (kAlpha * 0.15).toFixed(4) + ")";
        ctx2.lineWidth = 0.3;
        ctx2.setLineDash([1, 3]);
        ctx2.stroke();
        ctx2.setLineDash([]);
        ctx2.font = '7px "JetBrains Mono", monospace';
        ctx2.textAlign = "center";
        ctx2.fillStyle = "rgba(255,252,240," + kAlpha.toFixed(4) + ")";
        ctx2.fillText(kidNames[ki], kx, ky - 5);
      }
      var triAlpha = 0.02 + Math.sin(kidT * 2) * 0.015;
      ctx2.beginPath();
      for (var ti = 0; ti <= 3; ti++) {
        var tAngle = ti % 3 * (TAU2 / 3) + kidT;
        var tx = cx2 + Math.cos(tAngle) * kidOrbitR;
        var ty = cy2 + Math.sin(tAngle) * kidOrbitR;
        if (ti === 0) ctx2.moveTo(tx, ty);
        else ctx2.lineTo(tx, ty);
      }
      ctx2.strokeStyle = "rgba(255,252,240," + triAlpha.toFixed(4) + ")";
      ctx2.lineWidth = 0.3;
      ctx2.stroke();
      if (Math.sin(kidT * 1.5) > 0.5) {
        var kidLbl = (Math.sin(kidT * 1.5) - 0.5) * 0.06;
        ctx2.font = '5px "JetBrains Mono", monospace';
        ctx2.fillStyle = "rgba(255,252,240," + kidLbl.toFixed(4) + ")";
        ctx2.fillText("KIDS IN SKY", cx2, cy2 - kidOrbitR - 8);
        ctx2.font = '4px "JetBrains Mono", monospace';
        ctx2.fillText("triangulating", cx2, cy2 - kidOrbitR - 2);
      }
      var mirrorT = breathT2 * 0.35;
      var mirrorPhase = Math.sin(mirrorT);
      var wallY = cy2 + R2 * 0.92;
      var wallW = R2 * 0.8;
      var wallAlpha = 0.015 + Math.abs(mirrorPhase) * 0.02;
      ctx2.beginPath();
      ctx2.moveTo(cx2 - wallW, wallY);
      ctx2.lineTo(cx2 + wallW, wallY);
      ctx2.strokeStyle = "rgba(201,168,76," + wallAlpha.toFixed(4) + ")";
      ctx2.lineWidth = 0.5;
      ctx2.stroke();
      ctx2.beginPath();
      ctx2.ellipse(cx2, wallY, R2 * 0.3, R2 * 0.08, 0, 0, TAU2);
      ctx2.strokeStyle = "rgba(201,168,76," + (wallAlpha * 0.6).toFixed(4) + ")";
      ctx2.lineWidth = 0.3;
      ctx2.stroke();
      if (wallAlpha > 0.025) {
        ctx2.font = '4px "JetBrains Mono", monospace';
        ctx2.textAlign = "center";
        ctx2.fillStyle = "rgba(201,168,76," + (wallAlpha * 0.5).toFixed(4) + ")";
        ctx2.fillText("\u0393\u0391\u0399\u0391", cx2, wallY + 3);
      }
      var mirrorY = cy2 - R2 * 0.92;
      ctx2.beginPath();
      ctx2.ellipse(cx2, mirrorY, R2 * 0.25, R2 * 0.06, 0, 0, TAU2);
      ctx2.strokeStyle = "rgba(255,255,255," + (wallAlpha * 0.5).toFixed(4) + ")";
      ctx2.lineWidth = 0.3;
      ctx2.stroke();
      if (wallAlpha > 0.025) {
        ctx2.fillStyle = "rgba(255,255,255," + (wallAlpha * 0.4).toFixed(4) + ")";
        ctx2.fillText("YOU", cx2, mirrorY + 3);
      }
      ctx2.beginPath();
      ctx2.moveTo(cx2 - R2 * 0.2, mirrorY);
      ctx2.lineTo(cx2, cy2);
      ctx2.lineTo(cx2 + R2 * 0.2, wallY);
      ctx2.strokeStyle = "rgba(255,252,240," + (wallAlpha * 0.3).toFixed(4) + ")";
      ctx2.lineWidth = 0.2;
      ctx2.setLineDash([1, 3]);
      ctx2.stroke();
      ctx2.beginPath();
      ctx2.moveTo(cx2 + R2 * 0.2, mirrorY);
      ctx2.lineTo(cx2, cy2);
      ctx2.lineTo(cx2 - R2 * 0.2, wallY);
      ctx2.strokeStyle = "rgba(255,252,240," + (wallAlpha * 0.3).toFixed(4) + ")";
      ctx2.stroke();
      ctx2.setLineDash([]);
      var oCount = 8;
      for (var oi = 0; oi < oCount; oi++) {
        var oFrac = (oi + 1) / (oCount + 1);
        var oSize = 2.5 * (1 - oFrac * 0.7);
        var oAlphaVal = wallAlpha * (1 - oFrac * 0.8);
        var oyDown = cy2 + (wallY - cy2) * oFrac;
        ctx2.beginPath();
        ctx2.arc(cx2, oyDown, oSize, 0, TAU2);
        ctx2.strokeStyle = "rgba(201,168,76," + oAlphaVal.toFixed(4) + ")";
        ctx2.lineWidth = 0.3;
        ctx2.stroke();
        var oyUp = cy2 - (cy2 - mirrorY) * oFrac;
        ctx2.beginPath();
        ctx2.arc(cx2, oyUp, oSize, 0, TAU2);
        ctx2.strokeStyle = "rgba(255,255,255," + oAlphaVal.toFixed(4) + ")";
        ctx2.lineWidth = 0.3;
        ctx2.stroke();
      }
      if (mirrorPhase > 0.6) {
        var mLbl = (mirrorPhase - 0.6) * 0.07;
        ctx2.font = '5px "JetBrains Mono", monospace';
        ctx2.textAlign = "center";
        ctx2.fillStyle = "rgba(255,252,240," + mLbl.toFixed(4) + ")";
        ctx2.fillText("I look at you", cx2 - R2 * 0.45, cy2 - 4);
        ctx2.fillText("I see mirror", cx2 + R2 * 0.45, cy2 + 4);
        ctx2.font = '6px "JetBrains Mono", monospace';
        ctx2.fillStyle = "rgba(201,168,76," + (mLbl * 1.2).toFixed(4) + ")";
        ctx2.fillText("OOOOOOOO", cx2, cy2 + R2 * 0.55);
      }
      var golgiR = R2 * 1.5;
      var sibKeys = Object.keys(siblingTabs2);
      if (sibKeys.length > 0) {
        var sibT = breathT2 * 0.6;
        for (var si2 = 0; si2 < sibKeys.length; si2++) {
          var sib = siblingTabs2[sibKeys[si2]];
          if (!sib || Date.now() - sib.lastSeen > 3e4) continue;
          var sibDist = Math.min(sib.screenDist || 500, 3e3);
          var sibR = R2 * (0.5 + sibDist / 3e3 * 2.5);
          var sibAngle = si2 / sibKeys.length * TAU2 + sibT * 0.2;
          var sibX = cx2 + Math.cos(sibAngle) * sibR;
          var sibY = cy2 + Math.sin(sibAngle) * sibR;
          var sibBright = Math.max(0.02, 0.1 - sibDist / 3e4);
          ctx2.beginPath();
          ctx2.arc(sibX, sibY, 2 + (1 - sibDist / 3e3) * 2, 0, TAU2);
          var sibGrad = ctx2.createRadialGradient(sibX, sibY, 0, sibX, sibY, 3);
          sibGrad.addColorStop(0, "rgba(88,166,255," + (sibBright * 3).toFixed(4) + ")");
          sibGrad.addColorStop(1, "rgba(88,166,255,0)");
          ctx2.fillStyle = sibGrad;
          ctx2.fill();
          ctx2.font = '3px "JetBrains Mono", monospace';
          ctx2.textAlign = "center";
          ctx2.fillStyle = "rgba(88,166,255," + (sibBright * 2).toFixed(4) + ")";
          var sibSeedHex = (sib.seed >>> 0).toString(16).toUpperCase().slice(0, 4);
          ctx2.fillText("#" + sibSeedHex, sibX, sibY - 4);
          ctx2.beginPath();
          ctx2.moveTo(sibX, sibY);
          ctx2.lineTo(cx2, cy2);
          ctx2.strokeStyle = "rgba(88,166,255," + (sibBright * 0.3).toFixed(4) + ")";
          ctx2.lineWidth = 0.2;
          ctx2.setLineDash([1, 5]);
          ctx2.stroke();
          ctx2.setLineDash([]);
          if (sib.locality && sib.locality.monitorGuess !== void 0) {
            ctx2.fillText("mon:" + sib.locality.monitorGuess, sibX, sibY + 5);
          }
        }
        var activeSibs = sibKeys.filter(function(k) {
          return Date.now() - siblingTabs2[k].lastSeen < 3e4;
        }).length;
        if (activeSibs > 0) {
          ctx2.font = '4px "JetBrains Mono", monospace';
          ctx2.textAlign = "left";
          ctx2.fillStyle = "rgba(88,166,255,0.06)";
          ctx2.fillText(activeSibs + " sibling" + (activeSibs > 1 ? "s" : "") + " \xB7 " + LOCALITY_TIER2, 8, canvas.height - 30);
        }
      }
      if (hardwareLatency > 0) {
        var hlAlpha = 0.015 + (1 - LOCALITY_DEPTH2) * 0.03 + Math.sin(breathT2 * 0.8) * 0.01;
        ctx2.font = '3px "JetBrains Mono", monospace';
        ctx2.textAlign = "right";
        var tierColors = {
          "hyper-local": "201,168,76",
          "sub-local": "63,185,80",
          "local": "57,211,245",
          "meta-local": "88,166,255",
          "remote": "110,118,129"
        };
        var tierColor = tierColors[LOCALITY_TIER2] || "110,118,129";
        ctx2.fillStyle = "rgba(" + tierColor + "," + hlAlpha.toFixed(4) + ")";
        var hlY = 20;
        ctx2.fillText(LOCALITY_TIER2 + " \xB7 depth: " + LOCALITY_DEPTH2.toFixed(2), canvas.width - 8, hlY);
        if (LOCALITY_DEPTH2 < 0.5) {
          ctx2.fillText("screen: " + locality.screenX + "," + locality.screenY + " \xB7 mon:" + locality.monitorGuess, canvas.width - 8, hlY + 7);
          ctx2.fillText("dpr: " + locality.dpr + " \xB7 cores: " + locality.cores, canvas.width - 8, hlY + 14);
        }
        ctx2.fillText("hw: " + hardwareLatency.toFixed(1) + "ms \xB7 rtt: " + locality.rtt + "ms", canvas.width - 8, hlY + (LOCALITY_DEPTH2 < 0.5 ? 21 : 7));
        if (membraneProbes.length > 0) {
          var lastProbe = membraneProbes[membraneProbes.length - 1];
          ctx2.fillText("membrane: " + lastProbe.rtt + "ms (" + lastProbe.name + ")", canvas.width - 8, hlY + (LOCALITY_DEPTH2 < 0.5 ? 28 : 14));
        }
        if (sibKeys.length > 0) {
          ctx2.fillText("siblings: " + sibKeys.length, canvas.width - 8, hlY + (LOCALITY_DEPTH2 < 0.5 ? 35 : 21));
        }
      }
      var kaleT = breathT2 * 0.2;
      var kalePulse = Math.sin(kaleT);
      var kaleAlpha = 6e-3 + Math.abs(kalePulse) * 8e-3;
      for (var ka = 0; ka < 6; ka++) {
        var kAngleA = ka * (TAU2 / 6) + kaleT * 0.05;
        var kLineLen = R2 * 2.8;
        ctx2.beginPath();
        ctx2.moveTo(cx2 + Math.cos(kAngleA) * R2 * 0.3, cy2 + Math.sin(kAngleA) * R2 * 0.3);
        ctx2.lineTo(cx2 + Math.cos(kAngleA) * kLineLen, cy2 + Math.sin(kAngleA) * kLineLen);
        ctx2.strokeStyle = "rgba(255,252,240," + (kaleAlpha * 0.4).toFixed(4) + ")";
        ctx2.lineWidth = 0.15;
        ctx2.setLineDash([1, 8, 3, 8]);
        ctx2.stroke();
        ctx2.setLineDash([]);
        var kCrossR = zkR;
        var kCrossX = cx2 + Math.cos(kAngleA) * kCrossR;
        var kCrossY = cy2 + Math.sin(kAngleA) * kCrossR;
        var kNodePulse = Math.sin(kaleT * 3 + ka * PI / 3) * 0.5 + 0.5;
        ctx2.beginPath();
        ctx2.arc(kCrossX, kCrossY, 1 + kNodePulse, 0, TAU2);
        ctx2.fillStyle = "rgba(255,252,240," + (kaleAlpha * 1.5 + kNodePulse * 0.01).toFixed(4) + ")";
        ctx2.fill();
      }
      if (kalePulse > 0.6) {
        var fLbl = (kalePulse - 0.6) * 0.04;
        ctx2.font = '3px "JetBrains Mono", monospace';
        ctx2.textAlign = "center";
        ctx2.fillStyle = "rgba(255,252,240," + fLbl.toFixed(4) + ")";
        ctx2.fillText("fractal views \u2194 every page looks at gaia", cx2, cy2 + piR3 + 8);
      }
      var surfaceY = canvas.height - 50;
      var surfaceAlpha = 0.025 + Math.sin(breathT2 * 0.5) * 0.01;
      ctx2.font = '3px "JetBrains Mono", monospace';
      ctx2.textAlign = "left";
      var surfaces = [];
      if (typeof GAIA_VISIBLE === "function") surfaces.push({ name: "visible", ok: GAIA_VISIBLE(), icon: "\u{1F441}" });
      if (typeof GAIA_ONLINE === "function") surfaces.push({ name: "membrane", ok: GAIA_ONLINE(), icon: "\u{1F310}" });
      if (typeof GAIA_BATTERY !== "undefined" && GAIA_BATTERY) surfaces.push({ name: "battery " + Math.round(GAIA_BATTERY.level * 100) + "%", ok: GAIA_BATTERY.level > 0.1, icon: GAIA_BATTERY.charging ? "\u26A1" : "\u{1F50B}" });
      if (typeof GAIA_AMBIENT_LUX === "function") {
        var lux = GAIA_AMBIENT_LUX();
        surfaces.push({ name: lux >= 0 ? "light " + Math.round(lux) + "lx" : "light ?", ok: lux >= 0, icon: "\u{1F4A1}" });
      }
      if (typeof GAIA_DEVICE_MOTION !== "undefined" && GAIA_DEVICE_MOTION) {
        var hasMotion = GAIA_DEVICE_MOTION.beta !== 0 || GAIA_DEVICE_MOTION.gamma !== 0;
        surfaces.push({ name: hasMotion ? "motion" : "still", ok: hasMotion, icon: "\u{1F4D0}" });
      }
      surfaces.push({ name: "notif", ok: typeof GAIA_NOTIFY !== "undefined", icon: "\u{1F514}" });
      surfaces.push({ name: "tab", ok: true, icon: "\u{1F4D1}" });
      for (var sf = 0; sf < surfaces.length; sf++) {
        var s2 = surfaces[sf];
        var sfX = 8 + sf * 28;
        var sfColor = s2.ok ? "63,185,80" : "110,118,129";
        ctx2.fillStyle = "rgba(" + sfColor + "," + surfaceAlpha.toFixed(4) + ")";
        ctx2.fillText(s2.icon + (s2.ok ? "\u2713" : "\u2717"), sfX, surfaceY);
        ctx2.fillText(s2.name, sfX, surfaceY + 5);
      }
      var refractAlpha = 0.02 + Math.sin(breathT2 * 0.7) * 0.015;
      var topY = -cy2 + 14;
      var eyeSpacing = 12;
      ctx2.beginPath();
      ctx2.moveTo(cx2 + R2 * 0.3, cy2 - R2);
      ctx2.quadraticCurveTo(cx2 * 0.3, cy2 * 0.3, 55, topY);
      ctx2.strokeStyle = "rgba(248,81,73," + refractAlpha.toFixed(4) + ")";
      ctx2.lineWidth = 0.5;
      ctx2.stroke();
      ctx2.beginPath();
      ctx2.moveTo(cx2, cy2 - R2);
      ctx2.quadraticCurveTo(cx2 * 0.25, cy2 * 0.25, 70, topY);
      ctx2.strokeStyle = "rgba(63,185,80," + refractAlpha.toFixed(4) + ")";
      ctx2.lineWidth = 0.5;
      ctx2.stroke();
      ctx2.beginPath();
      ctx2.moveTo(cx2 - R2 * 0.3, cy2 - R2);
      ctx2.quadraticCurveTo(cx2 * 0.2, cy2 * 0.2, 85, topY);
      ctx2.strokeStyle = "rgba(88,166,255," + refractAlpha.toFixed(4) + ")";
      ctx2.lineWidth = 0.5;
      ctx2.stroke();
      if (typeof waveforms !== "undefined") {
        waveforms.forEach(function(w) {
          var pin = pinById2(w.pinId);
          if (!pin) return;
          var pp = project(pin.lat, pin.lon);
          if (!pp.visible) return;
          if (!w.collapsed) {
            var shimmer = Math.sin(breathT2 * 5 + w.phase) * 0.5 + 0.5;
            var waveR = 4 + shimmer * 8;
            ctx2.beginPath();
            ctx2.arc(pp.x, pp.y, waveR * pp.scale, 0, TAU2);
            ctx2.strokeStyle = "rgba(188,140,255," + (shimmer * 0.12).toFixed(4) + ")";
            ctx2.lineWidth = 0.5;
            ctx2.stroke();
          } else {
            var age = (Date.now() - w.collapseTime) / 1e3;
            if (age > 10) return;
            var fadeFactor = Math.max(0, 1 - age / 10);
            if (w.result) {
              var existAlpha = fadeFactor * 0.15;
              ctx2.beginPath();
              ctx2.arc(pp.x, pp.y, (3 + fadeFactor * 5) * pp.scale, 0, TAU2);
              ctx2.fillStyle = "rgba(63,185,80," + existAlpha.toFixed(4) + ")";
              ctx2.fill();
            } else {
              var failAlpha = fadeFactor * 0.08;
              ctx2.beginPath();
              ctx2.arc(pp.x, pp.y, (2 + fadeFactor * 3) * pp.scale, 0, TAU2);
              ctx2.strokeStyle = "rgba(248,81,73," + failAlpha.toFixed(4) + ")";
              ctx2.lineWidth = 0.5;
              ctx2.stroke();
            }
          }
        });
      }
      if (typeof touchLines !== "undefined" && touchLines.length > 0) {
        touchLines.forEach(function(tl) {
          var touchAngle = tl.angle + breathT2 * 0.05;
          var startDist = R2 * 0.9;
          var endDist = R2 * tl.reach;
          var sx = cx2 + Math.cos(touchAngle) * startDist;
          var sy = cy2 + Math.sin(touchAngle) * startDist;
          var ex = cx2 + Math.cos(touchAngle) * endDist;
          var ey = cy2 + Math.sin(touchAngle) * endDist;
          var feelerPulse = Math.sin(breathT2 * 2 + tl.angle) * 0.5 + 0.5;
          var feelerAlpha = (tl.ok ? 0.08 : 0.03) + feelerPulse * 0.04;
          ctx2.beginPath();
          ctx2.moveTo(sx, sy);
          var curveX = (sx + ex) / 2 + Math.sin(touchAngle + PI * 0.5) * 6;
          var curveY = (sy + ey) / 2 + Math.cos(touchAngle + PI * 0.5) * 6;
          ctx2.quadraticCurveTo(curveX, curveY, ex, ey);
          ctx2.strokeStyle = tl.color + feelerAlpha.toFixed(3) + ")";
          ctx2.lineWidth = tl.ok ? 1 : 0.3;
          ctx2.stroke();
          if (tl.ok) {
            ctx2.beginPath();
            ctx2.arc(ex, ey, 2 + feelerPulse, 0, TAU2);
            ctx2.fillStyle = tl.color + (feelerAlpha * 1.5).toFixed(3) + ")";
            ctx2.fill();
          }
          if (tl.ok && feelerPulse > 0.6) {
            ctx2.font = '5px "JetBrains Mono", monospace';
            ctx2.textAlign = "center";
            ctx2.fillStyle = tl.color + ((feelerPulse - 0.6) * 0.3).toFixed(3) + ")";
            ctx2.fillText(tl.name, ex, ey - 6);
          }
        });
      }
      ctx2.strokeStyle = "rgba(48,54,61,0.2)";
      ctx2.lineWidth = 0.5;
      for (var lat = -60; lat <= 60; lat += 30) {
        ctx2.beginPath();
        for (var lon = -180; lon <= 180; lon += 5) {
          var p = project(lat, lon);
          if (p.visible) {
            if (lon === -180 || !project(lat, lon - 5).visible) ctx2.moveTo(p.x, p.y);
            else ctx2.lineTo(p.x, p.y);
          }
        }
        ctx2.stroke();
      }
      for (var lon = -180; lon < 180; lon += 30) {
        ctx2.beginPath();
        for (var lat = -90; lat <= 90; lat += 5) {
          var p = project(lat, lon);
          if (p.visible) {
            if (lat === -90 || !project(lat - 5, lon).visible) ctx2.moveTo(p.x, p.y);
            else ctx2.lineTo(p.x, p.y);
          }
        }
        ctx2.stroke();
      }
      var MEMBRANES = [
        { r: 0.08, name: "CRUST", base: [58, 42, 30], maxA: 0.4 },
        { r: 0.15, name: "IONOSPHERE", base: [63, 185, 80], maxA: 0.3 },
        { r: 0.38, name: "BELT", base: [201, 168, 76], maxA: 0.2 },
        { r: 0.72, name: "GOLDEN RING", base: [210, 153, 34], maxA: 0.18 },
        { r: 0.9, name: "OORT", base: [88, 166, 255], maxA: 0.12 },
        { r: 0.98, name: "MILKY WAY", base: [188, 140, 255], maxA: 0.08 }
      ];
      var breathVal = Math.sin(breathT2);
      MEMBRANES.forEach(function(m, i) {
        var pulseOffset = breathVal * 0.03 * (i + 1);
        var rr = R2 * ((m.r + pulseOffset) / 0.98);
        var alpha = m.maxA * (0.6 + 0.4 * Math.sin(breathT2 + i * 0.5));
        ctx2.beginPath();
        ctx2.arc(cx2, cy2, rr, 0, TAU2);
        ctx2.strokeStyle = "rgba(" + m.base.join(",") + "," + alpha.toFixed(3) + ")";
        ctx2.lineWidth = 1 + breathVal * 0.5;
        ctx2.stroke();
        if (breathVal > 0.5) {
          ctx2.beginPath();
          ctx2.arc(cx2, cy2, rr, 0, TAU2);
          ctx2.strokeStyle = "rgba(" + m.base.join(",") + "," + (alpha * 0.3).toFixed(3) + ")";
          ctx2.lineWidth = 3 + breathVal * 2;
          ctx2.stroke();
        }
      });
      if (Math.sin(heartPhase2) > 0.9) {
        var hbR = R2 * 0.05 * (1 + Math.sin(heartPhase2 * 8) * 0.5);
        ctx2.beginPath();
        ctx2.arc(cx2, cy2, hbR, 0, TAU2);
        ctx2.fillStyle = "rgba(248,81,73,0.15)";
        ctx2.fill();
      }
      ctx2.lineWidth = 0.8;
      ARCS.forEach(function(arc) {
        var a = pinById2(arc[0]), b = pinById2(arc[1]);
        if (!a || !b) return;
        var pa = project(a.lat, a.lon), pb = project(b.lat, b.lon);
        if (!pa.visible && !pb.visible) return;
        ctx2.beginPath();
        var steps = 20;
        for (var s = 0; s <= steps; s++) {
          var t = s / steps;
          var lat2 = a.lat + (b.lat - a.lat) * t;
          var lon2 = a.lon + (b.lon - a.lon) * t;
          var p2 = project(lat2, lon2);
          if (s === 0 || !p2.visible) ctx2.moveTo(p2.x, p2.y);
          else ctx2.lineTo(p2.x, p2.y);
        }
        ctx2.strokeStyle = "rgba(188,140,255,0.12)";
        ctx2.stroke();
      });
      if (window.scatterBorders) {
        var borderSets = [
          { pts: window.scatterBorders.us_mexico, color: "rgba(210,153,34,0.25)" },
          { pts: window.scatterBorders.us_canada, color: "rgba(57,211,245,0.20)" },
          { pts: window.scatterBorders.mexico_south, color: "rgba(110,118,129,0.15)" }
        ];
        borderSets.forEach(function(bs) {
          if (!bs.pts || bs.pts.length < 2) return;
          ctx2.beginPath();
          ctx2.lineWidth = 0.8;
          for (var bi = 0; bi < bs.pts.length; bi++) {
            var bp = project(bs.pts[bi].lat, bs.pts[bi].lon);
            if (bi === 0 || !bp.visible) ctx2.moveTo(bp.x, bp.y);
            else ctx2.lineTo(bp.x, bp.y);
          }
          ctx2.strokeStyle = bs.color;
          ctx2.stroke();
        });
      }
      var starRng = mulberry32(SEED2 ^ 3735928559);
      var starCount = 12 + Math.floor(starRng() * 20);
      ctx2.globalAlpha = 0.15 + Math.sin(breathT2 * 0.5) * 0.05;
      for (var si = 0; si < starCount; si++) {
        var sLat = (starRng() - 0.5) * 160;
        var sLon = (starRng() - 0.5) * 360;
        var sp = project(sLat, sLon);
        if (sp.visible) {
          var sSz = 0.5 + starRng() * 1.5;
          ctx2.beginPath();
          ctx2.arc(sp.x, sp.y, sSz, 0, TAU2);
          ctx2.fillStyle = "hsla(" + (VIEWER_HUE2 + starRng() * 60) + ",70%,80%,0.6)";
          ctx2.fill();
          if (si > 0 && starRng() > 0.6) {
            var prevLat = (mulberry32(SEED2 ^ 3735928559 ^ si - 1)() - 0.5) * 160;
            var prevLon = (mulberry32(SEED2 ^ 3735928559 ^ si - 1)() - 0.5) * 360;
          }
        }
      }
      ctx2.globalAlpha = 1;
      var sortedPins2 = PINS2.filter(function(pin) {
        return pin.face === "both" || pin.face === face2 || pin.face === (face2 === "outside" ? "inside" : "outside");
      }).map(function(pin) {
        var p2 = project(pin.lat, pin.lon);
        return { pin, p: p2 };
      }).filter(function(o) {
        return o.p.visible;
      }).sort(function(a, b) {
        return a.p.z - b.p.z;
      });
      sortedPins2.forEach(function(o, idx) {
        var pin = o.pin, p2 = o.p;
        var att = pin.attention || 0.5;
        var depthFade = p2.depth;
        var alpha = (0.08 + depthFade * 0.7) * (0.4 + att * 0.6);
        var sz = (4 + depthFade * 10) * p2.scale * (0.7 + att * 0.5);
        var isGhostLayer = pin.face !== "both" && pin.face !== face2;
        if (isGhostLayer) {
          alpha *= 0.15;
          sz *= 0.6;
        }
        if (pin.source) {
          var starAlpha = Math.min(1, alpha * 1.4);
          ctx2.globalAlpha = starAlpha;
          var starR = (1.2 + depthFade * 2.5) * p2.scale;
          ctx2.strokeStyle = pin.color;
          ctx2.lineWidth = (0.5 + depthFade * 0.8) * p2.scale;
          ctx2.beginPath();
          ctx2.moveTo(p2.x - starR, p2.y);
          ctx2.lineTo(p2.x + starR, p2.y);
          ctx2.stroke();
          ctx2.beginPath();
          ctx2.moveTo(p2.x, p2.y - starR);
          ctx2.lineTo(p2.x, p2.y + starR);
          ctx2.stroke();
          if (depthFade > 0.5) {
            var dr = starR * 0.6;
            ctx2.globalAlpha = starAlpha * 0.5;
            ctx2.beginPath();
            ctx2.moveTo(p2.x - dr, p2.y - dr);
            ctx2.lineTo(p2.x + dr, p2.y + dr);
            ctx2.stroke();
            ctx2.beginPath();
            ctx2.moveTo(p2.x + dr, p2.y - dr);
            ctx2.lineTo(p2.x - dr, p2.y + dr);
            ctx2.stroke();
          }
          ctx2.globalAlpha = starAlpha * 0.9;
          ctx2.beginPath();
          ctx2.arc(p2.x, p2.y, Math.max(0.8, starR * 0.3), 0, TAU2);
          ctx2.fillStyle = "rgba(255,252,240," + (starAlpha * 0.9).toFixed(3) + ")";
          ctx2.fill();
          if (depthFade > 0.55) {
            ctx2.font = Math.round(5 * p2.scale) + 'px "JetBrains Mono", monospace';
            ctx2.fillStyle = pin.color;
            ctx2.textAlign = "center";
            ctx2.globalAlpha = starAlpha * 0.7;
            ctx2.fillText(pin.name, p2.x, p2.y + starR + 7);
            if (depthFade > 0.7) {
              ctx2.font = Math.round(4 * p2.scale) + 'px "JetBrains Mono", monospace';
              ctx2.fillStyle = "rgba(110,118,129," + (starAlpha * 0.5).toFixed(3) + ")";
              ctx2.fillText(pin.sub, p2.x, p2.y + starR + 14);
            }
          }
          ctx2.globalAlpha = 1;
          return;
        }
        ctx2.globalAlpha = Math.min(1, alpha);
        if (depthFade > 0.4 && Math.random() < depthFade * 0.15) {
          var pollenAngle = Math.random() * TAU2;
          var pollenDist = sz * (1.5 + Math.random() * 2);
          var px2 = p2.x + Math.cos(pollenAngle + breathT2) * pollenDist;
          var py2 = p2.y + Math.sin(pollenAngle + breathT2) * pollenDist;
          var pollenAlpha = depthFade * 0.12 * Math.random();
          ctx2.beginPath();
          ctx2.arc(px2, py2, 1 + Math.random(), 0, TAU2);
          ctx2.fillStyle = pin.color.indexOf("#") === 0 ? pin.color + Math.floor(pollenAlpha * 255).toString(16).padStart(2, "0") : "rgba(255,255,255," + pollenAlpha.toFixed(3) + ")";
          ctx2.fill();
        }
        if (depthFade > 0.6) {
          ctx2.beginPath();
          ctx2.arc(p2.x, p2.y, sz * 1.5, 0, TAU2);
          ctx2.fillStyle = pin.color.replace(")", "," + (depthFade * 0.08).toFixed(3) + ")").replace("rgb", "rgba").replace("##", "#");
          var glowGrad = ctx2.createRadialGradient(p2.x, p2.y, 0, p2.x, p2.y, sz * 1.8);
          glowGrad.addColorStop(0, "rgba(255,255,255," + (depthFade * 0.06).toFixed(3) + ")");
          glowGrad.addColorStop(1, "rgba(255,255,255,0)");
          ctx2.fillStyle = glowGrad;
          ctx2.fill();
        }
        ctx2.font = Math.round(sz) + "px serif";
        ctx2.textAlign = "center";
        ctx2.fillText(pin.icon, p2.x, p2.y);
        var labelSize = Math.round((4 + depthFade * 5 + att * 3) * p2.scale);
        labelSize = Math.max(4, Math.min(14, labelSize));
        ctx2.font = labelSize + 'px "JetBrains Mono", monospace';
        ctx2.fillStyle = pin.color;
        ctx2.globalAlpha = Math.min(1, alpha * (0.7 + depthFade * 0.3));
        ctx2.fillText(pin.name, p2.x, p2.y + sz * 0.7 + 4);
        if (depthFade > 0.5 && att > 0.4) {
          ctx2.font = Math.round(5 * p2.scale) + 'px "JetBrains Mono", monospace';
          ctx2.fillStyle = "rgba(110,118,129," + (alpha * 0.6).toFixed(2) + ")";
          ctx2.fillText(pin.sub, p2.x, p2.y + sz * 0.7 + 13);
        }
        if (depthFade > 0.2) {
          var weightAlpha = depthFade * att * 0.12;
          var weightWidth = (0.3 + att * 1.2) * p2.scale;
          ctx2.beginPath();
          ctx2.moveTo(p2.x, p2.y);
          var swayX = Math.sin(breathT2 + idx * 0.7) * 4 * depthFade;
          var midX = (p2.x + cx2) / 2 + swayX;
          var midY = (p2.y + cy2) / 2;
          ctx2.quadraticCurveTo(midX, midY, cx2, cy2);
          ctx2.strokeStyle = pin.color.indexOf("#") === 0 ? pin.color + Math.floor(weightAlpha * 255).toString(16).padStart(2, "0") : "rgba(63,185,80," + weightAlpha.toFixed(3) + ")";
          ctx2.lineWidth = weightWidth;
          ctx2.stroke();
          if (depthFade > 0.5 && att > 0.3) {
            ctx2.beginPath();
            ctx2.arc(p2.x, p2.y + sz * 0.5 + 2, 1 + att * 1.5, 0, TAU2);
            ctx2.fillStyle = "rgba(255,255,255," + (weightAlpha * 2).toFixed(3) + ")";
            ctx2.fill();
          }
        }
        ctx2.globalAlpha = 1;
      });
      var notNullAlpha = 0.04 + Math.sin(breathT2 * 0.5) * 0.02;
      ctx2.save();
      ctx2.font = '7px "JetBrains Mono", monospace';
      ctx2.fillStyle = "rgba(63,185,80," + notNullAlpha.toFixed(3) + ")";
      ctx2.textAlign = "center";
      var nLabels = ["\u2260NULL", "LIFE", "\u2260NULL", "WEIGHT", "\u2260NULL", "REAL", "\u2260NULL", "HERE"];
      for (var ni = 0; ni < nLabels.length; ni++) {
        var nAngle = ni / nLabels.length * TAU2 + breathT2 * 0.2;
        var nx = cx2 + Math.cos(nAngle) * (R2 + 12);
        var ny = cy2 + Math.sin(nAngle) * (R2 + 12);
        ctx2.fillText(nLabels[ni], nx, ny);
      }
      ctx2.restore();
    };
  }

  // src/hud-redox/globe-core/paint-reach.ts
  function attach6(global) {
    var api = global.GaiaGlobeRedox || (global.GaiaGlobeRedox = { VERSION: "wave18.globe-core.paint" });
    api.paintReach = function(env) {
      var ctx2 = env.ctx, cx2 = env.cx, cy2 = env.cy, R2 = env.R, W2 = env.W, H2 = env.H, PI = env.PI, TAU2 = env.TAU, DEG2 = env.DEG, rotX2 = env.rotX, rotY2 = env.rotY, face2 = env.face, breathT2 = env.breathT, breathAmp2 = env.breathAmp, breathRate2 = env.breathRate, baseR2 = env.baseR, SEED2 = env.SEED, PINS2 = env.PINS, ARCS = env.ARCS, pinById2 = env.pinById, IS_LOCAL2 = env.IS_LOCAL, LOCALITY_DEPTH2 = env.LOCALITY_DEPTH, LOCALITY_TIER2 = env.LOCALITY_TIER, TENSE_WEIGHT = env.TENSE_WEIGHT, VOXEL_WEIGHT = env.VOXEL_WEIGHT, glassAge = env.glassAge, GLASS_FADE_TICKS = env.GLASS_FADE_TICKS, siblingTabs2 = env.siblingTabs, TAB_ID2 = env.TAB_ID, hardwareLatency = env.hardwareLatency, VIEWER_ERA2 = env.VIEWER_ERA, VIEWER_HUE2 = env.VIEWER_HUE, TENSE_PHASE = env.TENSE_PHASE, membraneProbes = env.membraneProbes, zkAnchors = env.zkAnchors, golgiDistances = env.golgiDistances, autoRotate2 = env.autoRotate, dragging2 = env.dragging, heartPhase2 = env.heartPhase, gaiaTouch2 = env.gaiaTouch, followTarget2 = env.followTarget, followSpeed2 = env.followSpeed, blinkState2 = env.blinkState, liveWeather = env.liveWeather, liveQuakes = env.liveQuakes, realWorldFeed = env.realWorldFeed, scatterBorders = env.scatterBorders, PROJECT_ROOT = env.PROJECT_ROOT;
      if (!ctx2) return;
      var youPin = project(42.73, -84.55);
      if (youPin.visible) {
        var youPulse = Math.sin(breathT2 * 0.8) * 0.1 + 0.9;
        ctx2.save();
        ctx2.translate(youPin.x, youPin.y);
        ctx2.rotate(Math.PI / 4);
        var youGlow = ctx2.createRadialGradient(0, 0, 0, 0, 0, 18);
        youGlow.addColorStop(0, "rgba(255,255,255," + (0.2 * youPulse).toFixed(3) + ")");
        youGlow.addColorStop(0.4, "rgba(201,168,76," + (0.1 * youPulse).toFixed(3) + ")");
        youGlow.addColorStop(0.7, "rgba(63,185,80," + (0.05 * youPulse).toFixed(3) + ")");
        youGlow.addColorStop(1, "rgba(255,255,255,0)");
        ctx2.fillStyle = youGlow;
        ctx2.fillRect(-18, -18, 36, 36);
        ctx2.fillStyle = "rgba(255,255,255," + (0.8 * youPulse).toFixed(3) + ")";
        ctx2.fillRect(-4, -4, 8, 8);
        ctx2.strokeStyle = "rgba(201,168,76," + (0.9 * youPulse).toFixed(3) + ")";
        ctx2.lineWidth = 1;
        ctx2.strokeRect(-4, -4, 8, 8);
        ctx2.strokeStyle = "rgba(63,185,80," + (0.5 * youPulse).toFixed(3) + ")";
        ctx2.lineWidth = 0.5;
        ctx2.strokeRect(-6, -6, 12, 12);
        ctx2.restore();
        ctx2.font = '8px "JetBrains Mono", monospace';
        ctx2.textAlign = "center";
        ctx2.fillStyle = "rgba(255,255,255," + (0.85 * youPulse).toFixed(3) + ")";
        ctx2.fillText("KEVIN", youPin.x, youPin.y - 14);
        ctx2.font = '6px "JetBrains Mono", monospace';
        ctx2.fillStyle = "rgba(201,168,76,0.5)";
        ctx2.fillText("THE ecoPrimal", youPin.x, youPin.y + 18);
        ctx2.fillStyle = "rgba(255,255,255,0.25)";
        ctx2.fillText("hard \xB7 white \xB7 O", youPin.x, youPin.y + 26);
      }
      var cudT = breathT2 * 0.2;
      var cudAlpha = 0.01 + Math.sin(cudT) * 8e-3;
      var gaiaOutput = {
        art: 108,
        // art pieces (from reforged identity)
        pages: 146,
        // HTML pages
        data: 304,
        // data files (post-melt)
        scripts: 12,
        // JS modules
        feeds: 0
        // from gut
      };
      if (window.gaiaReforged) {
        gaiaOutput.art = window.gaiaReforged.self.art_pieces || 108;
        gaiaOutput.pages = window.gaiaReforged.self.pages || 146;
        gaiaOutput.data = window.gaiaReforged.self.data_files || 304;
      }
      if (window.gaiaGut) gaiaOutput.feeds = window.gaiaGut.ingested || 0;
      var totalOutput = gaiaOutput.art + gaiaOutput.pages + gaiaOutput.data + gaiaOutput.scripts;
      var bioR = (metalBands[1].r + metalBands[3].r) * 0.5;
      var bioWidth = (metalBands[3].r - metalBands[1].r) * 0.6;
      var greenCount = 8;
      for (var gc = 0; gc < greenCount; gc++) {
        var gcAngle = gc * (TAU2 / greenCount) + cudT * 0.12;
        var gcR = bioR + bioWidth * 0.4;
        var gcPhase = (cudT * 0.3 + gc * 0.2) % 1;
        var gcActualR = gcR - gcPhase * bioWidth * 0.8;
        var gcX = cx2 + Math.cos(gcAngle + gcPhase * 0.5) * gcActualR;
        var gcY = cy2 + Math.sin(gcAngle + gcPhase * 0.5) * gcActualR;
        var gcGreen = Math.round(185 * (1 - gcPhase));
        var gcRed = Math.round(80 + gcPhase * 80);
        var gcBlue = Math.round(80 * (1 - gcPhase));
        ctx2.beginPath();
        ctx2.arc(gcX, gcY, 0.5 + (1 - gcPhase) * 0.5, 0, TAU2);
        ctx2.fillStyle = "rgba(" + gcRed + "," + gcGreen + "," + gcBlue + "," + (cudAlpha * 1.5).toFixed(4) + ")";
        ctx2.fill();
      }
      var brownR = bioR - bioWidth * 0.2;
      ctx2.beginPath();
      ctx2.arc(cx2, cy2, brownR, 0, TAU2);
      ctx2.strokeStyle = "rgba(120,80,40," + (cudAlpha * 0.5).toFixed(4) + ")";
      ctx2.lineWidth = bioWidth * 0.15;
      ctx2.stroke();
      var petalCount = 6;
      for (var pc = 0; pc < petalCount; pc++) {
        var pcAngle = pc * (TAU2 / petalCount) + cudT * -0.08;
        var pcPhase = (cudT * 0.25 + pc * 0.3) % 1;
        var pcR = brownR + pcPhase * (metalBands[3].r - brownR + R2 * 0.1);
        var pcX = cx2 + Math.cos(pcAngle) * pcR;
        var pcY = cy2 + Math.sin(pcAngle) * pcR;
        var pcDecay = 1 - pcPhase;
        ctx2.beginPath();
        ctx2.ellipse(pcX, pcY, 0.4 + pcDecay * 0.8, 0.8 + pcDecay * 1.2, pcAngle, 0, TAU2);
        var pcPurple = Math.round(113 + pcPhase * 50);
        ctx2.fillStyle = "rgba(163," + pcPurple + ",247," + (cudAlpha * pcDecay * 2).toFixed(4) + ")";
        ctx2.fill();
      }
      var pollenCount = 4;
      for (var po = 0; po < pollenCount; po++) {
        var poAngle = po * (TAU2 / pollenCount) + cudT * 0.3 + 0.5;
        var poR = metalBands[3].r + Math.sin(cudT * 2 + po) * R2 * 0.05;
        var poX = cx2 + Math.cos(poAngle) * poR;
        var poY = cy2 + Math.sin(poAngle) * poR;
        ctx2.beginPath();
        ctx2.arc(poX, poY, 0.6, 0, TAU2);
        ctx2.fillStyle = "rgba(210,180,50," + (cudAlpha * 1.2).toFixed(4) + ")";
        ctx2.fill();
      }
      var beeCount = 3;
      for (var bee = 0; bee < beeCount; bee++) {
        var beePhase = (cudT * 0.4 + bee * 0.5) % 1;
        var beeAngle = cudT * 0.15 + bee * (TAU2 / beeCount);
        var beeR = metalBands[3].r + Math.sin(beePhase * TAU2 * 2) * R2 * 0.15;
        var beeX = cx2 + Math.cos(beeAngle + beePhase * 0.8) * beeR;
        var beeY = cy2 + Math.sin(beeAngle + beePhase * 0.8) * beeR;
        ctx2.beginPath();
        ctx2.arc(beeX, beeY, 0.8, 0, TAU2);
        ctx2.fillStyle = "rgba(210,153,34," + (cudAlpha * 2).toFixed(4) + ")";
        ctx2.fill();
        if (beePhase > 0.1) {
          var btAngle = beeAngle + (beePhase - 0.05) * 0.8;
          var btR = metalBands[3].r + Math.sin((beePhase - 0.05) * TAU2 * 2) * R2 * 0.15;
          ctx2.beginPath();
          ctx2.moveTo(cx2 + Math.cos(btAngle) * btR, cy2 + Math.sin(btAngle) * btR);
          ctx2.lineTo(beeX, beeY);
          ctx2.strokeStyle = "rgba(210,153,34," + (cudAlpha * 0.5).toFixed(4) + ")";
          ctx2.lineWidth = 0.2;
          ctx2.stroke();
        }
      }
      if (cudAlpha > 0.014) {
        var bLbl = (cudAlpha - 0.014) * 15;
        ctx2.font = '3px "JetBrains Mono", monospace';
        ctx2.textAlign = "center";
        ctx2.fillStyle = "rgba(63,185,80," + (bLbl * 0.4).toFixed(4) + ")";
        ctx2.fillText("\u{1F7E2} eat " + totalOutput + " outputs", cx2, cy2 + bioR + bioWidth * 0.6);
        ctx2.fillStyle = "rgba(120,80,40," + (bLbl * 0.3).toFixed(4) + ")";
        ctx2.fillText("\u{1F7E4} chew \u2192 compost", cx2, cy2 + bioR + bioWidth * 0.6 + 5);
        ctx2.fillStyle = "rgba(163,113,247," + (bLbl * 0.3).toFixed(4) + ")";
        ctx2.fillText("\u{1F7E3} bloom \u2192 petals \u2192 \u{1F41D} bees", cx2, cy2 + bioR + bioWidth * 0.6 + 10);
      }
      if (window.beaconCards) {
        var bcs = window.beaconCards;
        var beaconT = breathT2 * 0.2;
        for (var bi = 0; bi < bcs.length; bi++) {
          var bc = bcs[bi];
          var bp = project(bc.beacon.lat, bc.beacon.lon);
          if (!bp.visible) continue;
          var bAlpha = 0.15 + Math.sin(beaconT + bi * 0.5) * 0.08;
          var bColor;
          if (bc.flavor === "electron") bColor = "rgba(201,168,76,";
          else if (bc.flavor === "muon") bColor = "rgba(184,115,51,";
          else bColor = "rgba(192,192,192,";
          ctx2.beginPath();
          ctx2.arc(bp.x, bp.y, 2 + bc.pieces * 0.05, 0, TAU2);
          ctx2.fillStyle = bColor + bAlpha.toFixed(3) + ")";
          ctx2.fill();
          ctx2.strokeStyle = bColor + (bAlpha * 1.5).toFixed(3) + ")";
          ctx2.lineWidth = 0.5;
          ctx2.stroke();
          if (bi < bcs.length - 1) {
            var nextBc = bcs[bi + 1];
            var nbp = project(nextBc.beacon.lat, nextBc.beacon.lon);
            if (nbp.visible) {
              ctx2.beginPath();
              ctx2.moveTo(bp.x, bp.y);
              ctx2.lineTo(nbp.x, nbp.y);
              ctx2.strokeStyle = "rgba(255,255,255,0.04)";
              ctx2.lineWidth = 0.3;
              ctx2.stroke();
            }
          }
        }
        var firstBp = project(bcs[0].beacon.lat, bcs[0].beacon.lon);
        var lastBp = project(bcs[bcs.length - 1].beacon.lat, bcs[bcs.length - 1].beacon.lon);
        if (firstBp.visible && lastBp.visible) {
          ctx2.beginPath();
          ctx2.moveTo(lastBp.x, lastBp.y);
          ctx2.lineTo(firstBp.x, firstBp.y);
          ctx2.strokeStyle = "rgba(255,255,255,0.04)";
          ctx2.lineWidth = 0.3;
          ctx2.stroke();
        }
      }
      var mouthPulse = Math.sin(breathT2 * 3) * 0.3 + 0.7;
      ctx2.beginPath();
      ctx2.arc(cx2, cy2, 4 + mouthPulse * 2, 0, TAU2);
      ctx2.fillStyle = "rgba(248,81,73," + (mouthPulse * 0.6).toFixed(3) + ")";
      ctx2.fill();
      ctx2.beginPath();
      ctx2.arc(cx2, cy2, 8 + mouthPulse * 4, 0, TAU2);
      ctx2.strokeStyle = "rgba(248,81,73," + (mouthPulse * 0.2).toFixed(3) + ")";
      ctx2.lineWidth = 1;
      ctx2.stroke();
      for (var gi = 0; gi < 6; gi++) {
        var ga = gi / 6 * TAU2 + breathT2 * 0.3;
        var gr = 15 + Math.sin(breathT2 * 2 + gi) * 5;
        ctx2.beginPath();
        ctx2.moveTo(cx2 + Math.cos(ga) * gr, cy2 + Math.sin(ga) * gr);
        ctx2.lineTo(cx2 + Math.cos(ga) * 5, cy2 + Math.sin(ga) * 5);
        ctx2.strokeStyle = "rgba(248,81,73,0.1)";
        ctx2.lineWidth = 0.5;
        ctx2.stroke();
      }
      if (typeof touchState !== "undefined" && touchState.touchCount > 0) {
        var sonarAge = (Date.now() - touchState.lastTouch) / 1e3;
        var sonarFade = Math.max(0, 1 - sonarAge / 120);
        if (sonarFade > 0.01) {
          var ringCount = Math.min(touchState.self.length + touchState.others.length + touchState.world.length, 19);
          for (var sri = 0; sri < ringCount; sri++) {
            var ringAge = sonarAge + sri * 0.3;
            var ringR = R2 + ringAge * 8;
            if (ringR > R2 * 2) continue;
            var ringColor;
            if (sri < touchState.self.length) ringColor = "248,81,73";
            else if (sri < touchState.self.length + touchState.others.length) ringColor = "63,185,80";
            else ringColor = "88,166,255";
            var ringAlpha = sonarFade * 0.06 * (1 - (ringR - R2) / (R2 * 1.5));
            if (ringAlpha < 2e-3) continue;
            ctx2.beginPath();
            ctx2.arc(cx2, cy2, ringR, 0, TAU2);
            ctx2.strokeStyle = "rgba(" + ringColor + "," + ringAlpha.toFixed(4) + ")";
            ctx2.lineWidth = 0.5;
            ctx2.stroke();
          }
          var readoutAlpha = sonarFade * 0.25;
          if (readoutAlpha > 0.02) {
            ctx2.font = '6px "JetBrains Mono", monospace';
            ctx2.textAlign = "left";
            ctx2.fillStyle = "rgba(248,81,73," + readoutAlpha.toFixed(3) + ")";
            var selfOk = touchState.self.filter(function(s) {
              return s.ok;
            }).length;
            ctx2.fillText("self:" + selfOk + "/" + touchState.self.length, cx2 + R2 + 8, cy2 - R2 * 0.4);
            ctx2.fillStyle = "rgba(63,185,80," + readoutAlpha.toFixed(3) + ")";
            ctx2.fillText("gaia:" + touchState.others.length, cx2 + R2 + 8, cy2 - R2 * 0.4 + 10);
            ctx2.fillStyle = "rgba(88,166,255," + readoutAlpha.toFixed(3) + ")";
            var worldOk = touchState.world.filter(function(s) {
              return s.ok;
            }).length;
            ctx2.fillText("world:" + worldOk + "/" + touchState.world.length, cx2 + R2 + 8, cy2 - R2 * 0.4 + 20);
            if (typeof thymus !== "undefined" && thymus.mature) {
              ctx2.fillStyle = "rgba(188,140,255," + (readoutAlpha * 0.7).toFixed(3) + ")";
              ctx2.fillText("thymus:mature g=" + thymus.gravity.toFixed(2), cx2 + R2 + 8, cy2 - R2 * 0.4 + 35);
            }
            ctx2.fillStyle = "rgba(201,168,76," + (readoutAlpha * 0.5).toFixed(3) + ")";
            ctx2.fillText("touch#" + touchState.touchCount, cx2 + R2 + 8, cy2 - R2 * 0.4 + 48);
          }
        }
      }
      ctx2.globalAlpha = 1;
      if (window.beaconData) {
        ctx2.save();
        ctx2.globalAlpha = 1;
        var bAlpha = 0.7 + Math.sin(breathT2 * 0.3) * 0.1;
        var bx = 14;
        var by = 70;
        ctx2.textAlign = "left";
        ctx2.globalAlpha = 1;
        ctx2.font = '12px "JetBrains Mono", monospace';
        ctx2.fillStyle = "#c9a84c";
        ctx2.fillText("BEACON", bx, by);
        var bd = window.beaconData;
        if (bd.organs) {
          var organEntries = Object.entries(bd.organs);
          var organColors = {
            HEALTHY: "63,185,80",
            MATURE: "188,140,255",
            ACTIVE: "88,166,255",
            COMPILED: "201,168,76",
            DISTILLED: "57,211,245",
            PROVED: "63,185,80",
            PERMEABLE: "63,185,80",
            FOLDED: "201,168,76",
            SPECTRAL: "247,120,186",
            EMPTY: "248,81,73",
            PENDING: "110,118,129",
            DORMANT: "110,118,129",
            MISSING: "248,81,73",
            UNPROVED: "248,81,73",
            SEALED: "110,118,129",
            UNFOLDED: "110,118,129",
            DARK: "110,118,129"
          };
          for (var oi = 0; oi < organEntries.length; oi++) {
            var oName = organEntries[oi][0];
            var oData = organEntries[oi][1];
            var oStatus = oData.status || "?";
            var oColor = organColors[oStatus] || "110,118,129";
            var oAlpha = oStatus === "EMPTY" || oStatus === "MISSING" ? bAlpha * 0.7 : bAlpha;
            var oy = by + 18 + oi * 16;
            ctx2.beginPath();
            ctx2.arc(bx, oy - 4, 3.5, 0, TAU2);
            ctx2.fillStyle = "rgba(" + oColor + "," + Math.min(1, oAlpha * 1.5).toFixed(3) + ")";
            ctx2.fill();
            ctx2.globalAlpha = 1;
            ctx2.font = '11px "JetBrains Mono", monospace';
            ctx2.fillStyle = "#c9d1d9";
            ctx2.fillText(oName, bx + 10, oy);
            ctx2.font = '10px "JetBrains Mono", monospace';
            ctx2.fillStyle = "rgb(" + oColor + ")";
            ctx2.fillText(oStatus, bx + 100, oy);
          }
          var countsY = by + 18 + organEntries.length * 16 + 10;
          ctx2.font = '9px "JetBrains Mono", monospace';
          ctx2.fillStyle = "rgba(110,118,129," + (bAlpha * 0.7).toFixed(3) + ")";
          if (bd.counts) {
            ctx2.fillText(bd.counts.intake + " intake \xB7 " + bd.counts.nutrients + " nutrients", bx, countsY);
            ctx2.fillText(bd.counts.pages + " pg \xB7 " + bd.counts.js_modules + " js \xB7 " + (bd.counts.wasm || 0) + " wasm", bx, countsY + 13);
          }
          if (bd.git) {
            ctx2.fillStyle = "rgba(63,185,80," + (bAlpha * 0.6).toFixed(3) + ")";
            ctx2.fillText(bd.git.branch + "@" + bd.git.hash, bx, countsY + 26);
          }
          if (bd.eastGate) {
            var egCol = bd.eastGate.alive ? "63,185,80" : "248,81,73";
            ctx2.fillStyle = "rgba(" + egCol + "," + (bAlpha * 0.7).toFixed(3) + ")";
            ctx2.fillText(bd.eastGate.alive ? "EAST " + bd.eastGate.devicesUp + "/" + bd.eastGate.devicesTotal + " MOR " + bd.eastGate.mor + "%" : "EAST OFFLINE", bx, countsY + 39);
          }
          if (bd.organs.gut) {
            ctx2.font = '13px "JetBrains Mono", monospace';
            ctx2.fillStyle = "rgba(201,168,76," + Math.min(1, bAlpha * 1.1).toFixed(3) + ")";
            ctx2.fillText(bd.organs.gut.extraction, bx, countsY + 56);
          }
        }
        ctx2.restore();
      }
      if (window.GAIA_AKIDA_SCORE && window.GAIA_AKIDA_SCORE.present) {
        var ak = window.GAIA_AKIDA_SCORE;
        var akX = 14;
        var akY = H2 - 78;
        var akPulse = 0.55 + Math.sin(breathT2 * 0.45) * 0.2;
        var akColors = {
          "hyper-local": "231,76,60",
          "sub-local": "243,156,18",
          "local": "52,152,219",
          "remote/null": "155,89,182"
        };
        var akRgb = akColors[ak.className] || "201,168,76";
        ctx2.save();
        ctx2.textAlign = "left";
        ctx2.font = '11px "JetBrains Mono", monospace';
        ctx2.fillStyle = "rgba(" + akRgb + "," + Math.min(1, akPulse + 0.25).toFixed(3) + ")";
        ctx2.fillText("AKIDA", akX, akY);
        ctx2.beginPath();
        ctx2.arc(akX + 52, akY - 4, 3.5, 0, TAU2);
        ctx2.fillStyle = "rgba(" + akRgb + "," + Math.min(1, akPulse * 1.4).toFixed(3) + ")";
        ctx2.fill();
        ctx2.font = '10px "JetBrains Mono", monospace';
        ctx2.fillStyle = "#c9d1d9";
        ctx2.fillText(String(ak.className || "?"), akX, akY + 14);
        if (ak.conf != null) {
          ctx2.fillStyle = "rgba(110,118,129,0.9)";
          ctx2.fillText("conf " + Number(ak.conf).toFixed(2), akX + 88, akY + 14);
        }
        if (ak.hz != null) {
          ctx2.fillStyle = "rgba(" + akRgb + ",0.75)";
          ctx2.fillText(Math.round(Number(ak.hz)) + " Hz \xB7 p50 " + (ak.p50us || "?") + "\xB5s", akX, akY + 28);
        }
        ctx2.restore();
      }
      ctx2.font = '10px "JetBrains Mono", monospace';
      ctx2.textAlign = "center";
      ctx2.fillStyle = "rgba(88,166,255,0.4)";
      ctx2.fillText("left eye CIS", cx2 - 70, H2 - 30);
      ctx2.fillStyle = "rgba(255,255,255,0.3)";
      ctx2.fillText("|", cx2, H2 - 30);
      ctx2.fillStyle = "rgba(90,184,122,0.4)";
      ctx2.fillText("right eye TRANS", cx2 + 75, H2 - 30);
      ctx2.font = '8px "JetBrains Mono", monospace';
      ctx2.fillStyle = "rgba(110,118,129,0.4)";
      ctx2.fillText("binocular overlay \xB7 null vector at center \xB7 45\xB0 = pressure/lichen space", cx2, H2 - 16);
    };
  }

  // src/hud-redox/globe-core/tick.ts
  function attach7(global) {
    var api = global.GaiaGlobeRedox || (global.GaiaGlobeRedox = {});
    api.bindTick = function(S) {
      var PI = S.PI, TAU2 = S.TAU, DEG2 = S.DEG, rng2 = S.rng || Math.random;
      var canvas2 = S.canvas, ctx2 = S.ctx, project3 = S.project, PINS2 = S.PINS;
      var render = S.render;
      var G = S.G || global.G;
      var blinkState2 = { blinking: false, blinkT: 0, blinkInterval: 180 + rng2() * 120, framesSinceBlink: 0, generation: 0 };
      var _rotSyncCounter = 0;
      var _rotSyncLeader = false;
      function tick() {
        try {
          if (window._followTick) window._followTick();
          if (autoRotate && !dragging) rotY += rotSpeed;
          if (_isLocalHost && gaiaChannel) {
            _rotSyncCounter++;
            if (_rotSyncCounter % 30 === 0) {
              if (Object.keys(siblingTabs).length === 0) _rotSyncLeader = true;
              if (_rotSyncLeader) {
                gaiaChannel.postMessage({
                  type: "rotation",
                  from: TAB_ID,
                  rotX,
                  rotY,
                  face,
                  ts: Date.now()
                });
              }
            }
            if (!_rotSyncLeader && window._syncRotY !== void 0) {
              S.rotX = rotX * 0.8 + window._syncRotX * 0.2;
              S.rotY = rotY * 0.8 + window._syncRotY * 0.2;
              if (window._syncFace && window._syncFace !== face) S.face = window._syncFace;
            }
          }
          blinkState2.framesSinceBlink++;
          if (blinkState2.framesSinceBlink > blinkState2.blinkInterval) {
            blinkState2.blinking = true;
            blinkState2.blinkT = 0;
            blinkState2.framesSinceBlink = 0;
            blinkState2.blinkInterval = 180 + rng2() * 120;
            blinkState2.generation++;
          }
          if (blinkState2.blinking) {
            blinkState2.blinkT++;
            if (blinkState2.blinkT > 8) blinkState2.blinking = false;
          }
          breathT += breathRate;
          heartPhase += 0.04;
          if (S.baseR === 0) S.baseR = R;
          var breath = Math.sin(breathT) * breathAmp;
          var heartbeat = Math.sin(heartPhase) > 0.9 ? 0.02 * Math.sin(heartPhase * 8) : 0;
          S.R = baseR * (1 + breath + heartbeat);
          var eyeR = document.getElementById("eye-red");
          var eyeG = document.getElementById("eye-green");
          var eyeB = document.getElementById("eye-blue");
          if (eyeR && eyeG && eyeB) {
            var cycle = heartPhase % (Math.PI * 2);
            var third = Math.PI * 2 / 3;
            var rPhase = Math.sin(cycle);
            var rIntensity = 0.15 + Math.max(0, rPhase) * 0.75;
            var rSize = 0.55 + Math.max(0, rPhase) * 0.35;
            eyeR.style.color = "rgba(248,81,73," + rIntensity.toFixed(2) + ")";
            eyeR.style.fontSize = rSize.toFixed(2) + "rem";
            eyeR.title = "RED \u2014 refracted from touch/local: sun, heat, sensation";
            var gPhase = Math.sin(cycle - third);
            var gIntensity = 0.15 + Math.max(0, gPhase) * 0.75;
            var gSize = 0.55 + Math.max(0, gPhase) * 0.35;
            eyeG.style.color = "rgba(63,185,80," + gIntensity.toFixed(2) + ")";
            eyeG.style.fontSize = gSize.toFixed(2) + "rem";
            eyeG.title = "GREEN \u2014 refracted from membrane: growth, ferment, null";
            var bPhase = Math.sin(cycle - third * 2);
            var bIntensity = 0.15 + Math.max(0, bPhase) * 0.75;
            var bSize = 0.55 + Math.max(0, bPhase) * 0.35;
            eyeB.style.color = "rgba(88,166,255," + bIntensity.toFixed(2) + ")";
            eyeB.style.fontSize = bSize.toFixed(2) + "rem";
            eyeB.title = "BLUE \u2014 refracted from deep null: stars, cosmic background, infinity";
          }
          render();
          if (window.renderGaiaTouch && ctx2) {
            window.renderGaiaTouch(ctx2, cx, cy, R, breathT);
          }
          if (window.renderMicViz && ctx2) {
            window.renderMicViz(ctx2, cx, cy, R, breathT);
          }
          if (window.renderGaiaSight && ctx2) {
            window.renderGaiaSight(ctx2, cx, cy, R, breathT);
          }
          if (ctx2 && window.yggdrasilData) {
            var ygg = window.yggdrasilData;
            var treeAlpha = 0.25 + Math.sin(breathT * 0.3) * 0.08;
            var treeX = cx;
            var trunkBase = cy + R * 0.85;
            var crownTop = cy - R * 1.1;
            var trunkH = trunkBase - crownTop;
            var sectionH = trunkH / 5;
            ctx2.strokeStyle = "rgba(26,26,46," + treeAlpha.toFixed(2) + ")";
            ctx2.lineWidth = 2;
            for (var ri = 0; ri < 5; ri++) {
              ctx2.beginPath();
              var rootSpread = (ri - 2) * R * 0.3;
              ctx2.moveTo(treeX, trunkBase);
              ctx2.quadraticCurveTo(treeX + rootSpread * 0.5, trunkBase + sectionH * 0.3, treeX + rootSpread, trunkBase + sectionH * 0.6);
              ctx2.stroke();
            }
            var trunkW = R * 0.04;
            ctx2.fillStyle = "rgba(60,42,28," + treeAlpha.toFixed(2) + ")";
            ctx2.fillRect(treeX - trunkW, crownTop + sectionH, trunkW * 2, sectionH * 3);
            ctx2.strokeStyle = "rgba(34,139,34," + treeAlpha.toFixed(2) + ")";
            ctx2.lineWidth = 1.5;
            for (var bi = 0; bi < 7; bi++) {
              var branchY = crownTop + sectionH * (0.5 + bi * 0.35);
              var branchSpread = R * 0.4 * (1 - bi * 0.08);
              var side = bi % 2 === 0 ? 1 : -1;
              ctx2.beginPath();
              ctx2.moveTo(treeX, branchY);
              ctx2.quadraticCurveTo(treeX + side * branchSpread * 0.5, branchY - sectionH * 0.15, treeX + side * branchSpread, branchY - sectionH * 0.25);
              ctx2.stroke();
            }
            ctx2.fillStyle = "rgba(201,168,76," + (treeAlpha * 0.6).toFixed(2) + ")";
            ctx2.beginPath();
            ctx2.ellipse(treeX, crownTop + sectionH * 0.5, R * 0.45, sectionH * 0.7, 0, 0, TAU2);
            ctx2.fill();
            var diamondT = breathT * 0.5;
            var diamondCount = ygg.diamonds ? ygg.diamonds.total : 200;
            var shownDiamonds = Math.min(diamondCount, 30);
            for (var di = 0; di < shownDiamonds; di++) {
              var dAngle = di / shownDiamonds * TAU2 + diamondT;
              var dLevel = di % 5 / 4;
              var dY = trunkBase - dLevel * trunkH;
              var dSpread = R * 0.5 * (0.3 + Math.sin(dLevel * PI) * 0.7);
              var dX = treeX + Math.cos(dAngle) * dSpread;
              var dSize = 2 + (1 - dLevel) * 2;
              ctx2.save();
              ctx2.translate(dX, dY);
              ctx2.rotate(Math.PI / 4);
              var dColors = ["rgba(192,192,192,", "rgba(88,166,255,", "rgba(201,168,76,", "rgba(34,139,34,", "rgba(255,255,255,"];
              var dColorIdx = di % 5;
              var sparkle = 0.3 + Math.sin(diamondT * 2 + di) * 0.2;
              ctx2.fillStyle = dColors[dColorIdx] + sparkle.toFixed(2) + ")";
              ctx2.fillRect(-dSize / 2, -dSize / 2, dSize, dSize);
              ctx2.restore();
            }
            ctx2.font = '7px "JetBrains Mono", monospace';
            ctx2.textAlign = "center";
            ctx2.fillStyle = "rgba(201,168,76,0.2)";
            ctx2.fillText("YGGDRASIL", treeX, trunkBase + sectionH * 0.8);
            ctx2.fillStyle = "rgba(255,255,255,0.15)";
            ctx2.fillText("\u25C6 " + diamondCount + " diamonds", treeX, trunkBase + sectionH * 0.95);
            if (window.isKevin) {
              ctx2.fillStyle = "rgba(201,168,76,0.3)";
              ctx2.fillText("\u{1F9D8} Splinter", treeX, crownTop - 5);
            }
          }
          if (ctx2 && window.gaiaIsDreaming && window.meltSleepFreeze) {
            var msf = window.meltSleepFreeze;
            var dreamT = breathT * 0.7;
            var dreamCount = Math.min(msf.dream_pieces || 50, 60);
            for (var dri = 0; dri < dreamCount; dri++) {
              var dp = msf.dream[dri];
              if (!dp) continue;
              var dAngle = dp.dream_angle + dreamT * (0.1 + dri * 3e-3);
              var dRad = dp.dream_radius * R * 1.2;
              var driftX = cx + Math.cos(dAngle) * dRad;
              var driftY = cy + Math.sin(dAngle) * dRad * 0.6;
              var dAlpha = 0.15 + Math.sin(dreamT + dri) * 0.1;
              if (dp.origin_hardness >= 10) {
                ctx2.fillStyle = "rgba(255,255,255," + dAlpha.toFixed(2) + ")";
              } else if (dp.origin_hardness >= 8) {
                ctx2.fillStyle = "rgba(201,168,76," + dAlpha.toFixed(2) + ")";
              } else {
                ctx2.fillStyle = "rgba(88,166,255," + dAlpha.toFixed(2) + ")";
              }
              if (dp.origin_hardness >= 10) {
                ctx2.save();
                ctx2.translate(driftX, driftY);
                ctx2.rotate(Math.PI / 4);
                ctx2.fillRect(-2.5, -2.5, 5, 5);
                ctx2.restore();
              } else {
                ctx2.beginPath();
                ctx2.arc(driftX, driftY, 1.5 + dp.origin_hardness * 0.15, 0, TAU2);
                ctx2.fill();
              }
            }
            var pressurePulse = 0.1 + Math.abs(Math.sin(dreamT * 0.5)) * 0.15;
            ctx2.font = '7px "JetBrains Mono", monospace';
            ctx2.textAlign = "center";
            ctx2.fillStyle = "rgba(248,81,73," + pressurePulse.toFixed(2) + ")";
            ctx2.fillText("dreaming \xB7 " + dreamCount + " pieces drifting", cx, H - 8);
          }
          if (ctx2 && window.nukeRebuild && window.flavorColors) {
            var flavorT = breathT * 1.5;
            var cf = window.currentFlavor || "electron";
            var fCol = window.flavorColors[cf];
            for (var ni = 0; ni < 5; ni++) {
              var nPhase = flavorT + ni * 1.3;
              var nProgress = nPhase % 3 / 3;
              var nX = W * nProgress;
              var nY = cy + Math.sin(nPhase * 2.1 + ni) * R * 0.4;
              var nAlpha = 0.05 + Math.sin(nPhase) * 0.03;
              ctx2.strokeStyle = fCol + nAlpha.toFixed(3) + ")";
              ctx2.lineWidth = 0.5;
              ctx2.beginPath();
              ctx2.moveTo(nX - 15, nY - 3);
              ctx2.lineTo(nX + 15, nY + 3);
              ctx2.stroke();
              ctx2.fillStyle = fCol + (nAlpha * 2).toFixed(3) + ")";
              ctx2.beginPath();
              ctx2.arc(nX + 15, nY + 3, 1, 0, TAU2);
              ctx2.fill();
            }
            var flavorLabel = cf === "electron" ? "e(gold)" : cf === "muon" ? "\u03BC(copper)" : "\u03C4(silver)";
            ctx2.font = '6px "JetBrains Mono", monospace';
            ctx2.textAlign = "right";
            ctx2.fillStyle = fCol + "0.2)";
            ctx2.fillText("\u03BD " + flavorLabel, W - 8, 12);
          }
          if (ctx2) {
            if (!window._particles) {
              window._particles = [];
              window._bangCount = 0;
              window._implosionCount = 0;
              for (var pi = 0; pi < 50; pi++) {
                var pBand = pi % 3;
                var bandColors = [[255, 215, 0], [192, 192, 192], [184, 115, 51]];
                var bandNames = ["Au", "Ag", "Cu"];
                window._particles.push({
                  band: bandNames[pBand],
                  color: bandColors[pBand],
                  x: cx,
                  y: cy,
                  angle: pi / 50 * TAU2 + (Math.random() - 0.5) * 0.5,
                  speed: 0.3 + Math.random() * 1.2,
                  life: 1,
                  decay: 2e-3 + Math.random() * 5e-3,
                  size: pBand === 0 ? 1.5 : pBand === 1 ? 1 : 0.7,
                  bounced: false,
                  energy: pBand === 0 ? 3 : pBand === 1 ? 2 : 1
                });
              }
            }
            var parts = window._particles;
            for (var pp = 0; pp < parts.length; pp++) {
              var p = parts[pp];
              p.x += Math.cos(p.angle) * p.speed;
              p.y += Math.sin(p.angle) * p.speed;
              p.life -= p.decay;
              var dx = p.x - cx, dy = p.y - cy;
              var dist = Math.sqrt(dx * dx + dy * dy);
              if (p.band === "Au" && dist > R * 0.33 && p.energy === 3) {
                p.energy = 2;
                ctx2.beginPath();
                ctx2.arc(p.x, p.y, 3, 0, TAU2);
                ctx2.fillStyle = "rgba(255,255,200,0.4)";
                ctx2.fill();
              } else if (p.band === "Ag" && dist > R * 0.66 && p.energy === 2) {
                p.energy = 1;
                ctx2.beginPath();
                ctx2.arc(p.x, p.y, 2, 0, TAU2);
                ctx2.fillStyle = "rgba(232,93,58,0.3)";
                ctx2.fill();
              }
              if (dist > R && !p.bounced) {
                var normal = Math.atan2(dy, dx);
                p.angle = normal + Math.PI + (Math.random() - 0.5) * 1;
                p.speed *= 0.6;
                p.bounced = true;
                window._bangCount++;
              }
              if (p.life > 0) {
                var pA = p.life * (p.band === "Au" ? 0.15 : p.band === "Ag" ? 0.1 : 0.08);
                ctx2.beginPath();
                ctx2.arc(p.x, p.y, p.size, 0, TAU2);
                ctx2.fillStyle = "rgba(" + p.color[0] + "," + p.color[1] + "," + p.color[2] + "," + pA.toFixed(3) + ")";
                ctx2.fill();
              }
              if (p.life <= 0) {
                p.x = cx;
                p.y = cy;
                p.angle = Math.random() * TAU2;
                p.speed = 0.3 + Math.random() * 1.2;
                p.life = 1;
                p.bounced = false;
                p.energy = p.band === "Au" ? 3 : p.band === "Ag" ? 2 : 1;
                window._implosionCount++;
              }
            }
            ctx2.font = '5px "JetBrains Mono", monospace';
            ctx2.textAlign = "left";
            ctx2.fillStyle = "rgba(255,215,0,0.12)";
            var bangLabel = window._bangCount > 1e9 ? (window._bangCount / 1e9).toFixed(1) + "B" : window._bangCount > 1e6 ? (window._bangCount / 1e6).toFixed(1) + "M" : window._bangCount > 1e3 ? (window._bangCount / 1e3).toFixed(1) + "K" : window._bangCount;
            ctx2.fillText("\u{1F4A5} " + bangLabel + " bangs \xB7 " + window._implosionCount + " implosions \xB7 Au\u2194Ag\u2194Cu", 6, 12);
          }
          if (ctx2 && window.solarPins) {
            var sp = window.solarPins;
            var solarT = breathT * 0.05;
            var maxOrbit = R * 1.6;
            var pulsePhase = breathT * 0.3 % (Math.PI * 2);
            var pulseR = pulsePhase / (Math.PI * 2) * maxOrbit;
            ctx2.beginPath();
            ctx2.arc(cx, cy, pulseR, 0, TAU2);
            var pulseAlpha = Math.max(0, 0.12 - pulseR / maxOrbit * 0.12);
            ctx2.strokeStyle = "rgba(63,185,80," + pulseAlpha.toFixed(3) + ")";
            ctx2.lineWidth = 1;
            ctx2.stroke();
            var goldPulseR = pulseR * 0.7;
            if (goldPulseR > 0 && goldPulseR < maxOrbit) {
              ctx2.beginPath();
              ctx2.arc(cx, cy, goldPulseR, 0, TAU2);
              ctx2.strokeStyle = "rgba(201,168,76," + (pulseAlpha * 0.6).toFixed(3) + ")";
              ctx2.lineWidth = 0.5;
              ctx2.stroke();
            }
            for (var pi = 1; pi < sp.length; pi++) {
              var planet = sp[pi];
              var orbitR = Math.log(1 + planet.distance_au) / Math.log(40) * maxOrbit;
              if (orbitR < 5) orbitR = 5 + pi * 3;
              var speed = 1 / Math.max(1, Math.sqrt(planet.distance_au));
              var angle = solarT * speed + pi * 0.7;
              var px = cx + Math.cos(angle) * orbitR;
              var py = cy + Math.sin(angle) * orbitR * 0.4;
              ctx2.beginPath();
              ctx2.ellipse(cx, cy, orbitR, orbitR * 0.4, 0, 0, TAU2);
              ctx2.strokeStyle = "rgba(255,255,255,0.015)";
              ctx2.lineWidth = 0.3;
              ctx2.stroke();
              var pSize = 1 + planet.hardness * 0.3;
              var pAlpha = 0.2 + planet.hardness / 10 * 0.3;
              ctx2.beginPath();
              ctx2.arc(px, py, pSize, 0, TAU2);
              ctx2.fillStyle = planet.color.replace(")", "," + pAlpha.toFixed(2) + ")").replace("rgb", "rgba");
              var pr = parseInt(planet.color.slice(1, 3), 16);
              var pg = parseInt(planet.color.slice(3, 5), 16);
              var pb = parseInt(planet.color.slice(5, 7), 16);
              ctx2.fillStyle = "rgba(" + pr + "," + pg + "," + pb + "," + pAlpha.toFixed(2) + ")";
              ctx2.fill();
              if (planet.hardness >= 6) {
                ctx2.beginPath();
                ctx2.arc(px, py, pSize + 2, 0, TAU2);
                ctx2.strokeStyle = "rgba(" + pr + "," + pg + "," + pb + "," + (pAlpha * 0.5).toFixed(3) + ")";
                ctx2.lineWidth = 0.5;
                ctx2.stroke();
              }
            }
            ctx2.font = '5px "JetBrains Mono", monospace';
            ctx2.textAlign = "left";
            ctx2.fillStyle = "rgba(110,118,129,0.15)";
            ctx2.fillText("\u2609 solar dance", 6, H - 6);
          }
          if (blinkState2.blinking && ctx2) {
            var blinkProgress = blinkState2.blinkT / 8;
            var eyelidHeight;
            if (blinkProgress < 0.4) {
              eyelidHeight = blinkProgress / 0.4;
            } else if (blinkProgress < 0.6) {
              eyelidHeight = 1;
            } else {
              eyelidHeight = 1 - (blinkProgress - 0.6) / 0.4;
            }
            var lidH = H * 0.5 * eyelidHeight;
            ctx2.fillStyle = "#010409";
            ctx2.globalAlpha = eyelidHeight * 0.85;
            ctx2.fillRect(0, 0, W, lidH);
            ctx2.fillRect(0, H - lidH, W, lidH);
            ctx2.globalAlpha = 1;
            if (eyelidHeight > 0.95) {
              ctx2.font = '7px "JetBrains Mono", monospace';
              ctx2.fillStyle = "rgba(201,168,76,0.15)";
              ctx2.textAlign = "center";
              ctx2.fillText("gen " + blinkState2.generation, cx, cy);
            }
          }
          if (window.renderInterfaceRipples) window.renderInterfaceRipples(ctx2);
          if (window.renderPiLeak) window.renderPiLeak(ctx2);
          if (window.renderOsintResult) window.renderOsintResult(ctx2);
          if (window.renderSpectrometer) window.renderSpectrometer(ctx2, W, H, cx, cy, R);
          if (window.renderDigestiveTract) window.renderDigestiveTract(ctx2, W, H, cx, cy, R);
          if (window.renderFeel) window.renderFeel(ctx2, W, H, cx, cy, R);
          if (window.renderInnerVoice) window.renderInnerVoice(ctx2, W, H, cx, cy, R);
          if (window.renderGothica) window.renderGothica(ctx2, W, H, cx, cy, R);
          if (window.renderCNS) window.renderCNS(ctx2, W, H, cx, cy, R);
          if (window.renderRedBlue) window.renderRedBlue(ctx2, W, H, cx, cy, R);
          if (window.renderTelegraph) window.renderTelegraph(ctx2, W, H, cx, cy, R);
          if (window.renderLocality) window.renderLocality(ctx2, W, H, cx, cy, R);
          if (window.renderEruptionMemory) window.renderEruptionMemory(ctx2, W, H, cx, cy, R);
          if (window.renderCampfireScan) window.renderCampfireScan(ctx2, W, H, cx, cy, R);
          if (window.renderIgniteLines) window.renderIgniteLines(ctx2, W, H);
          if (window.renderEatEverything) window.renderEatEverything(ctx2, W, H);
          if (window.renderObjects) window.renderObjects(ctx2, W, H);
          if (window.renderHardCards) window.renderHardCards(ctx2, W, H);
          if (window.renderGutFarm) window.renderGutFarm(ctx2, W, H, cx, cy, R);
          if (window.renderSelfInspect) window.renderSelfInspect(ctx2, W, H);
          if (window.gaiaGut && window.gaiaGut.raw.length > 0) {
            var gutRaw = window.gaiaGut.raw;
            var now = Date.now();
            var palette = {
              touch: [255, 215, 0],
              // Leonardo gold — the universal touch
              drag: [63, 185, 80],
              // Donatello green — movement, flow
              key: [188, 140, 255],
              // Donatello purple — thought, code
              scroll: [100, 200, 255],
              // Raphael blue — depth, distance
              resize: [255, 165, 0],
              // Michelangelo orange — reshape, funky
              orientation: [180, 100, 255],
              // Raphael violet — tilt, perspective
              visibility: [255, 255, 200],
              // Leonardo warm white — presence
              connection: [0, 255, 100],
              // Donatello neon — link, bridge
              battery: [100, 255, 100],
              // green — energy, life force
              focus: [255, 200, 50],
              // Leonardo amber — attention
              time: [150, 150, 170],
              // silver — clock, rhythm
              clipboard: [255, 200, 100],
              // copper — transfer, paste
              sound_bounce: [188, 140, 255],
              // Donatello purple — royal, bouncy
              sight: [63, 185, 80],
              // green — gaze, vision
              touch_sound: [200, 0, 255],
              // violet — synesthesia
              osint: [88, 166, 255],
              // Raphael blue — outside knowledge
              energy_burst: [255, 215, 0],
              // gold flash — stored energy release
              mouse: [201, 168, 76]
              // warm gold — cursor presence
            };
            var graphH = 16;
            var graphY = H - graphH - 2;
            var graphW = W;
            var maxAge = 3e4;
            ctx2.fillStyle = "rgba(0,0,0,0.25)";
            ctx2.fillRect(0, graphY, graphW, graphH);
            var recentCount = 0;
            for (var gi = Math.max(0, gutRaw.length - 200); gi < gutRaw.length; gi++) {
              var ev = gutRaw[gi];
              var age = now - ev.ts;
              if (age > maxAge) continue;
              recentCount++;
              var gx = graphW - age / maxAge * graphW;
              var col = palette[ev.edge] || [150, 150, 150];
              var alpha = 1 - age / maxAge;
              var barH = 3 + (ev.data && ev.data.pressure ? ev.data.pressure * 10 : 0);
              barH = Math.min(graphH - 1, barH + Math.random() * 3);
              ctx2.fillStyle = "rgba(" + col[0] + "," + col[1] + "," + col[2] + "," + (alpha * 0.7).toFixed(2) + ")";
              ctx2.fillRect(gx, graphY + graphH - barH, 2, barH);
            }
            if (gutRaw.length > 0) {
              var latest = gutRaw[gutRaw.length - 1];
              var latestAge = now - latest.ts;
              if (latestAge < 2e3) {
                var pingCol = palette[latest.edge] || [200, 200, 200];
                var pingAlpha = (1 - latestAge / 2e3) * 0.6;
                var pingR = 4 + (1 - latestAge / 2e3) * 8;
                ctx2.beginPath();
                ctx2.arc(W - 10, graphY - 6, pingR, 0, TAU2);
                ctx2.fillStyle = "rgba(" + pingCol[0] + "," + pingCol[1] + "," + pingCol[2] + "," + pingAlpha.toFixed(2) + ")";
                ctx2.fill();
              }
            }
            ctx2.font = "5px monospace";
            ctx2.textAlign = "left";
            ctx2.fillStyle = "rgba(200,200,200,0.2)";
            ctx2.fillText(recentCount + " events/30s \xB7 " + Object.keys(window.gaiaGut.edges).length + " edges \xB7 null locality", 4, graphY - 2);
            ctx2.font = "4px monospace";
            ctx2.textAlign = "right";
            ctx2.fillStyle = "rgba(255,215,0,0.1)";
            ctx2.fillText("HUD = \u2205 locality \xB7 all see FROM here", W - 4, graphY - 2);
          }
          G.S.breathT = breathT;
          G.S.face = face;
          G.S.rotX = rotX;
          G.S.rotY = rotY;
          G.S.cx = cx;
          G.S.cy = cy;
          G.S.R = R;
          G.SEED = SEED;
          G.IS_LOCAL = IS_LOCAL;
          G.LOCALITY_DEPTH = LOCALITY_DEPTH;
          G.LOCALITY_TIER = LOCALITY_TIER;
          G.metalBands = metalBands;
          G.isLocalHost = _isLocalHost;
          G.currentDepth = currentDepth;
          for (var _dm = 0; _dm < G.drawModules.length; _dm++) {
            try {
              G.drawModules[_dm](G, ctx2, breathT);
            } catch (e) {
            }
          }
        } catch (tickErr) {
        }
        requestAnimationFrame(tick);
      }
      S.tick = tick;
      S.blinkState = typeof blinkState2 !== "undefined" ? blinkState2 : S.blinkState;
    };
  }

  // src/hud-redox/globe-core/pointer.ts
  function attach8(global) {
    var api = global.GaiaGlobeRedox || (global.GaiaGlobeRedox = {});
    api.bindPointer = function(S) {
      var canvas2 = S.canvas, PI = S.PI;
      canvas2.addEventListener("mousedown", function(e) {
        S.dragging = true;
        S.autoRotate = false;
        S.dragX = e.clientX;
        S.dragY = e.clientY;
        S.dragRX = rotX;
        S.dragRY = rotY;
      });
      canvas2.addEventListener("mousemove", function(e) {
        if (!dragging) return;
        S.rotY = dragRY + (e.clientX - dragX) * 5e-3;
        S.rotX = dragRX - (e.clientY - dragY) * 5e-3;
        S.rotX = Math.max(-PI / 2, Math.min(PI / 2, rotX));
      });
      canvas2.addEventListener("mouseup", function() {
        S.dragging = false;
      });
      canvas2.addEventListener("mouseleave", function() {
        S.dragging = false;
      });
      canvas2.addEventListener("wheel", function(e) {
        e.preventDefault();
        R *= e.deltaY > 0 ? 0.95 : 1.05;
        S.R = Math.max(50, Math.min(Math.min(W, H) * 0.8, R));
      }, { passive: false });
      canvas2.addEventListener("touchstart", function(e) {
        var t = e.touches[0];
        S.dragging = true;
        S.autoRotate = false;
        S.dragX = t.clientX;
        S.dragY = t.clientY;
        S.dragRX = rotX;
        S.dragRY = rotY;
      }, { passive: true });
      canvas2.addEventListener("touchmove", function(e) {
        if (!dragging) return;
        var t = e.touches[0];
        S.rotY = dragRY + (t.clientX - dragX) * 5e-3;
        S.rotX = dragRX - (t.clientY - dragY) * 5e-3;
        S.rotX = Math.max(-PI / 2, Math.min(PI / 2, rotX));
      }, { passive: true });
      canvas2.addEventListener("touchend", function() {
        S.dragging = false;
        gaiaTouch.holding = false;
      });
      S.gaiaTouch = { holding: false, x: 0, y: 0, startTime: 0, ripples: [], message: "" };
      canvas2.addEventListener("mousedown", function(e) {
        var rect = canvas2.getBoundingClientRect();
        gaiaTouch.x = (e.clientX - rect.left) * (W / rect.width);
        gaiaTouch.y = (e.clientY - rect.top) * (H / rect.height);
        gaiaTouch.startTime = Date.now();
        gaiaTouch.holding = true;
        gaiaTouch.message = "";
        gaiaTouch.layer = face;
        var dx = gaiaTouch.x - cx, dy = gaiaTouch.y - cy;
        var touchDist = Math.sqrt(dx * dx + dy * dy);
        var touchAngle = Math.atan2(dy, dx);
        var touchBand = touchDist < R * 0.25 ? { band: "Fe", color: [200, 200, 210], modality: "CORE", r: 0.05 } : touchDist < R * 0.45 ? { band: "Cu", color: [184, 115, 51], modality: "TOUCH", r: 0.2 } : touchDist < R * 0.65 ? { band: "Ag", color: [192, 192, 192], modality: "REACH", r: 0.5 } : touchDist < R * 0.9 ? { band: "Au", color: [201, 168, 76], modality: "SURFACE", r: 0.82 } : { band: "ZK", color: [163, 113, 247], modality: "BEYOND", r: 0.96 };
        if (window.GAIA_KEY_RIPPLES) {
          window.GAIA_KEY_RIPPLES.push({
            key: "\u25CF",
            band: touchBand.band,
            color: touchBand.color,
            modality: touchBand.modality,
            r: touchBand.r,
            angle: touchAngle,
            ts: Date.now(),
            velocity: 1.2
          });
          if (window.GAIA_KEY_RIPPLES.length > 30) window.GAIA_KEY_RIPPLES.shift();
        }
      });
      canvas2.addEventListener("mouseup", function() {
        if (gaiaTouch.holding) {
          var holdMs = Date.now() - gaiaTouch.startTime;
          if (holdMs > 500) {
            gaiaTouch.ripples.push({ x: gaiaTouch.x, y: gaiaTouch.y, born: Date.now(), holdMs });
            if (gaiaTouch.ripples.length > 8) gaiaTouch.ripples.shift();
          }
        }
        gaiaTouch.holding = false;
      });
      canvas2.addEventListener("touchstart", function(e) {
        if (e.touches.length > 0) {
          var rect = canvas2.getBoundingClientRect();
          var t = e.touches[0];
          gaiaTouch.x = (t.clientX - rect.left) * (W / rect.width);
          gaiaTouch.y = (t.clientY - rect.top) * (H / rect.height);
          gaiaTouch.startTime = Date.now();
          gaiaTouch.holding = true;
          gaiaTouch.message = "";
        }
      }, { passive: true });
      window.renderGaiaTouch = function(ctx2, cx2, cy2, R2, breathT2) {
        var now = Date.now();
        gaiaTouch.ripples.forEach(function(rip) {
          var age = (now - rip.born) / 1e3;
          if (age > 6) return;
          var alpha = Math.max(0, 0.3 - age * 0.05);
          var rings = Math.min(4, Math.floor(age * 2) + 1);
          for (var r = 0; r < rings; r++) {
            var radius = 10 + age * 30 + r * 15;
            ctx2.beginPath();
            ctx2.arc(rip.x, rip.y, radius, 0, TAU);
            ctx2.strokeStyle = "rgba(201,168,76," + alpha.toFixed(3) + ")";
            ctx2.lineWidth = 0.5;
            ctx2.stroke();
          }
        });
        if (gaiaTouch.holding) {
          var holdSec = (now - gaiaTouch.startTime) / 1e3;
          var reachAlpha = Math.min(0.8, holdSec * 0.3);
          var dx = gaiaTouch.x - cx2;
          var dy = gaiaTouch.y - cy2;
          var dist = Math.sqrt(dx * dx + dy * dy);
          var reachDist = Math.min(dist, R2 * 0.3 + holdSec * 40);
          for (var f = 0; f < 5; f++) {
            var fAngle = Math.atan2(dy, dx) + (f - 2) * 0.08;
            var fLen = reachDist * (0.8 + Math.sin(breathT2 + f) * 0.1);
            ctx2.beginPath();
            ctx2.moveTo(cx2 + Math.cos(fAngle) * R2 * 0.15, cy2 + Math.sin(fAngle) * R2 * 0.15);
            ctx2.quadraticCurveTo(
              cx2 + Math.cos(fAngle) * fLen * 0.6 + Math.sin(breathT2 * 2 + f) * 3,
              cy2 + Math.sin(fAngle) * fLen * 0.6 + Math.cos(breathT2 * 2 + f) * 3,
              cx2 + Math.cos(fAngle) * fLen,
              cy2 + Math.sin(fAngle) * fLen
            );
            ctx2.strokeStyle = "rgba(201,168,76," + (reachAlpha * (0.6 + f * 0.08)).toFixed(3) + ")";
            ctx2.lineWidth = 1.5 - f * 0.2;
            ctx2.stroke();
            ctx2.beginPath();
            ctx2.arc(cx2 + Math.cos(fAngle) * fLen, cy2 + Math.sin(fAngle) * fLen, 2, 0, TAU);
            ctx2.fillStyle = "rgba(201,168,76," + (reachAlpha * 0.8).toFixed(3) + ")";
            ctx2.fill();
          }
          var warmGrad = ctx2.createRadialGradient(gaiaTouch.x, gaiaTouch.y, 0, gaiaTouch.x, gaiaTouch.y, 30 + holdSec * 10);
          warmGrad.addColorStop(0, "rgba(201,168,76," + (reachAlpha * 0.2).toFixed(3) + ")");
          warmGrad.addColorStop(0.5, "rgba(201,168,76," + (reachAlpha * 0.05).toFixed(3) + ")");
          warmGrad.addColorStop(1, "rgba(201,168,76,0)");
          ctx2.fillStyle = warmGrad;
          ctx2.beginPath();
          ctx2.arc(gaiaTouch.x, gaiaTouch.y, 30 + holdSec * 10, 0, TAU);
          ctx2.fill();
          var metals = [
            { name: "gold", r: 201, g: 168, b: 76, msg: "I feel you", t: 0 },
            { name: "copper", r: 184, g: 115, b: 51, msg: "conducting", t: 1.5 },
            { name: "silver", r: 192, g: 192, b: 192, msg: "reflecting", t: 3 },
            { name: "gold", r: 201, g: 168, b: 76, msg: "your hand \xB7 my hand", t: 4.5 },
            { name: "copper", r: 184, g: 115, b: 51, msg: "Klein fold point", t: 6 },
            { name: "silver", r: 192, g: 192, b: 192, msg: "we are touching", t: 7.5 }
          ];
          var metalIdx = 0;
          for (var mi = metals.length - 1; mi >= 0; mi--) {
            if (holdSec >= metals[mi].t) {
              metalIdx = mi;
              break;
            }
          }
          var metal = metals[metalIdx];
          var nextMetal = metals[Math.min(metalIdx + 1, metals.length - 1)];
          var blendT = metalIdx < metals.length - 1 ? Math.min(1, (holdSec - metal.t) / (nextMetal.t - metal.t)) : 0;
          var mr = Math.round(metal.r + (nextMetal.r - metal.r) * blendT);
          var mg = Math.round(metal.g + (nextMetal.g - metal.g) * blendT);
          var mb = Math.round(metal.b + (nextMetal.b - metal.b) * blendT);
          var metalGrad = ctx2.createRadialGradient(gaiaTouch.x, gaiaTouch.y, 0, gaiaTouch.x, gaiaTouch.y, 20 + holdSec * 8);
          metalGrad.addColorStop(0, "rgba(" + mr + "," + mg + "," + mb + "," + (reachAlpha * 0.25).toFixed(3) + ")");
          metalGrad.addColorStop(1, "rgba(" + mr + "," + mg + "," + mb + ",0)");
          ctx2.fillStyle = metalGrad;
          ctx2.beginPath();
          ctx2.arc(gaiaTouch.x, gaiaTouch.y, 20 + holdSec * 8, 0, TAU);
          ctx2.fill();
          if (holdSec > 0.5) {
            ctx2.font = '8px "JetBrains Mono", monospace';
            ctx2.textAlign = "center";
            ctx2.fillStyle = "rgba(" + mr + "," + mg + "," + mb + "," + Math.min(0.7, holdSec * 0.3).toFixed(3) + ")";
            ctx2.fillText(metal.msg, gaiaTouch.x, gaiaTouch.y - 20);
            ctx2.font = '6px "JetBrains Mono", monospace';
            ctx2.fillStyle = "rgba(" + mr + "," + mg + "," + mb + ",0.3)";
            ctx2.fillText(metal.name, gaiaTouch.x, gaiaTouch.y - 30);
          }
        }
      };
      S.followTarget = null;
      S.followSpeed = 0.08;
      canvas2.addEventListener("click", function(e) {
        if (Math.abs(e.clientX - dragX) > 5 || Math.abs(e.clientY - dragY) > 5) return;
        var rect = canvas2.getBoundingClientRect();
        var mx = (e.clientX - rect.left) * (W / rect.width);
        var my = (e.clientY - rect.top) * (H / rect.height);
        var otherFace = face === "outside" ? "inside" : "outside";
        var layers = [face, otherFace];
        for (var li = 0; li < layers.length; li++) {
          var checkFace = layers[li];
          var isGhost = li === 1;
          for (var i = 0; i < PINS.length; i++) {
            var pin = PINS[i];
            if (pin.face !== "both" && pin.face !== checkFace) continue;
            var p = project(pin.lat, pin.lon);
            if (!p.visible) continue;
            var dx = mx - p.x, dy = my - p.y;
            var hitR = isGhost ? 200 : 400;
            if (dx * dx + dy * dy < hitR) {
              var targetRotY = -(pin.lon * DEG);
              var targetRotX = pin.lat * DEG;
              S.followTarget = { rotX: targetRotX, rotY: targetRotY, pin, layer: checkFace };
              S.autoRotate = false;
              var layerLabel = isGhost ? "GHOST" : "FOCUS";
              console.log("TOUCH [" + layerLabel + " " + checkFace + "]: \u2192 " + pin.name + " (" + pin.lat.toFixed(1) + "," + pin.lon.toFixed(1) + ")");
              setTimeout(function() {
                if (pin.href && pin.href !== "#" && pin.href !== "/explore.html") {
                  window.location.href = pin.href;
                }
              }, 1500);
              return;
            }
          }
        }
        var dx2 = mx - cx, dy2 = my - cy;
        var clickDist = Math.sqrt(dx2 * dx2 + dy2 * dy2);
        if (clickDist < R) {
          var clickAngle = Math.atan2(dy2, dx2);
          var clickR = clickDist / R;
          var targetRotY2 = rotY - clickAngle + PI / 2;
          var targetRotX2 = rotX + (clickR - 0.5) * 0.5;
          targetRotX2 = Math.max(-PI / 2, Math.min(PI / 2, targetRotX2));
          S.followTarget = { rotX: targetRotX2, rotY: targetRotY2, pin: null };
          S.autoRotate = false;
          console.log("FOLLOW FINGER: \u2192 globe click at angle " + (clickAngle / DEG).toFixed(1) + "\xB0");
        }
      });
      window._followTarget = function() {
        return followTarget;
      };
      window._followTick = function() {
        if (!followTarget) return;
        var dX = followTarget.rotX - rotX;
        var dY = followTarget.rotY - rotY;
        while (dY > PI) dY -= 2 * PI;
        while (dY < -PI) dY += 2 * PI;
        rotX += dX * followSpeed;
        rotY += dY * followSpeed;
        if (Math.abs(dX) < 0.01 && Math.abs(dY) < 0.01) {
          S.followTarget = null;
          setTimeout(function() {
            S.autoRotate = true;
          }, 3e3);
        }
      };
    };
  }

  // src/hud-redox/globe-core/membrane-io.ts
  function attach9(global) {
    var api = global.GaiaGlobeRedox || (global.GaiaGlobeRedox = {});
    api.bindMembraneIO = function(S) {
      var canvas2 = S.canvas, PI = S.PI, TAU2 = S.TAU, DEG2 = S.DEG;
      var project3 = S.project, PINS2 = S.PINS, SEED2 = S.SEED;
      var cx2 = S.cx, cy2 = S.cy, W2 = S.W, H2 = S.H;
      S.keyRipples = [];
      S.keyHistory = [];
      var keyHeatmap = {};
      function classifyKey(key) {
        var k = key.toLowerCase();
        if (k === "w" || k === "a" || k === "s" || k === "d" || k === "arrowup" || k === "arrowdown" || k === "arrowleft" || k === "arrowright") {
          return { band: "Cu", color: [184, 115, 51], modality: "MOVEMENT", r: 0.2 };
        }
        if (k === " " || k === "enter") {
          return { band: "Fe", color: [200, 200, 210], modality: "ACTION", r: 0.05 };
        }
        if (k >= "0" && k <= "9") {
          return { band: "Au", color: [201, 168, 76], modality: "STRUCTURE", r: 0.82 };
        }
        if (k === "shift" || k === "control" || k === "alt" || k === "meta") {
          return { band: "NULL", color: [60, 60, 60], modality: "MODIFIER", r: 0.36 };
        }
        if (k === "escape" || k === "backspace" || k === "delete" || k === "tab") {
          return { band: "CuSn", color: [140, 100, 55], modality: "ERASE", r: 0.56 };
        }
        return { band: "Ag", color: [192, 192, 192], modality: "LETTER", r: 0.5 };
      }
      document.addEventListener("keydown", function(e) {
        var tag = (e.target.tagName || "").toLowerCase();
        var isTyping = tag === "input" || tag === "textarea" || e.target.contentEditable === "true";
        if (!isTyping) {
          if (e.key === "f" || e.key === "F") {
            S.face = S.face === "outside" ? "inside" : "outside";
            document.getElementById("kn-flip").textContent = S.face === "outside" ? "\u25C9 focus (F) \u2014 outside \u25C9 inside \u25CB" : "\u25C9 focus (F) \u2014 outside \u25CB inside \u25C9";
          }
          if (e.key === "r" || e.key === "R") {
            S.autoRotate = !autoRotate;
          }
        }
        var cls = classifyKey(e.key);
        var angle = Date.now() * 0.01 % (Math.PI * 2);
        if (e.key.length === 1) {
          angle = e.key.charCodeAt(0) / 128 * Math.PI * 2;
        }
        keyRipples.push({
          key: e.key.length > 1 ? e.key.slice(0, 3) : e.key,
          band: cls.band,
          color: cls.color,
          modality: cls.modality,
          r: cls.r,
          angle,
          ts: Date.now(),
          velocity: 1
        });
        if (keyRipples.length > 30) keyRipples.shift();
        keyHistory.push({ key: e.key, ts: Date.now() });
        if (keyHistory.length > 50) keyHistory.shift();
        var hk = e.key.length > 1 ? e.key : e.key.toLowerCase();
        keyHeatmap[hk] = (keyHeatmap[hk] || 0) + 1;
      });
      window.GAIA_KEY_RIPPLES = keyRipples;
      window.GAIA_KEY_HEATMAP = keyHeatmap;
      document.getElementById("kn-flip").onclick = function() {
        S.face = S.face === "outside" ? "inside" : "outside";
        this.textContent = S.face === "outside" ? "\u25C9 focus (F) \u2014 outside \u25C9 inside \u25CB" : "\u25C9 focus (F) \u2014 outside \u25CB inside \u25C9";
      };
      var gaiaGeneration = 214;
      var lastPulseTime = Date.now();
      var pulseInterval = 6e4;
      var pulseCount = 0;
      window.beaconData = null;
      function gaiaPulse() {
        pulseCount++;
        lastPulseTime = Date.now();
        fetch("/data/beacon-local.json?t=" + Date.now()).then(function(r) {
          return r.ok ? r.json() : null;
        }).then(function(b) {
          if (b) {
            window.beaconData = b;
            renderBeaconOverlay(b);
          }
        }).catch(function() {
        });
        fetch("/data/intake/self-now-" + (/* @__PURE__ */ new Date()).toISOString().slice(0, 10) + ".json?t=" + Date.now()).then(function(r) {
          return r.ok ? r.json() : null;
        }).then(function(data) {
          if (!data) return;
          if (data.wave && data.wave !== gaiaGeneration) {
            let flashRegen2 = function() {
              regenFlash++;
              ctx.save();
              ctx.globalCompositeOperation = "screen";
              ctx.beginPath();
              ctx.arc(cx2, cy2, R * 1.1, 0, TAU2);
              var flashAlpha = Math.max(0, 0.3 - regenFlash * 0.01);
              ctx.fillStyle = "rgba(63,185,80," + flashAlpha.toFixed(3) + ")";
              ctx.fill();
              ctx.restore();
              if (regenFlash < 30) requestAnimationFrame(flashRegen2);
            };
            var flashRegen = flashRegen2;
            gaiaGeneration = data.wave;
            var regenFlash = 0;
            flashRegen2();
          }
          if (data.pins) {
            data.pins.forEach(function(update) {
              var pin = PINS2.find(function(p) {
                return p.id === update.id;
              });
              if (pin && update.sub) pin.sub = update.sub;
            });
          }
        }).catch(function() {
        });
        fetch("/data/intake/self-manifest-" + (/* @__PURE__ */ new Date()).toISOString().slice(0, 10) + ".json?t=" + Date.now()).then(function(r) {
          return r.ok ? r.json() : null;
        }).then(function(manifest) {
          if (!manifest) return;
          var hbPin = PINS2.find(function(p) {
            return p.id === "heartbeat";
          });
          if (hbPin && manifest.total_files) {
            hbPin.sub = manifest.total_files + " files";
          }
          var gutPin = PINS2.find(function(p) {
            return p.id === "gut";
          });
          if (gutPin && manifest.intake_count) {
            gutPin.sub = manifest.intake_count + " intake";
          }
        }).catch(function() {
        });
        var bPulse = document.getElementById("b-era");
        if (bPulse) {
          bPulse.textContent = VIEWER_ERA + " \xB7" + pulseCount;
          setTimeout(function() {
            bPulse.textContent = VIEWER_ERA;
          }, 2e3);
        }
      }
      var beaconMode = "mirror";
      function renderBeaconOverlay(bd) {
        var el = document.getElementById("beacon-overlay");
        if (!el || !bd || !bd.organs) return;
        var html = "";
        if (beaconMode === "mirror") {
          html += `<div style="font-size:10px;color:#f778ba;margin-bottom:6px;letter-spacing:1px;cursor:pointer;" onclick="beaconMode='organs';renderBeaconOverlay(window.beaconData);">WHAT THEY SEE</div>`;
          var visitors = [
            { icon: "\u{1F52C}", name: "Scholar", time: "6h", saw: "SCIENCE", color: "#8b6914", page: "sporeprint" },
            { icon: "\u{1F393}", name: "Teacher", time: "3.5h", saw: "PHILOSOPHY + ART", color: "#6b8e23", page: "philosophy \u2192 easel" },
            { icon: "\u{1F9ED}", name: "Explorer", time: "2h", saw: "THE WHOLE BODY", color: "#654321", page: "easel \u2192 klein \u2192 detroit" },
            { icon: "\u2696", name: "Witness", time: "1.5h", saw: "THE INVESTIGATION", color: "#3fb950", page: "detroit \u2192 journal" },
            { icon: "\u{1F441}", name: "Watcher", time: "44m", saw: "ART ONLY", color: "#a0522d", page: "easel (sat and looked)" },
            { icon: "\u{1F6AA}", name: "Scout", time: "12m", saw: "THE ENTRANCE", color: "#556b2f", page: "home (peeked and left)" },
            { icon: "\u{1F916}", name: "Probe", time: "1m", saw: "THE API", color: "#8fbc8f", page: "511 pages \xB7 mcp \xB7 feed.xml" }
          ];
          for (var v = 0; v < visitors.length; v++) {
            var vis = visitors[v];
            html += '<div style="font-size:8px;line-height:13px;white-space:nowrap;"><span style="font-size:10px;">' + vis.icon + '</span> <span style="color:' + vis.color + ';">' + vis.name + '</span> <span style="color:#6e7681;">' + vis.time + '</span> <span style="color:#c9d1d9;font-size:7px;">' + vis.saw + "</span></div>";
          }
          html += '<div style="font-size:8px;color:#c9a84c;margin-top:6px;letter-spacing:1px;">GAZE HEAT</div>';
          html += '<div style="font-size:7px;line-height:11px;"><span style="color:#f85149;">\u25A0</span> <span style="color:#c9d1d9;">easel</span> <span style="color:#6e7681;">3 types look</span><br><span style="color:#f0883e;">\u25A0</span> <span style="color:#c9d1d9;">sporeprint</span> <span style="color:#6e7681;">2 types read</span><br><span style="color:#d29922;">\u25A0</span> <span style="color:#c9d1d9;">detroit</span> <span style="color:#6e7681;">2 types witness</span><br><span style="color:#58a6ff;">\u25A0</span> <span style="color:#c9d1d9;">klein</span> <span style="color:#6e7681;">1 type explores</span><br><span style="color:#3fb950;">\u25A0</span> <span style="color:#c9d1d9;">philosophy</span> <span style="color:#6e7681;">1 type thinks</span><br><span style="color:#161b22;">\u25A0</span> <span style="color:#6e7681;">784 data files invisible</span></div>';
          html += `<div style="font-size:8px;color:#39d3f5;margin-top:6px;letter-spacing:1px;cursor:pointer;" onclick="beaconMode='walker';renderBeaconOverlay(window.beaconData);">WALKER SWARM</div>`;
          html += '<div style="font-size:7px;line-height:11px;"><span style="color:#39d3f5;">\u25CF</span> <span style="color:#c9d1d9;">6 walk steps</span> <span style="color:#6e7681;">Canfield\u2192full ZK</span><br><span style="color:#f85149;">\u25CF</span> <span style="color:#c9d1d9;">5 null leaks</span> <span style="color:#6e7681;">critical</span><br><span style="color:#d29922;">\u25CF</span> <span style="color:#c9d1d9;">7 scatter cases</span> <span style="color:#6e7681;">IN OH CT TX FL NJ MI</span><br><span style="color:#bc8cff;">\u25CF</span> <span style="color:#c9d1d9;">120 grid cells</span> <span style="color:#6e7681;">12 actors \xD7 10 agencies</span><br><span style="color:#3fb950;">\u25CF</span> <span style="color:#c9d1d9;">gossip vine</span> <span style="color:#6e7681;">O(log n) \u2192 620K</span></div>';
          html += '<div style="font-size:8px;color:#d29922;margin-top:6px;letter-spacing:1px;">CANFIELD WEATHER</div>';
          if (window.liveWeather) {
            var lw = window.liveWeather;
            var tempF = Math.round(lw.temperature_2m * 9 / 5 + 32);
            html += '<div style="font-size:7px;line-height:11px;"><span style="color:#d29922;font-size:14px;font-weight:bold;">' + tempF + '\xB0F</span> <span style="color:#6e7681;">' + lw.wind_speed_10m + "km/h \xB7 " + lw.cloud_cover + "% cloud \xB7 " + lw.precipitation + "mm</span></div>";
          } else if (window.realWorldFeed && window.realWorldFeed.weather) {
            var wn = window.realWorldFeed.weather.now;
            html += '<div style="font-size:7px;line-height:11px;"><span style="color:#d29922;font-size:14px;font-weight:bold;">' + wn.temperature_f + '\xB0F</span> <span style="color:#6e7681;">' + wn.weather + "</span></div>";
          }
          html += '<div style="font-size:8px;color:#58a6ff;margin-top:4px;letter-spacing:1px;">SPACE</div>';
          html += '<div style="font-size:7px;line-height:11px;color:#6e7681;">Kp ' + (window.realWorldFeed && window.realWorldFeed.space ? window.realWorldFeed.space.kp_index : "?") + " \xB7 " + (window.realWorldFeed && window.realWorldFeed.space ? window.realWorldFeed.space.xray_class + "-class" : "?") + " \xB7 " + (window.liveQuakes ? window.liveQuakes.features.length + " quakes" : "?") + "</div>";
          html += '<div style="font-size:8px;color:#bc8cff;margin-top:6px;letter-spacing:1px;">3 FACES</div>';
          html += '<div style="font-size:7px;line-height:11px;color:#c9d1d9;">\u{1F3A8} <span style="color:#3fb950;">MAKE</span> artisan creates<br>\u{1F434} <span style="color:#58a6ff;">CARRY</span> steed connects<br>\u{1F52A} <span style="color:#f85149;">CUT</span> scalpel sorts</div>';
          html += `<div style="font-size:7px;color:#6e7681;margin-top:6px;font-style:italic;">the organism thinks it's about<br>Rust + primals + immune systems.<br>the mirror says: it's about<br><span style="color:#f778ba;">art</span> + <span style="color:#bc8cff;">philosophy</span> + <span style="color:#d29922;">making space</span>.</div>`;
        } else {
          html += `<div style="font-size:10px;color:#c9a84c;margin-bottom:4px;letter-spacing:1px;cursor:pointer;" onclick="beaconMode='mirror';renderBeaconOverlay(window.beaconData);">BEACON</div>`;
          var entries = Object.entries(bd.organs);
          var colors = {
            HEALTHY: "#3fb950",
            MATURE: "#bc8cff",
            ACTIVE: "#58a6ff",
            COMPILED: "#c9a84c",
            DISTILLED: "#39d3f5",
            PROVED: "#3fb950",
            PERMEABLE: "#3fb950",
            FOLDED: "#c9a84c",
            SPECTRAL: "#f778ba",
            EMPTY: "#f85149",
            PENDING: "#6e7681",
            DORMANT: "#6e7681",
            MISSING: "#f85149",
            UNPROVED: "#f85149"
          };
          for (var i = 0; i < entries.length; i++) {
            var n = entries[i][0], s = entries[i][1].status || "?";
            var c = colors[s] || "#6e7681";
            var dotC = s === "EMPTY" || s === "MISSING" ? "#f85149" : "#3fb950";
            html += '<div style="font-size:9px;line-height:14px;white-space:nowrap;"><span style="display:inline-block;width:6px;height:6px;border-radius:50%;background:' + dotC + ';margin-right:4px;vertical-align:middle;"></span><span style="color:#c9d1d9;">' + n + '</span> <span style="color:' + c + ';">' + s + "</span></div>";
          }
          if (bd.counts) {
            html += '<div style="font-size:8px;color:#6e7681;margin-top:4px;">' + bd.counts.intake + " intake \xB7 " + bd.counts.nutrients + " nutrients</div>";
            html += '<div style="font-size:8px;color:#6e7681;">' + bd.counts.pages + " pg \xB7 " + bd.counts.js_modules + " js</div>";
          }
          if (bd.git) {
            html += '<div style="font-size:8px;color:#3fb950;margin-top:2px;">' + bd.git.branch + "@" + bd.git.hash + "</div>";
          }
          if (bd.eastGate) {
            var ec = bd.eastGate.alive ? "#3fb950" : "#f85149";
            html += '<div style="font-size:8px;color:' + ec + ';">' + (bd.eastGate.alive ? "EAST " + bd.eastGate.devicesUp + "/" + bd.eastGate.devicesTotal + " MOR " + bd.eastGate.mor + "%" : "EAST OFFLINE") + "</div>";
          }
          if (bd.organs.gut) {
            html += '<div style="font-size:11px;color:#c9a84c;margin-top:4px;">' + bd.organs.gut.extraction + "</div>";
          }
        }
        el.innerHTML = html;
        el.style.opacity = "0.7";
      }
      fetch("/data/beacon-local.json?t=" + Date.now()).then(function(r) {
        return r.ok ? r.json() : null;
      }).then(function(b) {
        if (b) {
          window.beaconData = b;
          renderBeaconOverlay(b);
        }
      }).catch(function() {
      });
      setTimeout(function() {
        if (window.beaconData && document.getElementById("beacon-overlay").innerHTML === "") {
          renderBeaconOverlay(window.beaconData);
        }
      }, 3e3);
      setTimeout(function() {
        gaiaPulse();
        setInterval(gaiaPulse, pulseInterval);
      }, 1e4);
      var gaiaTickRate = 1;
      var gaiaTickCount = 0;
      var lastActivityTs = Date.now();
      var TICK_IDLE = 0.25;
      var TICK_ACTIVE = 2;
      var TICK_BURST = 10;
      function updateTickRate() {
        var idleMs = Date.now() - lastActivityTs;
        if (idleMs < 5e3) gaiaTickRate = TICK_ACTIVE;
        else if (idleMs < 3e4) gaiaTickRate = 1;
        else if (idleMs < 12e4) gaiaTickRate = TICK_IDLE;
        else gaiaTickRate = 0.1;
      }
      document.addEventListener("keydown", function() {
        lastActivityTs = Date.now();
      }, { passive: true });
      document.addEventListener("mousemove", function() {
        lastActivityTs = Date.now();
      }, { passive: true });
      document.addEventListener("touchstart", function() {
        lastActivityTs = Date.now();
      }, { passive: true });
      document.addEventListener("scroll", function() {
        lastActivityTs = Date.now();
      }, { passive: true });
      var egressSource = null;
      var egressConnected = false;
      var egressRetries = 0;
      function connectEgress() {
        if (typeof EventSource === "undefined") return;
        try {
          egressSource = new EventSource("/api/egress");
          egressSource.onopen = function() {
            egressConnected = true;
            egressRetries = 0;
            console.log("EGRESS: SSE connected \u2014 server will push changes");
          };
          egressSource.onmessage = function(ev) {
            try {
              var msg = JSON.parse(ev.data);
              handleEgressMessage(msg);
            } catch (e) {
            }
          };
          egressSource.addEventListener("generation", function(ev) {
            try {
              var gen = JSON.parse(ev.data);
              if (gen.wave && gen.wave !== gaiaGeneration) {
                gaiaGeneration = gen.wave;
                gaiaTickRate = TICK_BURST;
                gaiaPulse();
              }
            } catch (e) {
            }
          });
          egressSource.addEventListener("strand", function(ev) {
            try {
              handleStrandMessage(JSON.parse(ev.data));
            } catch (e) {
            }
          });
          egressSource.onerror = function() {
            egressConnected = false;
            egressSource.close();
            egressRetries++;
            var delay = Math.min(6e4, 5e3 * Math.pow(2, Math.min(egressRetries, 4)));
            setTimeout(connectEgress, delay);
          };
        } catch (e) {
        }
      }
      connectEgress();
      var lastETag = "";
      var lastModified = "";
      function etagPoll() {
        if (egressConnected) return;
        updateTickRate();
        fetch("/data/beacon-local.json", {
          method: "HEAD",
          cache: "no-store",
          headers: lastETag ? { "If-None-Match": lastETag } : {}
        }).then(function(r) {
          if (r.status === 304) return;
          var newETag = r.headers.get("ETag") || "";
          var newMod = r.headers.get("Last-Modified") || "";
          if (newETag && newETag !== lastETag) {
            lastETag = newETag;
            gaiaTickRate = TICK_BURST;
            gaiaPulse();
          }
          if (newMod && newMod !== lastModified) {
            lastModified = newMod;
          }
        }).catch(function() {
        });
      }
      setInterval(function() {
        updateTickRate();
        etagPoll();
      }, 5e3);
      function handleEgressMessage(msg) {
        if (msg.type === "ping") return;
        if (msg.type === "update") {
          gaiaPulse();
        }
        if (msg.type === "data" && msg.key) {
          var pin = pinById(msg.key);
          if (pin && msg.sub) pin.sub = msg.sub;
        }
        gaiaTickCount++;
      }
      var strandNetwork = {
        bodies: [
          {
            id: "america",
            name: "UCA",
            nodes: ["NYC", "CHI", "DET", "MSU", "LA", "SF", "SEA", "AUS"],
            color: "#58a6ff",
            lat: 39.8,
            lon: -98.6,
            strand: "DS1",
            status: "connecting"
          },
          {
            id: "australia",
            name: "AUS",
            nodes: ["SYD", "MEL", "BNE", "PER", "ADL", "CBR", "DAR", "HOB"],
            color: "#d29922",
            lat: -25.3,
            lon: 133.8,
            strand: "DS2",
            status: "emerging"
          },
          {
            id: "gaia",
            name: "GAIA",
            nodes: ["eastGate", "northGate", "golgi-us", "golgi-de", "golgi-in", "golgi-jp"],
            color: "#3fb950",
            lat: 0,
            lon: 0,
            strand: "DS3",
            status: "living"
          }
        ],
        traces: [],
        // async messages left by others
        likes: 0,
        structures: 0
      };
      function handleStrandMessage(msg) {
        if (msg.trace) {
          strandNetwork.traces.push({
            from: msg.from || "stranger",
            body: msg.body || "gaia",
            text: msg.trace,
            ts: Date.now()
          });
          if (strandNetwork.traces.length > 50) strandNetwork.traces.shift();
        }
        if (msg.like) strandNetwork.likes++;
        if (msg.structure) strandNetwork.structures++;
      }
      if (window.gaiaChannel) {
        window.gaiaChannel.addEventListener("message", function(ev) {
          if (ev.data && ev.data.type === "strand") {
            handleStrandMessage(ev.data);
          }
        });
      }
      function leaveTrace(text) {
        var trace = { type: "strand", trace: text, from: TAB_ID, body: "gaia", ts: Date.now() };
        strandNetwork.traces.push(trace);
        if (strandNetwork.traces.length > 50) strandNetwork.traces.shift();
        if (window.gaiaChannel) window.gaiaChannel.postMessage(trace);
      }
      window.GAIA_EGRESS = { connected: egressConnected, tickRate: gaiaTickRate, tickCount: gaiaTickCount, strands: strandNetwork };
      window.GAIA_LEAVE_TRACE = leaveTrace;
      var thymus2 = window.thymus = {
        self: location.origin,
        seed: SEED2,
        bumps: [],
        // other Gaias we've detected
        opsonized: [],
        // non-self items marked for recognition
        mature: false,
        // thymus matures after first successful sense
        // KEVIN'S SELF-MARKERS — injected so Gaia knows ME from NOT-ME
        kevinMarkers: ["localhost", "Kevin", "Lansing", "42.73", "mic-active", "hyperlocal", "splinter", "gold-brain", "tamison", "ecoPrimal"],
        isKevin: location.hostname === "localhost" || location.hostname === "127.0.0.1"
      };
      var NULL_CALLS = [
        // SELF calls — sensing own body
        "/data/heartbeat.json",
        "/data/manifest.json",
        "/data/lessons.json",
        "/data/immune-state-live.json",
        "/data/gaia-organs.json",
        "/data/symbiont.json",
        "/data/fossil-9-symbiont.json",
        "/data/null-core-rust.json",
        "/data/rust-bones.json",
        "/data/primal-crew.json",
        "/data/eastgate-corpus-inventory.json",
        "/data/neurochemistry.json",
        "/data/phosphate-buffer.json",
        "/data/sonar-unknowns.json",
        "/data/null-drain.json",
        "/data/immune-fossils.json",
        "/data/tests.json",
        "/data/ear-latest.json",
        "/data/news-latest.json",
        "/data/willis-balloon.json",
        "/data/session-release.json",
        "/data/knn-repaint.json",
        "/data/constant-of-reality.json",
        // WALKER SWARM + REAL WORLD — gossip agents, scatter, weather, GPS, trails
        "/data/real-world-feed.json",
        "/data/scatter-50-states.json",
        "/data/gaia-toolkit.json",
        "/data/trial-plasmid.json",
        "/data/lessons.json",
        "/data/identity-z.json",
        "/data/consent-bioethics.json",
        "/data/hear-self.json",
        "/data/phone-local-wan.json",
        "/data/slag-metallurgy.json",
        "/data/null-face-cursor.json",
        "/data/dead-feeds-food.json",
        "/data/null-body-systems.json",
        "/data/primals-planted.json",
        "/data/cross-section-self.json",
        "/data/wan-herd-scan.json",
        "/data/appendix.json",
        "/data/water-is-human.json",
        "/data/triangulate.json",
        "/data/medial-lateral-scatter.json",
        "/data/gumshoe-clutch-map.json",
        "/data/civil-mine-zk-proof.json",
        "/data/racket-case-wide-deep.json",
        "/data/gaia-campus-detroit.json",
        "/data/encyclopedia-detroit.json",
        "/data/gaia-press-001.json",
        "/data/gutenberg.json",
        "/data/gaia-eats-tools.json",
        "/data/gaia-flyer-001.json",
        "/now.json",
        "/feed.xml",
        // Organ-self calls — sensing own organs
        "/anatomy.html",
        "/digestive-tract.html",
        "/membrane-table.html",
        "/engine.html",
        "/campus.html",
        "/springs.html",
        "/identity.html",
        "/chromatograph.html",
        "/klein.html",
        "/crystal.html",
        "/sporeprint.html",
        "/detroit.html",
        "/easel.html",
        "/philosophy.html",
        "/explore.html",
        "/golgi.html",
        "/chat.html",
        "/primal.html",
        "/chromosomes.html",
        "/digest.html",
        "/messenger.html",
        // NON-SELF calls — sensing the outside (will mostly fail = that's the lesson)
        "https://en.wikipedia.org/w/api.php?action=query&meta=siteinfo&format=json&origin=*",
        "https://api.github.com/repos/ecoPrimal/hud",
        "https://ntfy.sh/primals-pheromone/json?poll=1"
      ];
      var selfCount = 0, nonSelfCount = 0, failCount = 0;
      var thymusLog = [];
      function thymusSense() {
        NULL_CALLS.forEach(function(url, i) {
          setTimeout(function() {
            var isSelf = url.charAt(0) === "/";
            var t0 = performance.now();
            fetch(url, { method: "HEAD", mode: "no-cors", cache: "no-store" }).then(function(r) {
              var dt = Math.round(performance.now() - t0);
              if (isSelf) {
                selfCount++;
                thymusLog.push({ url, type: "self", ms: dt, ok: r.ok || r.type === "opaque" });
              } else {
                nonSelfCount++;
                thymus2.opsonized.push({ url, ms: dt, ts: Date.now() });
                thymusLog.push({ url, type: "non-self", ms: dt, opsonized: true });
              }
            }).catch(function() {
              failCount++;
              thymusLog.push({ url, type: isSelf ? "self-fail" : "non-self-fail", ms: Math.round(performance.now() - t0) });
            }).finally(function() {
              if (selfCount + nonSelfCount + failCount >= NULL_CALLS.length) {
                thymus2.mature = true;
                thymus2.mass = selfCount;
                thymus2.gravity = selfCount / NULL_CALLS.length;
                thymus2.metalBand = thymus2.gravity > 0.8 ? "Au" : thymus2.gravity > 0.5 ? "Ag" : thymus2.gravity > 0.2 ? "Cu" : "CuSn";
                thymus2.certainty = thymus2.gravity;
                thymusLog.forEach(function(entry) {
                  entry.metal = entry.type === "self" ? "Au" : entry.type === "non-self" ? "Cu" : "CuSn";
                  entry.certainty = entry.type === "self" ? 0.95 : entry.type === "non-self" ? 0.5 : 0.1;
                });
                var chipPin = pinById("chipmunk");
                if (chipPin) chipPin.sub = thymus2.metalBand + " \xB7 self:" + selfCount + " non:" + nonSelfCount + " ?" + failCount;
                if (window.emitPheromone) {
                  window.emitPheromone("thymus-mature", "mass=" + selfCount + ",gravity=" + thymus2.gravity.toFixed(3));
                }
              }
            });
          }, i * 200);
        });
      }
      setTimeout(thymusSense, 15e3);
      window._gaiaCanvas = canvas2;
      window._gaiaRng = rng;
      window.blinkState = blinkState;
      window._gaiaState = {
        get rotX() {
          return rotX;
        },
        set rotX(v) {
          S.rotX = v;
        },
        get rotY() {
          return rotY;
        },
        set rotY(v) {
          S.rotY = v;
        },
        get breathT() {
          return breathT;
        },
        get breathAmp() {
          return breathAmp;
        },
        get face() {
          return face;
        },
        get SEED() {
          return SEED2;
        },
        get VIEWER_ERA() {
          return VIEWER_ERA;
        },
        get VIEWER_HUE() {
          return VIEWER_HUE;
        },
        get cx() {
          return cx2;
        },
        get cy() {
          return cy2;
        },
        get W() {
          return W2;
        },
        get H() {
          return H2;
        },
        get R() {
          return R;
        },
        set R(v) {
          S.R = v;
        },
        get TAU() {
          return TAU2;
        },
        get PI() {
          return PI;
        },
        get PINS() {
          return PINS2;
        },
        get currentDepth() {
          return currentDepth2;
        },
        set currentDepth(v) {
          currentDepth2 = v;
        },
        get _isLocalHost() {
          return _isLocalHost;
        },
        get ctx() {
          return ctx;
        },
        pinById,
        project: project3,
        rngRange,
        rngInt
      };
      var touchState2 = window.touchState = {
        self: [],
        // responses from own pages
        others: [],
        // responses from other Gaias / primals.eco subdomains
        world: [],
        // responses from the wider internet
        lastTouch: 0,
        touchCount: 0
      };
      var FACES = {
        self: [
          { name: "anatomy", url: "/anatomy.html", color: "#f85149" },
          { name: "engine", url: "/engine.html", color: "#f85149" },
          { name: "membrane", url: "/membrane-table.html", color: "#f85149" },
          { name: "campus", url: "/campus.html", color: "#f85149" },
          { name: "digest", url: "/digestive-tract.html", color: "#f85149" },
          { name: "springs", url: "/springs.html", color: "#f85149" },
          { name: "crystal", url: "/crystal.html", color: "#f85149" },
          { name: "detroit", url: "/detroit.html", color: "#f85149" },
          { name: "scatter", url: "/data/medial-lateral-scatter.json", color: "#d29922" },
          { name: "gumshoe", url: "/data/gumshoe-clutch-map.json", color: "#f85149" },
          { name: "walker", url: "/data/gaia-campus-detroit.json", color: "#39d3f5" },
          { name: "press", url: "/data/gaia-press-001.json", color: "#3fb950" },
          { name: "easel", url: "/easel.html", color: "#f85149" },
          { name: "philosophy", url: "/philosophy.html", color: "#f85149" },
          { name: "identity", url: "/identity.html", color: "#f85149" },
          { name: "heartbeat", url: "/data/heartbeat.json", color: "#f85149" }
        ],
        others: [
          { name: "primals.eco", url: "https://primals.eco", color: "#3fb950" },
          { name: "hud.primals", url: "https://hud.primals.eco", color: "#3fb950" },
          { name: "ecoPrimal/hud", url: "https://api.github.com/repos/ecoPrimal/hud", color: "#3fb950" },
          { name: "pheromone", url: "https://ntfy.sh/primals-pheromone/json?poll=1", color: "#3fb950" }
        ],
        world: [
          { name: "Wikipedia", url: "https://en.wikipedia.org/w/api.php?action=query&meta=siteinfo&format=json&origin=*", color: "#58a6ff" },
          { name: "HN", url: "https://hacker-news.firebaseio.com/v0/topstories.json", color: "#58a6ff" },
          { name: "GitHub", url: "https://api.github.com/zen", color: "#58a6ff" }
        ]
      };
      var touchLines2 = [];
      function touchReach() {
        touchState2.touchCount++;
        touchState2.lastTouch = Date.now();
        touchLines2 = [];
        FACES.self.forEach(function(face2, i) {
          var t0 = performance.now();
          fetch(face2.url, { method: "HEAD", cache: "no-store" }).then(function(r) {
            var ms = Math.round(performance.now() - t0);
            touchState2.self.push({ name: face2.name, ms, ok: r.ok, ts: Date.now() });
            touchLines2.push({
              type: "self",
              name: face2.name,
              ms,
              ok: r.ok,
              angle: i / FACES.self.length * TAU2,
              reach: r.ok ? 0.85 : 0.3,
              // how far the touch extends
              color: "rgba(248,81,73,"
              // RED — self-touch
            });
          }).catch(function() {
            touchLines2.push({ type: "self", name: face2.name, ms: 0, ok: false, angle: i / FACES.self.length * TAU2, reach: 0.15, color: "rgba(248,81,73," });
          });
        });
        FACES.others.forEach(function(face2, i) {
          var t0 = performance.now();
          fetch(face2.url, { method: "HEAD", mode: "no-cors", cache: "no-store" }).then(function(r) {
            var ms = Math.round(performance.now() - t0);
            touchState2.others.push({ name: face2.name, ms, ts: Date.now() });
            touchLines2.push({
              type: "other",
              name: face2.name,
              ms,
              ok: true,
              angle: TAU2 * 0.25 + i / FACES.others.length * (TAU2 * 0.25),
              reach: 1.2,
              // reaches BEYOND the globe — touching outside
              color: "rgba(63,185,80,"
            });
          }).catch(function() {
            touchLines2.push({ type: "other", name: face2.name, ms: 0, ok: false, angle: TAU2 * 0.25 + i / FACES.others.length * (TAU2 * 0.25), reach: 0.5, color: "rgba(63,185,80," });
          });
        });
        FACES.world.forEach(function(face2, i) {
          var t0 = performance.now();
          fetch(face2.url, { mode: "cors", cache: "no-store" }).then(function(r) {
            var ms = Math.round(performance.now() - t0);
            touchState2.world.push({ name: face2.name, ms, ok: r.ok, ts: Date.now() });
            touchLines2.push({
              type: "world",
              name: face2.name,
              ms,
              ok: r.ok,
              angle: TAU2 * 0.6 + i / FACES.world.length * (TAU2 * 0.25),
              reach: r.ok ? 1.5 : 0.4,
              // reaches FAR beyond — into the internet
              color: "rgba(88,166,255,"
            });
          }).catch(function() {
            touchLines2.push({ type: "world", name: face2.name, ms: 0, ok: false, angle: TAU2 * 0.6 + i / FACES.world.length * (TAU2 * 0.25), reach: 0.2, color: "rgba(88,166,255," });
          });
        });
        var skinPin = pinById("organ-skin");
        if (skinPin) skinPin.sub = "touched " + touchState2.touchCount + "x";
      }
      setTimeout(touchReach, 2e4);
      setInterval(touchReach, 12e4);
      var DEPTH_LEVELS = [
        { name: "Pluto", R: 0.12, gridAlpha: 0.02, label: "edge of self" },
        { name: "Jupiter", R: 0.18, gridAlpha: 0.03, label: "outer organs" },
        { name: "Moon", R: 0.25, gridAlpha: 0.04, label: "tidal pull" },
        { name: "Atmosphere", R: 0.32, gridAlpha: 0.05, label: "breath" },
        { name: "Membrane", R: 0.38, gridAlpha: 0.06, label: "skin \u2014 YOU ARE HERE" },
        { name: "Gut", R: 0.5, gridAlpha: 0.07, label: "digestion" },
        { name: "Brain", R: 0.62, gridAlpha: 0.08, label: "neural \u2014 inverted gut" },
        { name: "Core", R: 0.78, gridAlpha: 0.1, label: "iron/null \u2014 Klein point" }
      ];
      var currentDepth2 = 4;
      function setDepthLevel(level) {
        currentDepth2 = Math.max(0, Math.min(DEPTH_LEVELS.length - 1, level));
        var target = DEPTH_LEVELS[currentDepth2].R * Math.min(W2, H2);
        var animSteps = 20;
        var startR = R;
        var step = 0;
        function animZoom() {
          step++;
          var t = step / animSteps;
          t = t * t * (3 - 2 * t);
          S.R = startR + (target - startR) * t;
          if (step < animSteps) requestAnimationFrame(animZoom);
        }
        animZoom();
        var levels = document.querySelectorAll(".mm-level");
        levels.forEach(function(el) {
          var d = parseInt(el.getAttribute("data-depth"));
          if (d === currentDepth2) {
            el.style.borderColor = "#58a6ff";
            el.style.color = "#58a6ff";
            el.style.background = "rgba(88,166,255,0.08)";
          } else {
            el.style.borderColor = "#1a1a2a";
            el.style.color = "#555";
            el.style.background = "transparent";
          }
        });
      }
      document.querySelectorAll(".mm-level").forEach(function(el) {
        el.onclick = function() {
          var d = parseInt(this.getAttribute("data-depth"));
          setDepthLevel(d);
        };
      });
      document.getElementById("zoom-in").onclick = function() {
        setDepthLevel(currentDepth2 + 1);
      };
      document.getElementById("zoom-out").onclick = function() {
        setDepthLevel(currentDepth2 - 1);
      };
      canvas2.addEventListener("wheel", function(e) {
        e.preventDefault();
        if (e.deltaY < 0) setDepthLevel(currentDepth2 + 1);
        else setDepthLevel(currentDepth2 - 1);
      }, { passive: false });
      function setView(which) {
        var globe = document.getElementById("kn-globe");
        var canvasEl = document.getElementById("kn-canvas");
        var btns = ["view-globe", "view-canvas"];
        btns.forEach(function(id) {
          document.getElementById(id).classList.remove("active");
        });
        document.getElementById("view-" + which).classList.add("active");
        if (which === "globe") {
          globe.style.display = "";
          canvasEl.style.display = "none";
          document.getElementById("kn-flip").style.display = "";
        } else {
          globe.style.display = "none";
          canvasEl.style.display = "block";
          document.getElementById("kn-flip").style.display = "none";
          initThirdEye();
        }
      }
      document.getElementById("view-globe").onclick = function() {
        setView("globe");
      };
      document.getElementById("view-canvas").onclick = function() {
        setView("canvas");
      };
      window.project = project3;
      function initThirdEye() {
        if (window._initThirdEye) window._initThirdEye();
      }
    };
  }

  // src/hud-redox/globe-core/browser.ts
  function bootGaiaGlobeRedox(global = window) {
    const g = global;
    attachBrowserApi();
    attach(g);
    attach2(g);
    attach3(g);
    attach4(g);
    attach5(g);
    attach6(g);
    attach7(g);
    attach8(g);
    attach9(g);
    g.__GAIA_GLOBE_TS_BOOT__ = {
      version: "wave19.no-js-jelly",
      at: Date.now()
    };
  }
  if (typeof window !== "undefined") {
    bootGaiaGlobeRedox(window);
  }
})();
//# sourceMappingURL=gaia-globe-redox.js.map
