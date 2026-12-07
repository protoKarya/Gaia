/* MEITOU protein · emitted from RNA petals/pore-depth.ts · do not hand-edit */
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

  // src/petals/pore-depth.ts
  var boot = () => {
  };
  (function() {
    "use strict";
    let FEED_DEPTH_MAP = {
      // ── INVESTIGATION (cell 0) ── detroit, barry, evidence
      "scan_sweep_sort.json": { epitope: "investigation", pore: "pointer", depth: 0, desc: "scan sweep sort pipeline" },
      "entities.json": { epitope: "investigation", pore: "pointer", depth: 1, desc: "entity profiles" },
      "fleet-analysis.json": { epitope: "investigation", pore: "pointer", depth: 1, desc: "fleet behavior analysis" },
      "fleet-sort.json": { epitope: "investigation", pore: "pointer", depth: 2, desc: "fleet classification sort" },
      "subgraphs.json": { epitope: "investigation", pore: "pointer", depth: 2, desc: "investigation subgraphs" },
      "graph.json": { epitope: "investigation", pore: "pointer", depth: 3, desc: "full investigation graph" },
      // ── TOPOLOGY (cell 1) ── mesh, edges, structure
      "topology.json": { epitope: "topology", pore: "spatial", depth: 0, desc: "entity topology" },
      "topology-abstract.json": { epitope: "topology", pore: "spatial", depth: 1, desc: "abstract topology" },
      "immune-topology.json": { epitope: "topology", pore: "spatial", depth: 2, desc: "immune topology detail" },
      "bus-topology.json": { epitope: "topology", pore: "spatial", depth: 2, desc: "bus topology" },
      "mesh-ring.json": { epitope: "topology", pore: "spatial", depth: 3, desc: "mesh ring structure" },
      "mesh-speed.json": { epitope: "topology", pore: "spatial", depth: 3, desc: "mesh latency" },
      "yggdrasil.json": { epitope: "topology", pore: "spatial", depth: 3, desc: "world tree" },
      // ── PHILOSOPHY (cell 2) ── hypothesis, reflection, meaning
      "reflection.json": { epitope: "philosophy", pore: "symbolic", depth: 0, desc: "self-reflection" },
      "self-remainder.json": { epitope: "philosophy", pore: "symbolic", depth: 1, desc: "what remains of self" },
      "self-assumptions.json": { epitope: "philosophy", pore: "symbolic", depth: 1, desc: "self assumptions" },
      "assumptions.json": { epitope: "philosophy", pore: "symbolic", depth: 2, desc: "all assumptions" },
      "falsification.json": { epitope: "philosophy", pore: "symbolic", depth: 2, desc: "falsifiability tests" },
      "passage-totality.json": { epitope: "philosophy", pore: "symbolic", depth: 3, desc: "totality passage" },
      "totality.json": { epitope: "philosophy", pore: "symbolic", depth: 3, desc: "totality state" },
      // ── METHOD (cell 3) ── git, builds, provenance
      "braid.json": { epitope: "method", pore: "data", depth: 0, desc: "data braid" },
      "taxonomy-braid.json": { epitope: "method", pore: "data", depth: 1, desc: "taxonomy braid" },
      "attribution-chain.json": { epitope: "method", pore: "data", depth: 1, desc: "attribution provenance" },
      "build-plan.json": { epitope: "method", pore: "data", depth: 2, desc: "build pipeline" },
      "type-manifest.json": { epitope: "method", pore: "data", depth: 2, desc: "type manifest" },
      "wire-audit.json": { epitope: "method", pore: "data", depth: 3, desc: "wire integrity audit" },
      "seo-audit.json": { epitope: "method", pore: "data", depth: 3, desc: "SEO audit" },
      // ── IMMUNE (cell 4) ── membrane, defense, classification
      "membrane.json": { epitope: "immune", pore: "persistence", depth: 0, desc: "membrane state" },
      "negentropy.json": { epitope: "immune", pore: "persistence", depth: 1, desc: "negentropy / blackwall" },
      "ban-pulse.json": { epitope: "immune", pore: "persistence", depth: 1, desc: "ban pulse" },
      "backscatter.json": { epitope: "immune", pore: "persistence", depth: 2, desc: "backscatter analysis" },
      "edge-scatter.json": { epitope: "immune", pore: "persistence", depth: 2, desc: "edge scatter defense" },
      "scatter-observatory.json": { epitope: "immune", pore: "persistence", depth: 3, desc: "scatter observatory" },
      "night-seal.json": { epitope: "immune", pore: "persistence", depth: 3, desc: "night seal status" },
      // ── SCIENCE (cell 5) ── sporePrint, papers, data
      "pollen.json": { epitope: "science", pore: "visual", depth: 0, desc: "pollen spread" },
      "stories.json": { epitope: "science", pore: "visual", depth: 1, desc: "page stories" },
      "page-stories.json": { epitope: "science", pore: "visual", depth: 1, desc: "page story detail" },
      "visitor-stories.json": { epitope: "science", pore: "visual", depth: 2, desc: "visitor narratives" },
      "phylo-self.json": { epitope: "science", pore: "visual", depth: 2, desc: "phylogenetic self" },
      "central-dogma.json": { epitope: "science", pore: "visual", depth: 3, desc: "central dogma" },
      "genome.json": { epitope: "science", pore: "visual", depth: 3, desc: "full genome" },
      // ── SIGNAL (cell 6) ── notify, pulse, communication
      "pulse.json": { epitope: "signal", pore: "audio", depth: 0, desc: "membrane pulse" },
      "heartbeat.json": { epitope: "signal", pore: "audio", depth: 0, desc: "heartbeat" },
      "signals.json": { epitope: "signal", pore: "audio", depth: 1, desc: "signal array" },
      "campfire.json": { epitope: "signal", pore: "audio", depth: 1, desc: "campfire" },
      "doorbell.json": { epitope: "signal", pore: "audio", depth: 2, desc: "doorbell / visitor alert" },
      "night-pollination.json": { epitope: "signal", pore: "audio", depth: 2, desc: "night pollination" },
      "vocal-sort.json": { epitope: "signal", pore: "audio", depth: 3, desc: "vocal classification" },
      "membrane-song.json": { epitope: "signal", pore: "audio", depth: 3, desc: "membrane song" },
      // ── PHYSICS (cell 7) ── neutron, energy, dynamics
      "neutron.json": { epitope: "physics", pore: "spatial", depth: 0, desc: "neutron state" },
      "dashboard.json": { epitope: "physics", pore: "spatial", depth: 0, desc: "dashboard" },
      "energy.json": { epitope: "physics", pore: "spatial", depth: 1, desc: "energy state" },
      "dynamics.json": { epitope: "physics", pore: "spatial", depth: 1, desc: "system dynamics" },
      "temperature.json": { epitope: "physics", pore: "spatial", depth: 2, desc: "temperature" },
      "entropy.json": { epitope: "physics", pore: "spatial", depth: 2, desc: "entropy" },
      "particle-model.json": { epitope: "physics", pore: "spatial", depth: 3, desc: "particle model" },
      "optical-model.json": { epitope: "physics", pore: "spatial", depth: 3, desc: "optical model" },
      // ── CROSS-CUTTING (all epitopes, surface layer) ──
      "now.json": { epitope: null, pore: "tactile", depth: 0, desc: "current state" },
      "chipmunk.json": { epitope: null, pore: "tactile", depth: 0, desc: "chipmunk state" },
      "bus.json": { epitope: null, pore: "data", depth: 0, desc: "event bus" },
      "cardiovascular.json": { epitope: null, pore: "data", depth: 1, desc: "cardiovascular system" },
      "circulatory.json": { epitope: null, pore: "data", depth: 1, desc: "circulatory fleet" },
      "bingo-cube.json": { epitope: null, pore: "tactile", depth: 2, desc: "bingo cube state" },
      "feed-health.json": { epitope: null, pore: "data", depth: 2, desc: "feed freshness" },
      "cron-health.json": { epitope: null, pore: "persistence", depth: 2, desc: "cron health" },
      "gate-messages.json": { epitope: null, pore: "tactile", depth: 1, desc: "gate messages" }
    };
    let SITE_DEPTHS = {
      "detroit": { pages: 1521, epitope: "investigation" },
      "tuebor": { pages: 1244, epitope: "investigation" },
      "sporeprint": { pages: 520, epitope: "science" },
      "barry": { pages: 35, epitope: "investigation" },
      "hypothesis": { pages: 26, epitope: "philosophy" },
      "clutch": { pages: 11, epitope: "science" },
      "signal": { pages: 4, epitope: "signal" },
      "gorilla": { pages: 8, epitope: "science" },
      "hud": { pages: 0, epitope: null },
      "water": { pages: 0, epitope: null }
    };
    let _lastScan = null;
    function scan() {
      let result = {
        ts: Date.now(),
        pores: {},
        // pore → { open, depth, feeds[], sites[], maxDepth }
        epitopes: {},
        // epitope → { feeds[], sites[], totalPages, maxFeedDepth }
        bag: {},
        // site → { pages, epitope, reachable }
        feeds: {},
        // feed → { available, fresh, epitope, pore, depth }
        device: null,
        // IO surface profile
        pi: null,
        // pi-bus state
        totalDepth: 0,
        // sum of all navigable depth
        maxPoreDepth: 0,
        navigable: []
        // ordered list of pores by depth, deepest first
      };
      let ioPores = {};
      if (window.IO && window.IO.probed) {
        ioPores = window.IO.pores();
        result.device = window.IO.surface || window.IO.classify();
      }
      let piCache = {};
      if (window._piBus && window._piBus.cache) {
        let raw = window._piBus.cache;
        for (let url in raw) {
          let name = url.replace(/^\//, "").replace(/^detroit-data\//, "");
          piCache[name] = {
            data: raw[url].data,
            ts: raw[url].ts,
            fresh: raw[url].ts > 0 && Date.now() - raw[url].ts < 12e4
          };
        }
      }
      let poreNames = [
        "visual",
        "audio",
        "tactile",
        "pointer",
        "symbolic",
        "spatial",
        "data",
        "persistence"
      ];
      for (let pi = 0; pi < poreNames.length; pi++) {
        let pName = poreNames[pi];
        let ioState = ioPores[pName];
        let open = ioState ? ioState.open : true;
        result.pores[pName] = {
          open,
          bandwidth: ioState ? ioState.bandwidth : 0,
          inward: ioState ? ioState.inward : 0.5,
          outward: ioState ? ioState.outward : 0.5,
          chirality: ioState ? ioState.chirality : "identity",
          feeds: [],
          // feeds reachable through this pore
          sites: [],
          // sites reachable through this pore
          maxDepth: 0,
          // deepest feed available
          depthLayers: [[], [], [], []],
          // [surface, mid, deep, core]
          totalPages: 0
        };
      }
      for (let feedName in FEED_DEPTH_MAP) {
        let fm = FEED_DEPTH_MAP[feedName];
        let piState = piCache[feedName] || { data: null, ts: 0, fresh: false };
        let available = piState.data !== null;
        result.feeds[feedName] = {
          available,
          fresh: piState.fresh,
          epitope: fm.epitope,
          pore: fm.pore,
          depth: fm.depth,
          desc: fm.desc
        };
        let pore = result.pores[fm.pore];
        if (pore) {
          pore.feeds.push(feedName);
          if (available && fm.depth > pore.maxDepth) {
            pore.maxDepth = fm.depth;
          }
          if (available) {
            pore.depthLayers[fm.depth].push(feedName);
          }
        }
        if (fm.epitope) {
          if (!result.epitopes[fm.epitope]) {
            result.epitopes[fm.epitope] = {
              feeds: [],
              sites: [],
              totalPages: 0,
              maxFeedDepth: 0
            };
          }
          let ep = result.epitopes[fm.epitope];
          ep.feeds.push(feedName);
          if (available && fm.depth > ep.maxFeedDepth) {
            ep.maxFeedDepth = fm.depth;
          }
        }
      }
      if (window.SitePore) {
        for (let siteName in SITE_DEPTHS) {
          let sd = SITE_DEPTHS[siteName];
          let sp = window.SitePore.lookup(siteName);
          if (!sp) continue;
          let poreName = sp.pore;
          let poreObj = result.pores[poreName];
          result.bag[siteName] = {
            pages: sd.pages,
            epitope: sd.epitope,
            pore: poreName,
            reachable: poreObj ? poreObj.open : false
          };
          if (poreObj) {
            poreObj.sites.push(siteName);
            poreObj.totalPages += sd.pages;
          }
          if (sd.epitope && result.epitopes[sd.epitope]) {
            result.epitopes[sd.epitope].sites.push(siteName);
            result.epitopes[sd.epitope].totalPages += sd.pages;
          }
          result.totalDepth += sd.pages;
        }
      }
      result.navigable = Object.keys(result.pores).filter(function(p) {
        return result.pores[p].open;
      }).sort(function(a, b) {
        let pa = result.pores[a], pb = result.pores[b];
        if (pb.maxDepth !== pa.maxDepth) return pb.maxDepth - pa.maxDepth;
        if (pb.totalPages !== pa.totalPages) return pb.totalPages - pa.totalPages;
        return pb.feeds.length - pa.feeds.length;
      });
      result.maxPoreDepth = 0;
      for (let pk in result.pores) {
        if (result.pores[pk].maxDepth > result.maxPoreDepth) {
          result.maxPoreDepth = result.pores[pk].maxDepth;
        }
      }
      _lastScan = result;
      return result;
    }
    let DEPTH_NAMES = ["surface", "mid", "deep", "core"];
    function navigate(target, depth) {
      let s = _lastScan || scan();
      let pore = null;
      let poreName = null;
      if (s.pores[target]) {
        poreName = target;
        pore = s.pores[target];
      } else if (s.epitopes[target]) {
        let epFeeds = s.epitopes[target].feeds;
        if (epFeeds.length > 0) {
          let firstFeed = FEED_DEPTH_MAP[epFeeds[0]];
          if (firstFeed) {
            poreName = firstFeed.pore;
            pore = s.pores[poreName];
          }
        }
      }
      if (!pore) return null;
      let d;
      if (depth === "max" || depth === void 0) {
        d = pore.maxDepth;
      } else {
        d = Math.min(depth, pore.maxDepth);
      }
      let feeds = pore.depthLayers[d] || [];
      let depthName = DEPTH_NAMES[d] || "surface";
      let nav = {
        pore: poreName,
        depth: d,
        depthName,
        maxDepth: pore.maxDepth,
        open: pore.open,
        feeds,
        sites: pore.sites,
        totalPages: pore.totalPages,
        chirality: pore.chirality,
        bandwidth: pore.bandwidth,
        // all layers from surface to here
        path: []
      };
      for (let i = 0; i <= d; i++) {
        nav.path.push({
          depth: i,
          name: DEPTH_NAMES[i],
          feeds: pore.depthLayers[i] || [],
          count: (pore.depthLayers[i] || []).length
        });
      }
      if (window._telephone) {
        let vocal = poreName + " pore \xB7 depth " + d + "/" + pore.maxDepth + " \xB7 " + depthName + " \xB7 " + feeds.length + " feeds \xB7 " + pore.totalPages + " pages";
        window._telephone.hop("hud", "bingo", vocal, { silent: false });
      }
      if (window._piBus && typeof window._piBus.pub === "function") {
        window._piBus.pub("pore-navigate", {
          pore: poreName,
          depth: d,
          depthName,
          maxDepth: pore.maxDepth,
          feeds,
          ts: Date.now()
        });
      }
      return nav;
    }
    function navigateDeep() {
      let s = _lastScan || scan();
      if (s.navigable.length === 0) return null;
      let deepest = s.navigable[0];
      return navigate(deepest, "max");
    }
    function navigateAll() {
      let s = _lastScan || scan();
      let all = {};
      for (let pn in s.pores) {
        if (s.pores[pn].open && s.pores[pn].maxDepth > 0) {
          all[pn] = navigate(pn, "max");
        }
      }
      return all;
    }
    function depthMap() {
      let s = _lastScan || scan();
      let map2 = [];
      for (let i = 0; i < s.navigable.length; i++) {
        let pn = s.navigable[i];
        let p = s.pores[pn];
        map2.push({
          pore: pn,
          open: p.open,
          maxDepth: p.maxDepth,
          maxDepthName: DEPTH_NAMES[p.maxDepth] || "surface",
          feeds: p.feeds.length,
          activeLayers: p.depthLayers.filter(function(l) {
            return l.length > 0;
          }).length,
          sites: p.sites,
          totalPages: p.totalPages,
          bandwidth: p.bandwidth,
          chirality: p.chirality
        });
      }
      return map2;
    }
    function switchPore(fromPore) {
      let s = _lastScan || scan();
      let candidates = s.navigable.filter(function(p) {
        return p !== fromPore;
      });
      if (candidates.length === 0) return null;
      return navigate(candidates[0], "max");
    }
    function autoScan() {
      scan();
      if (_lastScan) {
        let deepest = _lastScan.navigable[0] || "none";
        document.body.setAttribute("data-pore-deepest", deepest);
        document.body.setAttribute(
          "data-pore-max-depth",
          _lastScan.maxPoreDepth.toString()
        );
        document.body.setAttribute(
          "data-bag-pages",
          _lastScan.totalDepth.toString()
        );
        document.body.setAttribute(
          "data-pore-count",
          _lastScan.navigable.length.toString()
        );
      }
    }
    window.addEventListener("io-probed", function() {
      autoScan();
    });
    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", function() {
        setTimeout(autoScan, 1200);
      });
    } else {
      setTimeout(autoScan, 1200);
    }
    setInterval(autoScan, Math.round(Math.PI * Math.PI * 1e3));
    window.PoreDepth = {
      scan,
      navigate,
      navigateDeep,
      navigateAll,
      depthMap,
      switchPore,
      feedMap: FEED_DEPTH_MAP,
      siteDepths: SITE_DEPTHS,
      depthNames: DEPTH_NAMES,
      lastScan: function() {
        return _lastScan;
      }
    };
    console.log("[pore-depth] unified IO+pi depth navigator loaded \u2014 " + Object.keys(FEED_DEPTH_MAP).length + " feeds mapped, " + Object.keys(SITE_DEPTHS).length + " sites");
    boot = function() {
    };
  })();
  var api = {
    v: 2,
    rna: true,
    boot: () => boot(),
    stack: STACK_LAW
  };
  register("pore-depth", api);
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", () => boot());
  else boot();
})();
