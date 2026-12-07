/* MEITOU protein · emitted from RNA petals/horizon.ts · do not hand-edit */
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

  // src/petals/horizon.ts
  var R_KM = 6371;
  function horizonKm(h_m) {
    return Math.sqrt(2 * R_KM * (h_m / 1e3));
  }
  function horizonPx() {
    let vp = window.MobiusViewport;
    return vp ? vp.VP.cy + vp.VP.R * 0.1 : window.innerHeight * 0.55;
  }
  function boot() {
    (() => {
      document.body.style.setProperty("--horizon-y", horizonPx() + "px");
    })();
  }
  var api = {
    v: 2,
    rna: true,
    horizonKm,
    horizonPx,
    boot,
    stack: STACK_LAW,
    legacyGlobal: "Horizon"
  };
  register("horizon", api);
  window.Horizon = api;
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", () => boot());
  else boot();
})();
