/* MEITOU protein · emitted from RNA petals/gaia-vitruvius.ts · do not hand-edit */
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

  // src/petals/gaia-vitruvius.ts
  var LAW = "VITRUVIAN \xB7 body measure \xB7 \u03C6 \xB7 Gaia draws herself";
  function draw(c) {
    const ctx = c.getContext("2d");
    if (!ctx) return;
    const w = c.width;
    const h = c.height;
    const cx = w / 2;
    const cy = h / 2;
    const r = Math.min(w, h) * 0.36;
    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = "#050302";
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = "#fde04788";
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.stroke();
    ctx.strokeStyle = "#86efac66";
    ctx.strokeRect(cx - r * 0.72, cy - r * 0.72, r * 1.44, r * 1.44);
    ctx.strokeStyle = "#fde68a";
    ctx.beginPath();
    ctx.moveTo(cx, cy - r * 0.9);
    ctx.lineTo(cx, cy + r * 0.95);
    ctx.moveTo(cx - r * 0.55, cy - r * 0.15);
    ctx.lineTo(cx + r * 0.55, cy - r * 0.15);
    ctx.moveTo(cx, cy - r * 0.05);
    ctx.lineTo(cx - r * 0.7, cy + r * 0.85);
    ctx.moveTo(cx, cy - r * 0.05);
    ctx.lineTo(cx + r * 0.7, cy + r * 0.85);
    ctx.stroke();
    ctx.fillStyle = "#94a3b8";
    ctx.font = "11px ui-monospace,monospace";
    ctx.fillText("VITRUVIAN \xB7 \u03C6 \xB7 " + STACK_LAW, 12, h - 12);
  }
  function mount(host) {
    const canvas = host?.querySelector?.("#sn-vitruvius") || document.getElementById("sn-vitruvius");
    if (canvas) draw(canvas);
  }
  function boot() {
    mount();
  }
  var api = { v: 1, rna: true, mount, boot, law: LAW, stack: STACK_LAW, legacyGlobal: "GaiaVitruvius" };
  register("gaia-vitruvius", api);
  window["GaiaVitruvius"] = api;
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", () => boot());
  else boot();
})();
