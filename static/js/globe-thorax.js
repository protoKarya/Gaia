/* MEITOU protein · emitted from RNA petals/globe-thorax.ts · do not hand-edit */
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

  // ../../../../../../Development/FORGE/sporeGarden/rustscript/src/option.ts
  var NONE = Object.freeze({ some: false });

  // src/types/common.ts
  var STACK_LAW = "github>hud-skin>nest-body~primals";

  // src/petals/globe-thorax.ts
  var boot = () => {
  };
  (function() {
    if (!window.G) return;
    let G = window.G;
    function drawThorax(ctx, t) {
      let cx = G.cx, cy = G.cy, R = G.R;
      ctx.save();
      let ribCount = 12;
      for (let i = 0; i < ribCount; i++) {
        let y = cy - R * 0.25 + i / ribCount * R * 0.55;
        let w = R * 0.4 * (1 - Math.abs(i / ribCount - 0.4) * 1.5);
        if (w < R * 0.05) w = R * 0.05;
        let breathe = Math.sin(t * 2e-3 + i * 0.3) * R * 8e-3;
        ctx.strokeStyle = "rgba(255,68,68," + (0.06 + i * 5e-3) + ")";
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.ellipse(cx, y + breathe, w, R * 0.02, 0, 0, Math.PI);
        ctx.stroke();
        ctx.beginPath();
        ctx.ellipse(cx, y + breathe, w, R * 0.02, 0, Math.PI, G.TAU);
        ctx.stroke();
      }
      ctx.strokeStyle = "rgba(255,68,68,0.12)";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(cx, cy - R * 0.25);
      ctx.lineTo(cx, cy + R * 0.2);
      ctx.stroke();
      ctx.fillStyle = "rgba(255,68,68,0.2)";
      ctx.font = "8px monospace";
      ctx.textAlign = "center";
      ctx.fillText("THORAX", cx, cy + R * 0.28);
      ctx.restore();
    }
    G.drawModules.push(drawThorax);
    boot = function() {
    };
  })();
  var api = {
    v: 2,
    rna: true,
    boot: () => boot(),
    stack: STACK_LAW
  };
  register("globe-thorax", api);
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", () => boot());
  else boot();
})();
