/* MEITOU protein · emitted from RNA petals/at-home.ts · do not hand-edit */
"use strict";
(() => {
  // ../../../../../../Development/FORGE/sporeGarden/rustscript/src/result.ts
  function Ok(value) {
    return { ok: true, value };
  }
  function Err(error) {
    return { ok: false, error };
  }

  // ../../../../../../Development/FORGE/sporeGarden/rustscript/src/option.ts
  var NONE = Object.freeze({ some: false });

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

  // src/petals/at-home.ts
  function mount(host) {
    if (!host) return Err({ kind: "no_host" });
    host.dataset.petal = "at-home";
    return Ok(void 0);
  }
  var api = { mount, legacyGlobal: "GaiaAtHome", v: 2 };
  register("at-home", api);
  var w = window;
  if (!w.GaiaAtHome) w.GaiaAtHome = api;
})();
