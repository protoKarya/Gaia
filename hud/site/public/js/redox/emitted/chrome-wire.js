/* chrome-wire — HEAD totality · link unify/dedup · v6 · aspect triad on ALL sites
 * RNA: static/rustscript/src/petals/chrome-wire.ts · MEITOU protein — prefer petal edits */
"use strict";
(() => {
  const ORGANISM = "o.69.0.96.O";
  const HOME = "GAIA@HOME";
  document.documentElement.dataset.organism = ORGANISM;
  document.documentElement.dataset.gaiaHome = HOME;
  document.documentElement.dataset.mesh = "wan";
  document.documentElement.dataset.meshLaw =
    "CROWN:github.io|HEAD:hud+footprint+numinous|BODY:nestgate|LAND:primals|primal";
  document.documentElement.dataset.headTotality = "hud|footprint|numinous";
  if (document.body) {
    document.body.dataset.organism = ORGANISM;
    document.body.dataset.mesh = "wan";
    document.body.dataset.headTotality = "hud|footprint|numinous";
  }

  // Stabilize L·Gaia·R aspect on every face that drinks chrome-wire
  (function ensureAspectStabilize() {
    if (window.GaiaAspectStabilize) return;
    if (document.querySelector('script[src*="aspect-stabilize.js"]')) return;
    const s = document.createElement("script");
    s.src = "/static/js/redox/emitted/aspect-stabilize.js?v=1";
    s.async = false;
    s.dataset.aspectStabilize = "1";
    (document.head || document.documentElement).appendChild(s);
  })();
  // π budget — chrome ≤ 1/π so mobile FootPrint globe stays touchable
  (function ensurePiBudget() {
    if (window.GaiaPiBudget) return;
    if (document.querySelector('script[src*="pi-budget.js"]')) return;
    const s = document.createElement("script");
    const abs = /footprint\./i.test(location.hostname || "")
      ? "https://hud.primals.eco/static/js/redox/emitted/pi-budget.js?v=3"
      : "/static/js/redox/emitted/pi-budget.js?v=3";
    s.src = abs;
    s.async = false;
    s.dataset.piBudget = "1";
    (document.head || document.documentElement).appendChild(s);
  })();

  const MAP = {
    gut: "https://nestgate.io/?from=hud-trefoil",
    brain: "https://hud.primals.eco/senses#watering",
    body: "https://nestgate.io/atlas?from=hud-trefoil",
    nest: "https://nestgate.io/?from=hud-trefoil",
    play: "https://nestgate.io/play?from=hud-trefoil",
    rooms: "https://nestgate.io/play?from=hud-trefoil",
    numinous: "https://nestgate.io/play?room=times-tables",
    cans: "https://nestgate.io/play?from=cans-peer",
    footprint: "https://footprint.primals.eco/",
    foot: "https://footprint.primals.eco/",
    gis: "https://footprint.primals.eco/",
    head: "https://hud.primals.eco/senses",
    crown: "https://protokarya.github.io/sporePrint/",
    mask: "https://protokarya.github.io/sporePrint/",
    desk: "https://primals.eco/",
    land: "https://primals.eco/",
    water: "https://water.primals.eco/",
    kevin: "https://kevin.primals.eco/",
    detroit: "https://detroit.primals.eco/",
    tuebor: "https://tuebor.primals.eco/",
    dissolve: "https://hud.primals.eco/",
    fold: "https://hud.primals.eco/senses#klein-fold",
    mesh: "https://hud.primals.eco/senses#mesh",
    membrane: "https://hud.primals.eco/senses#membrane",
    paintings: "https://hud.primals.eco/paintings",
    gaia: "https://gaia.primals.eco/",
    rss: "https://nestgate.io/rss",
    up: "https://primal.eco/",
    zenith: "https://primal.eco/",
    webb: "https://hud.primals.eco/webb"
  };

  const ALIAS = {
    "https://footprint.primal.eco/": MAP.footprint,
    "https://footprint.primal.eco": MAP.footprint,
    "https://primals.eco/footprint": MAP.footprint,
    "https://primals.eco/footprint/": MAP.footprint,
    "https://www.nestgate.io/": "https://nestgate.io/",
    "https://www.nestgate.io/play": "https://nestgate.io/play",
    "https://www.hud.primals.eco/senses": MAP.head,
    "https://hud.home.primals.eco/senses": MAP.head,
    "https://www.primals.eco/": MAP.land,
    "http://nestgate.io/": "https://nestgate.io/",
    "http://hud.primals.eco/senses": MAP.head,
    "https://protokarya.github.io/thesis/": "https://protokarya.github.io/sporePrint/thesis/",
    "https://protokarya.github.io/science/": "https://protokarya.github.io/sporePrint/science/",
    "https://protokarya.github.io/springs/": "https://protokarya.github.io/sporePrint/springs/",
    "https://protokarya.github.io/springs": "https://protokarya.github.io/sporePrint/springs/",
    "https://protokarya.github.io/primals/": "https://protokarya.github.io/sporePrint/primals/",
    "https://protokarya.github.io/primals": "https://protokarya.github.io/sporePrint/primals/",
    "https://protokarya.github.io/guidestone/": "https://protokarya.github.io/sporePrint/guidestone/",
    "https://protokarya.github.io/certification/manifest.json": "https://protokarya.github.io/sporePrint/certification/manifest.json",
    "https://primals.eco/senses": MAP.head,
    "https://primals.eco/senses#mesh": MAP.mesh,
    "https://primals.eco/senses#membrane": MAP.membrane,
    "https://primals.eco/hire": "https://kevin.primals.eco/hire",
    "https://primals.eco/hud": MAP.dissolve,
    "https://primals.eco/gis": MAP.footprint
  };

  function pick(k) {
    return MAP[k] || null;
  }

  function rewriteAlias(href) {
    if (ALIAS[href]) return ALIAS[href];
    const noHash = href.split("#")[0] || href;
    if (ALIAS[noHash]) {
      const hash = href.includes("#") ? "#" + href.split("#").slice(1).join("#") : "";
      if (noHash.includes("hud.home.primals.eco/senses") || noHash.includes("primals.eco/senses")) {
        return MAP.head + hash;
      }
      return ALIAS[noHash] + hash;
    }
    const m = noHash.match(/^https:\/\/protokarya\.github\.io\/(springs|science|thesis|primals|guidestone|certification)(\/.*)?$/i);
    if (m) {
      const hash = href.includes("#") ? "#" + href.split("#").slice(1).join("#") : "";
      return "https://protokarya.github.io/sporePrint/" + m[1] + (m[2] || "/") + hash;
    }
    return href;
  }

  function scrubDest(u) {
    const low = u.toLowerCase();
    if (low.includes("footprint") || low.includes("8096") || low.includes("orrery")) return MAP.footprint;
    if (low.includes("nestgate") || low.includes("play")) return MAP.nest;
    if (low.includes("water") || low.includes("tideglass")) return MAP.water;
    if (low.includes("kevin")) return MAP.kevin;
    if (low.includes("detroit")) return MAP.detroit;
    if (low.includes("tuebor")) return MAP.tuebor;
    if (low.includes("hud") || low.includes("senses") || low.includes("dissolve") || low.includes("tissue"))
      return MAP.head;
    return MAP.land;
  }

  function strandOf(a) {
    const s = (a.getAttribute("data-strand") || "").toLowerCase();
    if (s) return s;
    const dive = (a.getAttribute("data-tf-dive") || "").toLowerCase();
    const href = (a.getAttribute("href") || "").toLowerCase();
    const txt = (a.textContent || "").trim().toLowerCase();
    if (dive === "up" || txt.includes("desk")) return "desk";
    if (txt === "nest" || href.includes("nestgate.io/?")) return "nest";
    if (txt === "play" || txt === "rooms" || href.includes("/play") || href.includes("numinous")) return "play";
    if (txt === "crown" || txt === "mask" || href.includes("github.io")) return "crown";
    if (txt === "footprint" || txt === "foot" || txt === "gis" || href.includes("footprint")) return "footprint";
    if (txt === "head" || href.includes("head-totality")) return "head";
    if (txt === "webb" || href.includes("/webb")) return "webb";
    if (txt === "cans") return "cans";
    if (txt === "gut") return "gut";
    if (txt === "brain" || href.includes("/reedit")) return "brain";
    if (txt === "body" || href.includes("/atlas")) return "body";
    if (txt === "water") return "water";
    if (txt === "kevin") return "kevin";
    if (txt === "detroit") return "detroit";
    if (txt === "tuebor") return "tuebor";
    if (txt === "mesh" || href.includes("#mesh")) return "mesh";
    if (txt === "membrane" || href.includes("#membrane")) return "membrane";
    if (txt === "365" || href.includes("paintings")) return "paintings";
    if (txt === "rss" || href.endsWith("/rss")) return "rss";
    if (href.includes("hud.primals.eco") && !href.includes("paintings")) return "dissolve";
    if (
      txt.includes("land") ||
      (href.includes("primals.eco/") &&
        !href.includes("water.") &&
        !href.includes("kevin.") &&
        !href.includes("detroit.") &&
        !href.includes("footprint"))
    )
      return "land";
    if (href.includes("klein-fold") || txt.includes("fold")) return "fold";
    if (href.includes("gaia.primals")) return "gaia";
    if (href.includes("primal.eco") || txt.includes("zenith") || txt === "up") return "up";
    return null;
  }

  function wire() {
    document.querySelectorAll("a[href]").forEach((a) => {
      const cur0 = a.getAttribute("href") || "";
      const aliased = rewriteAlias(cur0);
      if (aliased !== cur0) {
        a.setAttribute("href", aliased);
        a.dataset.chromeUnify = "alias";
        a.dataset.mesh = "wan";
      }
      const cur = a.getAttribute("href") || "";
      if (
        a.hasAttribute("data-chrome-preserve") ||
        a.dataset.room ||
        /\/play\?room=/i.test(cur) ||
        a.closest("#numinous-room-grid, #numinous-room-nav, #numinous-room-tools, #numinous-play, #numinous-room-stage, #numinous-live-io")
      ) {
        return;
      }
      const key = strandOf(a);
      const dest = key && pick(key);
      if (!dest) return;
      if (
        a.closest(".sn-links, .sn-left, .sn-right, .sn-bottom, #hud-ide-chrome, .gaia-nav, .sn-triptych") ||
        a.hasAttribute("data-strand") ||
        a.hasAttribute("data-tf-dive") ||
        /\/as\/|127\.0\.0\.1|localhost|hud\.gaia|192\.168\.|170\.64\.|:8795|:8095|:8096|:8097/.test(cur)
      ) {
        if (cur !== dest) {
          a.setAttribute("href", dest);
          a.dataset.chromeWire = key;
          a.dataset.mesh = "wan";
        }
      }
    });

    document
      .querySelectorAll(
        "a[href*='/as/'], a[href*='127.0.0.1'], a[href*='localhost'], a[href*='hud.gaia'], a[href*='192.168.'], a[href*='170.64.'], a[href*=':8795'], a[href*=':8095'], a[href*=':8096'], a[href*=':8097']"
      )
      .forEach((a) => {
        const u = a.getAttribute("href") || "";
        a.setAttribute("href", scrubDest(u));
        a.dataset.mesh = "wan";
        a.dataset.chromeUnify = "scrub";
      });

    if (/nestgate\.io$/i.test(location.hostname)) {
      let up = document.getElementById("chrome-wire-up");
      if (!up) {
        up = document.createElement("a");
        up.id = "chrome-wire-up";
        up.className = "grx-vbtn active";
        up.style.cssText =
          "position:fixed;right:12px;bottom:56px;z-index:99990;padding:6px 10px;border-radius:999px;background:#071018;border:1px solid #58a6ff;color:#93c5fd;font:11px ui-monospace,monospace;text-decoration:none";
        up.textContent = "↑ primals.eco";
        up.href = MAP.land;
        up.dataset.organism = ORGANISM;
        document.body.appendChild(up);
      }
    }
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", wire);
  else wire();
  window.GaiaChromeWire = {
    wire,
    map: MAP,
    alias: ALIAS,
    rewriteAlias,
    scrubDest,
    organism: ORGANISM,
    home: HOME,
    mesh: "wan",
    mouths: ["primals.eco", "primal.eco", "nestgate.io"],
    v: 6,
    aspect: "L:9:16|Gaia:1:1|R:16:9"
  };
})();
