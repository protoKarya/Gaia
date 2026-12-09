/* MEITOU protein · emitted from RNA petals/gaia-gdna.ts · do not hand-edit */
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

  // src/petals/gaia-gdna.ts
  var boot = () => {
  };
  (function() {
    if (!window.G) return;
    let G = window.G;
    function drawDNA(ctx, t) {
      let cx = G.cx, cy = G.cy, R = G.R;
      ctx.save();
      let steps = 60;
      let helixR = R * 0.06;
      let helixH = R * 0.8;
      ctx.lineWidth = 1;
      for (let s = 0; s < 2; s++) {
        ctx.beginPath();
        ctx.strokeStyle = s === 0 ? "rgba(100,200,255,0.1)" : "rgba(255,100,200,0.1)";
        for (let i = 0; i <= steps; i++) {
          let frac = i / steps;
          let angle = frac * Math.PI * 6 + t * 2e-3 + s * Math.PI;
          let x = cx + R * 0.12 + Math.cos(angle) * helixR;
          let y = cy - helixH / 2 + frac * helixH;
          if (i === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
      }
      for (let i = 0; i < steps; i += 3) {
        let frac = i / steps;
        let angle = frac * Math.PI * 6 + t * 2e-3;
        let x1 = cx + R * 0.12 + Math.cos(angle) * helixR;
        let x2 = cx + R * 0.12 + Math.cos(angle + Math.PI) * helixR;
        let y = cy - helixH / 2 + frac * helixH;
        ctx.strokeStyle = "rgba(180,180,255,0.04)";
        ctx.lineWidth = 0.5;
        ctx.beginPath();
        ctx.moveTo(x1, y);
        ctx.lineTo(x2, y);
        ctx.stroke();
      }
      ctx.fillStyle = "rgba(180,180,255,0.15)";
      ctx.font = "8px monospace";
      ctx.textAlign = "center";
      ctx.fillText("gDNA", cx + R * 0.12, cy - helixH / 2 - R * 0.03);
      ctx.restore();
    }
    G.drawModules.push(drawDNA);
    boot = function() {
    };
  })();
  var api = {
    v: 2,
    rna: true,
    boot: () => boot(),
    stack: STACK_LAW
  };
  register("gaia-gdna", api);
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", () => boot());
  else boot();
})();
