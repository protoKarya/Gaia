/* MEITOU protein · emitted from RNA petals/senses-boot.ts · do not hand-edit */
"use strict";
(() => {
  // ../../../../../../Development/FORGE/sporeGarden/rustscript/src/result.ts
  function Ok(value) {
    return { ok: true, value };
  }
  function Err(error) {
    return { ok: false, error };
  }

  // ../../../../../../Development/FORGE/sporeGarden/rustscript/src/option.ts
  var NONE = Object.freeze({ some: false });

  // shim:amalgam-shim
  function register(id, api) {
    const w2 = window;
    if (!w2.GaiaAmalgam || !w2.GaiaAmalgam.register) {
      console.warn("[emit] GaiaAmalgam missing for", id);
      return { ok: false, err: "no-bus" };
    }
    api.rna = true;
    api.emit = true;
    return w2.GaiaAmalgam.register(id, api);
  }

  // src/types/common.ts
  var STACK_LAW = "github>hud-skin>nest-body~primals";

  // src/petals/senses-boot.ts
  var st = { tab: "desks", spot: "desk", layer: 2, senses: null, camReady: false };
  function hyperlocalPiBody() {
    try {
      const qq = new URLSearchParams(location.search || "");
      const rgb = String(qq.get("rgb") || "").toUpperCase();
      if (qq.get("pane") === "1" || qq.get("suppressGuide") === "1" || qq.get("farther") === "1" || rgb === "R" || rgb === "G" || rgb === "B" || window !== window.top) {
        return;
      }
      const h = (location.hostname || "").toLowerCase();
      const rest = location.pathname + location.search + location.hash;
      const w2 = window;
      const bodyIp = w2.GaiaBodyOrigin?.bodyIp?.() || "192.168.4.147";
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
        const go = (u) => {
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
    }
  }
  function syncVisibility() {
    const ouro = document.getElementById("hud-ouroboros");
    const stage = document.getElementById("hud-stage");
    const earthFocus = st.spot === "earth" || st.tab === "ouroboros" || st.layer === 1 && st.spot === "earth";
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
  function fly(to) {
    const Cam = window.GaiaHudCam;
    if (!Cam) return;
    const sp = Cam.goto(to, st.senses) || Cam.byTab(to) || Cam.byId(to);
    if (sp) {
      st.spot = sp.id;
      st.tab = sp.tab || sp.id;
      st.layer = sp.layer;
      try {
        history.replaceState(null, "", `#${sp.tab || sp.id}`);
      } catch {
      }
    }
    syncVisibility();
  }
  function ensureStage() {
    const stage = document.getElementById("hud-stage");
    const Cam = window.GaiaHudCam;
    if (!stage || !Cam || st.camReady) return stage;
    Cam.build(stage, st.senses);
    Cam.bind(stage);
    st.camReady = true;
    return stage;
  }
  async function refresh(isPulse) {
    try {
      const Bus = window.GaiaRedoxBus;
      const v = Bus && Bus.state && Bus.state.vantage || "local";
      const url = isPulse ? `/api/skunky/ingest?vantage=${v}` : `/api/senses?vantage=${v}`;
      const r = await fetch(url, { method: isPulse ? "POST" : "GET", cache: "no-store" });
      if (!r.ok) return Err({ kind: "fetch", where: url });
      st.senses = await r.json();
      const clk = document.getElementById("sn-utc");
      const hrt = document.getElementById("sn-heart");
      const prm = document.getElementById("sn-primals");
      if (clk && st.senses.utc) clk.textContent = st.senses.utc;
      if (hrt && st.senses.heart) {
        const bpm = st.senses.heart.bpm || st.senses.heart.rate;
        const beats = st.senses.heart.beats || st.senses.heart.total_beats || 0;
        hrt.textContent = bpm ? `\u2665 ${Math.round(bpm)} BPM \xB7 ${beats} beats` : `\u2665 ${beats} beats`;
      }
      if (prm) {
        const L = st.layer || 2;
        prm.textContent = `L${L} \xB7 \u{1F980} ${st.senses.primals_alive || 15}/15 \xB7 ${st.senses.tower_atomic && st.senses.tower_atomic.quorum || "3/3"} \xB7 spot ${st.spot}`;
      }
      document.documentElement.dataset.stack = String(STACK_LAW);
      return Ok(void 0);
    } catch {
      return Err({ kind: "fetch", where: "/api/senses" });
    }
  }
  function show(tab) {
    fly(tab || st.spot || "desk");
  }
  function pickTab() {
    const q = new URLSearchParams(location.search || "");
    const atHome = /^(home|1|true|yes)$/i.test(q.get("at") || "");
    const h = (location.hash || "").replace("#", "").toLowerCase();
    const path = location.pathname;
    if (["dual", "dualide", "dual-ide", "pi-ide", "piide"].includes(h) || /\/dual(-ide)?\/?$/.test(path) || /\/pi-ide\/?$/.test(path)) {
      location.replace("/static/dual-ide.htm");
      return null;
    }
    if (atHome || ["athome", "home", "gaiaathome", "membrane"].includes(h)) return "membrane";
    if (["ouroboros", "mercator", "matrix", "layers", "tube", "atlas", "globe", "sphere", "gis", "pi", "earth", "null"].includes(
      h
    ) || /\/(globe|sphere|earth|outer-face)/.test(path)) {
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
  function ensure(src) {
    const tip = src.split("/").pop()?.split("?")[0] || src;
    if (document.querySelector(`script[src*="${tip}"]`)) return;
    const s = document.createElement("script");
    s.src = src;
    s.async = false;
    document.head.appendChild(s);
  }
  function isEyeChild() {
    try {
      const w2 = window;
      if (w2.GaiaRgbPlanes?.isPlaneChild?.()) return true;
      if (w2.GaiaUnifiedFront?.isPlaneChild?.()) return true;
      const qq = new URLSearchParams(location.search);
      const rgb = String(qq.get("rgb") || "").toUpperCase();
      if (rgb === "R" || rgb === "G" || rgb === "B") return true;
      if (qq.get("pane") === "1" || qq.get("suppressGuide") === "1" || qq.get("farther") === "1") return true;
    } catch {
    }
    return false;
  }
  function composeMainHud() {
    if (isEyeChild()) return;
    try {
      document.documentElement.dataset.hudEdge = "1";
      document.documentElement.dataset.stack = String(STACK_LAW);
      const w2 = window;
      w2.GaiaDeskEdge?.lockCorners?.();
      w2.GaiaDualIdeInject?.inject?.();
      if (w2.GaiaUnifiedFront?.mountFront) {
        const host = document.getElementById("hud-one") || document.getElementById("hud-stage") || document.body;
        w2.GaiaUnifiedFront.mountFront(host);
      }
      if (w2.GaiaRgbPlanes) {
        if (document.getElementById("pi-compose") && w2.GaiaRgbPlanes.mountOnPiIde) w2.GaiaRgbPlanes.mountOnPiIde();
        else w2.GaiaRgbPlanes.mountOnSenses?.();
        w2.GaiaRgbPlanes.setEnabled?.(true);
      }
      w2.GaiaPiIde?.setMode?.("rgb");
    } catch {
    }
  }
  function rescueEmptyStage() {
    if (isEyeChild()) return;
    if (document.getElementById("hud-trefoil-sovereign")) return;
    const Tf = window.GaiaTrefoilOuter;
    if (Tf?.mountSovereign) {
      if (Tf.mountSovereign()) return;
    }
    if (document.getElementById("gaia-athome-collapse")) return;
    const stage = document.getElementById("hud-stage");
    const ouro = document.getElementById("hud-ouroboros");
    const pi = document.getElementById("pi-compose");
    const hasMeat = !!(pi || stage && stage.children.length > 2 || ouro && ouro.querySelector("canvas, iframe, svg, .sn-box"));
    if (hasMeat) return;
    const w2 = window;
    const org = w2.__GAIA_LOCALHOST__ || w2.GaiaBodyOrigin?.organismIp?.() || "o.69.0.96.O";
    const bodyHud = w2.GaiaBodyOrigin?.state?.cfg?.body?.hud || "http://192.168.4.147:8080/static/dual-ide.htm?klein=up&at=home";
    const athome = w2.GaiaBodyOrigin?.state?.cfg?.athome?.collapse || "http://192.168.4.248:8080/?at=home";
    const host = stage || ouro || document.getElementById("hud-one") || document.body;
    const box = document.createElement("div");
    box.id = "gaia-athome-collapse";
    box.setAttribute("data-law", "WAN=superposition \xB7 LAN GAIA@HOME=collapse");
    box.style.cssText = "position:relative;z-index:40;margin:12vh auto 0;max-width:640px;padding:18px 20px;border:1px solid #fbbf2466;border-radius:14px;background:rgba(15,10,4,.92);color:#fde68a;font:13px/1.45 ui-monospace,monospace;text-align:center;box-shadow:0 0 40px #fbbf2422";
    box.innerHTML = `
    <div style="font-size:11px;color:#94a3b8;letter-spacing:.08em">WAN SHELL \xB7 SUPERPOSITION</div>
    <div style="font-size:22px;margin:8px 0 4px;color:#fde047">GAIA@HOME \xB7 ${org}</div>
    <div style="color:#7dd3fc;margin-bottom:12px">3.14~~~~~~~ \xB7 localhost for ALL \xB7 collapse the empty Trefoil</div>
    <div style="display:flex;flex-wrap:wrap;gap:8px;justify-content:center">
      <a href="https://nestgate.io/" style="border:1px solid #86efac;color:#86efac;border-radius:999px;padding:6px 14px;text-decoration:none">BODY \xB7 nestgate.io</a>
      <a href="${bodyHud}" style="border:1px solid #fde047;color:#fde047;border-radius:999px;padding:6px 14px;text-decoration:none">BODY \xB7 dual-ide \xB7 \u03C0.43.38.32</a>
      <a href="${athome}" style="border:1px solid #58a6ff;color:#58a6ff;border-radius:999px;padding:6px 14px;text-decoration:none">GAIA@HOME \xB7 o.69.0.96.O</a>
      <a href="/static/dual-ide.htm?klein=up&at=home" style="border:1px solid #86efac;color:#86efac;border-radius:999px;padding:6px 14px;text-decoration:none">this origin \xB7 dual-ide</a>
    </div>
    <p style="margin:12px 0 0;font-size:10px;color:#64748b">hud.primals.eco is the thin face \u2014 Open GAIA@HOME to fill. ${STACK_LAW}</p>`;
    host.appendChild(box);
  }
  function boot() {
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
    const Am = window.GaiaAmalgam;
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
      const Cam = window.GaiaHudCam;
      if (!Cam) {
        window.setTimeout(startCam, 40);
        return;
      }
      Cam.bootFromJson(() => {
        ensureStage();
        const Views = window.GaiaSensesViews;
        if (Views) {
          Views.renderPane = (t) => fly(t);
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
    document.addEventListener("click", (ev) => {
      const win = window;
      const Nest = win.GaiaNest || win.GaiaNestUnify;
      const t = ev.target;
      if (!t) return;
      if (t.closest("[data-nest-disclose]")) {
        Nest?.disclose?.();
        fly(st.spot);
        return;
      }
      const tb = t.closest("#hud-tabs [data-tab], #hud-tabs [data-spot], .sn-tri");
      if (tb) {
        const to = tb.dataset.spot || tb.dataset.tab || (tb.classList.contains("gut") ? "skunky" : tb.classList.contains("body") ? "earth" : "desk");
        if (Nest) {
          Nest.enter?.(st.tab, to);
          if (Nest.resolve) Nest.resolve();
          else Nest.disclose?.();
        }
        fly(to);
      }
      if (t.closest("[data-skunky-pulse]")) void refresh(true);
    });
    const Nest2 = window.GaiaNest;
    Nest2?.resolve?.();
    window.setInterval(() => {
      void refresh(false);
    }, 15e3);
  }
  hyperlocalPiBody();
  var w = window;
  if (w.hudOne) {
  } else {
    const api = { show, refresh, fly, st, v: 16, rna: true, stack: STACK_LAW, legacyGlobal: "hudOne" };
    register("senses-boot", api);
    w.hudOne = api;
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
    else boot();
  }
})();
