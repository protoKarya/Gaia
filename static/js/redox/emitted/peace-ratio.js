/* MEITOU protein · emitted from RNA petals/peace-ratio.ts · do not hand-edit */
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

  // src/petals/peace-ratio.ts
  var LAW = "\u262E RATIO \xB7 Dual Totality is \u262E \xB7 falsity expensive \xB7 collapse = value";
  function draw(c) {
    const ctx = c.getContext("2d");
    if (!ctx) return;
    const w = c.width;
    const h = c.height;
    const cx = w / 2;
    const cy = h / 2;
    const r = Math.min(w, h) * 0.32;
    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = "#050912";
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = "#86efac";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(cx, cy - r);
    ctx.lineTo(cx, cy + r);
    ctx.moveTo(cx, cy);
    ctx.lineTo(cx - r * 0.72, cy + r * 0.55);
    ctx.moveTo(cx, cy);
    ctx.lineTo(cx + r * 0.72, cy + r * 0.55);
    ctx.stroke();
    ctx.strokeStyle = "#fde04755";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.arc(cx, cy, r * 1.18, 0, Math.PI * 2);
    ctx.stroke();
    ctx.fillStyle = "#fde68a";
    ctx.font = "12px ui-monospace,monospace";
    ctx.fillText("\u262E \xB7 Dual Totality \xB7 " + STACK_LAW, 12, h - 12);
  }
  function mount(host) {
    const canvas = host?.querySelector?.("#sn-peace") || document.getElementById("sn-peace");
    if (canvas) draw(canvas);
  }
  function boot() {
    mount();
  }
  var api = { v: 1, rna: true, mount, boot, law: LAW, stack: STACK_LAW, legacyGlobal: "GaiaPeaceRatio" };
  register("peace-ratio", api);
  window["GaiaPeaceRatio"] = api;
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", () => boot());
  else boot();
})();
