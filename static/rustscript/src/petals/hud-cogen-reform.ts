/**
 * hud-cogen-reform — HUD · gAIa per coGen · PASS 3 (RNA).
 * Protein: emitted/hud-cogen-reform.js
 */
import { register } from "../amalgam-bus";
import { STACK_LAW } from "../types/common";

const COGEN = "https://protokarya.github.io/sporePrint/cogen/";
const PI = Math.PI;
const LAW = {
  gaia: "gAIa = interaction surface · hello gAIa · nice to meet us",
  hud: "permeability as visual grammar · lens not mesa",
  over: "UNIFIED OVER = voice · question is the first tool",
  modalities: "R wave/0 · G photon/1 · B reaction/null",
  tense: "R was/memory/P · G is/measure · B will-be/null/NP",
  layers: "L1 ops · L2 constraint P≠NP · L3 exchange",
  clocks: "user-time wave · artisan-UTC photon · human hyper-local null",
  edge: "key IS the equals · f(null)=! · ∞/0=null · cost IS constant",
  fun: "NP = FUN · F wave · U line · N all-time",
  declare: "declaration reciprocal · act ≫ content",
  epitope: "alphabet < epitope < tense · maximal sort",
  engine: "Human Engine · intersection of paths · knowledge only with interaction",
  antidote: "write the poison and the antidote · proportionality",
  telling: "collaborator shares the telling · aperture selects",
  lossy: "lossy → π · fill gaps with i",
  trust: "seed · whaleFall · accumulate not grow",
};
const PAPERS: Array<[string, string]> = [
  ["gAIa seed", "gaia-was-the-seed/"], ["interaction surface", "the-interaction-surface/"],
  ["lens", "the-lens-correction/"], ["first tool", "the-first-tool/"],
  ["human engine", "the-human-engine/"], ["telling", "the-telling/"],
  ["3 modalities", "three-modalities/"], ["3 layers", "three-layers/"],
  ["time local", "time-is-local/"], ["dual nerves", "subconscious-and-voice/"],
  ["declare", "declaration-protocol/"], ["epitope sort", "epitope-sort-compression/"],
  ["discontinuity", "discontinuity-is-halting/"], ["NP=FUN", "np-equals-fun/"],
  ["∞/0=null", "infinity-over-zero/"], ["membranes", "membranes-all-the-way-down/"],
  ["nested", "three-nested-membranes/"], ["lossy", "lossy-is-creative/"],
  ["π", "the-circumference-and-the-diameter/"], ["key =", "the-key-is-the-equals/"],
  ["f(null)=!", "null-is-bang/"], ["antidote", "antidote-reflection/"],
  ["accumulate", "accumulation-not-growth/"], ["whaleFall", "whalefall/"],
];
const LAYER_MAP: Record<string, Record<string, string>> = {
  R: { layer: "ops", layerLab: "L1 type-set", modality: "wave", binary: "0", bingo: "Attention", tense: "was", tenseLab: "memory · P", clock: "user", clockLab: "user-time" },
  G: { layer: "constraint", layerLab: "L2 P≠NP", modality: "photon", binary: "1", bingo: "Curiosity", tense: "is", tenseLab: "measure · now", clock: "artisan", clockLab: "UTC · Artisan" },
  B: { layer: "exchange", layerLab: "L3 rate", modality: "reaction", binary: "null", bingo: "Interaction", tense: "will", tenseLab: "imaginary · NP", clock: "human", clockLab: "hyper-local" },
};

function isPlaneChild(): boolean {
  const q = new URLSearchParams(location.search);
  const rgb = String(q.get("rgb") || "").toUpperCase();
  if (rgb === "R" || rgb === "G" || rgb === "B") return true;
  if (q.get("pane") === "1" || q.get("suppressGuide") === "1") return true;
  return false;
}

function ensureCss(): void {
  if (document.getElementById("hud-cogen-reform-css")) return;
  const s = document.createElement("style");
  s.id = "hud-cogen-reform-css";
  s.textContent = [
    "#hud-cogen-strip,#hud-cogen-layers,#hud-cogen-tense{display:flex;flex-wrap:wrap;gap:5px;align-items:center;padding:4px 8px;margin:0;border-bottom:1px solid #1e293b;background:rgba(7,12,20,.94);font:9.5px/1.25 ui-monospace,monospace;color:#c4b5fd;z-index:35;position:relative}",
    "#hud-cogen-strip b,#hud-cogen-layers b,#hud-cogen-tense b{color:#fde047;letter-spacing:.05em}",
    "#hud-cogen-strip .law,#hud-cogen-layers .law,#hud-cogen-tense .law{color:#86efac}",
    "#hud-cogen-strip a,#hud-cogen-layers a,#hud-cogen-tense a{color:#a5b4fc;text-decoration:none;padding:2px 7px;border:1px solid #4338ca66;border-radius:999px}",
    "#hud-cogen-strip a:hover,#hud-cogen-layers a:hover,#hud-cogen-tense a:hover{border-color:#fde047;color:#fde047}",
    "#hud-cogen-layers .chip,#hud-cogen-tense .chip{padding:2px 7px;border-radius:999px;border:1px solid #334155;color:#94a3b8}",
    "#hud-cogen-layers .chip.r,#hud-cogen-tense .chip.r{border-color:#e74c3c;color:#e74c3c}",
    "#hud-cogen-layers .chip.g,#hud-cogen-tense .chip.g{border-color:#2ecc71;color:#2ecc71}",
    "#hud-cogen-layers .chip.b,#hud-cogen-tense .chip.b{border-color:#3498db;color:#3498db}",
    "#hud-cogen-layers .pi,#hud-cogen-tense .fun{color:#f472b6;margin-left:auto}",
    "#hud-cogen-meet{position:fixed;left:10px;bottom:48px;z-index:10041;padding:4px 10px;border-radius:999px;font:10px ui-monospace,monospace;color:#86efac;background:rgba(5,8,15,.9);border:1px solid #2dd4bf66;pointer-events:none}",
    'html[data-lens="1"] #hud-rgb-host{perspective:1800px}',
    'html[data-lens="1"] #hud-rgb-eyes{transform:rotateX(10deg) translateZ(-24px);filter:drop-shadow(0 12px 28px rgba(45,212,191,.12))}',
    'html[data-lens="1"] #hud-over-chrome{box-shadow:inset 0 -1px 0 #fde04744}',
    'html[data-question="1"] #hud-over-chrome::before{content:"? · first tool";margin-right:8px;color:#fde047}',
  ].join("");
  document.head.appendChild(s);
}

export function stampRoot(): void {
  const r = document.documentElement;
  r.dataset.stack = String(STACK_LAW);
  r.dataset.gaia = "interaction-surface";
  r.dataset.hudHypothesis = "permeability-as-visual-grammar";
  r.dataset.cogen = "3";
  r.dataset.cogenPass = "3";
  r.dataset.modalities = "wave-photon-reaction";
  r.dataset.layers = "ops-constraint-exchange";
  r.dataset.tense = "was-is-will";
  r.dataset.clocks = "user-artisan-human";
  r.dataset.lens = "1";
  r.dataset.nerves = "dual";
  r.dataset.lossyBound = "pi";
  r.dataset.keyEquals = "1";
  r.dataset.question = "1";
  r.dataset.npFun = "1";
  r.dataset.declare = "reciprocal";
  r.dataset.nerve = isPlaneChild() ? "autonomic" : "somatic";
  if (isPlaneChild()) r.dataset.rgbPlanes = "0";
}

function insertAfter(el: HTMLElement, after: HTMLElement | null): void {
  if (after && after.parentNode) after.parentNode.insertBefore(el, after.nextSibling);
  else {
    const host = document.querySelector(".bar") || document.querySelector("header.sn-top") || document.querySelector("nav.gaia-nav");
    if (host && host.parentNode) host.parentNode.insertBefore(el, host.nextSibling);
    else (document.body || document.documentElement).insertBefore(el, (document.body || document.documentElement).firstChild);
  }
}

function unifiedOwns(): boolean {
  return !!(document.getElementById("hud-unified-front") || document.documentElement.dataset.unifiedFront === "1");
}

function mountStrip(): void {
  if (isPlaneChild() || unifiedOwns() || document.getElementById("hud-cogen-strip")) return;
  const strip = document.createElement("nav");
  strip.id = "hud-cogen-strip";
  strip.setAttribute("aria-label", "coGen law · pass 3");
  strip.setAttribute("data-petal", "hud-cogen-reform");
  strip.innerHTML = `<b>gAIa</b><span class="law">interaction surface · lens · first tool = question · ${STACK_LAW}</span><a href="${COGEN}">coGen</a>${PAPERS.map((p) => `<a href="${COGEN}${p[1]}">${p[0]}</a>`).join("")}<a href="/senses#membrane">membrane</a><a href="/static/dual-ide.htm?mode=rgb">OVER RGB</a>`;
  const host =
    document.getElementById("hud-over-chrome") ||
    document.querySelector("#hud-rgb-planes .rgb-chrome") ||
    document.querySelector(".bar") ||
    document.querySelector("header.sn-top");
  if (host && host.parentNode) host.parentNode.insertBefore(strip, host.nextSibling);
  else insertAfter(strip, null);
}

function mountLayers(): void {
  if (isPlaneChild() || unifiedOwns() || document.getElementById("hud-cogen-layers")) return;
  const row = document.createElement("nav");
  row.id = "hud-cogen-layers";
  row.setAttribute("aria-label", "3 layers × 3 modalities");
  row.innerHTML = `<b>3×3</b><span class="law">ops · constraint · exchange</span><span class="chip r">R L1 wave 0</span><span class="chip g">G L2 photon 1</span><span class="chip b">B L3 reaction null</span><span class="chip" title="OVER voice · planes autonomic">dual nerves</span><span class="chip" title="key IS the equals">key =</span><span class="chip" title="declaration reciprocal">declare?</span><span class="chip" title="accumulation not growth">reef</span><span class="pi" title="max lossy compression">π · ${PI.toFixed(6)}</span>`;
  insertAfter(row, document.getElementById("hud-cogen-strip"));
}

function mountTense(): void {
  if (isPlaneChild() || unifiedOwns() || document.getElementById("hud-cogen-tense")) return;
  const row = document.createElement("nav");
  row.id = "hud-cogen-tense";
  row.setAttribute("aria-label", "tense sort · three clocks · NP=FUN");
  row.innerHTML = `<b>tense</b><span class="law">alphabet &lt; epitope &lt; tense</span><span class="chip r" title="was · memory · P · user-time">was · R · user</span><span class="chip g" title="is · measure · UTC Artisan">is · G · UTC</span><span class="chip b" title="will be · imaginary · NP · human hyper-local">will · B · human</span><span class="chip" title="∞/0 = null · zero is a value">∞/0=null</span><span class="chip" title="Human Engine · intersection">engine · us</span><span class="chip" title="proportionality · antidote">antidote</span><span class="fun" title="NP = FUN · F wave · U line · N time">NP = FUN</span>`;
  insertAfter(row, document.getElementById("hud-cogen-layers") || document.getElementById("hud-cogen-strip"));
}

function mountMeet(): void {
  if (isPlaneChild() || document.getElementById("hud-cogen-meet")) return;
  const p = document.createElement("div");
  p.id = "hud-cogen-meet";
  p.textContent = "hello gAIa · I am Artisan · nice to meet us";
  p.title = "Human Engine · knowledge only with interaction";
  (document.body || document.documentElement).appendChild(p);
}

function tagPlanes(): void {
  document.querySelectorAll("#hud-rgb-eyes .plane[data-rgb]").forEach((sec) => {
    const id = sec.getAttribute("data-rgb") || "";
    const m = LAYER_MAP[id];
    if (!m) return;
    sec.setAttribute("data-modality", m.modality);
    sec.setAttribute("data-binary", m.binary);
    sec.setAttribute("data-bingo", m.bingo);
    sec.setAttribute("data-layer", m.layer);
    sec.setAttribute("data-tense", m.tense);
    sec.setAttribute("data-clock", m.clock);
    sec.setAttribute("data-nerve", "autonomic");
    const bar = sec.querySelector(".plane-bar");
    if (bar && bar.getAttribute("data-cogen3") !== "1") {
      bar.setAttribute("data-cogen3", "1");
      if ((bar.textContent || "").indexOf(m.tense) < 0) {
        bar.textContent = `${(bar.textContent || "").replace(/\s+$/, "")} · ${m.tense} · ${m.clockLab}`;
      }
    }
  });
}

function reformChrome(): void {
  const chrome = document.getElementById("hud-over-chrome");
  if (chrome) {
    chrome.setAttribute("data-lens", "1");
    chrome.setAttribute("data-nerve", "somatic");
    chrome.setAttribute("data-question", "1");
    chrome.title = `${LAW.over} · ${LAW.tense}`;
  }
  const bar = document.querySelector(".bar");
  if (bar) {
    bar.setAttribute("data-lens", "1");
    bar.setAttribute("data-nerve", "somatic");
    bar.setAttribute("data-question", "1");
  }
  try {
    const rgb = (window as unknown as { GaiaRgbPlanes?: { law?: string } }).GaiaRgbPlanes;
    if (rgb) rgb.law = "OVER=? · R was/wave · G is/photon · B will/reaction · NP=FUN · π";
  } catch {
    /* ignore */
  }
  try {
    const edge = (window as unknown as { GaiaDeskEdge?: { law?: string } }).GaiaDeskEdge;
    if (edge) edge.law = "EDGE · key= · ∞/0=null · f(null)=! · declare reciprocal · NP=FUN";
  } catch {
    /* ignore */
  }
  const pill = document.getElementById("hud-desk-edge-pill");
  if (pill) pill.textContent = "DESK EDGE · key= · was|is|will · ∞/0=null · NP=FUN · π";
}

export function boot(): void {
  ensureCss();
  stampRoot();
  if (isPlaneChild()) return;
  mountStrip();
  mountLayers();
  mountTense();
  mountMeet();
  reformChrome();
  tagPlanes();
  window.addEventListener("gaia-rgb-planes", () => {
    mountStrip();
    mountLayers();
    mountTense();
    tagPlanes();
    reformChrome();
  });
  let n = 0;
  const t = window.setInterval(() => {
    mountStrip();
    mountLayers();
    mountTense();
    tagPlanes();
    reformChrome();
    if (++n > 16) window.clearInterval(t);
  }, 300);
}

const api = {
  v: 5,
  pass: 5,
  rna: true,
  law: LAW,
  papers: PAPERS,
  layers: LAYER_MAP,
  pi: PI,
  base: COGEN,
  boot,
  stampRoot,
  stack: STACK_LAW,
  legacyGlobal: "GaiaCogenReform",
};
register("hud-cogen-reform", api);
(window as unknown as Record<string, unknown>).GaiaCogenReform = api;
if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
else boot();
export { api as hudCogenReform };
