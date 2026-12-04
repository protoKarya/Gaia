/* MEITOU protein · emitted from RNA petals/gaia-terra.ts · do not hand-edit */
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

  // src/petals/gaia-terra.ts
  var LAW = "TERRA \xB7 Earth under forehead \xB7 MSU origin \xB7 FootPrint known point";
  function draw(c) {
    const ctx = c.getContext("2d");
    if (!ctx) return;
    const w = c.width;
    const h = c.height;
    const cx = w / 2;
    const cy = h / 2;
    const r = Math.min(w, h) * 0.34;
    ctx.clearRect(0, 0, w, h);
    const g = ctx.createRadialGradient(cx - r * 0.2, cy - r * 0.2, r * 0.1, cx, cy, r);
    g.addColorStop(0, "#1d4ed8");
    g.addColorStop(0.45, "#166534");
    g.addColorStop(1, "#052e16");
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = "#86efac88";
    ctx.lineWidth = 1.5;
    ctx.stroke();
    const px = cx + r * 0.08;
    const py = cy - r * 0.12;
    ctx.fillStyle = "#fde047";
    ctx.beginPath();
    ctx.arc(px, py, 4, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#f5f0e8";
    ctx.font = "11px ui-monospace,monospace";
    ctx.fillText("MSU \xB7 42.7010\xB0N 84.4822\xB0W", 12, h - 28);
    ctx.fillStyle = "#94a3b8";
    ctx.fillText(LAW + " \xB7 " + STACK_LAW, 12, h - 12);
  }
  function mount(host) {
    const canvas = host?.querySelector?.("#sn-terra") || document.getElementById("sn-terra");
    if (canvas) draw(canvas);
  }
  function boot() {
    mount();
  }
  var api = { v: 1, rna: true, mount, boot, law: LAW, stack: STACK_LAW, legacyGlobal: "GaiaTerra" };
  register("gaia-terra", api);
  window["GaiaTerra"] = api;
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", () => boot());
  else boot();
})();
