/* MEITOU protein · emitted from RNA petals/io-bus.ts · do not hand-edit */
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

  // src/petals/io-bus.ts
  var st = { x: 0.5, y: 0.5, keys: {}, a: 0, b: 0, g: 0, cam: false, ptr: "mouse" };
  function emit(extra) {
    const r = document.documentElement;
    r.style.setProperty("--io-x", st.x.toFixed(3));
    r.style.setProperty("--io-y", st.y.toFixed(3));
    r.style.setProperty("--io-b", String(st.b));
    r.style.setProperty("--io-g", String(st.g));
    r.dataset.io = String(st.ptr);
    window.dispatchEvent(new CustomEvent("gaia-io", {
      detail: Object.assign({ x: st.x, y: st.y, a: st.a, b: st.b, g: st.g, ptr: st.ptr }, extra || {})
    }));
  }
  function fromPointer(ev) {
    const pe = ev;
    const te = ev;
    st.ptr = pe.pointerType || (te.touches ? "touch" : "mouse");
    const cx = "clientX" in ev ? ev.clientX : te.touches?.[0]?.clientX ?? 0;
    const cy = "clientY" in ev ? ev.clientY : te.touches?.[0]?.clientY ?? 0;
    st.x = cx / Math.max(1, innerWidth);
    st.y = cy / Math.max(1, innerHeight);
    emit();
  }
  function fromAccel(alpha, beta, gamma) {
    st.a = alpha;
    st.b = beta;
    st.g = gamma;
    st.ptr = "accel";
    st.x = Math.max(0, Math.min(1, 0.5 + gamma / 70));
    st.y = Math.max(0, Math.min(1, 0.5 + (beta - 35) / 80));
    emit();
  }
  var api = { st, emit, fromPointer, fromAccel, legacyGlobal: "GaiaIO", v: 2 };
  register("io-bus", api);
  var w = window;
  if (!w.GaiaIO) w.GaiaIO = api;
})();
