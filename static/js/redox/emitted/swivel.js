/* MEITOU protein · emitted from RNA petals/swivel.ts · do not hand-edit */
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

  // src/petals/swivel.ts
  var angle = 0;
  function swivel(deg) {
    angle = (angle + deg) % 360;
    document.body.style.setProperty("--swivel-angle", angle + "deg");
  }
  function reset() {
    angle = 0;
    document.body.style.setProperty("--swivel-angle", "0deg");
  }
  function current() {
    return angle;
  }
  function boot() {
    /* @__PURE__ */ (() => {
    })();
  }
  var api = {
    v: 2,
    rna: true,
    swivel,
    reset,
    current,
    boot,
    stack: STACK_LAW,
    legacyGlobal: "Swivel"
  };
  register("swivel", api);
  window.Swivel = api;
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", () => boot());
  else boot();
})();
