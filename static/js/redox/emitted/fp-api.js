/* MEITOU protein · emitted from RNA petals/fp-api.ts · do not hand-edit */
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

  // src/petals/fp-api.ts
  try {
    register("fp-api", { rna: true, v: 1, kind: "petal" });
  } catch (e) {
  }
})();
