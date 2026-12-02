/* MEITOU protein · emitted from RNA petals/read-type.ts · do not hand-edit */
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

  // src/petals/read-type.ts
  function setMode(mode) {
    document.documentElement.dataset.read = mode;
  }
  var api = { setMode, legacyGlobal: "GaiaReadType", v: 2 };
  register("read-type", api);
  var w = window;
  if (!w.GaiaReadType) w.GaiaReadType = api;
})();
