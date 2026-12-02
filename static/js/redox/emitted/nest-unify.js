/* MEITOU protein · emitted from RNA petals/nest-unify.ts · do not hand-edit */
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

  // src/petals/nest-unify.ts
  var st = { from: "", to: "", open: false };
  function enter(from, to) {
    st.from = from;
    st.to = to;
    st.open = true;
    try {
      window.dispatchEvent(new CustomEvent("gaia-nest", { detail: { from, to, open: true } }));
    } catch {
    }
  }
  function collapse() {
    st.open = false;
    try {
      window.dispatchEvent(new CustomEvent("gaia-nest", { detail: { from: st.from, to: st.to, open: false } }));
    } catch {
    }
  }
  var api = { enter, collapse, st, legacyGlobal: "GaiaNestUnify", v: 2 };
  register("nest-unify", api);
  var w = window;
  if (!w.GaiaNestUnify) w.GaiaNestUnify = api;
})();
