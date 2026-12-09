/**
 * hud-rgb-planes — UNIFIED OVER · 3 π-body planes · SHARED SPHERE (RNA).
 * Protein: emitted/hud-rgb-planes.js
 */
import { register } from "../amalgam-bus";
import { STACK_LAW } from "../types/common";

const LAW = "SHARED SPHERE · all see ALL · own spectrum · GREEN widest (535nm)";
const PLANES = [
  { id: "R", eye: "left", day: "dawn", hours: -6, color: "#e74c3c", gate: "Polaris", face: "S", spot: "earth", modality: "wave", binary: "0", bingo: "Attention", layer: "ops", layerLab: "L1 type-set", tense: "was", clock: "user", nm: 660, fov: 0.72, widest: false },
  { id: "G", eye: "center", day: "noon", hours: 0, color: "#2ecc71", gate: "eastGate", face: "E", spot: "desk", modality: "photon", binary: "1", bingo: "Curiosity", layer: "constraint", layerLab: "L2 P≠NP", tense: "is", clock: "artisan", nm: 535, fov: 1.0, widest: true },
  { id: "B", eye: "right", day: "dusk", hours: 6, color: "#3498db", gate: "biomeGate", face: "W", spot: "membrane", modality: "reaction", binary: "null", bingo: "Interaction", layer: "exchange", layerLab: "L3 rate", tense: "will", clock: "human", nm: 460, fov: 0.78, widest: false },
];
let lastOrigin: { lat: number; lon: number; zoom?: number; at?: number } | null = null;

function ensureCss(): void {
  if (document.getElementById("hud-rgb-planes-css")) return;
  const s = document.createElement("style");
  s.id = "hud-rgb-planes-css";
  s.textContent = [
    "#hud-rgb-planes{position:relative;z-index:20;margin:8px 0 12px;border:1px solid rgba(250,204,21,.35);border-radius:12px;background:rgba(5,10,18,.9);overflow:hidden}",
    "#hud-rgb-planes .rgb-chrome{display:flex;flex-wrap:wrap;gap:6px;align-items:center;padding:6px 10px;border-bottom:1px solid #1e293b;font:10px/1.3 ui-monospace,monospace;color:#fde68a}",
    "#hud-rgb-planes .rgb-chrome b{color:#86efac}",
    "#hud-rgb-planes .rgb-chrome .over-mark{color:#fde047;letter-spacing:.08em}",
    "#hud-rgb-planes .rgb-chrome .grx-vbtn.on{border-color:#facc15;color:#fde68a}",
    "#hud-over-origin{margin-left:auto;color:#7dd3fc;font-variant-numeric:tabular-nums}",
    "#hud-rgb-host{perspective:2000px;perspective-origin:50% 28%;min-height:42vh;padding:6px;overflow:hidden}",
    "#hud-rgb-eyes{display:grid;grid-template-columns:1fr 1fr 1fr;gap:0;min-height:40vh;transform:rotateX(14deg) translateZ(-40px) scale(.94);transform-style:preserve-3d;transform-origin:center top}",
    "#hud-rgb-eyes .plane{display:flex;flex-direction:column;min-width:0;background:#05080c;border-right:1px solid #1c2430;transform-style:preserve-3d}",
    "#hud-rgb-eyes .plane:last-child{border-right:0}",
    '#hud-rgb-eyes .plane[data-rgb="R"]{transform:rotateY(14deg) translateZ(4px);border-top:2px solid #e74c3c}',
    '#hud-rgb-eyes .plane[data-rgb="G"]{transform:rotateY(0deg) translateZ(22px);border-top:2px solid #2ecc71}',
    '#hud-rgb-eyes .plane[data-rgb="B"]{transform:rotateY(-14deg) translateZ(4px);border-top:2px solid #3498db}',
    "#hud-rgb-eyes .plane-bar{height:18px;display:flex;align-items:center;gap:6px;padding:0 8px;font:8px/1 ui-monospace,monospace;letter-spacing:.06em;text-transform:uppercase;background:#0e141c;opacity:.9}",
    '#hud-rgb-eyes .plane[data-rgb="R"] .plane-bar{color:#e74c3c}',
    '#hud-rgb-eyes .plane[data-rgb="G"] .plane-bar{color:#2ecc71}',
    '#hud-rgb-eyes .plane[data-rgb="B"] .plane-bar{color:#3498db}',
    "#hud-rgb-eyes iframe{border:0;width:100%;flex:1;min-height:36vh;background:#000}",
    '#hud-rgb-planes[data-farther="1"]::before{content:"FARTHER VIEW · gAIa · HUD";position:absolute;top:4px;right:10px;z-index:9;font:9px ui-monospace,monospace;color:#7dd3fc;pointer-events:none}',
    'html[data-rgb-planes="0"] #hud-rgb-planes{display:none}',
    "#pi-compose.mode-rgb .pi-seam{display:none!important}",
    "#pi-compose.mode-rgb #pi-viz:not(.in-aperture),#pi-compose.mode-rgb #pi-feel:not(.in-aperture){display:none!important}",
    "#pi-compose.mode-rgb #pi-viz.in-aperture,#pi-compose.mode-rgb #pi-feel.in-aperture{display:block!important}",
    "#pi-compose.mode-rgb #hud-rgb-planes{position:absolute;inset:0;z-index:8;margin:0;border:0;border-radius:0;display:flex;flex-direction:column}",
    "#pi-compose.mode-rgb #hud-rgb-host{flex:1;min-height:0}",
    "#pi-compose.mode-rgb #hud-rgb-eyes{height:100%;min-height:0}",
    "#pi-compose.mode-rgb #hud-rgb-eyes iframe{min-height:0;height:100%}",
    "@media(max-width:900px){#hud-rgb-eyes{grid-template-columns:1fr;transform:none}#hud-rgb-eyes .plane{transform:none!important;min-height:28vh}}",
  ].join("");
  document.head.appendChild(s);
}

export function fanOriginToEyes(detail: { lat?: number; lon?: number; zoom?: number; id?: string; label?: string } | null): void {
  if (!detail || typeof detail.lat !== "number" || typeof detail.lon !== "number") return;
  lastOrigin = { lat: detail.lat, lon: detail.lon, zoom: detail.zoom, at: Date.now() };
  const over = document.getElementById("hud-over-origin");
  if (over) over.textContent = `ORIGIN · ${detail.lat.toFixed(6)} · ${detail.lon.toFixed(6)}`;
  const msg = { type: "origin", lat: detail.lat, lon: detail.lon, zoom: detail.zoom || 13, source: "hud-over", at: Date.now() };
  const nullMsg = {
    type: "gaia-null",
    null: { lat: detail.lat, lon: detail.lon, id: detail.id || "surface-null", label: detail.label || "ORIGIN" },
  };
  document.querySelectorAll("#hud-rgb-eyes iframe").forEach((fr) => {
    try {
      (fr as HTMLIFrameElement).contentWindow?.postMessage(msg, "*");
    } catch {
      /* ignore */
    }
    try {
      (fr as HTMLIFrameElement).contentWindow?.postMessage(nullMsg, "*");
    } catch {
      /* ignore */
    }
  });
}

function bindOverSync(): void {
  const w = window as unknown as { __gaiaRgbOverSync?: number };
  if (w.__gaiaRgbOverSync) return;
  w.__gaiaRgbOverSync = 1;
  window.addEventListener("gaia-null", ((ev: CustomEvent) => fanOriginToEyes(ev.detail)) as EventListener);
  window.addEventListener("gaia-origin", ((ev: CustomEvent) => fanOriginToEyes(ev.detail)) as EventListener);
  window.addEventListener("message", (ev) => {
    const d = ev.data as { type?: string; source?: string; null?: { lat: number; lon: number } } | null;
    if (!d) return;
    if (d.type === "origin" && d.source !== "hud-over") fanOriginToEyes(d as { lat: number; lon: number });
    if (d.type === "gaia-null" && d.null) fanOriginToEyes(d.null);
  });
  try {
    if (typeof BroadcastChannel !== "undefined") {
      const bc = new BroadcastChannel("footprint-origin-v1");
      bc.onmessage = (ev) => {
        const m = ev.data;
        if (m && m.type === "origin") fanOriginToEyes(m);
      };
      const bc2 = new BroadcastChannel("gaia-origin-v1");
      bc2.onmessage = (ev) => {
        const m = ev.data;
        if (m && m.type === "origin") fanOriginToEyes(m);
      };
    }
  } catch {
    /* ignore */
  }
}

export function mount(host: HTMLElement | null): HTMLElement | null {
  if (!host) return null;
  ensureCss();
  bindOverSync();
  document.documentElement.dataset.stack = String(STACK_LAW);
  let box = document.getElementById("hud-rgb-planes");
  const already = !!(box && box.querySelector("#hud-rgb-host"));
  if (!box) {
    box = document.createElement("div");
    box.id = "hud-rgb-planes";
    box.setAttribute("data-law", LAW);
    box.setAttribute("data-over", "1");
    box.setAttribute("data-farther", "1");
    box.setAttribute("data-petal", "hud-rgb-planes");
    host.insertBefore(box, host.firstChild);
  }
  if (!already) {
    box.innerHTML =
      '<div id="hud-rgb-host" class="shared-sphere-mode" data-farther="1" data-shared="1" title="SHARED SPHERE · depth × width · one image"></div>';
  }
  document.documentElement.dataset.rgbPlanes = "1";
  document.documentElement.dataset.unifiedOver = "1";
  document.documentElement.dataset.farther = "1";
  document.documentElement.dataset.sharedSphere = "1";
  try {
    (window as unknown as { GaiaUnifiedFront?: { mountFront?: (el: ParentNode) => void } }).GaiaUnifiedFront?.mountFront?.(
      box.parentNode || document.getElementById("pi-compose") || document.body,
    );
  } catch {
    /* ignore */
  }
  window.setTimeout(() => {
    try {
      const afterSphere = () => {
        const unify = () => {
          try {
            (window as unknown as { GaiaUnifyOne?: { mountIntoAperture?: () => void } }).GaiaUnifyOne?.mountIntoAperture?.();
          } catch {
            /* ignore */
          }
        };
        const Ap = (window as unknown as { GaiaApertureCross?: { mountIntoRgbHost?: () => void } }).GaiaApertureCross;
        if (Ap?.mountIntoRgbHost) {
          Ap.mountIntoRgbHost();
          window.setTimeout(unify, 80);
        } else if (!document.querySelector('script[src*="hud-aperture-cross"]')) {
          const a = document.createElement("script");
          a.src = "/static/js/redox/emitted/hud-aperture-cross.js?v=11";
          if (!document.querySelector('script[src*="hud-unify-one"]')) {
            const u = document.createElement("script");
            u.src = "/static/js/redox/emitted/hud-unify-one.js?v=2";
            document.head.appendChild(u);
          }
          a.onload = () => {
            (window as unknown as { GaiaApertureCross?: { mountIntoRgbHost?: () => void } }).GaiaApertureCross?.mountIntoRgbHost?.();
            window.setTimeout(unify, 80);
          };
          document.head.appendChild(a);
        }
      };
      const Sp = (window as unknown as { GaiaSharedSphere?: { mountIntoRgbHost?: () => void } }).GaiaSharedSphere;
      if (Sp?.mountIntoRgbHost) {
        Sp.mountIntoRgbHost();
        afterSphere();
      } else if (!document.querySelector('script[src*="hud-shared-sphere"]')) {
        const s = document.createElement("script");
        s.src = "/static/js/redox/emitted/hud-shared-sphere.js?v=3";
        s.onload = () => {
          (window as unknown as { GaiaSharedSphere?: { mountIntoRgbHost?: () => void } }).GaiaSharedSphere?.mountIntoRgbHost?.();
          afterSphere();
        };
        document.head.appendChild(s);
      } else {
        afterSphere();
      }
    } catch {
      /* ignore */
    }
  }, 30);
  return box;
}

export function setEnabled(on: boolean): void {
  document.documentElement.dataset.rgbPlanes = on ? "1" : "0";
  const stage = document.getElementById("pi-compose");
  if (stage) {
    stage.classList.toggle("mode-rgb", !!on);
    if (on) ["mode-compose", "mode-split", "mode-viz", "mode-feel"].forEach((c) => stage.classList.remove(c));
  }
  try {
    window.dispatchEvent(new CustomEvent("gaia-rgb-planes", { detail: { on: !!on, law: LAW, planes: PLANES } }));
  } catch {
    /* ignore */
  }
}

export function isPlaneChild(): boolean {
  const q = new URLSearchParams(location.search);
  const rgb = String(q.get("rgb") || "").toUpperCase();
  if (rgb === "R" || rgb === "G" || rgb === "B") return true;
  if (q.get("pane") === "1" || q.get("suppressGuide") === "1") return true;
  if (window !== window.top) {
    try {
      if (window.parent?.document?.getElementById("hud-rgb-planes")) return true;
    } catch {
      /* ignore */
    }
  }
  return false;
}

export function mountOnSenses(): void {
  if (isPlaneChild()) return;
  const stage =
    document.getElementById("hud-stage") || document.getElementById("hud-one") || document.querySelector("main.sn-wrap");
  if (!stage) return;
  mount(stage as HTMLElement);
}

export function mountOnPiIde(): void {
  const stage = document.getElementById("pi-compose");
  if (!stage) return;
  const box = mount(stage);
  if (box) setEnabled(true);
}

export function boot(): void {
  ensureCss();
  if (isPlaneChild()) {
    document.documentElement.dataset.rgbPlanes = "0";
    document.documentElement.dataset.rgbEye =
      String(new URLSearchParams(location.search).get("rgb") || "").toUpperCase() || "1";
    return;
  }
  const q = new URLSearchParams(location.search);
  const want =
    q.get("mode") === "rgb" ||
    q.get("rgb") === "1" ||
    q.get("planes") === "rgb" ||
    location.pathname.indexOf("dual-ide") >= 0;
  if (document.getElementById("pi-compose")) mountOnPiIde();
  else if (document.getElementById("hud-stage") || document.getElementById("hud-one")) {
    mountOnSenses();
    setEnabled(true);
    window.addEventListener("gaia-hud-edge", () => {
      mountOnSenses();
      setEnabled(true);
    });
    window.addEventListener("gaia-hud-cam", ((ev: CustomEvent) => {
      if (ev.detail && (ev.detail.spot === "desk" || ev.detail.layer === 2)) {
        mountOnSenses();
        setEnabled(true);
      }
    }) as EventListener);
  }
  if (want || document.getElementById("hud-stage") || document.getElementById("hud-one")) setEnabled(true);
}

const api = {
  v: 6,
  rna: true,
  law: LAW,
  planes: PLANES,
  mount,
  mountOnSenses,
  mountOnPiIde,
  setEnabled,
  isPlaneChild,
  fanOriginToEyes,
  boot,
  stack: STACK_LAW,
  legacyGlobal: "GaiaRgbPlanes",
};
register("hud-rgb-planes", api);
(window as unknown as Record<string, unknown>).GaiaRgbPlanes = api;
if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
else boot();
export { api as hudRgbPlanes };
