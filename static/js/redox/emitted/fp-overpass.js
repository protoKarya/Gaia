/* MEITOU protein · emitted from RNA petals/fp-overpass.ts · do not hand-edit */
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

  // src/petals/fp-overpass.ts
  function isOverpassNode(el) {
    return el.type === "node";
  }
  function isOverpassWay(el) {
    return el.type === "way";
  }
  function isOverpassRelation(el) {
    return el.type === "relation";
  }
  try {
    register("fp-overpass", { rna: true, v: 1, kind: "petal" });
  } catch (e) {
  }
})();
