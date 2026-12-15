/**
 * hud-dual-ide-inject — dual-ide (#pi-compose) INTO main HUD senses stage (RNA).
 * Protein: emitted/hud-dual-ide-inject.js
 */
import { register } from "../amalgam-bus";
import { STACK_LAW } from "../types/common";

const LAW = "dual-ide INTO HUD · viz ⟂ feel · RGB OVER";
const MODES = ["rgb", "compose", "split", "viz", "feel"];

function isEyeChild(): boolean {
  try {
    const w = window as unknown as { GaiaRgbPlanes?: { isPlaneChild?: () => boolean } };
    if (w.GaiaRgbPlanes?.isPlaneChild?.()) return true;
    const q = new URLSearchParams(location.search);
    const rgb = String(q.get("rgb") || "").toUpperCase();
    if (rgb === "R" || rgb === "G" || rgb === "B") return true;
    if (q.get("pane") === "1" || q.get("suppressGuide") === "1" || q.get("farther") === "1") return true;
    if (window !== window.top) return true;
  } catch {
    /* ignore */
  }
  return false;
}

function ensureCss(): void {
  if (document.getElementById("hud-dual-ide-inject-css")) return;
  const s = document.createElement("style");
  s.id = "hud-dual-ide-inject-css";
  s.textContent = [
    "#hud-stage{position:relative;min-height:58vh}",
    "#hud-stage > #pi-compose{position:absolute;inset:0;z-index:6;isolation:isolate;display:flex;flex-direction:column;background:#03050a;border:1px solid #1e293b;border-radius:10px;overflow:hidden}",
    "#hud-stage #pi-null-sphere{position:absolute;inset:0;z-index:1;display:flex;align-items:center;justify-content:center;pointer-events:none}",
    "#hud-stage #pi-null-sphere canvas{width:min(88vmin,820px);height:min(88vmin,820px);border-radius:50%;opacity:.5}",
    "#hud-stage .pi-layer{position:absolute;inset:0;z-index:2;border:0;background:transparent}",
    "#hud-stage .pi-layer iframe{position:absolute;inset:0;width:100%;height:100%;border:0;background:#000}",
    "#hud-stage #pi-viz{z-index:3;clip-path:polygon(0 0,58% 0,42% 100%,0 100%);opacity:.92;mix-blend-mode:screen}",
    "#hud-stage #pi-feel{z-index:4;clip-path:polygon(42% 0,100% 0,100% 100%,58% 100%);opacity:.78;mix-blend-mode:lighten}",
    "#hud-stage .pi-lab{position:absolute;z-index:6;top:8px;padding:2px 8px;border-radius:999px;font:9px ui-monospace,monospace;letter-spacing:.06em;text-transform:uppercase;pointer-events:none;background:rgba(5,8,15,.75);border:1px solid #334155}",
    "#hud-stage #pi-viz .pi-lab{left:10px;color:#7dd3fc}",
    "#hud-stage #pi-feel .pi-lab{right:10px;color:#86efac}",
    "#hud-stage .pi-seam{position:absolute;z-index:5;top:0;bottom:0;left:50%;width:2px;transform:translateX(-50%);background:linear-gradient(180deg,transparent,#fde047aa,transparent);pointer-events:none;opacity:.5}",
    "#hud-stage #pi-compose.mode-split #pi-viz{clip-path:none;width:50%;right:auto;mix-blend-mode:normal;opacity:1}",
    "#hud-stage #pi-compose.mode-split #pi-feel{clip-path:none;width:50%;left:50%;mix-blend-mode:normal;opacity:1}",
    "#hud-stage #pi-compose.mode-viz #pi-feel{opacity:0;pointer-events:none}",
    "#hud-stage #pi-compose.mode-viz #pi-viz{clip-path:none;opacity:1;mix-blend-mode:normal}",
    "#hud-stage #pi-compose.mode-feel #pi-viz{opacity:0;pointer-events:none}",
    "#hud-stage #pi-compose.mode-feel #pi-feel{clip-path:none;opacity:1;mix-blend-mode:normal}",
    "#hud-stage #pi-compose.mode-rgb #pi-viz,#hud-stage #pi-compose.mode-rgb #pi-feel,#hud-stage #pi-compose.mode-rgb .pi-seam,#hud-stage #pi-compose.mode-rgb #pi-null-sphere{display:none!important}",
    "#hud-stage #pi-compose.mode-rgb #hud-rgb-planes{position:absolute;inset:0;z-index:8;margin:0;border:0;border-radius:0;display:flex;flex-direction:column}",
    'html[data-dual-ide="1"] #hud-ouroboros{display:none!important}',
    'html[data-dual-ide="1"] #hud-unified-front [data-pi-mode].on{border-color:#facc15;color:#fde68a;background:rgba(250,204,21,.1)}',
    "@media(max-width:820px){#hud-stage #pi-compose:not(.mode-rgb) #pi-viz,#hud-stage #pi-compose:not(.mode-rgb) #pi-feel{clip-path:none;mix-blend-mode:normal;opacity:1}#hud-stage #pi-compose:not(.mode-rgb) #pi-viz{height:52%;bottom:auto}#hud-stage #pi-compose:not(.mode-rgb) #pi-feel{top:48%;height:52%}}",
  ].join("");
  document.head.appendChild(s);
}

function eyeSrc(hash?: string): string {
  return `/senses?pane=1&suppressGuide=1&trueLocal=1&farther=1&_v=dual1#${hash || "ouroboros"}`;
}

export function mountCompose(stage: HTMLElement | null): HTMLElement | null {
  if (!stage || document.getElementById("pi-compose")) return document.getElementById("pi-compose");
  ensureCss();
  const box = document.createElement("div");
  box.id = "pi-compose";
  box.className = "mode-rgb";
  box.setAttribute("data-law", LAW);
  box.setAttribute("data-petal", "hud-dual-ide-inject");
  box.innerHTML = `
    <div id="pi-null-sphere" aria-hidden="true"></div>
    <div class="pi-seam" aria-hidden="true"></div>
    <section id="pi-viz" class="pi-layer" aria-label="visualization layer · ouroboros">
      <div class="pi-lab">LEFT · VIZ · EARTH</div>
      <iframe title="π visualization · ouroboros" loading="lazy" allow="autoplay"></iframe>
    </section>
    <section id="pi-feel" class="pi-layer" aria-label="human feel layer">
      <div class="pi-lab">RIGHT · FEEL · MEMBRANE</div>
      <iframe title="π feel · chipmunk" loading="lazy" allow="autoplay; microphone"></iframe>
    </section>`;
  stage.appendChild(box);
  window.setTimeout(() => {
    const viz = box.querySelector("#pi-viz iframe") as HTMLIFrameElement | null;
    const feel = box.querySelector("#pi-feel iframe") as HTMLIFrameElement | null;
    if (viz && !viz.src) viz.src = eyeSrc("ouroboros");
    if (feel && !feel.src) feel.src = "/static/chipmunk-face.htm?in=pi-ide";
  }, 120);
  document.documentElement.dataset.dualIde = "1";
  document.documentElement.dataset.piIde = "rgb";
  document.documentElement.dataset.stack = String(STACK_LAW);
  return box;
}

function ensurePiIdeScript(cb?: () => void): void {
  if ((window as unknown as { GaiaPiIde?: unknown }).GaiaPiIde) {
    cb?.();
    return;
  }
  if (document.querySelector('script[src*="pi-ide-compose"]')) {
    let n = 0;
    const t = window.setInterval(() => {
      if ((window as unknown as { GaiaPiIde?: unknown }).GaiaPiIde || ++n > 40) {
        window.clearInterval(t);
        cb?.();
      }
    }, 50);
    return;
  }
  const s = document.createElement("script");
  s.src = "/static/js/redox/emitted/pi-ide-compose.js?v=47";
  s.onload = () => cb?.();
  document.head.appendChild(s);
}

function wireFrontModes(): void {
  const front = document.getElementById("hud-unified-front");
  if (!front || front.querySelector("[data-pi-mode]")) return;
  const row = front.querySelector(".uf-row");
  if (!row) return;
  const wrap = document.createElement("span");
  wrap.style.cssText = "display:inline-flex;gap:4px;flex-wrap:wrap;align-items:center";
  wrap.setAttribute("aria-label", "π IDE modes");
  MODES.forEach((m) => {
    const b = document.createElement("button");
    b.type = "button";
    b.setAttribute("data-pi-mode", m);
    b.textContent = m === "rgb" ? "RGB planes" : m;
    if (m === "rgb") b.classList.add("on", "hot");
    wrap.appendChild(b);
  });
  row.appendChild(wrap);
}

let injected = false;
export function inject(): HTMLElement | null {
  if (injected) return document.getElementById("pi-compose");
  if (isEyeChild()) return null;
  if (location.pathname.indexOf("dual-ide") >= 0) return null;
  const stage = document.getElementById("hud-stage");
  if (!stage) return null;
  injected = true;
  ensureCss();
  const box = mountCompose(stage);
  wireFrontModes();
  ensurePiIdeScript(() => {
    try {
      (window as unknown as { GaiaPiIde?: { setMode?: (m: string) => void } }).GaiaPiIde?.setMode?.("rgb");
    } catch {
      /* ignore */
    }
    try {
      const rgb = (window as unknown as {
        GaiaRgbPlanes?: { mountOnPiIde?: () => void; setEnabled?: (on: boolean) => void };
      }).GaiaRgbPlanes;
      rgb?.mountOnPiIde?.();
      rgb?.setEnabled?.(true);
    } catch {
      /* ignore */
    }
  });
  document.documentElement.dataset.dualIde = "1";
  return box;
}

export function boot(): void {
  if (isEyeChild()) return;
  if (!(document.getElementById("hud-stage") || document.getElementById("hud-one"))) return;
  inject();
  window.addEventListener("gaia-unified-spot", () => wireFrontModes());
  window.addEventListener("gaia-rgb-planes", () => {
    inject();
  });
}

const api = {
  v: 2,
  rna: true,
  law: LAW,
  inject,
  mountCompose,
  boot,
  stack: STACK_LAW,
  legacyGlobal: "GaiaDualIdeInject",
};
register("hud-dual-ide-inject", api);
(window as unknown as Record<string, unknown>).GaiaDualIdeInject = api;
if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
else boot();
export { api as hudDualIdeInject };
