/* MEITOU protein · emitted from RNA petals/litho-desk.ts · do not hand-edit */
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

  // src/petals/litho-desk.ts
  function mount(host) {
    if (host) host.dataset.petal = "litho-desk";
  }
  var api = { mount, legacyGlobal: "GaiaLithoDesk", v: 2 };
  register("litho-desk", api);
  var w = window;
  if (!w["GaiaLithoDesk"]) w["GaiaLithoDesk"] = api;
})();
