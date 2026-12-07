/* MEITOU protein · emitted from RNA petals/immune-pulse.ts · do not hand-edit */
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

  // src/petals/immune-pulse.ts
  var lastPulse = Date.now();
  function pulse() {
    let now = Date.now();
    let interval = now - lastPulse;
    lastPulse = now;
    return { interval_ms: interval, bpm: 6e4 / interval };
  }
  function isHealthy() {
    return Date.now() - lastPulse < 3e4;
  }
  function boot() {
    /* @__PURE__ */ (() => {
    })();
  }
  var api = {
    v: 2,
    rna: true,
    pulse,
    isHealthy,
    boot,
    stack: STACK_LAW,
    legacyGlobal: "ImmunePulse"
  };
  register("immune-pulse", api);
  window.ImmunePulse = api;
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", () => boot());
  else boot();
})();
