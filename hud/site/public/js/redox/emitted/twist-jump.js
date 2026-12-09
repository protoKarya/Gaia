/* MEITOU protein · emitted from RNA petals/twist-jump.ts · do not hand-edit */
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

  // src/petals/twist-jump.ts
  var flipped = false;
  function twist() {
    flipped = !flipped;
    document.body.classList.toggle("mobius-flipped", flipped);
    return flipped;
  }
  function isFlipped() {
    return flipped;
  }
  function jump(from, to) {
    if (window.CNS) {
      let shift = window.CNS.availableShifts();
      if (shift.length > 0) twist();
    }
    return flipped;
  }
  function boot() {
    /* @__PURE__ */ (() => {
    })();
  }
  var api = {
    v: 2,
    rna: true,
    twist,
    isFlipped,
    jump,
    boot,
    stack: STACK_LAW,
    legacyGlobal: "TwistJump"
  };
  register("twist-jump", api);
  window.TwistJump = api;
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", () => boot());
  else boot();
})();
