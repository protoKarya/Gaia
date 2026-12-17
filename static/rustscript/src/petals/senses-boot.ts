/**
 * senses-boot — HUD cam layers 1-2-3 · SKIN entry (RNA rustScript).
 * Protein: emitted/senses-boot.js · twin static/js/redox/emitted/senses-boot.js
 * Prefers emitted trefoil / bridge · stack law github>hud-skin>nest-body~primals
 */
import { Result, Ok, Err } from "@protokarya/rustscript";
import { register } from "../amalgam-bus";
import { holdTier, HUD_SHELL, faceProtein, oneImageUrl, protein } from "../hud-o1";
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
  const fpLive = !!(
    document.getElementById("sn-footprint-live") ||
    document.querySelector("#hud-stage .fp-live, #hud-stage iframe.fp-live-frame")
  );
  const earthFocus =
    !fpLive && (st.spot === "earth" || st.tab === "ouroboros" || (st.layer === 1 && st.spot === "earth"));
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
  document.body.classList.toggle("fp-cis-live", fpLive);
  if (fpLive) {
    // FootPrint CIS owns pointer / rotation — never ghost the stage
    document.body.classList.remove("sn-earth-focus");
  }
}

function openBookmark(dest: string): void {
  const seat = window as unknown as { GaiaRingVisit?: { open?: (key: string) => void } };
  if (seat.GaiaRingVisit?.open) {
    seat.GaiaRingVisit.open(dest);
    return;
  }
  ensure(protein("hud-vitruvian-live"));
  document.querySelector('script[src*="hud-vitruvian-live.js"]')?.addEventListener(
    "load",
    () => seat.GaiaRingVisit?.open?.(dest),
    { once: true },
  );
}

function pinHash(hash: string): void {
  const u = new URL(location.href);
  u.hash = hash.replace(/^#/, "");
  try {
    history.replaceState(history.state, "", u.pathname + u.search + u.hash);
  } catch {
    /* ignore */
  }
}

function keepReading(): void {
  const q = new URLSearchParams(location.search);
  if (q.get("read") !== "1") return;
  const eye = q.get("eye");
  if (eye === "left" || eye === "right") document.body.dataset.eyeRole = eye;
  const seated = document.getElementById("gaia-corpus");
  if (seated) {
    seated.dispatchEvent(new Event("gaia-read"));
    return;
  }
  if (!document.querySelector('script[src*="corpus-reader.js"]')) {
    const reader = document.createElement("script");
    reader.src = "/static/js/redox/emitted/corpus-reader.js?v=76";
    document.head.appendChild(reader);
  }
}

function fly(to: string): void {
  const dest = (to || "").toLowerCase();
  const face = faceProtein(dest);
  if (face) ensure(face);
  if (dest === "willis") {
    pinHash("#willis");
    syncVisibility();
    return;
  }
  if (["mesh", "self-fp", "primals"].includes(dest)) {
    st.spot = dest;
    st.tab = dest === "primals" ? "desk" : dest;
    pinHash("#" + dest);
    openBookmark(dest);
    syncVisibility();
    return;
  }
  if (["vitruvian", "vitruvius", "live", "corona", "body", "full"].includes(dest)) {
    st.spot = "vitruvian";
    st.tab = "vitruvian";
    st.layer = 1;
    pinHash("#vitruvian");
    const Vl = (window as unknown as { GaiaVitruvianLive?: { mount?: () => HTMLElement | null } })
      .GaiaVitruvianLive;
    Vl?.mount?.();
    keepReading();
    syncVisibility();
    return;
  }
  const Cam = (window as unknown as { GaiaHudCam?: CamApi }).GaiaHudCam;
  if (!Cam) return;
  const sp = Cam.goto(to, st.senses) || Cam.byTab(to) || Cam.byId(to);
  if (sp) {
    st.spot = sp.id;
    st.tab = sp.tab || sp.id;
    st.layer = sp.layer;
    pinHash(`#${sp.tab || sp.id}`);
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
  fly(tab || st.spot || "vitruvian");
}

function pickTab(): string | null {
  const q = new URLSearchParams(location.search || "");
  const atHome = /^(home|1|true|yes)$/i.test(q.get("at") || "");
  const h = (location.hash || "").replace("#", "").toLowerCase();
  const path = location.pathname;
  if (h === "watering") {
    try {
      const next = new URL(location.href);
      next.searchParams.set("sovereign", "1");
      next.hash = "desks";
      location.replace(next.pathname + next.search + next.hash);
    } catch {
      /* ignore */
    }
    return null;
  }
  if (h === "willis") return "willis";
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
  if (["mesh", "crosstalk", "self-fp", "primals"].includes(h)) return h === "crosstalk" ? "mesh" : h;
  if (["vitruvian", "vitruvius", "live", "corona", "full", "body"].includes(h)) return "vitruvian";
  if (["detroit", "record", "publicrecord", "walk", "surface", "tuebor"].includes(h)) return "detroit";
  if (["flybrain", "fly-brain", "compound-eye", "ommatidia", "npu-eye", "npu"].includes(h)) {
    try { location.replace("/flybrain"); } catch { /* */ }
    return null;
  }
  if (["nucleus", "dogfood", "roster"].includes(h)) return "desk";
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
  // default FULL LIVE HUD = nestgate Vitruvian (tags redox onto body)
  return "vitruvian";
}

function ensure(src: string): void {
  const tip = src.split("/").pop()?.split("?")[0] || src;
  if (document.querySelector(`script[src*="${tip}"]`)) return;
  const s = document.createElement("script");
  s.src = src;
  s.async = false;
  document.head.appendChild(s);
}

/** The shell is constant. A face is one more protein, never the catalog. */
function openShell(spot: string): void {
  const face = faceProtein(spot);
  if (face) ensure(face);
  for (const name of HUD_SHELL) ensure(protein(name));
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

/** Invert buried center: FootPrint + REEDIT land IN #hud-stage (not edge collapse). */
function invertCenterFootprint(): boolean {
  const stage = document.getElementById("hud-stage");
  if (!stage) return false;
  const hostWin = window as unknown as {
    GaiaFootLive?: { mount?: (el: HTMLElement) => void; boot?: () => void };
    GaiaReedit?: { mount?: (el: HTMLElement) => void };
  };
  document.documentElement.dataset.hudCenter = "inverted";
  document.documentElement.classList.add("gaia-klein-inverted");
  stage.dataset.center = "footprint";
  stage.style.cssText =
    (stage.getAttribute("style") || "") +
    ";display:block!important;position:relative;z-index:35;min-height:58vh;padding:8px;opacity:1;visibility:visible";
  if (document.getElementById("hud-vitruvian-live")?.classList.contains("face-one")) return true;
  if (!document.getElementById("sn-footprint-live")) {
    const box = document.createElement("div");
    box.id = "sn-footprint-live";
    box.setAttribute("data-mount", "footprint-live");
    box.setAttribute("data-law", "hud.primals.eco CENTER · FootPrint inject");
    box.style.cssText = "position:relative;z-index:36;margin:0 auto;max-width:1100px;width:100%";
    stage.prepend(box);
    if (hostWin.GaiaFootLive?.mount) hostWin.GaiaFootLive.mount(box);
    else hostWin.GaiaFootLive?.boot?.();
  }
  const h = (location.hash || "").replace(/^#/, "").toLowerCase();
  if (["watering", "reedit", "brain", "discuss", "ask"].includes(h) && !document.getElementById("sn-reedit")) {
    const rd = document.createElement("div");
    rd.id = "sn-reedit";
    rd.style.cssText = "position:relative;z-index:37;margin:12px auto;max-width:720px";
    stage.appendChild(rd);
    hostWin.GaiaReedit?.mount?.(rd);
  }
  return !!document.getElementById("sn-footprint-live");
}

/** Hard escape when petal mounts fail — agents must not trap on blank /senses. */
function forceFootPrintCisEscape(): void {
  const stage = document.getElementById("hud-stage") || document.body;
  if (!stage || document.getElementById("sn-fp-cis-escape")) return;
  const globe = oneImageUrl();
  const orrery = "https://footprint.primals.eco/footprint/?view=orrery&embed=1&keepView=1";
  const box = document.createElement("div");
  box.id = "sn-fp-cis-escape";
  box.setAttribute("data-law", "senses-redox-2026-12-09 · blank-stage escape → FootPrint CIS");
  box.style.cssText =
    "position:relative;z-index:50;margin:12px auto;max-width:1100px;width:100%;padding:8px";
  box.innerHTML =
    `<div class="sn-box" style="border-color:#fbbf2455">` +
    `<h3><span>SENSES · EMPTY STAGE REDOX</span><span class="sn-pill">FootPrint CIS</span></h3>` +
    `<p class="sn-kv">HUD chassis missing or HTML-fallback · open FootPrint tip (not another /senses hop)</p>` +
    `<div style="display:flex;gap:6px;flex-wrap:wrap;margin:8px 0">` +
    `<a class="grx-vbtn hot" href="${globe}" target="_blank" rel="noopener">FootPrint globe</a>` +
    `<a class="grx-vbtn" href="${orrery}" target="_blank" rel="noopener">FootPrint orrery</a>` +
    `<a class="grx-vbtn" href="https://nestgate.io/" rel="noopener">nestgate BODY</a>` +
    `</div>` +
    `<iframe title="FootPrint CIS escape" src="${globe}" ` +
    `style="width:100%;min-height:52vh;border:1px solid #2dd4bf33;border-radius:10px;background:#050302"></iframe>` +
    `</div>`;
  stage.prepend(box);
  document.documentElement.dataset.sensesEscape = "footprint-cis";
}

function rescueEmptyStage(): void {
  if (isEyeChild()) return;
  // INVERT CENTER FIRST — FootPrint is the meat at hud.primals.eco, not buried edges
  invertCenterFootprint();
  if (document.getElementById("hud-vitruvian-live") && document.getElementById("sn-footprint-live")) {
    const frame = document.querySelector("#sn-footprint-live iframe.fp-live-frame") as HTMLIFrameElement | null;
    if (frame && frame.src && !/gardens\/proto\/footPrint/i.test(frame.src)) return;
  }
  const Vl = (window as unknown as { GaiaVitruvianLive?: { mount?: () => HTMLElement | null } })
    .GaiaVitruvianLive;
  if (Vl?.mount && !document.getElementById("sn-footprint-live")) {
    const stage0 = document.getElementById("hud-stage");
    const empty0 = !!(stage0 && stage0.children.length < 2 && !document.getElementById("pi-compose"));
    if (empty0 || st.tab === "vitruvian" || st.spot === "vitruvian") {
      if (Vl.mount()) return;
    }
  }
  if (document.getElementById("hud-trefoil-sovereign") && document.getElementById("sn-footprint-live")) return;
  const Tf = (window as unknown as { GaiaTrefoilOuter?: { mountSovereign?: () => HTMLElement | null } })
    .GaiaTrefoilOuter;
  if (Tf?.mountSovereign && !document.getElementById("sn-footprint-live")) {
    if (Tf.mountSovereign()) return;
  }
  if (document.getElementById("sn-footprint-live") || document.getElementById("gaia-athome-collapse")) {
    const live = document.getElementById("sn-footprint-live");
    const iframe = live?.querySelector("iframe") as HTMLIFrameElement | null;
    if (iframe && /gardens\/proto\/footPrint|\/senses|trueLocal|:8096|:3002/i.test(iframe.src || "")) {
      iframe.src = oneImageUrl();
    }
    if (iframe && iframe.getBoundingClientRect().height > 40) return;
  }
  const stage = document.getElementById("hud-stage");
  const ouro = document.getElementById("hud-ouroboros");
  const pi = document.getElementById("pi-compose");
  const hasMeat = !!(
    pi ||
    document.getElementById("sn-fp-cis-escape") ||
    (stage && stage.querySelector("iframe, canvas, svg, .sn-box, .fp-live")) ||
    (ouro && ouro.querySelector("canvas, iframe, svg, .sn-box"))
  );
  if (hasMeat) return;
  invertCenterFootprint();
  forceFootPrintCisEscape();
}

function boot(): void {
  // Same decision the gate published. Mobile does not open the desk shell.
  if (holdTier() === "mobile") return;
  const tab = pickTab();
  if (tab == null) return;
  openShell(tab);
  const Am = (window as unknown as { GaiaAmalgam?: { cutover?: (m: string) => void } }).GaiaAmalgam;
  Am?.cutover?.("hard");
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
  window.addEventListener("popstate", () => {
    const h = (location.hash || "").replace(/^#/, "").toLowerCase();
    if (h === "mesh" || h === "crosstalk" || h === "self-fp" || h === "primals") {
      fly(h === "crosstalk" ? "mesh" : h);
    }
  });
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
