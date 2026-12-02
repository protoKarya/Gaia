/* MEITOU protein · emitted from RNA petals/aperture-pair.ts · do not hand-edit */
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

  // src/petals/aperture-pair.ts
  function mount(host) {
    if (host) host.dataset.petal = "aperture-pair";
  }
  var api = { mount, legacyGlobal: "GaiaAperturePair", v: 2 };
  register("aperture-pair", api);
  var w = window;
  if (!w["GaiaAperturePair"]) w["GaiaAperturePair"] = api;
})();
