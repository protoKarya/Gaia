/**
 * surface-walk — detroit readable surface · tuebor peptidoglycan shield · clutch graph explorer (RNA).
 * Protein: emitted/surface-walk.js
 * LAW: raw IP = data leak · doors are named faces · walk facts, not slogans.
 */
import { register } from "../amalgam-bus";
import { STACK_LAW } from "../types/common";

const LAW =
  "WIDE BODY = detroit + publicRecord · SHIELD = tuebor peptidoglycan around defend organs · CLUTCH = graph explorer on detroit · nestgate BODY · HUD SKIN";

type Step = {
  n?: number;
  zone?: string;
  organ?: string;
  lab?: string;
  href?: string;
  note?: string;
};

type Bill = {
  surface_walk?: Step[];
  body_tail?: { law?: string; wide_body?: string[]; tail?: string[]; spine?: string[] };
  public_triad?: { id: string; href: string; card?: string; role?: string }[];
  beats?: { k: string; v: string; href: string }[];
  chiasm?: { artisan?: string; visitor?: string };
};

const FALLBACK_WALK: Step[] = [
  { n: 0, organ: "wide-body", lab: "SEO door", href: "https://detroit.primals.eco/", note: "Cash for Kids 2" },
  { n: 1, organ: "wide-body", lab: "Under Threat", href: "https://detroit.primals.eco/analysis/under-threat/", note: "alarm" },
  { n: 2, organ: "wide-body", lab: "The Enterprise", href: "https://detroit.primals.eco/analysis/the-enterprise/", note: "RICO" },
  { n: 3, organ: "wide-body", lab: "Network", href: "https://detroit.primals.eco/network/", note: "graph" },
  { n: 4, organ: "wide-body", lab: "Evidence", href: "https://detroit.primals.eco/evidence/", note: "docs" },
  { n: 5, organ: "wide-body", lab: "Clone", href: "https://github.com/defendDetroit/publicRecord", note: "verify" },
  { n: 6, organ: "shield", lab: "Tuebor", href: "https://tuebor.primals.eco/", note: "peptidoglycan shield" },
  { n: 7, organ: "tail", lab: "Parents", href: "https://detroit.primals.eco/path/parents/", note: "path" },
  { n: 8, organ: "tail", lab: "Voters", href: "https://detroit.primals.eco/path/voters/", note: "path" },
  { n: 9, organ: "wide-body", lab: "Clutch", href: "https://detroit.primals.eco/#investigation-graph", note: "graph explorer" },
  { n: 10, organ: "spine", lab: "nestgate.io", href: "https://nestgate.io/", note: "BODY" },
];

function ensureCss(): void {
  if (document.getElementById("surface-walk-css")) return;
  const s = document.createElement("style");
  s.id = "surface-walk-css";
  s.textContent = [
    "#sn-surface-walk{margin:.6rem 0;padding:.75rem .85rem;border:1px solid #f8717155;border-radius:14px;",
    "background:linear-gradient(160deg,#0a1218ee,#071018f0);color:#e6d7c3;font:12.5px/1.45 ui-monospace,monospace}",
    "#sn-surface-walk .sw-head{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin-bottom:.55rem}",
    "#sn-surface-walk .sw-head b{color:#f87171;letter-spacing:.07em}",
    "#sn-surface-walk .sw-pill{border:1px solid #f8717144;border-radius:999px;padding:2px 9px;color:#fca5a5;font-size:10px}",
    "#sn-surface-walk .sw-pill.body{border-color:#2dd4bf55;color:#5eead4}",
    "#sn-surface-walk .sw-pill.tail{border-color:#fbbf2455;color:#fde68a}",
    "#sn-surface-walk .sw-law{color:#94a3b8;font-size:10.5px;margin:0 0 .65rem}",
    "#sn-surface-walk .sw-track{display:grid;grid-template-columns:repeat(auto-fill,minmax(11.5rem,1fr));gap:.4rem}",
    "#sn-surface-walk .sw-step{border:1px solid #243044;border-radius:10px;padding:.45rem .55rem;background:#02060ecc;",
    "display:flex;flex-direction:column;gap:3px;min-height:4.6rem;text-decoration:none;color:inherit}",
    "#sn-surface-walk .sw-step:hover{border-color:#f87171;box-shadow:0 0 0 1px #f8717133}",
    "#sn-surface-walk .sw-step[data-organ='wide-body']{border-color:#2dd4bf33}",
    "#sn-surface-walk .sw-step[data-organ='tail']{border-color:#fbbf2433}",
    "#sn-surface-walk .sw-step[data-organ='shield']{border-color:#c4a57466}",
    "#sn-surface-walk .sw-step[data-organ='spine']{border-color:#38bdf833}",
    "#sn-surface-walk .sw-step .n{color:#64748b;font-size:9px}",
    "#sn-surface-walk .sw-step .lab{color:#86efac;font-weight:600}",
    "#sn-surface-walk .sw-step .note{color:#94a3b8;font-size:10px}",
    "#sn-surface-walk .sw-actions{display:flex;flex-wrap:wrap;gap:6px;margin-top:.65rem}",
    "#sn-surface-walk .sw-actions a{color:#86efac;border:1px solid #86efac44;border-radius:999px;padding:3px 10px;text-decoration:none}",
    "html[data-hud-spot='detroit'] #sn-surface-walk,html[data-hud-spot='record'] #sn-surface-walk,",
    "html[data-hud-spot='tuebor'] #sn-surface-walk,html[data-hud-spot='walk'] #sn-surface-walk{",
    "box-shadow:0 0 40px #f8717122}",
  ].join("");
  document.head.appendChild(s);
}

function hostEl(): HTMLElement {
  let el = document.getElementById("sn-surface-walk");
  if (el) return el;
  el = document.createElement("section");
  el.id = "sn-surface-walk";
  el.setAttribute("data-petal", "surface-walk");
  el.setAttribute("aria-label", "Gaia readable surface walk · detroit · tuebor · publicRecord");
  const stage =
    document.getElementById("hud-stage") ||
    document.getElementById("hud-one") ||
    document.querySelector("main") ||
    document.body;
  stage.insertBefore(el, stage.firstChild);
  return el;
}

function paint(d: Bill): void {
  ensureCss();
  const el = hostEl();
  const walk = d.surface_walk && d.surface_walk.length ? d.surface_walk : FALLBACK_WALK;
  const bt = d.body_tail || {};
  const ch = d.chiasm || {};
  el.innerHTML = `
    <div class="sw-head">
      <b>SURFACE WALK · BODY + SHIELD + GRAPH</b>
      <span class="sw-pill body">BODY · detroit / publicRecord</span>
      <span class="sw-pill tail">SHIELD · tuebor peptidoglycan</span>
      <span class="sw-pill">CLUTCH · detroit graph explorer</span>
    </div>
    <p class="sw-law">${bt.law || LAW} · ${STACK_LAW}</p>
    <p class="sw-law">${ch.visitor || ch.artisan || "Walk facts. Clone the record. Structure is the proof."}</p>
    <div class="sw-track">
      ${walk
        .map((s) => {
          const href = s.href || "https://detroit.primals.eco/";
          return `<a class="sw-step" data-organ="${s.organ || "wide-body"}" href="${href}" rel="noopener">
            <span class="n">#${s.n ?? "·"} · ${s.zone || s.organ || "walk"}</span>
            <span class="lab">${s.lab || "step"}</span>
            <span class="note">${s.note || ""}</span>
          </a>`;
        })
        .join("")}
    </div>
    <div class="sw-actions">
      <a href="https://detroit.primals.eco/" rel="noopener">detroit door</a>
      <a href="https://tuebor.primals.eco/" rel="noopener">tuebor shield</a>
      <a href="https://detroit.primals.eco/#investigation-graph" rel="noopener">clutch explorer</a>
      <a href="https://github.com/defendDetroit/publicRecord" rel="noopener">publicRecord clone</a>
      <a href="https://nestgate.io/" rel="noopener">nestgate BODY</a>
      <a href="/senses#detroit">HUD · #detroit</a>
      <a href="/api/detroit">/api/detroit</a>
    </div>`;
}

export function mount(host?: HTMLElement | null): void {
  if (host) {
    host.id = host.id || "sn-surface-walk";
  }
  ensureCss();
  fetch("/api/detroit", { cache: "no-store" })
    .then((r) => r.json())
    .then((d: Bill) => paint(d))
    .catch(() => paint({ surface_walk: FALLBACK_WALK, chiasm: {} }));
}

function want(): boolean {
  const h = (location.hash || "").replace(/^#/, "").toLowerCase();
  const q = new URLSearchParams(location.search);
  if (q.get("detroit") === "1" || q.get("walk") === "1") return true;
  return ["detroit", "record", "tuebor", "walk", "publicrecord", "surface"].includes(h);
}

function boot(): void {
  ensureCss();
  if (want() || document.body.dataset.pane === "detroit") {
    document.documentElement.dataset.hudSpot = "detroit";
    mount();
    return;
  }
  // soft-mount under stage so PUBLIC tab / desk can find it
  if (document.getElementById("hud-stage") || document.getElementById("hud-one")) {
    mount();
  }
}

const api = {
  v: 1,
  rna: true,
  mount,
  boot,
  law: LAW,
  stack: STACK_LAW,
  legacyGlobal: "GaiaSurfaceWalk",
};
register("surface-walk", api);
(window as unknown as Record<string, unknown>)["GaiaSurfaceWalk"] = api;
if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", () => boot());
else boot();
export { api as surfaceWalk };
