/* MEITOU protein · emitted from RNA petals/site-pore-bingo.ts · do not hand-edit */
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

  // src/petals/site-pore-bingo.ts
  var boot = () => {
  };
  (function() {
    "use strict";
    let SITE_PORE_MAP = {
      "detroit": { epitope: "investigation", pore: "pointer", pin: "touch" },
      "barry": { epitope: "investigation", pore: "pointer", pin: "touch" },
      "topology": { epitope: "topology", pore: "spatial", pin: "pointer" },
      "mesh": { epitope: "topology", pore: "spatial", pin: "pointer" },
      "hypothesis": { epitope: "philosophy", pore: "symbolic", pin: "touch" },
      "thesis": { epitope: "philosophy", pore: "symbolic", pin: "touch" },
      "git": { epitope: "method", pore: "data", pin: "pointer" },
      "forge": { epitope: "method", pore: "data", pin: "pointer" },
      "lab": { epitope: "method", pore: "data", pin: "pointer" },
      "depot": { epitope: "method", pore: "data", pin: "pointer" },
      "membrane": { epitope: "immune", pore: "persistence", pin: "touch" },
      "identity": { epitope: "immune", pore: "persistence", pin: "touch" },
      "ca": { epitope: "immune", pore: "persistence", pin: "pointer" },
      "sporeprint": { epitope: "science", pore: "visual", pin: "touch" },
      "clutch": { epitope: "science", pore: "visual", pin: "touch" },
      "gorilla": { epitope: "science", pore: "visual", pin: "touch" },
      "signal": { epitope: "signal", pore: "audio", pin: "touch" },
      "notify": { epitope: "signal", pore: "audio", pin: "pointer" },
      "pollination": { epitope: "signal", pore: "audio", pin: "pointer" },
      "pollen": { epitope: "signal", pore: "audio", pin: "pointer" },
      "neutron": { epitope: "physics", pore: "spatial", pin: "pointer" },
      "live": { epitope: "physics", pore: "spatial", pin: "pointer" },
      "primals": { epitope: null, layer: "outer", pore: "visual", pin: "touch" },
      "hud": { epitope: null, layer: "surface", pore: "visual", pin: "pointer" },
      "biomeos": { epitope: null, layer: "surface", pore: "visual", pin: "pointer" },
      "os": { epitope: null, layer: "surface", pore: "visual", pin: "pointer" },
      "water": { epitope: null, layer: "center", pore: "tactile", pin: "touch" }
    };
    let EPITOPE_INDEX = {
      "investigation": 0,
      "topology": 1,
      "philosophy": 2,
      "method": 3,
      "immune": 4,
      "science": 5,
      "signal": 6,
      "physics": 7
    };
    let PORE_CHIRALITY = {
      "visual": "left-right",
      "audio": "near-far",
      "tactile": "cause-effect",
      "pointer": "identity",
      "symbolic": "identity",
      "spatial": "left-right",
      "data": "identity",
      "persistence": "identity"
    };
    function currentSite() {
      let host = location.hostname || "";
      let m = host.match(/^([^.]+)\.primals\.eco$/);
      if (m) return m[1];
      if (host === "primals.eco" || host === "www.primals.eco") return "primals";
      return null;
    }
    function sitePore(id) {
      return SITE_PORE_MAP[id || currentSite()] || null;
    }
    function siteBingoCell(id) {
      let sp = sitePore(id);
      if (!sp || !sp.epitope) return -1;
      let idx = EPITOPE_INDEX[sp.epitope];
      return typeof idx === "number" ? idx : -1;
    }
    function siteLayer(id) {
      let sp = sitePore(id);
      if (!sp) return "outer";
      return sp.layer || "outer";
    }
    function transitTouch(id, opts) {
      opts = opts || {};
      id = id || currentSite();
      let sp = sitePore(id);
      if (!sp) return null;
      let cell = siteBingoCell(id);
      let chirality = PORE_CHIRALITY[sp.pore] || "identity";
      let layer = siteLayer(id);
      let vocal = id + " \xB7 " + (sp.epitope || layer) + " \xB7 " + sp.pore + " pore" + (chirality !== "identity" ? " \xB7 " + chirality : "") + (cell >= 0 ? " \xB7 cell[" + cell + "]" : "");
      if (window._telephone) {
        let origin = layer === "center" ? "bingo" : layer === "surface" ? "hud" : "user";
        window._telephone.hop(origin, "bingo", vocal, { silent: opts.silent });
        if (!opts.silent) window._telephone.vocal();
      }
      if (cell >= 0 && window._piBus) {
        window._piBus.pub("site-touch", {
          site: id,
          epitope: sp.epitope,
          cell,
          pore: sp.pore,
          chirality,
          pin: sp.pin,
          ts: Date.now()
        });
      }
      return {
        site: id,
        epitope: sp.epitope,
        pore: sp.pore,
        chirality,
        pin: sp.pin,
        cell,
        layer,
        vocal
      };
    }
    function autoTransit() {
      let site = currentSite();
      if (!site) return;
      setTimeout(function() {
        transitTouch(site, { silent: false });
      }, 800);
    }
    function setBodyAttrs() {
      let site = currentSite();
      if (!site) return;
      let sp = sitePore(site);
      if (!sp) return;
      document.body.setAttribute("data-membrane-site", site);
      document.body.setAttribute("data-membrane-layer", siteLayer(site));
      document.body.setAttribute("data-membrane-pore", sp.pore);
      if (sp.epitope) document.body.setAttribute("data-membrane-epitope", sp.epitope);
      document.body.setAttribute("data-membrane-pin", sp.pin);
    }
    window.SitePore = {
      map: SITE_PORE_MAP,
      epitopeIndex: EPITOPE_INDEX,
      chirality: PORE_CHIRALITY,
      current: currentSite,
      lookup: sitePore,
      cell: siteBingoCell,
      layer: siteLayer,
      transit: transitTouch,
      byEpitope: function(ep) {
        let o = [];
        Object.keys(SITE_PORE_MAP).forEach(function(k) {
          if (SITE_PORE_MAP[k].epitope === ep) o.push(k);
        });
        return o;
      },
      byPore: function(p) {
        let o = [];
        Object.keys(SITE_PORE_MAP).forEach(function(k) {
          if (SITE_PORE_MAP[k].pore === p) o.push(k);
        });
        return o;
      },
      byLayer: function(l) {
        let o = [];
        Object.keys(SITE_PORE_MAP).forEach(function(k) {
          if ((SITE_PORE_MAP[k].layer || "outer") === l) o.push(k);
        });
        return o;
      },
      summary: function() {
        let site = currentSite(), sp = sitePore(site);
        return {
          site,
          layer: siteLayer(site),
          epitope: sp && sp.epitope,
          pore: sp && sp.pore,
          chirality: sp ? PORE_CHIRALITY[sp.pore] : null,
          pin: sp && sp.pin,
          cell: siteBingoCell(site),
          sites: Object.keys(SITE_PORE_MAP).length,
          epitopes: Object.keys(EPITOPE_INDEX).length
        };
      }
    };
    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", function() {
        setBodyAttrs();
        autoTransit();
      });
    } else {
      setBodyAttrs();
      autoTransit();
    }
    boot = function() {
    };
  })();
  var api = {
    v: 2,
    rna: true,
    boot: () => boot(),
    stack: STACK_LAW
  };
  register("site-pore-bingo", api);
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", () => boot());
  else boot();
})();
