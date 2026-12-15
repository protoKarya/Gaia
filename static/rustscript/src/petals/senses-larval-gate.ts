/**
 * senses-larval-gate — LARVAL protective interphase for HUD /senses.
 * Progressive petal load · mobile/reduced/desk · FootPrint CIS ownership.
 * Protein: static/js/redox/emitted/senses-larval-gate.js
 */
import { register } from "../amalgam-bus";
import { STACK_LAW } from "../types/common";

const V = "jelly-f";

type CapDoc = {
  tiers?: Record<string, { petals?: string[]; extra?: string[]; max_scripts?: number }>;
  footprint?: { lan?: string; wan?: string };
};

const DESK_EXTRA: string[] = [
  "/static/js/redox/emitted/hud-desk-edge.js",
  "/static/js/redox/emitted/hud-body-origin.js",
  "/static/js/redox/emitted/hud-trefoil-outer.js",
  "/static/js/redox/emitted/hud-unified-front.js",
  "/static/js/redox/emitted/hud-dual-ide-inject.js",
  "/static/js/redox/emitted/pi-ide-compose.js",
  "/static/js/redox/emitted/hud-shared-sphere.js",
  "/static/js/redox/emitted/hud-aperture-cross.js",
  "/static/js/redox/emitted/hud-rgb-planes.js",
  "/static/js/redox/emitted/hud-into-us.js",
  "/static/js/redox/emitted/hud-cogen-reform.js",
  "/static/js/redox/emitted/cogen-facets.js",
  "/static/js/redox/emitted/hud-layer-cam.js",
  "/static/js/redox/emitted/as-above-so-below.js",
  "/static/js/redox/emitted/nestgate-hud-bridge.js",
  "/static/js/redox/emitted/stereo-chiasm.js",
  "/static/js/redox/emitted/gaia-eyes.js",
  "/static/js/redox/emitted/ouroboros-orthogonal-hud.js",
  "/static/js/redox/emitted/organism-pi-body.js",
  "/static/js/redox/emitted/hud-outer-intra.js",
  "/static/js/redox/emitted/hud-nestgate-body.js",
  "/static/js/redox/emitted/orrery-orbits.js",
  "/static/js/redox/emitted/footprint-relief.js",
  "/static/js/redox/emitted/willis-chorus.js",
  "/static/js/redox/emitted/earth-goggles.js",
  "/static/js/redox/emitted/surface-walk.js",
  "/static/js/redox/emitted/detroit-desk.js",
  "/static/js/redox/emitted/primals-dogfood.js",
  "/static/js/redox/emitted/gaia-university.js",
  "/static/js/redox/emitted/gaia-vitruvius.js",
  "/static/js/redox/emitted/vitruvian-overlay.js",
  "/static/js/redox/emitted/pi-senses.js",
  "/static/js/redox/emitted/nestgate-corona.js",
  "/static/js/redox/emitted/hud-body-klein.js",
  "/static/js/redox/emitted/hud-vitruvian-live.js",
  "/static/js/redox/emitted/biomegate-heart.js",
  "/static/js/redox/emitted/coding-agent-hud.js",
  "/static/js/redox/emitted/capability-surface-hud.js",
  "/static/js/redox/emitted/science-workspace-hud.js",
  "/static/js/redox/emitted/klein-fold-hud.js",
];

const REDUCED_EXTRA: string[] = [
  "/static/js/redox/emitted/hud-desk-edge.js",
  "/static/js/redox/emitted/hud-body-origin.js",
  "/static/js/redox/emitted/hud-trefoil-outer.js",
  "/static/js/redox/emitted/hud-layer-cam.js",
  "/static/js/redox/emitted/pi-senses.js",
  "/static/js/redox/emitted/nestgate-corona.js",
  "/static/js/redox/emitted/hud-body-klein.js",
  "/static/js/redox/emitted/orrery-orbits.js",
  "/static/js/redox/emitted/footprint-relief.js",
  "/static/js/redox/emitted/earth-goggles.js",
  "/static/js/redox/emitted/nestgate-hud-bridge.js",
];

function detectTier(): "mobile" | "reduced" | "desk" {
  try {
    const q = new URLSearchParams(location.search || "");
    const force = (q.get("tier") || q.get("sensesTier") || "").toLowerCase();
    if (force === "mobile" || force === "reduced" || force === "desk") return force;
    if (q.get("fullChassis") === "1") return "desk";
  } catch {
    /* ignore */
  }
  const ua = navigator.userAgent || "";
  const mobile =
    /Android|iPhone|iPad|iPod|Mobile|webOS|BlackBerry|Opera Mini|IEMobile/i.test(ua) ||
    (typeof navigator.maxTouchPoints === "number" && navigator.maxTouchPoints > 1 && screen.width < 900);
  if (mobile) return "mobile";
  const save = (navigator as Navigator & { connection?: { saveData?: boolean; effectiveType?: string } })
    .connection;
  if (save?.saveData || /2g/i.test(String(save?.effectiveType || ""))) return "reduced";
  return "desk";
}

function already(src: string): boolean {
  const bare = src.split("?")[0];
  return !!document.querySelector(`script[src="${src}"],script[src^="${bare}"]`);
}

function load(src: string): void {
  if (already(src)) return;
  // Never load legacy globe / fat orrery chassis through the gate
  if (/gaia-globe-core\.legacy|gaia-orrery\.js/i.test(src)) return;
  const s = document.createElement("script");
  s.src = src.includes("?") ? src : `${src}?v=${V}`;
  s.defer = true;
  document.head.appendChild(s);
}

function ensureMobileEscape(cap: CapDoc | null): void {
  if (document.getElementById("sn-fp-cis-escape") || document.getElementById("sn-footprint-live")) return;
  const stage = document.getElementById("hud-stage") || document.body;
  if (!stage) return;
  const lan = cap?.footprint?.lan || "http://192.168.4.114:8096/footprint/";
  const wan = cap?.footprint?.wan || "https://footprint.primals.eco/footprint/";
  const base = /192\.168\.|localhost|127\.0\.0\.1/i.test(location.hostname) ? lan : wan;
  const globe = `${String(base).replace(/\/?$/, "/")}?view=globe&keepView=1&cis=1&embed=1&suppressGuide=1`;
  const box = document.createElement("div");
  box.id = "sn-fp-cis-escape";
  box.setAttribute("data-law", "LARVAL mobile tier · FootPrint CIS");
  box.style.cssText = "position:relative;z-index:50;margin:12px auto;max-width:1100px;width:100%;padding:8px";
  box.innerHTML =
    `<div class="sn-box" style="border-color:#2dd4bf55">` +
    `<h3><span>LARVAL · MOBILE/LIGHT</span><span class="sn-pill">FootPrint CIS</span></h3>` +
    `<p class="sn-kv">Protective interphase · heavy HUD petals skipped · GIS lives on FootPrint tip</p>` +
    `<div style="display:flex;gap:6px;flex-wrap:wrap;margin:8px 0">` +
    `<a class="grx-vbtn hot" href="${globe}" target="_blank" rel="noopener">open FootPrint</a>` +
    `<a class="grx-vbtn" href="?tier=desk">desk tier</a>` +
    `<a class="grx-vbtn" href="https://nestgate.io/" rel="noopener">nestgate</a></div>` +
    `<iframe title="FootPrint CIS" src="${globe}" style="width:100%;min-height:48vh;border:1px solid #2dd4bf33;border-radius:10px;background:#050302"></iframe></div>`;
  stage.prepend(box);
}

async function fetchCap(): Promise<CapDoc | null> {
  try {
    const r = await fetch("/api/senses/capability", { cache: "no-store" });
    if (!r.ok) return null;
    return (await r.json()) as CapDoc;
  } catch {
    return null;
  }
}

async function boot(): Promise<void> {
  const tier = detectTier();
  document.documentElement.dataset.sensesTier = tier;
  document.documentElement.dataset.larvalGate = "1";
  document.documentElement.dataset.stack = STACK_LAW;
  const cap = await fetchCap();
  const list: string[] = [];
  if (tier === "mobile") {
    ensureMobileEscape(cap);
  } else if (tier === "reduced") {
    list.push(...REDUCED_EXTRA);
  } else {
    list.push(...DESK_EXTRA);
  }
  const fromCap = cap?.tiers?.[tier]?.extra || cap?.tiers?.[tier]?.petals || [];
  for (const p of fromCap) {
    if (!list.includes(p) && /\/static\/js\/redox\/emitted\//.test(p)) list.push(p);
  }
  for (const src of list) load(src);
  console.info(`[senses-larval-gate] tier=${tier} loaded=${list.length} LARVAL protective`);
}

const api = {
  v: 1,
  rna: true,
  boot,
  detectTier,
  load,
  legacyGlobal: "GaiaSensesLarvalGate",
  stack: STACK_LAW,
  law: "LARVAL interphase · progressive petals · FootPrint CIS · no fat chassis",
};

register("senses-larval-gate", api);
(window as unknown as Record<string, unknown>).GaiaSensesLarvalGate = api;
if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", () => void boot());
else void boot();

export { boot, detectTier };
