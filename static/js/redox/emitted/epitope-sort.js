/* MEITOU protein · emitted from RNA petals/epitope-sort.ts · do not hand-edit */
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

  // src/petals/epitope-sort.ts
  function laneOf(href) {
    if (/water|nestgate|maze/i.test(href)) return "oral";
    if (/wiki|anderson|alexandria|detroit|spore/i.test(href)) return "written";
    return "lossy";
  }
  var api = { laneOf, legacyGlobal: "GaiaEpitope", v: 2 };
  register("epitope-sort", api);
  var w = window;
  if (!w.GaiaEpitope) w.GaiaEpitope = api;
})();
