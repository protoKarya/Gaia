/* MEITOU protein · emitted from RNA petals/ide-tri.ts · do not hand-edit */
"use strict";
(() => {
  // ../../../../../../Development/FORGE/sporeGarden/rustscript/src/option.ts
  function Some(value) {
    return { some: true, value };
  }
  var NONE = Object.freeze({ some: false });
  function None() {
    return NONE;
  }
  function isSome(opt) {
    return opt.some;
  }
  function fromNullable(value) {
    return value != null ? Some(value) : None();
  }

  // shim:amalgam-shim
  function register(id, api2) {
    const w = window;
    if (!w.GaiaAmalgam || !w.GaiaAmalgam.register) {
      console.warn("[emit] GaiaAmalgam missing for", id);
      return { ok: false, err: "no-bus" };
    }
    api2.rna = true;
    api2.emit = true;
    return w.GaiaAmalgam.register(id, api2);
  }

  // src/petals/ide-tri.ts
  function mobile() {
    return /Android|Pixel|iPhone|iPad|Mobile/i.test(navigator.userAgent || "");
  }
  function lan() {
    const h = location.hostname;
    return h === "localhost" || /^127\.|^192\.168\.|^10\.|^172\.(1[6-9]|2\d|3[01])\./.test(h);
  }
  function you() {
    if (mobile()) return { id: "i2", name: "BODY eye", strand: "BODY", rank: 2 };
    if (lan()) return { id: "i0", name: "BODY metal", strand: "BODY", rank: 0 };
    return { id: "i1", name: "BRAIN pane", strand: "BRAIN", rank: 1 };
  }
  async function probeI0() {
    try {
      const c = new AbortController();
      setTimeout(() => c.abort(), 280);
      await fetch("http://127.0.0.1:3142/", { mode: "no-cors", signal: c.signal, cache: "no-store" });
      return true;
    } catch {
      return false;
    }
  }
  function focus(id) {
    const eye = id === "i0" ? "right" : id === "i2" ? "left" : "third";
    const Core = window.GaiaChiasmCore;
    if (Core) Core.setRole(eye);
    const Bus = window.GaiaRedoxBus;
    if (Bus) Bus.setVantage(id === "i0" ? "in" : id === "i2" ? "out" : "local");
    document.documentElement.dataset.ide = id;
    document.documentElement.dataset.litho = "desk";
    try {
      const bc = new BroadcastChannel("gaia-ide-focus");
      bc.postMessage({ ide: id, eye, litho: true, ts: Date.now() });
    } catch {
    }
  }
  function mount(host) {
    const live = fromNullable(
      window.GaiaIdeTri ?? null
    );
    if (isSome(live) && live.value.mount && host) {
      if (live.value.v) return;
    }
    void host;
  }
  var api = { you, focus, probeI0, mount, legacyGlobal: "GaiaIdeTri", v: 2 };
  register("ide-tri", api);
})();
