/* MEITOU protein · emitted from RNA petals/nav-unify.ts · do not hand-edit */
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

  // src/petals/nav-unify.ts
  function go(surfaceId, opts) {
    if (window.CNS) return window.CNS.navigateTo(surfaceId, opts || {});
    let domains = {
      detroit: "detroit.primals.eco",
      clutch: "clutch.primals.eco",
      sporeprint: "sporeprint.primals.eco",
      tuebor: "tuebor.primals.eco",
      signal: "signal.primals.eco",
      hud: "hud.primals.eco",
      water: "water.primals.eco",
      gorilla: "gorilla.primals.eco",
      barry: "barry.primals.eco",
      hypothesis: "hypothesis.primals.eco"
    };
    if (domains[surfaceId]) location.href = "https://" + domains[surfaceId] + (opts && opts.path || "/");
    return { navigating: true };
  }
  function boot() {
    /* @__PURE__ */ (() => {
    })();
  }
  var api = {
    v: 2,
    rna: true,
    go,
    boot,
    stack: STACK_LAW,
    legacyGlobal: "NavUnify"
  };
  register("nav-unify", api);
  window.NavUnify = api;
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", () => boot());
  else boot();
})();
