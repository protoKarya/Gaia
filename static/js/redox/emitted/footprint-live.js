/* MEITOU protein · emitted from RNA petals/footprint-live.ts · do not hand-edit */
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

  // src/petals/footprint-live.ts
  function mount(host) {
    if (host) host.dataset.petal = "footprint-live";
  }
  var api = { mount, legacyGlobal: "GaiaFootLive", v: 2 };
  register("footprint-live", api);
  var w = window;
  if (!w["GaiaFootLive"]) w["GaiaFootLive"] = api;
})();
