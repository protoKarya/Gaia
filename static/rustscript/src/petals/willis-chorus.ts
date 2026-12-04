/**
 * willis-chorus — Circle of Willis tags · back-triangulate visitors + FootPrint weave (RNA).
 * Protein: emitted/willis-chorus.js
 * LAW: country only · never homestead LAN · FootPrint ground truth · TRI-POLE magnet who.
 */
import { register } from "../amalgam-bus";
import { STACK_LAW } from "../types/common";

const LAW =
  "Willis circle tags · back-triangulate cloud fleet chorus · meta storm · human+agent visitors · FootPrint weaves HUD+mesh";

type Face = { id?: string; name?: string; city?: string; lat?: number; lon?: number; cc?: string };
type Near = { id?: string; name?: string; city?: string; km?: number };
type Vis = { cc?: string; n?: number; you?: boolean; nearest_willis?: Near[]; kind?: string };
type Payload = {
  faces?: Face[];
  visitors?: Vis[];
  msu?: { lat?: number; lon?: number; label?: string; fp?: string };
  footprint?: { mouth?: string };
  magnet?: { i0?: string; i1?: string; i2?: string };
  law?: string;
};

function ensureCss(): void {
  if (document.getElementById("willis-chorus-css")) return;
  const s = document.createElement("style");
  s.id = "willis-chorus-css";
  s.textContent = [
    "#sn-willis-chorus{margin:.65rem 0;padding:.75rem .85rem;border:1px solid #38bdf855;border-radius:14px;",
    "background:linear-gradient(165deg,#061018ee,#050912f2);color:#e0f2fe;font:12px/1.45 ui-monospace,monospace}",
    "#sn-willis-chorus .wc-head{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin-bottom:.45rem}",
    "#sn-willis-chorus .wc-head b{color:#7dd3fc;letter-spacing:.06em}",
    "#sn-willis-chorus .wc-pill{border:1px solid #38bdf844;border-radius:999px;padding:2px 9px;color:#a5f3fc;font-size:10px}",
    "#sn-willis-chorus .wc-law{color:#94a3b8;font-size:10.5px;margin:0 0 .55rem}",
    "#sn-willis-chorus .wc-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(10.5rem,1fr));gap:.4rem}",
    "#sn-willis-chorus .wc-card{border:1px solid #1e3a5f;border-radius:10px;padding:.4rem .5rem;background:#020617cc}",
    "#sn-willis-chorus .wc-card .lab{color:#7dd3fc;font-weight:600}",
    "#sn-willis-chorus .wc-card .note{color:#94a3b8;font-size:10px}",
    "#sn-willis-chorus .wc-actions{display:flex;flex-wrap:wrap;gap:6px;margin-top:.6rem}",
    "#sn-willis-chorus .wc-actions a{color:#86efac;border:1px solid #86efac44;border-radius:999px;padding:3px 10px;text-decoration:none}",
  ].join("");
  document.head.appendChild(s);
}

function hostEl(): HTMLElement {
  let el = document.getElementById("sn-willis-chorus");
  if (el) return el;
  el = document.createElement("section");
  el.id = "sn-willis-chorus";
  el.setAttribute("data-petal", "willis-chorus");
  const stage =
    document.getElementById("hud-stage") ||
    document.getElementById("hud-ouroboros") ||
    document.getElementById("hud-one") ||
    document.querySelector("main") ||
    document.body;
  stage.appendChild(el);
  return el;
}

function paint(d: Payload): void {
  ensureCss();
  const el = hostEl();
  const faces = d.faces || [];
  const visitors = (d.visitors || []).slice(0, 12);
  const mag = d.magnet || { i0: "SHE · TERA", i1: "ME", i2: "OTHERS" };
  const fp = d.msu?.fp || d.footprint?.mouth || "https://footprint.primal.eco/";
  el.innerHTML = `
    <div class="wc-head">
      <b>WILLIS CIRCLE · CHORUS TRIANGULATION</b>
      <span class="wc-pill">5 plasmids</span>
      <span class="wc-pill">${mag.i0}</span>
      <span class="wc-pill">${mag.i1}</span>
      <span class="wc-pill">${mag.i2}</span>
    </div>
    <p class="wc-law">${d.law || LAW} · ${STACK_LAW}</p>
    <div class="wc-grid">
      ${faces
        .map(
          (f) => `<div class="wc-card"><div class="lab">${(f.id || "?").toUpperCase()} · ${f.city || f.name || ""}</div>
          <div class="note">${f.cc || ""} · ${f.lat},${f.lon} · plasmid tag</div></div>`,
        )
        .join("")}
    </div>
    <div class="wc-grid" style="margin-top:.55rem">
      ${visitors
        .map((v) => {
          const near = (v.nearest_willis || [])
            .slice(0, 3)
            .map((n) => `${n.id}:${n.km}km`)
            .join(" · ");
          return `<div class="wc-card"><div class="lab">${v.you ? "YOU · " : ""}${v.cc || "??"} · n=${v.n || 0}</div>
            <div class="note">← ${near || "willis …"}</div></div>`;
        })
        .join("") || `<div class="wc-card"><div class="lab">chorus quiet</div><div class="note">rain drops → nearest Willis</div></div>`}
    </div>
    <div class="wc-actions">
      <a href="${fp}" rel="noopener">FootPrint · MSU</a>
      <a href="/api/willis">/api/willis</a>
      <a href="/api/gis/mesh">mesh</a>
      <a href="/api/shadow">shadow</a>
      <a href="/senses#earth">EARTH goggles</a>
      <a href="/senses#university">FOREHEAD</a>
    </div>`;
}

export function mount(host?: HTMLElement | null): void {
  if (host) host.id = host.id || "sn-willis-chorus";
  ensureCss();
  fetch("/api/willis", { cache: "no-store" })
    .then((r) => r.json())
    .then((d: Payload) => paint(d))
    .catch(() => paint({ faces: [], visitors: [] }));
}

function want(): boolean {
  const h = (location.hash || "").replace(/^#/, "").toLowerCase();
  return ["willis", "chorus", "mesh", "earth", "storm", "visitors", "fp", "footprint"].includes(h);
}

function boot(): void {
  ensureCss();
  if (want() || document.getElementById("hud-ouroboros") || document.getElementById("hud-stage")) {
    mount();
  }
}

const api = { v: 1, rna: true, mount, boot, law: LAW, stack: STACK_LAW, legacyGlobal: "GaiaWillisChorus" };
register("willis-chorus", api);
(window as unknown as Record<string, unknown>)["GaiaWillisChorus"] = api;
if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", () => boot());
else boot();
export { api as willisChorus };
