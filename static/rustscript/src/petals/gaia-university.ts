/**
 * gaia-university — FOREHEAD · gaia.primals.eco · GaiaU over MSU · sporePrint birth (RNA).
 * Protein: emitted/gaia-university.js
 * LAW: seat ABOVE HUD SKIN · FootPrint anchors MSU · art+science+ethics return · π IP only in chrome.
 */
import { register } from "../amalgam-bus";
import { STACK_LAW } from "../types/common";

const LAW =
  "FOREHEAD = gaia.primals.eco · Gaia University floats over MSU · FootPrint anchor · sporePrint was BORN here · art Gaia made";

type Step = { n?: number; zone?: string; lab?: string; href?: string; note?: string };
type Bldg = { msu_building?: string; gaia_organ?: string; contents?: string; description?: string };
type Dept = { name?: string; courses?: Array<{ id?: string; title?: string; status?: string }> };
type Uni = {
  motto?: string;
  forehead_walk?: Step[];
  doors?: Record<string, string>;
  msu?: { lat?: number; lon?: number; label?: string };
  birth?: string;
  mascot?: string;
  campus?: { campus_map?: { buildings?: Record<string, Bldg>; motto?: string }; insight?: string };
  university?: { departments?: Record<string, Dept>; motto?: string; title?: string };
  academy?: { academy?: string; campus?: string; departments?: { CLASSES?: { curriculum?: Array<{ id?: string; title?: string; topic?: string }> } } };
};

const FALLBACK: Step[] = [
  { n: 0, lab: "gaia.primals.eco · FOREHEAD", href: "https://gaia.primals.eco/", note: "above HUD" },
  { n: 1, lab: "MSU · FootPrint origin", href: "/senses?unify=fp&msu=1#university", note: "42.7010°N 84.4822°W" },
  { n: 2, lab: "sporePrint · birth", href: "https://protokarya.github.io/sporePrint/", note: "science · ethics · where born" },
  { n: 3, lab: "365 art · Gaia made", href: "/paintings", note: "ectoderm gallery" },
  { n: 4, lab: "Open University 116", href: "https://protokarya.github.io/sporePrint/science/116-the-open-university/", note: "Rust for everyone" },
  { n: 5, lab: "hypothesis · ethics", href: "https://hypothesis.primals.eco/", note: "science ethics return" },
  { n: 6, lab: "nestgate.io BODY", href: "https://nestgate.io/", note: "THROUGH" },
];

function ensureCss(): void {
  if (document.getElementById("gaia-university-css")) return;
  const s = document.createElement("style");
  s.id = "gaia-university-css";
  s.textContent = [
    "#sn-gaia-university{margin:.65rem 0;padding:.8rem .9rem;border:1px solid #fde04755;border-radius:14px;",
    "background:linear-gradient(165deg,#141008ee,#050912f2);color:#f5f0e8;font:12.5px/1.45 ui-monospace,monospace}",
    "#sn-gaia-university .gu-head{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin-bottom:.5rem}",
    "#sn-gaia-university .gu-head b{color:#fde047;letter-spacing:.07em}",
    "#sn-gaia-university .gu-pill{border:1px solid #fde04744;border-radius:999px;padding:2px 9px;color:#fde68a;font-size:10px}",
    "#sn-gaia-university .gu-law{color:#94a3b8;font-size:10.5px;margin:0 0 .55rem}",
    "#sn-gaia-university .gu-motto{color:#86efac;font-size:12px;margin:0 0 .65rem}",
    "#sn-gaia-university .gu-track,#sn-gaia-university .gu-bldgs,#sn-gaia-university .gu-depts{display:grid;grid-template-columns:repeat(auto-fill,minmax(12rem,1fr));gap:.4rem}",
    "#sn-gaia-university .gu-step,#sn-gaia-university .gu-bldg,#sn-gaia-university .gu-dept{border:1px solid #3f3a2a;border-radius:10px;padding:.45rem .55rem;background:#0a0906cc;",
    "text-decoration:none;color:inherit;display:flex;flex-direction:column;gap:3px;min-height:4.2rem}",
    "#sn-gaia-university .gu-step:hover,#sn-gaia-university .gu-bldg:hover{border-color:#fde047;box-shadow:0 0 0 1px #fde04733}",
    "#sn-gaia-university .gu-step .n,#sn-gaia-university .gu-bldg .n{color:#64748b;font-size:9px}",
    "#sn-gaia-university .gu-step .lab,#sn-gaia-university .gu-bldg .lab,#sn-gaia-university .gu-dept .lab{color:#fde68a;font-weight:600}",
    "#sn-gaia-university .gu-step .note,#sn-gaia-university .gu-bldg .note,#sn-gaia-university .gu-dept .note{color:#94a3b8;font-size:10px}",
    "#sn-gaia-university .gu-art{display:grid;grid-template-columns:repeat(auto-fill,minmax(7.5rem,1fr));gap:.35rem;margin-top:.65rem}",
    "#sn-gaia-university .gu-art a{border:1px solid #334155;border-radius:8px;overflow:hidden;background:#000;aspect-ratio:1;display:block}",
    "#sn-gaia-university .gu-art img{width:100%;height:100%;object-fit:cover;display:block}",
    "#sn-gaia-university .gu-actions{display:flex;flex-wrap:wrap;gap:6px;margin-top:.65rem}",
    "#sn-gaia-university .gu-actions a{color:#86efac;border:1px solid #86efac44;border-radius:999px;padding:3px 10px;text-decoration:none}",
    "#sn-gaia-university .gu-sec{margin-top:.75rem}",
    "#sn-gaia-university .gu-sec h4{margin:0 0 .4rem;color:#7dd3fc;font-size:11px;letter-spacing:.06em}",
    "#sn-gaia-university #sn-gu-hypothesis{margin-top:.7rem}",
  ].join("");
  document.head.appendChild(s);
}

function hostEl(): HTMLElement {
  let el = document.getElementById("sn-gaia-university");
  if (el) return el;
  el = document.createElement("section");
  el.id = "sn-gaia-university";
  el.setAttribute("data-petal", "gaia-university");
  el.setAttribute("aria-label", "Gaia University · forehead · MSU overlay");
  const stage =
    document.getElementById("hud-stage") ||
    document.getElementById("hud-one") ||
    document.querySelector("main") ||
    document.body;
  stage.insertBefore(el, stage.firstChild);
  return el;
}

const ART = [
  "/paintings/gaia-knowledge-globe-pincushion.jpg",
  "/paintings/gaia-gis-homestead-aerial.jpg",
  "/paintings/gaia-feast-of-engines.jpg",
  "/paintings/gaia-talos-guardian.jpg",
  "/paintings/gaia-family-map-lansing.jpg",
  "/data/paintings/gaia-university-falsity-is-expensive.jpg",
];

function bldgHtml(d: Uni): string {
  const buildings = d.campus?.campus_map?.buildings || {};
  const keys = Object.keys(buildings).slice(0, 12);
  if (!keys.length) return "";
  return `<div class="gu-sec"><h4>CAMPUS · FLOATS OVER MSU</h4><div class="gu-bldgs">${keys
    .map((k) => {
      const b = buildings[k];
      return `<div class="gu-bldg"><span class="n">${b.msu_building || k}</span><span class="lab">${b.gaia_organ || k}</span><span class="note">${(b.contents || b.description || "").slice(0, 110)}</span></div>`;
    })
    .join("")}</div></div>`;
}

function deptHtml(d: Uni): string {
  const depts = d.university?.departments || {};
  const keys = Object.keys(depts).slice(0, 8);
  if (!keys.length) return "";
  return `<div class="gu-sec"><h4>SCIENCE · ART · ETHICS · WORK</h4><div class="gu-depts">${keys
    .map((k) => {
      const dep = depts[k];
      const n = (dep.courses || []).length;
      const done = (dep.courses || []).filter((c) => /COMPLETE/i.test(String(c.status || ""))).length;
      return `<div class="gu-dept"><span class="lab">${dep.name || k}</span><span class="note">${done}/${n} courses · ${k}</span></div>`;
    })
    .join("")}</div></div>`;
}

function classHtml(d: Uni): string {
  const cur = d.academy?.departments?.CLASSES?.curriculum || [];
  if (!cur.length) return "";
  return `<div class="gu-sec"><h4>GaiaU CLASSES · ${d.academy?.academy || "academy"}</h4><div class="gu-track">${cur
    .slice(0, 8)
    .map(
      (c) =>
        `<div class="gu-step"><span class="n">${c.id || "class"}</span><span class="lab">${c.title || "lesson"}</span><span class="note">${c.topic || ""}</span></div>`,
    )
    .join("")}</div></div>`;
}

function paint(d: Uni): void {
  ensureCss();
  const el = hostEl();
  const walk = d.forehead_walk && d.forehead_walk.length ? d.forehead_walk : FALLBACK;
  const msu = d.msu || { lat: 42.701, lon: -84.4822, label: "Michigan State University" };
  el.innerHTML = `
    <div class="gu-head">
      <b>☮ FOREHEAD · GAIA UNIVERSITY</b>
      <span class="gu-pill">gaia.primals.eco</span>
      <span class="gu-pill">over MSU</span>
      <span class="gu-pill">sporePrint birth</span>
      <span class="gu-pill">${d.mascot || "squirrel"} mascot</span>
    </div>
    <p class="gu-motto">${d.motto || d.university?.motto || "Falsity is expensive. Collapsing it is a value."}</p>
    <p class="gu-law">${LAW} · ${STACK_LAW}</p>
    <p class="gu-law">Anchor · ${msu.label || "MSU"} · ${msu.lat}°N ${Math.abs(msu.lon || 84.48)}°W · birth=${d.birth || "sporePrint"}</p>
    <div class="gu-track">
      ${walk
        .map(
          (s) => `<a class="gu-step" href="${s.href || "https://gaia.primals.eco/"}" rel="noopener">
          <span class="n">#${s.n ?? "·"} · ${s.zone || "forehead"}</span>
          <span class="lab">${s.lab || "step"}</span>
          <span class="note">${s.note || ""}</span>
        </a>`,
        )
        .join("")}
    </div>
    ${bldgHtml(d)}
    ${deptHtml(d)}
    ${classHtml(d)}
    <div class="gu-art" aria-label="art Gaia made">
      ${ART.map(
        (src) =>
          `<a href="/paintings" title="Gaia art"><img src="${src}" alt="Gaia art" loading="lazy" onerror="this.parentElement.style.display='none'"/></a>`,
      ).join("")}
    </div>
    <div id="sn-gu-hypothesis" data-mount="hypothesis-lab"></div>
    <div class="gu-actions">
      <a href="https://gaia.primals.eco/" rel="noopener">gaia.primals.eco</a>
      <a href="/paintings">365 art</a>
      <a href="https://protokarya.github.io/sporePrint/" rel="noopener">sporePrint</a>
      <a href="https://hypothesis.primals.eco/" rel="noopener">hypothesis ethics</a>
      <a href="/api/university">/api/university</a>
      <a href="/senses#university">HUD #university</a>
      <a href="/senses?unify=fp&msu=1#earth">FootPrint · MSU</a>
      <a href="https://nestgate.io/" rel="noopener">nestgate BODY</a>
    </div>`;
  const hyp = document.getElementById("sn-gu-hypothesis");
  const Lab = (window as unknown as { GaiaHypothesisLab?: { mount?: (el: HTMLElement) => void } }).GaiaHypothesisLab;
  if (hyp && Lab?.mount) Lab.mount(hyp);
}

export function mount(host?: HTMLElement | null): void {
  if (host) host.id = host.id || "sn-gaia-university";
  ensureCss();
  fetch("/api/university", { cache: "no-store" })
    .then((r) => r.json())
    .then((d: Uni) => paint(d))
    .catch(() => paint({ forehead_walk: FALLBACK }));
}

function want(): boolean {
  const h = (location.hash || "").replace(/^#/, "").toLowerCase();
  const host = (location.hostname || "").toLowerCase();
  if (host.startsWith("gaia.")) return true;
  return ["university", "forehead", "gaiau", "gaia", "msu", "spore"].includes(h);
}

function boot(): void {
  ensureCss();
  if (want() || document.getElementById("hud-stage") || document.getElementById("hud-one")) {
    if (want()) document.documentElement.dataset.hudSpot = "university";
    mount();
  }
}

const api = {
  v: 2,
  rna: true,
  mount,
  boot,
  law: LAW,
  stack: STACK_LAW,
  legacyGlobal: "GaiaUniversity",
};
register("gaia-university", api);
(window as unknown as Record<string, unknown>)["GaiaUniversity"] = api;
if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", () => boot());
else boot();
export { api as gaiaUniversity };
