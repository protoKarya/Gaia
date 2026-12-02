/* MEITOU protein · emitted from RNA petals/tube-feet.ts · do not hand-edit */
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

  // src/petals/tube-feet.ts
  function mount(host) {
    if (host) host.dataset.petal = "tube-feet";
  }
  var api = { mount, legacyGlobal: "GaiaTubeFeet", v: 2 };
  register("tube-feet", api);
  var w = window;
  if (!w["GaiaTubeFeet"]) w["GaiaTubeFeet"] = api;
})();
