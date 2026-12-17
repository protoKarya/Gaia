/* MEITOU protein · emitted from RNA petals/pi-ide-compose.ts · do not hand-edit */
"use strict";
(() => {
  // shim:amalgam-shim
  function register(id, api2) {
    const w = window;
    if (!w.GaiaAmalgam || !w.GaiaAmalgam.register) {
      console.warn("[emit] GaiaAmalgam missing for", id);
      return { ok: false, err: "no-bus" };
    }
    api2.rna = true;
    api2.emit = true;
    return w.GaiaAmalgam.register(id, api2);
  }

  // src/types/common.ts
  var STACK_LAW = "crown:github.io>HEAD:hud+footprint+numinous>BODY:nestgate~primals";

  // src/petals/pi-ide-compose.ts
  var root = () => document.documentElement;
  var st = { mode: "compose", blend: 0.5, nullBody: true };
  function els() {
    return {
      sphere: document.getElementById("pi-null-sphere"),
      viz: document.getElementById("pi-viz"),
      feel: document.getElementById("pi-feel"),
      stage: document.getElementById("pi-compose")
    };
  }
  function paintSphere() {
    const s = els().sphere;
    if (!s) return;
    let cv = s.querySelector("canvas");
    if (!cv) {
      cv = document.createElement("canvas");
      cv.width = 720;
      cv.height = 720;
      s.appendChild(cv);
    }
    const ctx = cv.getContext("2d");
    if (!ctx) return;
    const w = cv.width;
    const h = cv.height;
    const cx = w / 2;
    const cy = h / 2;
    const R = Math.min(w, h) * 0.46;
    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = "#03050a";
    ctx.fillRect(0, 0, w, h);
    const g = ctx.createRadialGradient(cx, cy, R * 0.05, cx, cy, R);
    g.addColorStop(0, "rgba(0,0,0,1)");
    g.addColorStop(0.35, "rgba(8,16,32,0.95)");
    g.addColorStop(0.72, "rgba(20,40,70,0.55)");
    g.addColorStop(1, "rgba(3,5,10,0)");
    ctx.beginPath();
    ctx.arc(cx, cy, R, 0, Math.PI * 2);
    ctx.fillStyle = g;
    ctx.fill();
    ctx.strokeStyle = "rgba(45,212,191,0.28)";
    ctx.lineWidth = 1;
    for (let i = 0; i < 8; i++) {
      const a = i / 8 * Math.PI;
      ctx.beginPath();
      ctx.ellipse(cx, cy, Math.abs(R * Math.cos(a)) * 0.92 || 1, R * 0.92, 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.ellipse(cx, cy, R * 0.92, Math.abs(R * Math.sin(a)) * 0.92 || 1, 0, 0, Math.PI * 2);
      ctx.stroke();
    }
    ctx.strokeStyle = "rgba(250,204,21,0.45)";
    ctx.beginPath();
    ctx.moveTo(cx - R, cy);
    ctx.lineTo(cx + R, cy);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(cx, cy - R);
    ctx.lineTo(cx, cy + R);
    ctx.stroke();
    ctx.fillStyle = "rgba(250,204,21,0.9)";
    ctx.font = "bold 14px ui-monospace,monospace";
    ctx.textAlign = "center";
    ctx.fillText("NULL BODY \xB7 \u03C0", cx, cy - 8);
    const n = window.GaiaNull?.get?.();
    ctx.fillStyle = "rgba(148,163,184,0.9)";
    ctx.font = "10px ui-monospace,monospace";
    ctx.fillText(n ? `SHARED NULL \xB7 ${n.lat.toFixed(4)} \xB7 ${n.lon.toFixed(4)}` : "viz \u27C2 feel \xB7 shared null", cx, cy + 12);
    ctx.fillText(`viz \u27C2 feel \xB7 overlaid compositional \xB7 ${STACK_LAW}`, cx, cy + 26);
  }
  var apertureHosts = /* @__PURE__ */ new WeakMap();
  function placePane(stage, pane, rgb) {
    if (!pane) return;
    const parent = pane.parentElement;
    if (parent?.classList.contains("ap-unify")) apertureHosts.set(pane, parent);
    const target = rgb ? apertureHosts.get(pane) : stage;
    if (!target?.isConnected || parent === target || !apertureHosts.has(pane)) return;
    if ("moveBefore" in target && typeof target.moveBefore === "function") target.moveBefore(pane, null);
    else target.appendChild(pane);
    pane.classList.toggle("in-aperture", rgb);
  }
  function applyCompose() {
    const e = els();
    if (!e.stage) return;
    const r = root();
    r.dataset.piIde = st.mode;
    r.dataset.nullBody = st.nullBody ? "1" : "0";
    r.dataset.stack = String(STACK_LAW);
    e.stage.classList.toggle("mode-compose", st.mode === "compose");
    e.stage.classList.toggle("mode-split", st.mode === "split");
    e.stage.classList.toggle("mode-viz", st.mode === "viz");
    e.stage.classList.toggle("mode-feel", st.mode === "feel");
    e.stage.classList.toggle("mode-rgb", st.mode === "rgb");
    placePane(e.stage, e.viz, st.mode === "rgb");
    placePane(e.stage, e.feel, st.mode === "rgb");
    if (e.viz) e.viz.style.setProperty("--pi-blend", String(1 - st.blend * 0.35));
    if (e.feel) e.feel.style.setProperty("--pi-blend", String(0.55 + st.blend * 0.4));
    const rgb = window.GaiaRgbPlanes;
    if (st.mode === "rgb" && rgb) {
      rgb.mountOnPiIde?.();
      rgb.setEnabled?.(true);
    } else if (rgb && st.mode !== "rgb") {
      r.dataset.rgbPlanes = "0";
    }
    if (st.mode !== "rgb") paintSphere();
    document.querySelectorAll("[data-pi-mode]").forEach((b) => {
      b.classList.toggle("on", b.getAttribute("data-pi-mode") === st.mode);
    });
  }
  function setMode(m) {
    st.mode = m || "rgb";
    applyCompose();
    try {
      window.dispatchEvent(new CustomEvent("gaia-pi-ide", { detail: st }));
    } catch {
    }
  }
  function boot() {
    const style = document.createElement("style");
    style.textContent = `
    #pi-compose.mode-feel > #pi-viz, #pi-compose.mode-viz > #pi-feel {display:none!important}
    #pi-compose.mode-viz > #pi-viz, #pi-compose.mode-feel > #pi-feel {inset:0!important;width:100%!important;height:100%!important}
    @media(max-width:820px){
      #pi-compose.mode-split > #pi-viz, #pi-compose.mode-split > #pi-feel {left:0;width:100%;height:50%}
      #pi-compose.mode-split > #pi-feel {top:50%}
    }`;
    document.head.append(style);
    applyCompose();
    document.addEventListener("click", (ev) => {
      const t = ev.target?.closest("[data-pi-mode]");
      if (t) setMode(t.getAttribute("data-pi-mode") || void 0);
      if (ev.target?.closest("[data-pi-home]")) {
        location.href = `https://hud.primals.eco/static/dual-ide.htm${location.hash}`;
      }
    });
    window.addEventListener("resize", paintSphere);
    const h = (location.hostname || "").toLowerCase();
    const G = window.GaiaBodyOrigin;
    const w = window;
    const inner = G && G.isHomeHost && G.isHomeHost(h) || h === "hud.gaia" || h === "pi.gaia" || h.startsWith("192.168.") || h === "localhost" || h === "127.0.0.1" || h === "o.69.0.96.O";
    const r = root();
    r.dataset.gaiaHome = inner ? "inner" : "upper";
    r.dataset.athome = inner ? "1" : "0";
    r.dataset.organismIp = G && G.organismIp && G.organismIp() || w.__GAIA_LOCALHOST__ || "o.69.0.96.O";
    r.dataset.localhostForAll = r.dataset.organismIp;
    const pill = document.getElementById("pi-home-pill");
    if (pill) {
      pill.classList.toggle("hot", !inner);
      pill.title = inner ? "UPPER above @home \xB7 hud.primals.eco" : "you are on UPPER public";
    }
  }
  var api = { setMode, paintSphere, applyCompose, st, v: 2, rna: true, stack: STACK_LAW, legacyGlobal: "GaiaPiIde" };
  register("pi-ide-compose", api);
  var win = window;
  win.GaiaPiIde = api;
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();
