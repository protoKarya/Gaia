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
  var st = { from: "", to: "", open: false, layer: "null" };
  function root() {
    return document.documentElement;
  }
  function stripNestedFrames() {
    document.querySelectorAll('iframe#sn-litho-frame, iframe[data-nest-frame="1"]').forEach((n) => n.remove());
  }
  function enter(from, to) {
    st.from = from;
    st.to = to;
    st.open = true;
    st.layer = "nest";
    root().dataset.nest = "open";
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
  function disclose() {
    collapse();
    stripNestedFrames();
    st.layer = "null";
    root().dataset.nest = "null";
    try {
      window.dispatchEvent(new CustomEvent("gaia-nest", { detail: { from: st.from, to: st.to, open: false, layer: "null", disclose: true } }));
    } catch {
    }
  }
  function resolve() {
    disclose();
  }
  function toNull() {
    resolve();
  }
  var api = { enter, collapse, disclose, resolve, toNull, stripNestedFrames, st, legacyGlobal: "GaiaNest", v: 3 };
  register("nest-unify", api);
  var w = window;
  w.GaiaNestUnify = api;
  w.GaiaNest = api;
})();
