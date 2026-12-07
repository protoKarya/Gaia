/* MEITOU protein · emitted from RNA petals/globe-spine.ts · do not hand-edit */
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

  // src/petals/globe-spine.ts
  var boot = () => {
  };
  (function() {
    if (!window.G) return;
    let G = window.G;
    function drawSpine(ctx, t) {
      let cx = G.cx, cy = G.cy, R = G.R;
      ctx.save();
      let vertebrae = 24;
      for (let i = 0; i < vertebrae; i++) {
        let y = cy - R * 0.5 + i / vertebrae * R * 1;
        let pulse = Math.sin(t * 4e-3 + i * 0.5) * 0.3 + 0.7;
        let w = R * 0.03 + Math.sin(i * 0.6) * R * 0.01;
        ctx.fillStyle = "rgba(255,220,100," + pulse * 0.06 + ")";
        ctx.fillRect(cx - w, y - R * 8e-3, w * 2, R * 0.016);
        ctx.strokeStyle = "rgba(255,220,100," + pulse * 0.04 + ")";
        ctx.lineWidth = 0.5;
        ctx.beginPath();
        ctx.moveTo(cx - w * 1.5, y);
        ctx.lineTo(cx + w * 1.5, y);
        ctx.stroke();
        if (i % 3 === 0) {
          ctx.strokeStyle = "rgba(255,220,100,0.03)";
          ctx.beginPath();
          ctx.moveTo(cx - w, y);
          ctx.lineTo(cx - R * 0.25, y + R * 0.02);
          ctx.moveTo(cx + w, y);
          ctx.lineTo(cx + R * 0.25, y + R * 0.02);
          ctx.stroke();
        }
      }
      ctx.strokeStyle = "rgba(255,220,100,0.12)";
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(cx, cy - R * 0.5);
      ctx.lineTo(cx, cy + R * 0.5);
      ctx.stroke();
      ctx.fillStyle = "rgba(255,220,100,0.2)";
      ctx.font = "8px monospace";
      ctx.textAlign = "center";
      ctx.fillText("SPINE (48 scripts)", cx + R * 0.3, cy);
      ctx.restore();
    }
    G.drawModules.push(drawSpine);
    boot = function() {
    };
  })();
  var api = {
    v: 2,
    rna: true,
    boot: () => boot(),
    stack: STACK_LAW
  };
  register("globe-spine", api);
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", () => boot());
  else boot();
})();
