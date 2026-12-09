/* MEITOU protein · emitted from RNA petals/rimworld-desk.ts · do not hand-edit */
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

  // src/petals/rimworld-desk.ts
  function mount(host) {
    if (host) {
      host.dataset.petal = "rimworld-desk";
      host.dataset.game = "RimWorld";
      host.dataset.appid = "294100";
    }
  }
  var api = {
    mount,
    legacyGlobal: "GaiaRimworldDesk",
    v: 1,
    appid: "294100",
    law: "RimWorld chrome \u2192 Gaia membrane \xB7 pawns=primals \xB7 alerts=WARNs"
  };
  register("rimworld-desk", api);
  var w = window;
  if (!w["GaiaRimworldDesk"]) w["GaiaRimworldDesk"] = api;
})();
