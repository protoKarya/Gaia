/* MEITOU protein · emitted from RNA petals/synesthesia.ts · do not hand-edit */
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

  // src/petals/synesthesia.ts
  var PORE_HZ = { visual: 440, audio: 261.6, tactile: 174.6, pointer: 329.6, symbolic: 392, spatial: 349.2, data: 523.3, persistence: 293.7 };
  function poreToColor(pore) {
    let hz = PORE_HZ[pore] || 440;
    let hue = (hz - 174.6) / (523.3 - 174.6) * 360;
    return "hsl(" + hue + ",60%,50%)";
  }
  function dataToTone(value, min, max) {
    let t = (value - min) / (max - min);
    return 174.6 + t * (523.3 - 174.6);
  }
  function boot() {
    /* @__PURE__ */ (() => {
    })();
  }
  var api = {
    v: 2,
    rna: true,
    PORE_HZ,
    poreToColor,
    dataToTone,
    boot,
    stack: STACK_LAW,
    legacyGlobal: "Synesthesia"
  };
  register("synesthesia", api);
  window.Synesthesia = api;
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", () => boot());
  else boot();
})();
