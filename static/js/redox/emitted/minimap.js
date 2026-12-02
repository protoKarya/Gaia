/* MEITOU protein · emitted from RNA petals/minimap.ts · do not hand-edit */
"use strict";
(() => {
  // shim:amalgam-shim
  function register(id, api2) {
    const w2 = window;
    if (!w2.GaiaAmalgam || !w2.GaiaAmalgam.register) {
      console.warn("[emit] GaiaAmalgam missing for", id);
      return { ok: false, err: "no-bus" };
    }
    api2.rna = true;
    api2.emit = true;
    return w2.GaiaAmalgam.register(id, api2);
  }

  // src/petals/minimap.ts
  function rose() {
    return ["N", "NE", "E", "SE", "S", "SW", "W", "NW"];
  }
  function boot() {
    document.documentElement.dataset.minimap = "1";
  }
  var api = { rose, boot, legacyGlobal: "GaiaMinimap", v: 2 };
  register("minimap", api);
  var w = window;
  if (!w.GaiaMinimap) w.GaiaMinimap = api;
})();
