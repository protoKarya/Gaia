/* MEITOU protein · emitted from RNA petals/orbit.ts · do not hand-edit */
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

  // src/petals/orbit.ts
  var YEAR_S = 365.25 * 24 * 3600;
  function orbitalPhase() {
    let now = /* @__PURE__ */ new Date();
    let equinox = new Date(now.getFullYear(), 2, 20);
    let diff = (now - equinox) / 1e3;
    if (diff < 0) diff += YEAR_S;
    return diff / YEAR_S;
  }
  function solarAngle(lonDeg) {
    let now = /* @__PURE__ */ new Date();
    let utcHours = now.getUTCHours() + now.getUTCMinutes() / 60;
    let solarNoon = 12 - lonDeg / 15;
    let hourAngle = (utcHours - solarNoon) * 15;
    return hourAngle;
  }
  function boot() {
    /* @__PURE__ */ (() => {
    })();
  }
  var api = {
    v: 2,
    rna: true,
    orbitalPhase,
    solarAngle,
    YEAR_S,
    boot,
    stack: STACK_LAW,
    legacyGlobal: "Orbit"
  };
  register("orbit", api);
  window.Orbit = api;
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", () => boot());
  else boot();
})();
