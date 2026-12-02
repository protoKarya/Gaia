/* MEITOU protein · emitted from RNA petals/kevin-desk.ts · do not hand-edit */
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

  // src/petals/kevin-desk.ts
  function mount(host) {
    if (host) host.dataset.petal = "kevin-desk";
  }
  var api = { mount, legacyGlobal: "GaiaKevinDesk", v: 2 };
  register("kevin-desk", api);
  var w = window;
  if (!w["GaiaKevinDesk"]) w["GaiaKevinDesk"] = api;
})();
