/**
 * senses-larval-gate — LARVAL protective interphase for HUD /senses.
 * O(1) shell · one image · the catalog is not loaded here.
 * Protein: static/js/redox/emitted/senses-larval-gate.js
 */
import { register } from "../amalgam-bus";
import { detectTier, HUD_SHELL, oneImageUrl, protein } from "../hud-o1";
import { STACK_LAW } from "../types/common";

const V = "jelly-f";

const SHELL: string[] = HUD_SHELL.map((name) => protein(name));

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

function ensureMobileEscape(): void {
  if (document.getElementById("sn-fp-cis-escape") || document.getElementById("sn-footprint-live")) return;
  const stage = document.getElementById("hud-stage") || document.body;
  if (!stage) return;
  const globe = oneImageUrl();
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

function boot(): void {
  const tier = detectTier();
  document.documentElement.dataset.sensesTier = tier;
  document.documentElement.dataset.larvalGate = "1";
  document.documentElement.dataset.stack = STACK_LAW;
  const list: string[] = [];
  if (tier === "mobile") {
    ensureMobileEscape();
  } else {
    list.push(...SHELL);
  }
  for (const src of list) load(src);
  console.info(`[senses-larval-gate] tier=${tier} shell=${list.length} O(1)`);
}

const api = {
  v: 1,
  rna: true,
  boot,
  detectTier,
  load,
  legacyGlobal: "GaiaSensesLarvalGate",
  stack: STACK_LAW,
  law: "O(1) HUD · constant shell · one face · no catalog",
};

register("senses-larval-gate", api);
(window as unknown as Record<string, unknown>).GaiaSensesLarvalGate = api;
if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
else boot();

export { boot, detectTier };
