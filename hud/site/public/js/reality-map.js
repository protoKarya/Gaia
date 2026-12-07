/* MEITOU protein · emitted from RNA petals/reality-map.ts · do not hand-edit */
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

  // src/petals/reality-map.ts
  function realityLayer() {
    let layers = {};
    if (window.PiOrient) layers.orientation = window.PiOrient.orient("detroit");
    if (window.Stadial) layers.time = { period: window.Stadial.periodAt(0), rhythm: window.Stadial.rhythm().length };
    if (window.MobiusViewport) layers.viewport = { aspect: window.MobiusViewport.VP.aspect, nullFrac: window.MobiusViewport.nullZone().fraction };
    if (window.CNS) layers.position = window.CNS.whereAmI();
    return layers;
  }
  function boot() {
    /* @__PURE__ */ (() => {
    })();
  }
  var api = {
    v: 2,
    rna: true,
    realityLayer,
    boot,
    stack: STACK_LAW,
    legacyGlobal: "RealityMap"
  };
  register("reality-map", api);
  window.RealityMap = api;
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", () => boot());
  else boot();
})();
