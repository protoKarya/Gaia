/**
 * chrome-wire — HEAD totality atop nestgate · crown=github.io (RNA).
 * Protein: emitted/chrome-wire.js
 * Law: CROWN=github.io · HEAD=hud+footprint+numinous · BODY=nestgate
 */
import { register } from "../amalgam-bus";
import { STACK_LAW } from "../types/common";

const ORGANISM = "o.69.0.96.O";
const HOME = "GAIA@HOME";
const MESH_LAW =
  "CROWN:github.io|HEAD:hud+footprint+numinous|BODY:nestgate|LAND:primals|primal";
const HEAD_TOTALITY = "hud|footprint|numinous";

const MAP: Record<string, string> = {
  gut: "https://nestgate.io/?from=hud-trefoil",
  brain: "https://hud.primals.eco/senses?sovereign=1#desks",
  body: "https://nestgate.io/atlas?from=hud-trefoil",
  nest: "https://nestgate.io/?from=hud-trefoil",
  play: "https://nestgate.io/play?from=hud-trefoil",
  rooms: "https://nestgate.io/play?from=hud-trefoil",
  numinous: "https://nestgate.io/play?room=times-tables",
  cans: "https://nestgate.io/play?from=cans-peer",
  // World Earth GIS = OTHER organ · HUD gis = SELF FootPrint
  footprint: "https://footprint.primals.eco/",
  foot: "https://footprint.primals.eco/",
  "world-gis": "https://footprint.primals.eco/",
  earth: "https://footprint.primals.eco/",
  gis: "/senses#self-fp",
  "self-fp": "/senses#self-fp",
  "self-footprint": "/senses#self-fp",
  head: "https://hud.primals.eco/senses",
  crown: "https://protokarya.github.io/sporePrint/",
  mask: "https://protokarya.github.io/sporePrint/",
  desk: "https://primals.eco/",
  land: "https://primals.eco/",
  water: "https://water.primals.eco/",
  kevin: "https://kevin.primals.eco/",
  detroit: "https://detroit.primals.eco/",
  tuebor: "https://tuebor.primals.eco/",
  clutch: "https://detroit.primals.eco/#investigation-graph",
  dissolve: "https://hud.primals.eco/",
  fold: "https://hud.primals.eco/senses#klein-fold",
  mesh: "https://hud.primals.eco/senses#mesh",
  membrane: "https://hud.primals.eco/senses#membrane",
  paintings: "https://hud.primals.eco/paintings",
  gaia: "https://gaia.primals.eco/",
  rss: "https://nestgate.io/rss",
  up: "https://primal.eco/",
  zenith: "https://primal.eco/",
  webb: "https://hud.primals.eco/webb",
  // Taxus Site Tree · browsable mesh index (not more chips)
  site: "/static/site/index.html",
  "site-tree": "/static/site/index.html",
  sitemap: "/static/site/sitemap.xml",
  inventory: "/data/gut/site-tree-inventory.json",
};

/** One-home alias collapse (from link-walk unify). */
const ALIAS: Record<string, string> = {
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
  "https://protokarya.github.io/primals/": "https://protokarya.github.io/sporePrint/primals/",
  "https://protokarya.github.io/guidestone/": "https://protokarya.github.io/sporePrint/guidestone/",
  "https://protokarya.github.io/certification/manifest.json": "https://protokarya.github.io/sporePrint/certification/manifest.json",
  "https://primals.eco/senses": MAP.head,
  "https://primals.eco/senses#mesh": MAP.mesh,
  "https://primals.eco/senses#membrane": MAP.membrane,
  "https://primals.eco/hire": "https://kevin.primals.eco/hire",
  "https://primals.eco/resume": "https://kevin.primals.eco/resume",
  "https://primals.eco/cv": "https://kevin.primals.eco/hire",
  "https://primals.eco/hud": MAP.dissolve,
  "https://primals.eco/gis": "https://gis.primals.eco/",
  "https://primals.eco/stories": "https://hud.primals.eco/stories",
  "https://primals.eco/api": "https://hud.primals.eco/api",
  "https://primals.eco/lee": "https://primals.eco/ltee",
  "https://primals.eco/static/anderson.html": "https://primals.eco/anderson-lab",
  "https://primals.eco/static/ltee.html": "https://primals.eco/ltee",
  "https://primals.eco/static/resume.html": "https://kevin.primals.eco/resume",
  "https://academy.primals.eco/": "https://hud.primals.eco/academy",
  "https://academy.primals.eco": "https://hud.primals.eco/academy",
  "https://fossil.primals.eco/": "https://hud.primals.eco/fossil",
  "https://fossil.primals.eco": "https://hud.primals.eco/fossil",
  "https://game.primals.eco/": "https://primals.eco/games",
  "https://game.primals.eco": "https://primals.eco/games",
  "https://sporeprint.primals.eco/thesis/": "https://thesis.primals.eco/",
  "https://sporeprint.primals.eco/thesis": "https://thesis.primals.eco/",
  "https://pulse.primals.eco/": "https://primals.eco/pulse",
  "https://api.primals.eco/": "https://hud.primals.eco/api",
};

function pick(k: string): string | null {
  return MAP[k] || null;
}

function strandOf(a: HTMLAnchorElement): string | null {
  const s = (a.getAttribute("data-strand") || "").toLowerCase();
  if (s) return s;
  const dive = (a.getAttribute("data-tf-dive") || "").toLowerCase();
  const href = (a.getAttribute("href") || "").toLowerCase();
  const txt = (a.textContent || "").trim().toLowerCase();
  if (dive === "up" || txt.includes("desk")) return "desk";
  if (txt === "nest" || href.includes("nestgate.io/?")) return "nest";
  if (txt === "play" || txt === "rooms" || href.includes("/play") || href.includes("numinous"))
    return "play";
  if (txt === "crown" || txt === "mask" || href.includes("github.io")) return "crown";
  if (txt === "footprint" || txt === "foot" || txt === "gis" || href.includes("footprint"))
    return "footprint";
  if (txt === "head" || href.includes("head-totality")) return "head";
  if (txt === "cans") return "cans";
  if (txt === "gut") return "gut";
  if (txt === "brain" || href.includes("/reedit")) return "brain";
  if (txt === "body" || href.includes("/atlas")) return "body";
  if (txt === "water") return "water";
  if (txt === "kevin") return "kevin";
  if (txt === "detroit") return "detroit";
  if (txt === "tuebor") return "tuebor";
  if (txt === "clutch" || txt.includes("clutch explorer")) return "clutch";
  if (txt === "mesh" || href.includes("#mesh")) return "mesh";
  if (txt === "membrane" || href.includes("#membrane")) return "membrane";
  if (txt === "365" || href.includes("paintings")) return "paintings";
  if (txt === "rss" || href.endsWith("/rss")) return "rss";
  if (txt === "site" || txt === "site tree" || href.includes("/static/site")) return "site";
  if (href.includes("hud.primals.eco") && !href.includes("paintings") && !href.includes("/static/site"))
    return "dissolve";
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

function emitSrc(stem: string, v = "1"): string {
  const host = typeof location !== "undefined" ? location.hostname || "" : "";
  if (/footprint\./i.test(host)) {
    return `https://hud.primals.eco/static/js/redox/emitted/${stem}.js?v=${v}`;
  }
  return `/static/js/redox/emitted/${stem}.js?v=${v}`;
}

function ensureScript(stem: string, flag: string, globalName?: string): void {
  if (typeof window === "undefined") return;
  if (globalName && (window as unknown as Record<string, unknown>)[globalName]) return;
  if (document.querySelector(`script[src*="${stem}.js"]`)) return;
  const s = document.createElement("script");
  s.src = emitSrc(stem);
  s.async = false;
  s.dataset[flag] = "1";
  (document.head || document.documentElement).appendChild(s);
}

function ensureAspectStabilize(): void {
  ensureScript("aspect-stabilize", "aspectStabilize", "GaiaAspectStabilize");
}

/** Bag of holding — static bingoCube QR id on EVERY page/room */
function ensureBingoBag(): void {
  ensureScript("bingo-bag", "bingoBag", "GaiaBingoBag");
}

/** Object membranes — EVERY object pushes neighbor cell membranes · cellMembrane=golgiBody */
function ensureObjectMembrane(): void {
  ensureScript("object-membrane", "objectMembrane", "GaiaObjectMembrane");
  ensureScript("hud-layered-view", "hudLayeredView", "GaiaHudView");
  ensureScript("site-index", "siteIndex", "GaiaSiteIndex");
  ensureScript("hud-controls", "hudControls", "GaiaHudControls");
  ensureScript("mendeleev-keyboard", "mendeleevKeyboard", "GaiaMendeleevKeyboard");
}

/** Redox ALL old HUD/pages → flyBrain · compound eye · GAIA atomic · bingoCube */
function ensureFlyOrganismChrome(): void {
  ensureScript("fly-organism-chrome", "flyOrganismChrome", "GaiaFlyOrganismChrome");
  ensureScript("animat-bridge", "animatBridge", "GaiaAnimatBridge");
  ensureScript("petal-tongue-hud", "petalTongueHud", "GaiaPetalTongueHud");
}

/** π BODY organism viz — shared localhost collapse · R eye TRANS */
function ensurePiBody(): void {
  ensureScript("pi-budget", "piBudget", "GaiaPiBudget");
  ensureScript("organism-pi-body", "organismPiBody", "GaiaPiBody");
  ensureScript("pi-senses", "piSenses", "GaiaPiSenses");
}

function isExperimentFace(): boolean {
  const root = document.documentElement;
  const body = document.body;
  if (root.dataset.embed === "1" || body?.dataset.embed === "1") return true;
  if (root.dataset.organ === "play" || body?.dataset.organ === "play") return true;
  if (root.dataset.experimentRail === "1" || body?.dataset.experimentRail === "1") return true;
  if (body?.dataset.experimentLab) return true;
  const p = (location.pathname || "/").toLowerCase();
  if (p === "/play" || p.startsWith("/play/") || p === "/gps" || p === "/experiments") return true;
  return false;
}

function stampRoot(): void {
  const root = document.documentElement;
  root.dataset.organism = ORGANISM;
  root.dataset.gaiaHome = HOME;
  root.dataset.mesh = "wan";
  root.dataset.meshLaw = MESH_LAW;
  root.dataset.headTotality = HEAD_TOTALITY;
  root.dataset.stackLaw = String(STACK_LAW);
  root.dataset.golgi = "cellMembrane";
  root.dataset.fly = "1";
  root.dataset.flyLaw =
    "Gaia=flyBrain|HUD=compound-eye|nestgate=BODY|bingoCube=gaze|atomic=o.69.0.96.O";
  if (document.body) {
    document.body.dataset.organism = ORGANISM;
    document.body.dataset.mesh = "wan";
    document.body.dataset.headTotality = HEAD_TOTALITY;
    document.body.dataset.golgi = "cellMembrane";
    document.body.dataset.fly = "1";
  }
  ensureAspectStabilize();
  ensureBingoBag();
  // Wave L P3 — unified task entry on every face (consume discovery; no new doors)
  ensureScript("hud-command-palette", "cmdPalette", "GaiaCommandPalette");
  // PLAY / tideGlass / embed — keep room/docs face; do not overlay HUD π BODY chrome
  if (isExperimentFace()) return;
  ensureObjectMembrane();
  ensureFlyOrganismChrome();
  ensurePiBody();
}

function rewriteAlias(href: string): string {
  if (ALIAS[href]) return ALIAS[href];
  const noHash = href.split("#")[0] || href;
  const hash = href.includes("#") ? "#" + href.split("#").slice(1).join("#") : "";
  if (ALIAS[noHash]) {
    // senses hashes stay on HUD home
    if (noHash.includes("hud.home.primals.eco/senses") || noHash.includes("primals.eco/senses")) {
      return MAP.head + hash;
    }
    return ALIAS[noHash] + hash;
  }
  // Relative doors on mouths whose /senses and /resume hang. HUD keeps its own /senses.
  const host = location.hostname;
  const land = host === "primals.eco" || host === "www.primals.eco" || (host.endsWith(".primals.eco") && host !== "hud.primals.eco" && !host.endsWith(".hud.primals.eco"));
  if (land) {
    const rel: Record<string, string> = {
      "/resume": "https://kevin.primals.eco/resume",
      "/hire": "https://kevin.primals.eco/hire",
      "/cv": "https://kevin.primals.eco/hire",
      "/static/resume.html": "https://kevin.primals.eco/resume",
      "/static/anderson.html": "https://primals.eco/anderson-lab",
      "/static/ltee.html": "https://primals.eco/ltee",
      "/hud": "https://hud.primals.eco/",
      "/senses": "https://hud.primals.eco/senses",
      "/gis": "https://gis.primals.eco/",
      "/stories": "https://hud.primals.eco/stories",
      "/api": "https://hud.primals.eco/api",
      "/lee": "https://primals.eco/ltee",
    };
    if (rel[noHash]) return rel[noHash] + hash;
    if (noHash === "/sporeprint" || noHash.startsWith("/sporeprint/")) {
      const rest = noHash.slice("/sporeprint".length) || "/";
      if (rest === "/thesis" || rest === "/thesis/") return "https://thesis.primals.eco/" + hash;
      return "https://sporeprint.primals.eco" + rest + hash;
    }
  }
  // Bare protokarya.github.io/{section}/… → /sporePrint/{section}/… (project Pages base)
  const m = noHash.match(
    /^https:\/\/protokarya\.github\.io\/(springs|science|thesis|primals|guidestone|certification)(\/.*)?$/i,
  );
  if (m) {
    const hash = href.includes("#") ? "#" + href.split("#").slice(1).join("#") : "";
    return `https://protokarya.github.io/sporePrint/${m[1]}${m[2] || "/"}${hash}`;
  }
  return href;
}

function scrubDest(u: string): string {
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

const SHIELD_HOST = /^(detroit|publicrecord|record|clutch|tuebor|gorilla|lansing|barry)\./i;

function knitShield(): void {
  const host = (location.hostname || "").toLowerCase();
  if (!SHIELD_HOST.test(host)) return;
  if (document.getElementById("tuebor-shield")) return;
  const bar = document.createElement("div");
  bar.id = "tuebor-shield";
  bar.setAttribute("data-layer", "peptidoglycan");
  bar.style.cssText =
    "position:sticky;top:0;z-index:80;display:flex;flex-wrap:wrap;gap:8px;align-items:center;padding:6px 12px;border-bottom:2px solid #c4a574;background:linear-gradient(90deg,#1a1408ee,#0b1220ee);color:#fde68a;font:11px/1.35 ui-monospace,monospace";
  bar.innerHTML =
    "<b>TUEBOR · peptidoglycan shield</b>" +
    "<span style='color:#e6d7c3'>around Defend Detroit · publicRecord · gorilla · barry · lansing · clutch explorer</span>" +
    "<a href='https://tuebor.primals.eco/' style='color:#f6bb46;margin-left:auto'>tuebor ↗</a>" +
    "<a href='https://detroit.primals.eco/#investigation-graph' style='color:#86efac'>explore detroit graph</a>";
  document.body.insertBefore(bar, document.body.firstChild);
  document.documentElement.style.boxShadow = "inset 0 0 0 3px #c4a57488";
}

function ensurePageClutch(): void {
  const host = (location.hostname || "").toLowerCase();
  if (host.startsWith("clutch.") || host.startsWith("detroit.") || host.startsWith("publicrecord.") || host.startsWith("record.") || host.startsWith("tuebor.")) return;
  const live = (window as unknown as { GaiaPageClutch?: { v?: number; boot?: () => void } }).GaiaPageClutch;
  if (live && (live.v || 0) >= 1) {
    live.boot?.();
    return;
  }
  if (document.querySelector("script[data-page-clutch='1']") || document.querySelector("script[src*='page-clutch.js']")) return;
  const s = document.createElement("script");
  s.src = "/static/js/redox/emitted/page-clutch.js?v=1";
  s.dataset.pageClutch = "1";
  s.defer = true;
  document.head.appendChild(s);
}

function ensureClutchExplorer(): void {
  const host = (location.hostname || "").toLowerCase();
  if (!(host.startsWith("clutch.") || host.startsWith("detroit.") || host.startsWith("publicrecord."))) return;
  const live = (window as unknown as { GaiaClutchGraph?: { v?: number; boot?: () => void } }).GaiaClutchGraph;
  if (live && (live.v || 0) >= 104) {
    live.boot?.();
    return;
  }
  if (document.querySelector("script[data-clutch-knit='104']") || document.querySelector("script[src*='clutch-graph.js']")) return;
  const s = document.createElement("script");
  s.src = "/static/js/redox/emitted/clutch-graph.js?v=104";
  s.dataset.clutchKnit = "104";
  s.defer = true;
  document.head.appendChild(s);
}

export function wire(): void {
  stampRoot();
  knitShield();
  ensureClutchExplorer();
  ensurePageClutch();
  document.querySelectorAll<HTMLAnchorElement>("a[href]").forEach((a) => {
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
      a.closest(
        "#numinous-room-grid, #numinous-room-nav, #numinous-room-tools, #numinous-play, #numinous-room-stage, #numinous-live-io"
      )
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
    .querySelectorAll<HTMLAnchorElement>(
      "a[href*='/as/'], a[href*='127.0.0.1'], a[href*='localhost'], a[href*='hud.gaia'], a[href*='192.168.'], a[href*='170.64.'], a[href*=':8795'], a[href*=':8095'], a[href*=':8096'], a[href*=':8097']"
    )
    .forEach((a) => {
      const u = a.getAttribute("href") || "";
      a.setAttribute("href", scrubDest(u));
      a.dataset.mesh = "wan";
      a.dataset.chromeUnify = "scrub";
    });

  if (/nestgate\.io$/i.test(location.hostname)) {
    let up = document.getElementById("chrome-wire-up") as HTMLAnchorElement | null;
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
  placeRightFoot();
  const desk = location.hostname === "127.0.0.1" || location.hostname === "localhost";
  const leftHref = desk ? (location.port === "8097" ? "/left-foot/" : "http://127.0.0.1:8097/left-foot/") : "/right-foot/";
  const rightHref = desk ? (location.port === "8097" ? "/footprint/?view=globe" : "http://127.0.0.1:8097/footprint/?view=globe") : "https://footprint.primals.eco/footprint/?view=globe";
  document.querySelectorAll<HTMLAnchorElement>("a[href='/right-foot/'], a[href$='/right-foot/'], a[href='/left-foot/'], a[href$='/left-foot/']").forEach((a) => {
    const label = (a.textContent || "").trim();
    if (label === "Right Foot" || label === "Left foot" || label === "inner root") {
      a.href = leftHref;
      a.textContent = "Left foot";
      a.title = "left foot · corpus GIS";
    }
  });
  document.querySelectorAll<HTMLAnchorElement>("a[title='OTHER organ · Earth globe'], a[href='https://footprint.primals.eco/']").forEach((a) => {
    if (desk) a.href = rightHref;
    if ((a.textContent || "").indexOf("World Earth") >= 0) a.textContent = "Right foot";
    a.title = "right foot · globe GIS";
  });
}

function placeRightFoot(): void {
  const hud = location.hostname === "hud.primals.eco" && /^\/(senses?\/?)?$/.test(location.pathname);
  const body = location.hostname === "nestgate.io" && location.pathname === "/";
  const q = new URLSearchParams(location.search);
  if ((!hud && !body) || window.top !== window || q.get("embed") === "1" ||
      document.getElementById("gaia-eye-foot")) return;

  const bar = document.createElement("nav");
  bar.id = "gaia-eye-foot";
  bar.setAttribute("aria-label", "Left eye, inner root, and outer root");
  bar.style.cssText = "position:fixed;z-index:2147483645;left:50%;bottom:calc(16px + env(safe-area-inset-bottom));transform:translateX(-50%);display:flex;gap:8px;align-items:center";
  const pill = "display:inline-flex;align-items:center;justify-content:center;padding:0 16px;min-height:44px;border-radius:24px;border:1px solid #88ddbd;background:#0d302e;color:#d8fff0;font:600 14px system-ui;text-decoration:none;box-shadow:0 3px 18px #001b1b55";

  const launch = document.createElement(hud ? "button" : "a") as HTMLButtonElement & HTMLAnchorElement;
  launch.id = "right-foot-hud";
  launch.dataset.chromePreserve = "1";
  launch.style.cssText = pill;
  if (hud) {
    const eye = document.createElement("a");
    eye.id = "gaia-left-eye";
    eye.href = "/senses#eye";
    eye.textContent = "Left eye";
    eye.style.cssText = pill;
    if (location.pathname.startsWith("/senses")) eye.setAttribute("aria-current", "page");
    const foot = document.createElement("a");
    foot.href = (location.hostname === "127.0.0.1" || location.hostname === "localhost") ? "/left-foot/" : "/right-foot/";
    foot.textContent = "Left foot";
    foot.style.cssText = pill;
    if (location.pathname === "/right-foot" || location.pathname.startsWith("/right-foot/")) foot.setAttribute("aria-current", "page");
    const outer = document.createElement("a");
    outer.href = (location.hostname === "127.0.0.1" || location.hostname === "localhost") ? "http://127.0.0.1:8097/footprint/?view=globe" : "https://footprint.primals.eco/footprint/?view=globe";
    outer.textContent = "Right foot";
    outer.style.cssText = pill;
    launch.textContent = "Read";
    launch.setAttribute("type", "button");
    launch.setAttribute("aria-haspopup", "dialog");
    bar.append(eye, foot, outer, launch);
  } else {
    const inner = document.createElement("a");
    inner.href = "https://hud.primals.eco/right-foot/";
    inner.textContent = "Left foot";
    inner.style.cssText = pill;
    launch.textContent = "corpus";
    launch.href = "https://nestgate.io/?read=1";
    launch.setAttribute("aria-haspopup", "dialog");
    const outer = document.createElement("a");
    outer.href = "https://footprint.primals.eco/footprint/?view=globe";
    outer.textContent = "outer root";
    outer.style.cssText = pill;
    bar.append(inner, launch, outer);
  }
  document.body.appendChild(bar);

  let loading = false;
  function openReader() {
    const reader = document.getElementById("gaia-corpus");
    if (reader) { reader.dispatchEvent(new Event("gaia-read")); return; }
    if (loading) return;
    loading = true;
    const script = document.createElement("script");
    script.src = "/static/js/redox/emitted/corpus-reader.js?v=76";
    const failed = () => {
      launch.textContent = "Open the corpus";
      launch.removeEventListener("click", clicked);
      launch.removeAttribute("aria-haspopup");
    };
    script.onerror = failed;
    script.onload = () => {
      loading = false;
      if (!document.getElementById("gaia-corpus")) failed();
    };
    document.head.appendChild(script);
  }
  function clicked(e: MouseEvent) {
    if (e.ctrlKey || e.metaKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    openReader();
  }
  launch.addEventListener("click", clicked);
  if (q.get("read") === "1") openReader();
}

const api = {
  wire,
  map: MAP,
  alias: ALIAS,
  rewriteAlias,
  scrubDest,
  organism: ORGANISM,
  home: HOME,
  mesh: "wan" as const,
  meshLaw: MESH_LAW,
  headTotality: HEAD_TOTALITY,
  mouths: ["primals.eco", "primal.eco", "nestgate.io"] as const,
  legacyGlobal: "GaiaChromeWire",
  v: 6,
  aspect: "L:9:16|Gaia:1:1|R:16:9",
};

register("chrome-wire", api);
(window as unknown as Record<string, unknown>).GaiaChromeWire = api;

if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", wire);
else wire();

export { api as chromeWire };
