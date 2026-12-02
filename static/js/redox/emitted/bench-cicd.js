/* MEITOU protein · emitted from RNA petals/bench-cicd.ts · do not hand-edit */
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

  // src/petals/bench-cicd.ts
  function mount(host) {
    if (host) host.dataset.petal = "bench-cicd";
  }
  var api = { mount, legacyGlobal: "GaiaBenchCI", v: 2 };
  register("bench-cicd", api);
  var w = window;
  if (!w["GaiaBenchCI"]) w["GaiaBenchCI"] = api;
})();
