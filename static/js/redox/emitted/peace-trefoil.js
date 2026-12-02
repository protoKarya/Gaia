/* MEITOU protein · emitted from RNA petals/peace-trefoil.ts · do not hand-edit */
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

  // src/petals/peace-trefoil.ts
  var KNOT = "trefoil-31";
  function stamp() {
    document.documentElement.dataset.knot = "trefoil";
    document.documentElement.dataset.peace = "1";
  }
  var api = { KNOT, stamp, legacyGlobal: "GaiaPeaceKnot", v: 2 };
  register("peace-trefoil", api);
  var w = window;
  if (!w.GaiaPeaceKnot) w.GaiaPeaceKnot = api;
})();
