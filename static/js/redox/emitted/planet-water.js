/* MEITOU protein · emitted from RNA petals/planet-water.ts · do not hand-edit */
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

  // src/petals/planet-water.ts
  function mount(host) {
    if (host) host.dataset.petal = "planet-water";
  }
  var api = { mount, legacyGlobal: "GaiaPlanetWater", v: 2 };
  register("planet-water", api);
  var w = window;
  if (!w["GaiaPlanetWater"]) w["GaiaPlanetWater"] = api;
})();
