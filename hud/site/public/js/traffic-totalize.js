/* MEITOU protein · emitted from RNA petals/traffic-totalize.ts · do not hand-edit */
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

  // src/petals/traffic-totalize.ts
  function totals() {
    let dash = document.querySelector("[data-dashboard]");
    if (dash) {
      try {
        return JSON.parse(dash.getAttribute("data-dashboard"));
      } catch (e) {
      }
    }
    return { humans: 0, fleet: 0, ratio: 0 };
  }
  function boot() {
    /* @__PURE__ */ (() => {
    })();
  }
  var api = {
    v: 2,
    rna: true,
    totals,
    boot,
    stack: STACK_LAW,
    legacyGlobal: "TrafficTotalize"
  };
  register("traffic-totalize", api);
  window.TrafficTotalize = api;
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", () => boot());
  else boot();
})();
