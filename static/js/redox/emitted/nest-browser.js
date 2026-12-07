/* MEITOU protein · emitted from RNA petals/nest-browser.ts · do not hand-edit */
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

  // src/petals/nest-browser.ts
  function boot() {
    const w = window;
    if (w.__gaiaNestBrowseAlias) return;
    w.__gaiaNestBrowseAlias = 1;
    const s = document.createElement("script");
    s.src = "/static/js/redox/emitted/sovereign-browse.js?v=3";
    s.async = true;
    document.head.appendChild(s);
  }
  var api = {
    v: 2,
    rna: true,
    boot,
    stack: STACK_LAW,
    legacyGlobal: "__gaiaNestBrowseAlias"
  };
  register("nest-browser", api);
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();
