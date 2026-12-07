/* MEITOU protein · emitted from RNA petals/globe-skull.ts · do not hand-edit */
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

  // src/petals/globe-skull.ts
  var boot = () => {
  };
  (function() {
    if (!window.G) return;
    let G = window.G;
    function drawSkull(ctx, t) {
      let cx = G.cx, cy = G.cy, R = G.R;
      ctx.save();
      ctx.strokeStyle = "rgba(255,204,100,0.15)";
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.ellipse(cx, cy - R * 0.15, R * 0.35, R * 0.45, 0, Math.PI, 0);
      ctx.stroke();
      let sutures = [
        { x1: -0.15, y1: -0.55, x2: 0.15, y2: -0.55 },
        // coronal
        { x1: 0, y1: -0.6, x2: 0, y2: -0.35 },
        // sagittal
        { x1: -0.1, y1: -0.35, x2: 0.1, y2: -0.35 }
        // lambdoid
      ];
      ctx.strokeStyle = "rgba(255,204,100,0.08)";
      ctx.lineWidth = 0.5;
      sutures.forEach(function(s) {
        ctx.beginPath();
        ctx.moveTo(cx + s.x1 * R, cy + s.y1 * R);
        ctx.lineTo(cx + s.x2 * R, cy + s.y2 * R);
        ctx.stroke();
      });
      let pulse = Math.sin(t * 3e-3) * 0.3 + 0.7;
      ctx.fillStyle = "rgba(255,204,100," + pulse * 0.05 + ")";
      ctx.beginPath();
      ctx.arc(cx, cy - R * 0.5, R * 0.04, 0, G.TAU);
      ctx.fill();
      ctx.fillStyle = "rgba(255,204,100,0.3)";
      ctx.font = "9px monospace";
      ctx.textAlign = "center";
      ctx.fillText("SKULL", cx, cy - R * 0.6);
      ctx.restore();
    }
    G.drawModules.push(drawSkull);
    boot = function() {
    };
  })();
  var api = {
    v: 2,
    rna: true,
    boot: () => boot(),
    stack: STACK_LAW
  };
  register("globe-skull", api);
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", () => boot());
  else boot();
})();
