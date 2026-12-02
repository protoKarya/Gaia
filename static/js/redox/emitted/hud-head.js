/* MEITOU protein · emitted from RNA petals/hud-head.ts · do not hand-edit */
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

  // src/petals/hud-head.ts
  function mount(host) {
    if (host) host.dataset.petal = "hud-head";
  }
  var api = { mount, legacyGlobal: "GaiaHudHead", v: 2 };
  register("hud-head", api);
  var w = window;
  if (!w["GaiaHudHead"]) w["GaiaHudHead"] = api;
})();
