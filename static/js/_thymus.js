/* MEITOU protein · emitted from RNA petals/thymus.ts · do not hand-edit */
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

  // src/petals/thymus.ts
  var boot = () => {
  };
  (function() {
    "use strict";
    if (!window.G) return;
    let G = window.G;
    function drawThymus(ctx, t) {
      let cx = G.cx, cy = G.cy, R = G.R;
      ctx.save();
      let lobes = [
        { dx: -0.08, r: 0.06 },
        { dx: 0.08, r: 0.06 }
      ];
      lobes.forEach(function(l, i) {
        let pulse = Math.sin(t * 3e-3 + i * Math.PI) * 0.2 + 0.8;
        ctx.strokeStyle = "rgba(255,68,68," + pulse * 0.1 + ")";
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.ellipse(cx + l.dx * R, cy - R * 0.2, l.r * R, l.r * R * 1.3, 0, 0, G.TAU);
        ctx.stroke();
        ctx.fillStyle = "rgba(255,68,68," + pulse * 0.03 + ")";
        ctx.beginPath();
        ctx.ellipse(cx + l.dx * R, cy - R * 0.2, l.r * R * 0.5, l.r * R * 0.7, 0, 0, G.TAU);
        ctx.fill();
      });
      for (let i = 0; i < 8; i++) {
        let angle = i / 8 * G.TAU + t * 1e-3;
        let r = R * 0.09;
        let x = cx + Math.cos(angle) * r;
        let y = cy - R * 0.2 + Math.sin(angle) * r * 0.7;
        let isSelf = i % 3 !== 0;
        ctx.fillStyle = isSelf ? "rgba(0,255,100,0.1)" : "rgba(255,0,0,0.15)";
        ctx.beginPath();
        ctx.arc(x, y, R * 8e-3, 0, G.TAU);
        ctx.fill();
      }
      ctx.fillStyle = "rgba(255,68,68,0.05)";
      ctx.beginPath();
      ctx.arc(cx, cy - R * 0.2, R * 0.015, 0, G.TAU);
      ctx.fill();
      ctx.fillStyle = "rgba(255,68,68,0.2)";
      ctx.font = "8px monospace";
      ctx.textAlign = "center";
      ctx.fillText("THYMUS (seat 0/\u2205)", cx, cy - R * 0.32);
      ctx.restore();
    }
    G.drawModules.push(drawThymus);
    boot = function() {
    };
  })();
  var api = { v: 2, rna: true, boot: () => boot(), stack: STACK_LAW };
  register("thymus", api);
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", () => boot());
  else boot();
})();
