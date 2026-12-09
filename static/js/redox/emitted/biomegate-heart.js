/* MEITOU protein · emitted from RNA petals/biomegate-heart.ts · do not hand-edit */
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

  // src/petals/biomegate-heart.ts
  var HEART = "http://192.168.4.114:11434";
  var FLEET = "http://127.0.0.1:11435";
  var PREF = "gaia-tissue-code:2026-12-05";
  function mount(host) {
    if (!host) return Err({ kind: "no_host" });
    host.dataset.petal = "biomegate-heart";
    host.dataset.hudAi = "biomeGate";
    host.dataset.heart = HEART;
    host.dataset.fleet = FLEET;
    host.dataset.preferred = PREF;
    return Ok(void 0);
  }
  var api = {
    mount,
    legacyGlobal: "GaiaBiomeHeart",
    v: 3,
    heart: HEART,
    fleet: FLEET,
    preferred: PREF,
    law: "HUD AI backend = biomeGate HEART \xB7 fleet :11435 \xB7 GAIA@HOME o.69.0.96.O"
  };
  register("biomegate-heart", api);
  var w = window;
  w.GaiaBiomeHeart = api;
})();
