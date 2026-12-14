/* MEITOU protein · emitted from RNA petals/fp-source.ts · do not hand-edit */
"use strict";
(() => {
  // shim:amalgam-shim
  function register(id, api) {
    const w = window;
    if (!w.GaiaAmalgam || !w.GaiaAmalgam.register) {
      console.warn("[emit] GaiaAmalgam missing for", id);
      return { ok: false, err: "no-bus" };
    }
    api.rna = true;
    api.emit = true;
    return w.GaiaAmalgam.register(id, api);
  }

  // src/petals/fp-source.ts
  function isVectorSource(def) {
    return !def.type || def.type === "vector";
  }
  function isTileSource(def) {
    return def.type === "tiles";
  }
  function isWmsSource(def) {
    return def.type === "wms";
  }
  try {
    register("fp-source", { rna: true, v: 1, kind: "petal" });
  } catch (e) {
  }
})();
