/**
 * hud-shared-sphere — ONE shared globe sphere · depth × width (RNA).
 * RGB eyes are optical cuts through the SAME sphere (not 3 pages).
 * Protein: emitted/hud-shared-sphere.js
 */
import { register } from "../amalgam-bus";
import { STACK_LAW } from "../types/common";

const MERCA = "/static/mercator.png";
const LAW = "all eyes see ALL · each through its own spectrum · GREEN = widest";

type Wedge = {
  id: string;
  tense: string;
  day: string;
  nm: number;
  note: string;
  hz: number;
  fov: number;
  color: string;
  hours: number;
  azBias: number;
};

type SphereState = {
  lat: number;
  lon: number;
  rotY: number;
  rotX: number;
  spinning: boolean;
  img: HTMLImageElement | null;
  ready: boolean;
  raf: number;
  spot: string;
  activeSpectrum: string;
};

const WEDGES: Wedge[] = [
  { id: "R", tense: "was", day: "dawn", nm: 660, note: "G#4", hz: 413, fov: 0.72, color: "rgba(231,76,60,.55)", hours: -6, azBias: -0.55 },
  { id: "G", tense: "is", day: "noon", nm: 535, note: "C5", hz: 510, fov: 1.0, color: "rgba(46,204,113,.45)", hours: 0, azBias: 0 },
  { id: "B", tense: "will", day: "dusk", nm: 460, note: "D#5", hz: 593, fov: 0.78, color: "rgba(52,152,219,.55)", hours: 6, azBias: 0.55 },
];

const state: SphereState = {
  lat: 42.6890292,
  lon: -84.5431238,
  rotY: 0,
  rotX: 0.18,
  spinning: true,
  img: null,
  ready: false,
  raf: 0,
  spot: "desk",
  activeSpectrum: "G",
};

function ensureCss(): void {
  if (document.getElementById("hud-shared-sphere-css")) return;
  const s = document.createElement("style");
  s.id = "hud-shared-sphere-css";
  s.textContent = [
    "#hud-shared-sphere{position:relative;flex:1;min-height:0;height:100%;width:100%;background:radial-gradient(ellipse at 50% 42%,#0b1524 0%,#03050a 70%);overflow:hidden;isolation:isolate}",
    "#hud-shared-sphere canvas.sphere-core{position:absolute;inset:0;width:100%;height:100%;display:block}",
    "#hud-shared-sphere .sphere-depth{position:absolute;inset:0;pointer-events:none;background:radial-gradient(ellipse 58% 52% at 50% 46%,transparent 42%,rgba(0,0,0,.55) 78%,rgba(0,0,0,.88) 100%)}",
    "#hud-shared-sphere .sphere-width{position:absolute;left:8%;right:8%;top:12%;bottom:18%;border:1px solid rgba(125,211,252,.18);border-radius:50%;pointer-events:none;box-shadow:inset 0 0 60px rgba(45,212,191,.08),0 0 40px rgba(250,204,21,.05)}",
    "#hud-shared-sphere .wedge{position:absolute;top:0;bottom:0;pointer-events:none;mix-blend-mode:screen}",
    "#hud-shared-sphere .wedge.R{left:0;width:26%;opacity:.42;background:linear-gradient(90deg,rgba(231,76,60,.55),transparent);border-top:2px solid #e74c3c}",
    "#hud-shared-sphere .wedge.G{left:18%;width:64%;opacity:.28;background:linear-gradient(180deg,rgba(46,204,113,.4),transparent 55%);border-top:3px solid #2ecc71;z-index:2}",
    "#hud-shared-sphere .wedge.B{right:0;left:auto;width:26%;opacity:.42;background:linear-gradient(270deg,rgba(52,152,219,.55),transparent);border-top:2px solid #3498db}",
    "#hud-shared-sphere .wedge.G.hot{opacity:.4;box-shadow:inset 0 0 40px rgba(46,204,113,.2)}",
    "#hud-shared-sphere .wedge-lab{position:absolute;top:8px;font:9px/1.2 ui-monospace,monospace;letter-spacing:.06em;text-transform:uppercase;padding:3px 9px;border-radius:999px;background:rgba(5,8,15,.82)}",
    "#hud-shared-sphere .wedge.R .wedge-lab{left:8px;color:#e74c3c}",
    "#hud-shared-sphere .wedge.G .wedge-lab{left:50%;transform:translateX(-50%);color:#86efac;border:1px solid #2ecc71}",
    "#hud-shared-sphere .wedge.B .wedge-lab{right:8px;color:#3498db}",
    "#hud-shared-sphere .sphere-meta{position:absolute;left:12px;bottom:10px;z-index:4;font:10px ui-monospace,monospace;color:#86efac;background:rgba(5,8,15,.8);padding:3px 9px;border-radius:999px;border:1px solid #2dd4bf55}",
    "#hud-shared-sphere .sphere-hint{position:absolute;right:12px;bottom:10px;z-index:4;font:9px ui-monospace,monospace;color:#7dd3fc;max-width:48%;text-align:right}",
    "#hud-rgb-host.shared-sphere-mode #hud-rgb-eyes{display:none!important}",
    "#hud-rgb-host.shared-sphere-mode{display:flex;flex-direction:column;padding:0;perspective:none}",
    "#pi-compose.mode-rgb #hud-shared-sphere{flex:1;min-height:0}",
  ].join("");
  document.head.appendChild(s);
}

function lonLatToXY(
  lat: number,
  lon: number,
  cx: number,
  cy: number,
  R: number,
  rotX: number,
  rotY: number,
): { x: number; y: number; z: number; persp: number; visible: boolean } | null {
  const φ = (lat * Math.PI) / 180;
  const λ = (lon * Math.PI) / 180 + rotY;
  const x = Math.cos(φ) * Math.sin(λ);
  const y = Math.sin(φ);
  const z = Math.cos(φ) * Math.cos(λ);
  const y2 = y * Math.cos(rotX) - z * Math.sin(rotX);
  const z2 = y * Math.sin(rotX) + z * Math.cos(rotX);
  if (z2 < -0.05) return null;
  const persp = 1.35 / (1.35 + z2);
  return {
    x: cx + x * R * persp,
    y: cy - y2 * R * persp,
    z: z2,
    persp,
    visible: z2 > -0.02,
  };
}

function sunDir(hours: number): { x: number; y: number; z: number } {
  const a = (hours / 24) * Math.PI * 2;
  return { x: Math.sin(a), y: 0.15, z: Math.cos(a) };
}

export function paint(c: HTMLCanvasElement | null): void {
  if (!c) return;
  const ctx = c.getContext("2d");
  if (!ctx) return;
  const w = c.width;
  const h = c.height;
  ctx.clearRect(0, 0, w, h);

  const cx = w * 0.5;
  const cy = h * 0.48;
  const R = Math.min(w, h) * 0.38;
  const Rx = R * 1.08;
  const Ry = R * 0.92;

  const g = ctx.createRadialGradient(cx, cy, R * 0.2, cx, cy, R * 1.6);
  g.addColorStop(0, "#0a1628");
  g.addColorStop(1, "#02040a");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, w, h);

  ctx.save();
  ctx.beginPath();
  ctx.ellipse(cx, cy, Rx, Ry, 0, 0, Math.PI * 2);
  ctx.clip();

  ctx.fillStyle = "#0a3d5c";
  ctx.fillRect(cx - Rx - 2, cy - Ry - 2, Rx * 2 + 4, Ry * 2 + 4);

  if (state.img && state.img.complete) {
    const img = state.img;
    const iw = img.naturalWidth || img.width;
    const ih = img.naturalHeight || img.height;
    const step = Math.max(1.5, Ry / 90);
    for (let row = 0; row <= Ry * 2; row += step) {
      const ny = (row - Ry) / Ry;
      if (ny <= -1 || ny >= 1) continue;
      const lat = Math.asin(Math.max(-1, Math.min(1, -ny)));
      const cosLat = Math.cos(lat);
      if (cosLat < 0.02) continue;
      const halfW = Math.sqrt(Math.max(0, 1 - ny * ny));
      const segW = Rx * halfW * 2;
      if (segW < 2) continue;
      const lonCenter = (-state.rotY * 180) / Math.PI;
      const lonSpan = 180 * halfW;
      let sx = (((lonCenter - lonSpan / 2) + 180) / 360) * iw;
      sx = ((sx % iw) + iw) % iw;
      const sy = ((90 - (lat * 180) / Math.PI) / 180) * ih;
      const sw = Math.max(2, (lonSpan / 360) * iw);
      const dw = segW;
      const dh = step + 0.8;
      try {
        if (sx + sw <= iw) {
          ctx.drawImage(img, sx, Math.max(0, Math.min(ih - 1, sy)), sw, 1.5, cx - dw / 2, cy - Ry + row, dw, dh);
        } else {
          const w1 = iw - sx;
          const w2 = sw - w1;
          const dw1 = dw * (w1 / sw);
          ctx.drawImage(img, sx, Math.max(0, Math.min(ih - 1, sy)), w1, 1.5, cx - dw / 2, cy - Ry + row, dw1, dh);
          ctx.drawImage(img, 0, Math.max(0, Math.min(ih - 1, sy)), w2, 1.5, cx - dw / 2 + dw1, cy - Ry + row, dw - dw1, dh);
        }
      } catch {
        /* ignore */
      }
    }
  }

  const shade = ctx.createRadialGradient(cx - Rx * 0.25, cy - Ry * 0.3, R * 0.1, cx, cy, R * 1.05);
  shade.addColorStop(0, "rgba(255,255,255,.12)");
  shade.addColorStop(0.45, "rgba(0,0,0,0)");
  shade.addColorStop(1, "rgba(0,0,0,.72)");
  ctx.fillStyle = shade;
  ctx.beginPath();
  ctx.ellipse(cx, cy, Rx, Ry, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  ctx.beginPath();
  ctx.ellipse(cx, cy, Rx, Ry, 0, 0, Math.PI * 2);
  ctx.strokeStyle = "rgba(125,211,252,.55)";
  ctx.lineWidth = 1.5;
  ctx.stroke();

  ctx.beginPath();
  ctx.ellipse(cx, cy, Rx * 0.98, Ry * 0.22, 0, 0, Math.PI * 2);
  ctx.strokeStyle = "rgba(250,204,21,.25)";
  ctx.stroke();

  const p = lonLatToXY(state.lat, state.lon, cx, cy, (Rx + Ry) / 2, state.rotX, state.rotY);
  if (p && p.visible) {
    ctx.beginPath();
    ctx.arc(p.x, p.y, 5 * p.persp, 0, Math.PI * 2);
    ctx.fillStyle = "#fde047";
    ctx.fill();
    ctx.strokeStyle = "#fff";
    ctx.lineWidth = 1;
    ctx.stroke();
    ctx.fillStyle = "#fde68a";
    ctx.font = "10px ui-monospace,monospace";
    ctx.fillText("ORIGIN", p.x + 8, p.y - 6);

    WEDGES.forEach((wd) => {
      const sun = sunDir(wd.hours);
      const len = R * 0.55;
      ctx.beginPath();
      ctx.moveTo(p.x, p.y);
      ctx.lineTo(p.x + sun.x * len, p.y - sun.y * len - Math.abs(wd.azBias) * 8);
      ctx.strokeStyle = wd.color;
      ctx.lineWidth = 2;
      ctx.stroke();
    });
  }

  ctx.fillStyle = "rgba(125,211,252,.7)";
  ctx.font = "9px ui-monospace,monospace";
  ctx.fillText("WIDTH", cx - 16, cy + Ry + 16);
  ctx.save();
  ctx.translate(cx + Rx + 14, cy);
  ctx.rotate(-Math.PI / 2);
  ctx.fillText("DEPTH", 0, 0);
  ctx.restore();
}

function resize(c: HTMLCanvasElement, host: HTMLElement): void {
  const r = host.getBoundingClientRect();
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  c.width = Math.max(320, Math.floor(r.width * dpr));
  c.height = Math.max(240, Math.floor(r.height * dpr));
}

function loop(c: HTMLCanvasElement): void {
  if (state.spinning) state.rotY += 0.0025;
  paint(c);
  state.raf = requestAnimationFrame(() => {
    loop(c);
  });
}

function loadImg(cb: () => void): void {
  if (state.img) return cb();
  const img = new Image();
  img.onload = () => {
    state.img = img;
    state.ready = true;
    cb();
  };
  img.onerror = () => {
    state.ready = true;
    cb();
  };
  img.src = MERCA;
}

export function setOrigin(lat?: number, lon?: number): void {
  if (typeof lat === "number") state.lat = lat;
  if (typeof lon === "number") state.lon = lon;
  const meta = document.getElementById("sphere-meta");
  if (meta) meta.textContent = `SHARED SPHERE · ${state.lat.toFixed(4)} · ${state.lon.toFixed(4)}`;
}

export function mount(host: HTMLElement | null): HTMLElement | null {
  if (!host) return null;
  ensureCss();
  host.classList.add("shared-sphere-mode");
  let box = document.getElementById("hud-shared-sphere");
  if (!box) {
    box = document.createElement("div");
    box.id = "hud-shared-sphere";
    box.setAttribute("data-shared", "1");
    box.setAttribute("aria-label", "shared globe sphere · depth × width · one image");
    host.appendChild(box);
  }
  box.innerHTML =
    '<canvas class="sphere-core" id="sphere-core"></canvas>' +
    '<div class="sphere-depth" aria-hidden="true"></div>' +
    '<div class="sphere-width" aria-hidden="true"></div>' +
    '<div class="wedge R" data-fov="0.72"><span class="wedge-lab">R · 660nm · dawn · narrow</span></div>' +
    '<div class="wedge G hot" data-fov="1.0" title="GREEN = widest · photopic peak · sees ALL through green spectrum"><span class="wedge-lab">G · 535nm · noon · WIDEST</span></div>' +
    '<div class="wedge B" data-fov="0.78"><span class="wedge-lab">B · 460nm · dusk · narrow</span></div>' +
    '<div class="sphere-meta" id="sphere-meta">SHARED SPHERE · all eyes see ALL</div>' +
    '<div class="sphere-hint">each eye = own spectrum filter · GREEN widest (535nm · C5)</div>';

  const c = box.querySelector("#sphere-core") as HTMLCanvasElement | null;
  if (!c) return box;
  resize(c, box);
  const n = (window as unknown as { GaiaNull?: { get?: () => { lat: number; lon: number } } }).GaiaNull?.get?.();
  if (n) setOrigin(n.lat, n.lon);

  loadImg(() => {
    cancelAnimationFrame(state.raf);
    loop(c);
  });

  window.addEventListener("resize", () => {
    resize(c, box!);
    paint(c);
  });

  let dragging = false;
  let lx = 0;
  let ly = 0;
  box.addEventListener("pointerdown", (e: PointerEvent) => {
    dragging = true;
    lx = e.clientX;
    ly = e.clientY;
    state.spinning = false;
    box!.setPointerCapture(e.pointerId);
  });
  box.addEventListener("pointermove", (e: PointerEvent) => {
    if (!dragging) return;
    state.rotY += (e.clientX - lx) * 0.005;
    state.rotX = Math.max(-1.1, Math.min(1.1, state.rotX + (e.clientY - ly) * 0.004));
    lx = e.clientX;
    ly = e.clientY;
  });
  box.addEventListener("pointerup", () => {
    dragging = false;
    setTimeout(() => {
      state.spinning = true;
    }, 1800);
  });

  window.addEventListener("gaia-null", ((ev: CustomEvent) => {
    if (ev.detail) setOrigin(ev.detail.lat, ev.detail.lon);
  }) as EventListener);
  window.addEventListener("gaia-origin", ((ev: CustomEvent) => {
    if (ev.detail) setOrigin(ev.detail.lat, ev.detail.lon);
  }) as EventListener);
  window.addEventListener("gaia-unified-spot", ((ev: CustomEvent) => {
    const spot = ev.detail && ev.detail.spot;
    state.spot = spot || state.spot;
    if (spot === "earth") state.rotX = 0.05;
    if (spot === "desk") state.rotX = 0.18;
    if (spot === "membrane" || spot === "skunky") state.rotX = 0.32;
    state.spinning = true;
  }) as EventListener);

  document.documentElement.dataset.sharedSphere = "1";
  return box;
}

export function mountIntoRgbHost(): HTMLElement | null {
  const host = document.getElementById("hud-rgb-host");
  if (!host) return null;
  return mount(host);
}

const api = {
  v: 3,
  rna: true,
  law: LAW,
  wedges: WEDGES,
  mount,
  mountIntoRgbHost,
  setOrigin,
  state,
  paint,
  widest: "G",
  stack: STACK_LAW,
  legacyGlobal: "GaiaSharedSphere",
};
register("hud-shared-sphere", api);
(window as unknown as Record<string, unknown>).GaiaSharedSphere = api;
export { api as hudSharedSphere };
