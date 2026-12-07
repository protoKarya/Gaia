/* MEITOU protein · emitted from RNA petals/hud-widget.ts · do not hand-edit */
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

  // src/petals/hud-widget.ts
  var widgets = {};
  function register2(id, render) {
    widgets[id] = render;
  }
  function renderAll() {
    for (let id in widgets) {
      try {
        widgets[id]();
      } catch (e) {
        console.warn("widget " + id + ":", e.message);
      }
    }
  }
  function count() {
    return Object.keys(widgets).length;
  }
  function boot() {
    (() => setTimeout(renderAll, 1e3))();
  }
  var api = {
    v: 2,
    rna: true,
    register: register2,
    renderAll,
    count,
    boot,
    stack: STACK_LAW,
    legacyGlobal: "HudWidget"
  };
  register("hud-widget", api);
  window.HudWidget = api;
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", () => boot());
  else boot();
})();
