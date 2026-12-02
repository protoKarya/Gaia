/* MEITOU protein · emitted from RNA petals/membrane-earth.ts · do not hand-edit */
"use strict";
(() => {
  // ../../../../../../Development/FORGE/sporeGarden/rustscript/src/option.ts
  function Some(value) {
    return { some: true, value };
  }
  var NONE = Object.freeze({ some: false });
  function None() {
    return NONE;
  }
  function isSome(opt) {
    return opt.some;
  }
  function fromNullable(value) {
    return value != null ? Some(value) : None();
  }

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

  // src/petals/membrane-earth.ts
  function paintAtHome(cv) {
    if (!cv) return;
    const ctx = cv.getContext("2d");
    if (!ctx) return;
    let t = 0;
    (function draw() {
      const W = cv.width, H = cv.height, cx = W / 2, cy = H / 2, R = Math.min(W, H) * 0.36;
      ctx.fillStyle = "#08090b";
      ctx.fillRect(0, 0, W, H);
      const g = ctx.createRadialGradient(cx - R * 0.2, cy - R * 0.2, R * 0.1, cx, cy, R);
      g.addColorStop(0, "#1a3a5c");
      g.addColorStop(1, "#0b1520");
      ctx.beginPath();
      ctx.arc(cx, cy, R, 0, Math.PI * 2);
      ctx.fillStyle = g;
      ctx.fill();
      ctx.strokeStyle = "#58a6ff55";
      ctx.lineWidth = 2;
      ctx.stroke();
      const br = R * (0.18 + 0.02 * Math.sin(t / 18));
      ctx.beginPath();
      ctx.arc(cx, cy + R * 0.12, br, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(88,166,255,0.35)";
      ctx.fill();
      ctx.strokeStyle = "#58a6ff";
      ctx.stroke();
      ctx.fillStyle = "#e6edf3";
      ctx.font = `bold ${Math.floor(br * 1.1)}px ui-monospace,monospace`;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText("@", cx, cy + R * 0.12 + 1);
      ctx.fillStyle = "#58a6ff99";
      ctx.font = "11px ui-monospace,monospace";
      ctx.fillText("GAIA@HOME \xB7 @ overlays blue bubble \xB7 eastGate law", cx, cy + R + 22);
      t++;
      requestAnimationFrame(draw);
    })();
  }
  function mount(host) {
    if (!host) return;
    host.innerHTML = '<div class="sn-box" style="border-color:#58a6ff66;margin-bottom:8px"><h3><span>GAIA@HOME \xB7 @ on blue bubble</span><span style="display:flex;gap:6px;flex-wrap:wrap"><a class="grx-vbtn" href="/senses?at=home#membrane">senses@home</a><a class="grx-vbtn" href="/static/dual-ide.htm">dual IDE \u2197</a></span></h3><p class="sn-kv">GAIA@HOME \u2014 @ on blue circle \xB7 localhost \xB7 192.168.4.* \xB7 hud.primals.eco \xB7 gates</p><canvas id="athome-globe" width="640" height="360" style="width:100%;max-width:640px;height:auto;background:#08090b;border-radius:8px"></canvas></div><div id="sn-membrane-peri" class="sn-kv">periplasm \xB7 protein twin loads GIS/orgs</div>';
    paintAtHome(document.getElementById("athome-globe"));
    const live = window.GaiaMembraneEarth;
    void live;
  }
  var api = { mount, paintAtHome, legacyGlobal: "GaiaMembraneEarth", v: 2 };
  register("membrane-earth", api);
  try {
    const q = new URLSearchParams(location.search || "");
    const h = (location.hash || "").replace("#", "").toLowerCase();
    if (/^(home|1|true|yes)$/i.test(q.get("at") || "") || ["home", "athome", "gaiaathome", "membrane"].includes(h)) {
      document.addEventListener("DOMContentLoaded", () => {
        setTimeout(() => {
          const hud = fromNullable(window.hudOne ?? null);
          if (isSome(hud)) hud.value.show("membrane");
        }, 200);
      });
    }
  } catch {
  }
})();
