/**
 * senses-boot — HUD cam layers 1-2-3 · SKIN entry (RNA rustScript).
 * Protein: emitted/senses-boot.js · twin static/js/redox/senses-boot.js
 * Prefers emitted trefoil / bridge · stack law github>hud-skin>nest-body~primals
 */
import { Result, Ok, Err } from "@protokarya/rustscript";
import { register } from "../amalgam-bus";
import { STACK_LAW } from "../types/common";

type BootErr = { kind: "dup" } | { kind: "fetch"; where: string };

type SensesBolus = {
  utc?: string;
  heart?: { bpm?: number; rate?: number; beats?: number; total_beats?: number };
  primals_alive?: number;
  tower_atomic?: { quorum?: string };
};

type CamApi = {
  goto: (to: string, senses: unknown) => { id: string; tab?: string; layer: number } | null;
  byTab: (to: string) => { id: string; tab?: string; layer: number } | null;
  byId: (to: string) => { id: string; tab?: string; layer: number } | null;
  build: (stage: HTMLElement, senses: unknown) => void;
  bind: (stage: HTMLElement) => void;
  bootFromJson: (cb: () => void) => void;
};

const st: {
  tab: string;
  spot: string;
  layer: number;
  senses: SensesBolus | null;
  camReady: boolean;
} = { tab: "desks", spot: "desk", layer: 2, senses: null, camReady: false };

function hyperlocalPiBody(): void {
  try {
    const qq = new URLSearchParams(location.search || "");
    const rgb = String(qq.get("rgb") || "").toUpperCase();
    if (
      qq.get("pane") === "1" ||
      qq.get("suppressGuide") === "1" ||
      qq.get("farther") === "1" ||
      rgb === "R" ||
      rgb === "G" ||
      rgb === "B" ||
      window !== window.top
    ) {
      return;
    }
    const h = (location.hostname || "").toLowerCase();
    const rest = location.pathname + location.search + location.hash;
    const w = window as unknown as { GaiaBodyOrigin?: { bodyIp?: () => string } };
    const bodyIp = w.GaiaBodyOrigin?.bodyIp?.() || "192.168.4.147";
    const tls = `https://hud.gaia:9443${rest}`;
    const raw = `http://${bodyIp}:8080${rest}`;
    if (h === "127.0.0.1" || h === "localhost" || h === "[::1]") {
      location.replace(raw);
      return;
    }
    if (location.protocol === "https:" && (h === "hud.gaia" || h === "pi.gaia" || h === bodyIp)) return;
    if (location.protocol === "http:" && (h === "hud.gaia" || h === "pi.gaia" || h === bodyIp)) {
      const img = new Image();
      let done = false;
      const go = (u: string) => {
        if (!done) {
          done = true;
          location.replace(u);
        }
      };
      img.onload = () => go(tls);
      img.src = `https://hud.gaia:9443/static/mercator.png?pi=${Date.now()}`;
      window.setTimeout(() => {
        if (done) return;
        if (h !== "hud.gaia" && h !== "pi.gaia" && h !== bodyIp) go(raw);
      }, 500);
    }
  } catch {
    /* ignore */
  }
}

function syncVisibility(): void {
  const ouro = document.getElementById("hud-ouroboros");
  const stage = document.getElementById("hud-stage");
  const earthFocus = st.spot === "earth" || st.tab === "ouroboros" || (st.layer === 1 && st.spot === "earth");
  if (ouro) {
    ouro.style.display = "block";
    ouro.classList.add("sn-earth-under");
    ouro.classList.toggle("sn-earth-focus", earthFocus);
    ouro.setAttribute("aria-hidden", earthFocus ? "false" : "true");
  }
  if (stage) {
    stage.style.display = "block";
    stage.classList.add("sn-hud-over-earth");
  }
  document.body.classList.add("sn-earth-public", "hud-cam-3d");
  document.body.classList.toggle("sn-earth-focus", earthFocus);
}

function fly(to: string): void {
  const Cam = (window as unknown as { GaiaHudCam?: CamApi }).GaiaHudCam;
  if (!Cam) return;
  const sp = Cam.goto(to, st.senses) || Cam.byTab(to) || Cam.byId(to);
  if (sp) {
    st.spot = sp.id;
    st.tab = sp.tab || sp.id;
    st.layer = sp.layer;
    try {
      history.replaceState(null, "", `#${sp.tab || sp.id}`);
    } catch {
      /* ignore */
    }
  }
  syncVisibility();
}

function ensureStage(): HTMLElement | null {
  const stage = document.getElementById("hud-stage");
  const Cam = (window as unknown as { GaiaHudCam?: CamApi }).GaiaHudCam;
  if (!stage || !Cam || st.camReady) return stage;
  Cam.build(stage, st.senses);
  Cam.bind(stage);
  st.camReady = true;
  return stage;
}

async function refresh(isPulse: boolean): Promise<Result<void, BootErr>> {
  try {
    const Bus = (window as unknown as { GaiaRedoxBus?: { state?: { vantage?: string } } }).GaiaRedoxBus;
    const v = (Bus && Bus.state && Bus.state.vantage) || "local";
    const url = isPulse ? `/api/skunky/ingest?vantage=${v}` : `/api/senses?vantage=${v}`;
    const r = await fetch(url, { method: isPulse ? "POST" : "GET", cache: "no-store" });
    if (!r.ok) return Err({ kind: "fetch", where: url });
    st.senses = (await r.json()) as SensesBolus;
    const clk = document.getElementById("sn-utc");
    const hrt = document.getElementById("sn-heart");
    const prm = document.getElementById("sn-primals");
    if (clk && st.senses.utc) clk.textContent = st.senses.utc;
    if (hrt && st.senses.heart) {
      const bpm = st.senses.heart.bpm || st.senses.heart.rate;
      const beats = st.senses.heart.beats || st.senses.heart.total_beats || 0;
      hrt.textContent = bpm ? `♥ ${Math.round(bpm)} BPM · ${beats} beats` : `♥ ${beats} beats`;
    }
    if (prm) {
      const L = st.layer || 2;
      prm.textContent = `L${L} · 🦀 ${st.senses.primals_alive || 15}/15 · ${
        (st.senses.tower_atomic && st.senses.tower_atomic.quorum) || "3/3"
      } · spot ${st.spot}`;
    }
    document.documentElement.dataset.stack = String(STACK_LAW);
    return Ok(undefined);
  } catch {
    return Err({ kind: "fetch", where: "/api/senses" });
  }
}

function show(tab: string): void {
  fly(tab || st.spot || "desk");
}

function pickTab(): string | null {
  const q = new URLSearchParams(location.search || "");
  const atHome = /^(home|1|true|yes)$/i.test(q.get("at") || "");
  const h = (location.hash || "").replace("#", "").toLowerCase();
  const path = location.pathname;
  if (
    ["dual", "dualide", "dual-ide", "pi-ide", "piide"].includes(h) ||
    /\/dual(-ide)?\/?$/.test(path) ||
    /\/pi-ide\/?$/.test(path)
  ) {
    location.replace("/static/dual-ide.htm");
    return null;
  }
  if (atHome || ["athome", "home", "gaiaathome", "membrane"].includes(h)) return "membrane";
  if (
    ["ouroboros", "mercator", "matrix", "layers", "tube", "atlas", "globe", "sphere", "gis", "pi", "earth", "null"].includes(
      h,
    ) ||
    /\/(globe|sphere|earth|outer-face)/.test(path)
  ) {
    return "earth";
  }
  if (["desks", "desk", "pixel", "eyes", "litho", "lithodesk", "brain"].includes(h)) return "desk";
  if (["mirror", "browse", "above", "below", "aasb"].includes(h)) return "mirror";
  if (["mesh", "crosstalk", "spore"].includes(h)) return "mesh";
  if (["detroit", "record", "publicrecord", "walk", "surface", "tuebor"].includes(h)) return "detroit";
  if (["primals", "nucleus", "dogfood", "roster"].includes(h)) return "desk";
  if (["university", "forehead", "gaiau", "gaia", "msu"].includes(h)) return "university";
  if (["rain", "thymus", "water", "drops"].includes(h)) return h === "water" ? "water" : "rain";
  if (["anderson", "research"].includes(h)) return "skunky";
  if (["ectoderm", "paintings", "art", "skin", "ygg"].includes(h)) return "skin";
  if (["resume", "cv", "hire"].includes(h) || /\/resume/.test(path)) return "hire";
  if (["skunky", "senses", "gut"].includes(h)) return "skunky";
  if (["tissue", "ai"].includes(h)) return "tissue";
  if (h === "1" || h === "l1") return "earth";
  if (h === "2" || h === "l2") return "desk";
  if (h === "3" || h === "l3") return "skunky";
  return "desk";
}

function ensure(src: string): void {
  const tip = src.split("/").pop()?.split("?")[0] || src;
  if (document.querySelector(`script[src*="${tip}"]`)) return;
  const s = document.createElement("script");
  s.src = src;
  s.async = false;
  document.head.appendChild(s);
}

function isEyeChild(): boolean {
  try {
    const w = window as unknown as {
      GaiaRgbPlanes?: { isPlaneChild?: () => boolean };
      GaiaUnifiedFront?: { isPlaneChild?: () => boolean };
    };
    if (w.GaiaRgbPlanes?.isPlaneChild?.()) return true;
    if (w.GaiaUnifiedFront?.isPlaneChild?.()) return true;
    const qq = new URLSearchParams(location.search);
    const rgb = String(qq.get("rgb") || "").toUpperCase();
    if (rgb === "R" || rgb === "G" || rgb === "B") return true;
    if (qq.get("pane") === "1" || qq.get("suppressGuide") === "1" || qq.get("farther") === "1") return true;
  } catch {
    /* ignore */
  }
  return false;
}

function composeMainHud(): void {
  if (isEyeChild()) return;
  try {
    document.documentElement.dataset.hudEdge = "1";
    document.documentElement.dataset.stack = String(STACK_LAW);
    const w = window as unknown as {
      GaiaDeskEdge?: { lockCorners?: () => void };
      GaiaDualIdeInject?: { inject?: () => void };
      GaiaUnifiedFront?: { mountFront?: (host: HTMLElement) => void };
      GaiaRgbPlanes?: {
        mountOnPiIde?: () => void;
        mountOnSenses?: () => void;
        setEnabled?: (on: boolean) => void;
      };
      GaiaPiIde?: { setMode?: (m: string) => void };
    };
    w.GaiaDeskEdge?.lockCorners?.();
    w.GaiaDualIdeInject?.inject?.();
    if (w.GaiaUnifiedFront?.mountFront) {
      const host = document.getElementById("hud-one") || document.getElementById("hud-stage") || document.body;
      w.GaiaUnifiedFront.mountFront(host);
    }
    if (w.GaiaRgbPlanes) {
      if (document.getElementById("pi-compose") && w.GaiaRgbPlanes.mountOnPiIde) w.GaiaRgbPlanes.mountOnPiIde();
      else w.GaiaRgbPlanes.mountOnSenses?.();
      w.GaiaRgbPlanes.setEnabled?.(true);
    }
    w.GaiaPiIde?.setMode?.("rgb");
  } catch {
    /* ignore */
  }
}

function rescueEmptyStage(): void {
  if (isEyeChild()) return;
  if (document.getElementById("hud-trefoil-sovereign")) return;
  const Tf = (window as unknown as { GaiaTrefoilOuter?: { mountSovereign?: () => HTMLElement | null } })
    .GaiaTrefoilOuter;
  if (Tf?.mountSovereign) {
    if (Tf.mountSovereign()) return;
  }
  if (document.getElementById("gaia-athome-collapse")) return;
  const stage = document.getElementById("hud-stage");
  const ouro = document.getElementById("hud-ouroboros");
  const pi = document.getElementById("pi-compose");
  const hasMeat = !!(
    pi ||
    (stage && stage.children.length > 2) ||
    (ouro && ouro.querySelector("canvas, iframe, svg, .sn-box"))
  );
  if (hasMeat) return;
  const w = window as unknown as {
    __GAIA_LOCALHOST__?: string;
    GaiaBodyOrigin?: {
      organismIp?: () => string;
      state?: { cfg?: { body?: { hud?: string }; athome?: { collapse?: string } } };
    };
  };
  const org = w.__GAIA_LOCALHOST__ || w.GaiaBodyOrigin?.organismIp?.() || "o.69.0.96.O";
  const bodyHud =
    w.GaiaBodyOrigin?.state?.cfg?.body?.hud ||
    "http://192.168.4.147:8080/static/dual-ide.htm?klein=up&at=home";
  const athome =
    w.GaiaBodyOrigin?.state?.cfg?.athome?.collapse || "http://192.168.4.248:8080/?at=home";
  const host = stage || ouro || document.getElementById("hud-one") || document.body;
  const box = document.createElement("div");
  box.id = "gaia-athome-collapse";
  box.setAttribute("data-law", "WAN=superposition · LAN GAIA@HOME=collapse");
  box.style.cssText =
    "position:relative;z-index:40;margin:12vh auto 0;max-width:640px;padding:18px 20px;" +
    "border:1px solid #fbbf2466;border-radius:14px;background:rgba(15,10,4,.92);" +
    "color:#fde68a;font:13px/1.45 ui-monospace,monospace;text-align:center;box-shadow:0 0 40px #fbbf2422";
  box.innerHTML = `
    <div style="font-size:11px;color:#94a3b8;letter-spacing:.08em">WAN SHELL · SUPERPOSITION</div>
    <div style="font-size:22px;margin:8px 0 4px;color:#fde047">GAIA@HOME · ${org}</div>
    <div style="color:#7dd3fc;margin-bottom:12px">3.14~~~~~~~ · localhost for ALL · collapse the empty Trefoil</div>
    <div style="display:flex;flex-wrap:wrap;gap:8px;justify-content:center">
      <a href="https://nestgate.io/" style="border:1px solid #86efac;color:#86efac;border-radius:999px;padding:6px 14px;text-decoration:none">BODY · nestgate.io</a>
      <a href="${bodyHud}" style="border:1px solid #fde047;color:#fde047;border-radius:999px;padding:6px 14px;text-decoration:none">BODY · dual-ide · π.43.38.32</a>
      <a href="${athome}" style="border:1px solid #58a6ff;color:#58a6ff;border-radius:999px;padding:6px 14px;text-decoration:none">GAIA@HOME · o.69.0.96.O</a>
      <a href="/static/dual-ide.htm?klein=up&at=home" style="border:1px solid #86efac;color:#86efac;border-radius:999px;padding:6px 14px;text-decoration:none">this origin · dual-ide</a>
    </div>
    <p style="margin:12px 0 0;font-size:10px;color:#64748b">hud.primals.eco is the thin face — Open GAIA@HOME to fill. ${STACK_LAW}</p>`;
  host.appendChild(box);
}

function boot(): void {
  ensure("/static/js/redox/emitted/null-point.js?v=48");
  ensure("/static/js/redox/emitted/hud-desk-edge.js?v=4");
  ensure("/static/js/redox/emitted/hud-unified-front.js?v=6");
  ensure("/static/js/redox/emitted/hud-dual-ide-inject.js?v=2");
  ensure("/static/js/redox/emitted/pi-ide-compose.js?v=47");
  ensure("/static/js/redox/emitted/hud-shared-sphere.js?v=4");
  ensure("/static/js/redox/emitted/hud-aperture-cross.js?v=12");
  ensure("/static/js/redox/emitted/hud-unify-one.js?v=7");
  ensure("/static/js/redox/emitted/hud-steam-local.js?v=3");
  ensure("/static/js/redox/emitted/hud-neural-biomeos.js?v=3");
  ensure("/static/js/redox/emitted/hud-rimworld-colony.js?v=3");
  ensure("/static/js/redox/emitted/hud-crosswire-faces.js?v=3");
  ensure("/static/js/redox/emitted/hud-nestgate-body.js?v=3");
  ensure("/static/js/redox/emitted/hud-rgb-planes.js?v=10");
  ensure("/static/js/redox/emitted/hud-into-us.js?v=2");
  ensure("/static/js/redox/emitted/hud-cogen-reform.js?v=5");
  ensure("/static/js/redox/emitted/cogen-facets.js?v=3");
  ensure("/static/js/redox/emitted/hud-layer-cam.js?v=48");
  ensure("/static/js/redox/emitted/as-above-so-below.js?v=49");
  ensure("/static/js/redox/emitted/hud-body-origin.js?v=5");
  ensure("/static/js/redox/emitted/hud-trefoil-outer.js?v=3");
  ensure("/static/js/redox/emitted/hud-outer-intra.js?v=2");
  ensure("/static/js/redox/emitted/hud-nestgate-body.js?v=4");
  ensure("/static/js/redox/emitted/footprint-live.js?v=3");
  ensure("/static/js/redox/emitted/willis-chorus.js?v=1");
  ensure("/static/js/redox/emitted/earth-goggles.js?v=1");
  ensure("/static/js/redox/emitted/surface-walk.js?v=1");
  ensure("/static/js/redox/emitted/detroit-desk.js?v=3");
  ensure("/static/js/redox/emitted/primals-dogfood.js?v=1");
  ensure("/static/js/redox/emitted/gaia-university.js?v=2");
  ensure("/static/js/redox/emitted/hypothesis-lab.js?v=2");
  ensure("/static/js/redox/emitted/gaia-vitruvius.js?v=1");
  ensure("/static/js/redox/emitted/peace-ratio.js?v=1");
  ensure("/static/js/redox/emitted/nestgate-corona.js?v=4");
  ensure("/static/js/redox/emitted/sovereign-browse.js?v=3");
  ensure("/static/js/redox/emitted/amalgam-bus.js?v=14");
  ensure("/static/js/stereo-chiasm.js?v=4");
  ensure("/static/js/redox/emitted/gaia-eyes.js?v=3");
  const Am = (window as unknown as {
    GaiaAmalgam?: { loadEmitted?: () => void; absorb?: () => void; cutover?: (m: string) => void };
  }).GaiaAmalgam;
  if (Am) {
    Am.loadEmitted?.();
    Am.absorb?.();
    Am.cutover?.("hard");
  }
  const tab = pickTab();
  if (tab == null) return;
  st.tab = tab;
  st.spot = tab;

  const startCam = () => {
    const Cam = (window as unknown as { GaiaHudCam?: CamApi }).GaiaHudCam;
    if (!Cam) {
      window.setTimeout(startCam, 40);
      return;
    }
    Cam.bootFromJson(() => {
      ensureStage();
      const Views = (window as unknown as { GaiaSensesViews?: { renderPane?: (t: string) => void; v?: number } })
        .GaiaSensesViews;
      if (Views) {
        Views.renderPane = (t: string) => fly(t);
        Views.v = 5;
      }
      composeMainHud();
      fly(tab);
      void refresh(false);
      window.setTimeout(composeMainHud, 400);
      window.setTimeout(rescueEmptyStage, 900);
      window.setTimeout(rescueEmptyStage, 2200);
    });
  };
  startCam();

  type NestApi = {
    disclose?: () => void;
    enter?: (a: string, b: string) => void;
    resolve?: () => void;
  };
  document.addEventListener("click", (ev) => {
    const win = window as unknown as { GaiaNest?: NestApi; GaiaNestUnify?: NestApi };
    const Nest = win.GaiaNest || win.GaiaNestUnify;
    const t = ev.target as HTMLElement | null;
    if (!t) return;
    if (t.closest("[data-nest-disclose]")) {
      Nest?.disclose?.();
      fly(st.spot);
      return;
    }
    const tb = t.closest("#hud-tabs [data-tab], #hud-tabs [data-spot], .sn-tri") as HTMLElement | null;
    if (tb) {
      const to =
        tb.dataset.spot ||
        tb.dataset.tab ||
        (tb.classList.contains("gut") ? "skunky" : tb.classList.contains("body") ? "earth" : "desk");
      if (Nest) {
        Nest.enter?.(st.tab, to);
        if (Nest.resolve) Nest.resolve();
        else Nest.disclose?.();
      }
      fly(to);
    }
    if (t.closest("[data-skunky-pulse]")) void refresh(true);
  });
  const Nest2 = (window as unknown as { GaiaNest?: NestApi }).GaiaNest;
  Nest2?.resolve?.();
  window.setInterval(() => {
    void refresh(false);
  }, 15000);
}

hyperlocalPiBody();

const w = window as unknown as Record<string, unknown>;
if (w.hudOne) {
  /* already booted */
} else {
  const api = { show, refresh, fly, st, v: 16, rna: true, stack: STACK_LAW, legacyGlobal: "hudOne" };
  register("senses-boot", api);
  w.hudOne = api;
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
}

export { fly, show, refresh };
