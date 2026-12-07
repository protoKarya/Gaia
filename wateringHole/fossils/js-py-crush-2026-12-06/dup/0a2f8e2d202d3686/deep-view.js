/* MEITOU protein · emitted from RNA petals/deep-view.ts · do not hand-edit */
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

  // src/petals/deep-view.ts
  function depthIndicator() {
    if (!window.PoreDepth) return null;
    let scan = window.PoreDepth.scan();
    return { deepest: scan.deepest, maxDepth: scan.maxDepth, poreCount: scan.poreCount, bagPages: scan.bagPages };
  }
  function boot() {
    /* @__PURE__ */ (() => {
    })();
  }
  var api = {
    v: 2,
    rna: true,
    depthIndicator,
    boot,
    stack: STACK_LAW,
    legacyGlobal: "DeepView"
  };
  register("deep-view", api);
  window.DeepView = api;
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", () => boot());
  else boot();
})();
