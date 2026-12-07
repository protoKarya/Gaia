/**
 * hud-layer-cam — 1=1 spots · layers 1-2-3 · camera flies to YOU (RNA).
 * Protein: emitted/hud-layer-cam.js
 */
import { register } from "../amalgam-bus";
import { STACK_LAW } from "../types/common";

type Spot = {
  id: string;
  layer: number;
  label: string;
  tab?: string;
  az?: number;
  el?: number;
  zoom?: number;
  mounts?: string[];
  href?: string;
};

let SPOTS: Spot[] = [];
const LAYERS: Record<number, HTMLElement | null> = { 1: null, 2: null, 3: null };
const st = { layer: 2, spot: "desk", az: 0, el: 0, zoom: 1, rotating: false };

export function byId(id: string): Spot | null {
  for (let i = 0; i < SPOTS.length; i++) if (SPOTS[i].id === id) return SPOTS[i];
  return null;
}
export function byTab(tab: string): Spot | null {
  for (let i = 0; i < SPOTS.length; i++) if (SPOTS[i].tab === tab) return SPOTS[i];
  return null;
}

function ensureCss(): void {
  if (document.getElementById("hud-layer-cam-css")) return;
  const stEl = document.createElement("style");
  stEl.id = "hud-layer-cam-css";
  stEl.textContent = [
    "#hud-cam{position:relative;min-height:58vh;perspective:1400px;transform-style:preserve-3d;overflow:hidden}",
    "#hud-cam-rig{position:relative;min-height:58vh;transform-style:preserve-3d;transition:transform .55s cubic-bezier(.2,.8,.2,1)}",
    ".hud-layer{position:absolute;inset:0;padding:8px 4px 18px;transform-style:preserve-3d;transition:opacity .35s,filter .35s;overflow:auto}",
    '.hud-layer[data-layer="1"]{z-index:1}',
    '.hud-layer[data-layer="2"]{z-index:2}',
    '.hud-layer[data-layer="3"]{z-index:3}',
    ".hud-layer.is-far{opacity:.18;filter:blur(1.2px);pointer-events:none}",
    ".hud-layer.is-mid{opacity:.55;filter:saturate(.85);pointer-events:none}",
    ".hud-layer.is-focus{opacity:1;filter:none;pointer-events:auto;position:relative}",
    ".hud-spot{display:none;border:1px solid rgba(45,212,191,.28);border-radius:12px;padding:10px;margin:0 0 10px;background:rgba(5,10,18,.82)}",
    ".hud-spot.is-on{display:block}",
    ".hud-spot iframe{display:none!important}",
    'html[data-hud-spot="mirror"] .hud-spot[data-spot="mirror"],html[data-hud-spot="mirror"] #sn-as-above .aasb{transform:perspective(900px) rotateY(45deg) rotateX(6deg);transform-origin:center left;box-shadow:18px 12px 40px rgba(250,204,21,.12), -6px 0 0 rgba(45,212,191,.35)}',
    'html[data-hud-spot="mirror"] .hud-spot[data-spot="mirror"] h3 .sn-kv::after{content:" · INTRA 45°"}',
    "#hud-layer-rail{position:fixed;right:calc(var(--rail-r,12px) + 4px);top:50%;transform:translateY(-50%);z-index:140;display:flex;flex-direction:column;gap:6px}",
    "#hud-layer-rail button{width:42px;height:42px;border-radius:999px;border:1px solid rgba(250,204,21,.45);background:rgba(7,13,25,.9);color:#fde68a;font:700 11px/1 ui-monospace,monospace;cursor:pointer}",
    "#hud-layer-rail button.on{border-color:#4ade80;color:#86efac;box-shadow:0 0 14px rgba(74,222,128,.35)}",
    "#hud-spot-rail{display:flex;flex-wrap:wrap;gap:5px;margin:6px 0 10px}",
    "#hud-spot-rail .grx-vbtn.on{border-color:#facc15;color:#fde68a}",
    "body.hud-cam-3d #hud-tabs .sn-tab{opacity:.55}",
    "body.hud-cam-3d #hud-tabs .sn-tab.active{opacity:1}",
    'html[data-hud-layer="1"] body{--hud-layer-tint:#fde047}',
    'html[data-hud-layer="2"] body{--hud-layer-tint:#58a6ff}',
    'html[data-hud-layer="3"] body{--hud-layer-tint:#2dd4bf}',
  ].join("");
  document.head.appendChild(stEl);
}

export function applyTransform(): void {
  const rig = document.getElementById("hud-cam-rig");
  if (!rig) return;
  document.documentElement.dataset.stack = String(STACK_LAW);
  const z = (st.zoom - 1) * 180;
  rig.style.transform = `translateZ(${z.toFixed(1)}px) rotateX(${(-st.el).toFixed(2)}deg) rotateY(${st.az.toFixed(2)}deg)`;
  document.documentElement.dataset.hudLayer = String(st.layer);
  document.documentElement.dataset.hudSpot = st.spot;
  document.body.classList.add("hud-cam-3d");
  [1, 2, 3].forEach((L) => {
    const el = document.querySelector(`.hud-layer[data-layer="${L}"]`);
    if (!el) return;
    el.classList.remove("is-far", "is-mid", "is-focus");
    if (L === st.layer) el.classList.add("is-focus");
    else if (Math.abs(L - st.layer) === 1) el.classList.add("is-mid");
    else el.classList.add("is-far");
  });
  document.querySelectorAll(".hud-spot").forEach((n) => {
    n.classList.toggle("is-on", (n as HTMLElement).dataset.spot === st.spot);
  });
  document.querySelectorAll("#hud-layer-rail button").forEach((b) => {
    b.classList.toggle("on", Number((b as HTMLElement).dataset.layer) === st.layer);
  });
  document.querySelectorAll("#hud-spot-rail .grx-vbtn").forEach((b) => {
    b.classList.toggle("on", (b as HTMLElement).dataset.spot === st.spot);
  });
  document.querySelectorAll("#hud-tabs [data-tab]").forEach((b) => {
    const sp = byTab((b as HTMLElement).dataset.tab || "");
    b.classList.toggle("active", !!(sp && sp.id === st.spot));
  });
}

function shellHtml(): string {
  return `<div id="hud-layer-rail" aria-label="HUD layers 1-2-3">
    <button type="button" data-layer="3" title="L3 GUT">L3</button>
    <button type="button" data-layer="2" title="L2 BRAIN">L2</button>
    <button type="button" data-layer="1" title="L1 BODY">L1</button>
  </div>
  <div id="hud-spot-rail" aria-label="1=1 entity spots"></div>
  <div id="hud-cam"><div id="hud-cam-rig">
    <div class="hud-layer" data-layer="1" data-strand="body"></div>
    <div class="hud-layer" data-layer="2" data-strand="brain"></div>
    <div class="hud-layer" data-layer="3" data-strand="gut"></div>
  </div></div>`;
}

function spotCard(sp: Spot): string {
  let h = `<div class="hud-spot sn-box" data-spot="${sp.id}" data-layer="${sp.layer}">
    <h3><span>${sp.label.toUpperCase()} · L${sp.layer} · 1=1</span>
    <span class="sn-kv">az ${sp.az}° · zoom ${sp.zoom}</span></h3>
    <p class="sn-kv">camera flies here · no nested desk · pull-up only · ${STACK_LAW}</p>`;
  (sp.mounts || []).forEach((id) => {
    h += `<div id="${id}"></div>`;
  });
  if (sp.id === "skunky") {
    h += '<div id="sn-vine"></div><div class="sn-grid2"><div class="sn-box" id="sn-hex"></div><div class="sn-box" id="sn-atlas"></div></div>';
  }
  if (sp.id === "hire") {
    h += '<div id="sn-hire" class="sn-kv">kevin.primals.eco is the outer face · /api/resume</div>';
  }
  if (sp.href) {
    h += `<p><a class="grx-vbtn" href="${sp.href}">open ${sp.label} ↗</a> <span class="sn-kv">route pull · same spot</span></p>`;
  }
  return `${h}</div>`;
}

function mountIf(id: string, g: string): void {
  const el = document.getElementById(id);
  const api = (window as unknown as Record<string, { mount?: (el: HTMLElement) => void }>)[g];
  if (el && api?.mount) api.mount(el);
}

function mountSpotApis(sp: Spot, senses: Record<string, unknown> | null): void {
  const w = window as unknown as Record<string, unknown>;
  if (sp.id === "desk") {
    "biome-heart:GaiaBiomeHeart,outer-heart:GaiaOuterHeart,ν-pass:GaiaNeutrinoPass,rr-cube:GaiaRrCube,sn-campfire:GaiaCampfire,sn-ide-tri:GaiaIdeTri,sn-litho-desk:GaiaLithoDesk,sn-desks-mount:GaiaDesksEyes"
      .split(",")
      .forEach((p) => {
        const x = p.split(":");
        mountIf(x[0], x[1]);
      });
  }
  if (sp.id === "earth") {
    (w.GaiaAtHome as { mount?: (el: HTMLElement | null) => void } | undefined)?.mount?.(document.getElementById("sn-athome"));
    (w.GaiaGlobeLiveFeeds as { mount?: (el: HTMLElement | null) => void } | undefined)?.mount?.(
      document.getElementById("sn-live-feeds"),
    );
    mountIf("sn-perm-mount", "GaiaPerm");
    mountIf("sn-pi-win", "GaiaPiWindows");
    mountIf("sn-pi-globe", "GaiaPiSenses");
  }
  if (sp.id === "membrane") {
    (w.GaiaAtHome as { mount?: (el: HTMLElement | null) => void } | undefined)?.mount?.(document.getElementById("sn-athome"));
    (w.GaiaGlobeLiveFeeds as { mount?: (el: HTMLElement | null) => void } | undefined)?.mount?.(
      document.getElementById("sn-live-feeds"),
    );
    mountIf("sn-perm-mount", "GaiaPerm");
    mountIf("sn-membrane-earth", "GaiaMembraneEarth");
    const hex = document.getElementById("sn-hex");
    if (hex && senses && senses.hex_membrane_svg) hex.innerHTML = String(senses.hex_membrane_svg);
  }
  if (sp.id === "mirror") {
    const aasb = document.getElementById("sn-as-above");
    (w.GaiaAsAbove as { mount?: (el: HTMLElement, opts?: { compact?: boolean }) => void } | undefined)?.mount?.(aasb!, {
      compact: true,
    });
  }
  if (sp.id === "university") {
    (w.GaiaUniversity as { mount?: (el: HTMLElement | null) => void } | undefined)?.mount?.(
      document.getElementById("sn-gaia-university"),
    );
  }
  if (sp.id === "detroit") {
    (w.GaiaSurfaceWalk as { mount?: (el: HTMLElement | null) => void } | undefined)?.mount?.(
      document.getElementById("sn-surface-walk"),
    );
    mountIf("sn-detroit-triad", "GaiaDetroitDesk");
  }
  if (sp.id === "primals") mountIf("sn-primals-dogfood", "GaiaPrimalsDogfood");
  if (sp.id === "mesh") mountIf("sn-mesh-mount", "GaiaMeshCrosstalk");
  if (sp.id === "rain") mountIf("sn-rain-mount", "GaiaRainSurface");
  if (sp.id === "skin") {
    mountIf("sn-spectrum-mount", "GaiaSpectrum");
    mountIf("sn-ectoderm-mount", "GaiaEctodermSkin");
  }
  if (sp.id === "skunky") {
    mountIf("sn-campfire", "GaiaCampfire");
    const vine = document.getElementById("sn-vine");
    const deck = w.GaiaVineGossipDeck as { render?: (s: unknown) => string } | undefined;
    if (vine && deck?.render) vine.innerHTML = deck.render(senses || {});
    const hx = document.getElementById("sn-hex");
    const at = document.getElementById("sn-atlas");
    if (hx)
      hx.innerHTML =
        (senses && String(senses.hex_membrane_svg)) ||
        '<img src="/api/membrane/svg" style="width:100%" alt="membrane"/>';
    if (at)
      at.innerHTML =
        (senses && String(senses.solar_atlas_svg)) || '<img src="/api/atlas/svg" style="width:100%" alt="atlas"/>';
  }
}

export function build(stage: HTMLElement | null, senses?: Record<string, unknown> | null): void {
  if (!stage) return;
  ensureCss();
  stage.innerHTML = shellHtml();
  LAYERS[1] = stage.querySelector('.hud-layer[data-layer="1"]');
  LAYERS[2] = stage.querySelector('.hud-layer[data-layer="2"]');
  LAYERS[3] = stage.querySelector('.hud-layer[data-layer="3"]');
  const rail = document.getElementById("hud-spot-rail");
  SPOTS.forEach((sp) => {
    const host = LAYERS[sp.layer];
    if (host) host.insertAdjacentHTML("beforeend", spotCard(sp));
    if (rail) {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "grx-vbtn";
      b.dataset.spot = sp.id;
      b.textContent = sp.label;
      b.title = `L${sp.layer} · 1=1 ${sp.id}`;
      rail.appendChild(b);
    }
  });
  SPOTS.forEach((sp) => mountSpotApis(sp, senses || null));
  applyTransform();
}

export function gotoSpot(id: string, senses?: Record<string, unknown> | null): Spot | undefined {
  const sp = byId(id) || byTab(id) || byId("desk");
  if (!sp) return;
  st.spot = sp.id;
  st.layer = sp.layer;
  st.az = sp.az || 0;
  st.el = sp.el || 0;
  st.zoom = sp.zoom || 1;
  applyTransform();
  mountSpotApis(sp, senses || null);
  try {
    window.dispatchEvent(
      new CustomEvent("gaia-hud-cam", { detail: { spot: st.spot, layer: st.layer, az: st.az, el: st.el, zoom: st.zoom } }),
    );
  } catch {
    /* ignore */
  }
  try {
    const Nest = (window as unknown as { GaiaNest?: { disclose?: () => void; resolve?: () => void } }).GaiaNest;
    Nest?.disclose?.();
    Nest?.resolve?.();
  } catch {
    /* ignore */
  }
  return sp;
}

export function gotoLayer(Lraw: number | string): void {
  const L = Number(Lraw);
  if (L < 1 || L > 3) return;
  let first: Spot | null = null;
  for (let i = 0; i < SPOTS.length; i++)
    if (SPOTS[i].layer === L) {
      first = SPOTS[i];
      break;
    }
  if (first) gotoSpot(first.id);
}

export function bind(stage?: HTMLElement | null): void {
  document.addEventListener("click", (ev) => {
    const lb = (ev.target as HTMLElement | null)?.closest("#hud-layer-rail [data-layer]") as HTMLElement | null;
    if (lb) {
      ev.preventDefault();
      gotoLayer(lb.dataset.layer || "2");
      return;
    }
    const sb = (ev.target as HTMLElement | null)?.closest("#hud-spot-rail [data-spot]") as HTMLElement | null;
    if (sb) {
      ev.preventDefault();
      const senses = (window as unknown as { hudOne?: { st?: { senses?: Record<string, unknown> } } }).hudOne?.st
        ?.senses;
      gotoSpot(sb.dataset.spot || "desk", senses || null);
    }
  });
  if (stage) {
    stage.addEventListener(
      "wheel",
      (ev) => {
        if (!ev.altKey) return;
        ev.preventDefault();
        st.zoom = Math.max(0.7, Math.min(1.45, st.zoom + (ev.deltaY > 0 ? -0.04 : 0.04)));
        applyTransform();
      },
      { passive: false },
    );
  }
  window.addEventListener("keydown", (ev) => {
    if (ev.altKey && ev.key === "ArrowLeft") {
      st.az -= 8;
      applyTransform();
    }
    if (ev.altKey && ev.key === "ArrowRight") {
      st.az += 8;
      applyTransform();
    }
    if (ev.altKey && ev.key === "ArrowUp") {
      st.el = Math.min(25, st.el + 4);
      applyTransform();
    }
    if (ev.altKey && ev.key === "ArrowDown") {
      st.el = Math.max(-25, st.el - 4);
      applyTransform();
    }
    if (ev.altKey && (ev.key === "1" || ev.key === "2" || ev.key === "3")) gotoLayer(Number(ev.key));
  });
}

function install(spots: Spot[], layers?: Record<number, HTMLElement | null> | null): void {
  SPOTS = (spots || []).slice();
  if (layers) {
    LAYERS[1] = layers[1] || null;
    LAYERS[2] = layers[2] || null;
    LAYERS[3] = layers[3] || null;
  }
}

export function bootFromJson(cb?: (j: unknown) => void): void {
  fetch("/static/hud-spots.json", { cache: "no-store" })
    .then((r) => r.json())
    .then((j: { spots?: Spot[]; layers?: Record<number, HTMLElement | null> }) => {
      install(j.spots || [], j.layers || null);
      const RL = (window as unknown as { GaiaRedoxLayers?: Record<string, unknown> }).GaiaRedoxLayers;
      if (RL) {
        RL.HUD3 = j.layers;
        RL.SPOTS = j.spots;
        RL.v = Math.max(Number(RL.v || 0), 3);
      }
      cb?.(j);
    })
    .catch(() => {
      install([
        { id: "desk", layer: 2, label: "desk", tab: "desks", az: 0, el: 0, zoom: 1, mounts: ["sn-litho-desk"] },
        { id: "earth", layer: 1, label: "earth", tab: "layers", az: 0, el: -12, zoom: 0.95, mounts: [] },
        { id: "skunky", layer: 3, label: "skunky", tab: "skunky", az: 20, el: 10, zoom: 1.1, mounts: [] },
      ]);
      cb?.(null);
    });
}

const api = {
  v: 2,
  rna: true,
  state: st,
  build,
  goto: gotoSpot,
  gotoLayer,
  bind,
  bootFromJson,
  byTab,
  byId,
  apply: applyTransform,
  stack: STACK_LAW,
  legacyGlobal: "GaiaHudCam",
};
register("hud-layer-cam", api);
(window as unknown as Record<string, unknown>).GaiaHudCam = api;
export { api as hudLayerCam };
