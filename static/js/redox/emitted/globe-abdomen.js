/* MEITOU protein · emitted from RNA petals/globe-abdomen.ts · do not hand-edit */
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

  // src/petals/globe-abdomen.ts
  var boot = () => {
  };
  (function() {
    if (!window.G) return;
    let G = window.G;
    function drawAbdomen(ctx, t) {
      let cx = G.cx, cy = G.cy, R = G.R;
      ctx.save();
      let villiCount = 20;
      for (let i = 0; i < villiCount; i++) {
        let angle = i / villiCount * Math.PI * 2;
        let r = R * 0.18 + Math.sin(t * 2e-3 + i * 0.8) * R * 0.02;
        let x = cx + Math.cos(angle) * r;
        let y = cy + R * 0.15 + Math.sin(angle) * r * 0.6;
        let h = R * 0.03 + Math.sin(t * 3e-3 + i) * R * 0.01;
        ctx.strokeStyle = "rgba(255,136,68," + (0.08 + Math.sin(t * 1e-3 + i) * 0.04) + ")";
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(x, y);
        ctx.lineTo(x + Math.cos(angle) * h, y + Math.sin(angle) * h * 0.6);
        ctx.stroke();
      }
      ctx.strokeStyle = "rgba(255,136,68,0.08)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.ellipse(cx, cy + R * 0.15, R * 0.2, R * 0.15, 0, 0, G.TAU);
      ctx.stroke();
      ctx.fillStyle = "rgba(255,136,68,0.2)";
      ctx.font = "8px monospace";
      ctx.textAlign = "center";
      ctx.fillText("ABDOMEN", cx, cy + R * 0.35);
      ctx.restore();
    }
    G.drawModules.push(drawAbdomen);
    boot = function() {
    };
  })();
  var api = {
    v: 2,
    rna: true,
    boot: () => boot(),
    stack: STACK_LAW
  };
  register("globe-abdomen", api);
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", () => boot());
  else boot();
})();
