/* MEITOU protein · emitted from RNA petals/chiasm-core.ts · do not hand-edit */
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

  // src/petals/chiasm-core.ts
  var st = {
    role: "third",
    vantage: "local",
    locked: true,
    remotes: { north: "132831540", east: "19091278" }
  };
  function channel2(name) {
    try {
      return Some(new BroadcastChannel(name));
    } catch {
      return None();
    }
  }
  var bc = channel2("gaia-stereo-chiasm");
  var ideBc = channel2("gaia-ide-focus");
  function apply() {
    const b = document.body;
    if (!b) return;
    b.setAttribute("data-eye-role", st.role);
    b.setAttribute("data-stereo", st.locked ? "locked" : "float");
    b.setAttribute("data-third-eye", "open");
    b.dataset.bodyState = st.locked ? "locked" : "float";
    document.documentElement.dataset.chiasm = st.role;
    const pill = document.getElementById("stereo-hud-pill");
    if (pill) {
      pill.classList.toggle("trinocular", st.locked);
      const txt = document.getElementById("sc-pill-txt");
      if (txt) {
        const lab = st.role === "left" ? "L\xB7mobile" : st.role === "right" ? "R\xB7browser" : "3rd\xB7HUD";
        txt.textContent = (st.locked ? "\u{1F512} " : "\u25CB ") + lab;
      }
    }
  }
  function setRole(eye) {
    st.role = eye === "left" || eye === "right" ? eye : "third";
    st.locked = true;
    apply();
    const msg = { type: "role", eye: st.role, locked: true, ts: Date.now() };
    if (isSome(bc)) try {
      bc.value.postMessage(msg);
    } catch {
    }
    if (isSome(ideBc)) {
      try {
        ideBc.value.postMessage({
          ide: st.role === "left" ? "i2" : st.role === "right" ? "i0" : "i1",
          eye: st.role,
          litho: true,
          ts: msg.ts
        });
      } catch {
      }
    }
  }
  function setVantage(v) {
    st.vantage = v || "local";
  }
  if (isSome(bc)) {
    bc.value.addEventListener("message", (e) => {
      const d = e.data;
      if (!d) return;
      if (d.eye || d.role) {
        st.role = d.eye || d.role;
        st.locked = true;
        apply();
      }
    });
  }
  function boot() {
    const q = new URLSearchParams(location.search || "");
    const eye = (q.get("eye") || "").toLowerCase();
    if (eye === "left" || eye === "right") setRole(eye);
    else if (/Android|Pixel|iPhone|iPad|Mobile/i.test(navigator.userAgent || "")) setRole("left");
    else setRole("right");
    apply();
  }
  var api = {
    setRole,
    apply,
    setVantage,
    state: st,
    remotes: st.remotes,
    v: 3,
    legacyGlobal: "GaiaChiasmCore",
    boot
  };
  register("chiasm-core", api);
  var w = window;
  w.GaiaChiasmCore = api;
  w.GaiaRedoxBus = w.GaiaRedoxBus || { state: { vantage: "local" }, setVantage, setKlein: () => {
  } };
  w.GaiaRedoxBus.setVantage = setVantage;
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();
