/* MEITOU protein · emitted from RNA petals/earth-amalgam.ts · do not hand-edit */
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

  // src/petals/earth-amalgam.ts
  function pin(id, lat, lon, col = "#4ade80", href) {
    return { id, lat, lon, col, href };
  }
  function ouro() {
    return fromNullable(window.__GaiaOuroBase ?? null);
  }
  function merge(list) {
    const B = ouro();
    if (!isSome(B) || !B.value.state) return;
    const have = /* @__PURE__ */ new Map();
    const out = [];
    const src = (B.value.state.gisPins || []).concat(list || []);
    for (const p of src) {
      if (!p || typeof p.lat !== "number" || typeof p.lon !== "number") continue;
      const k = `${p.id || ""}:${p.lat.toFixed(2)},${p.lon.toFixed(2)}`;
      if (have.has(k)) continue;
      have.set(k, 1);
      out.push(p);
    }
    B.value.state.gisPins = out;
  }
  function size() {
    const dpr = Math.min(window.devicePixelRatio || 1, document.documentElement.dataset.die === "hot" ? 1 : 2);
    const circ = document.getElementById("ob-circle-cv");
    if (circ) {
      const box = circ.clientWidth || circ.parentElement?.clientWidth || 0;
      const side = Math.round((box > 40 ? box : Math.min(640, window.innerHeight * 0.78)) * dpr);
      if (circ.width !== side) {
        circ.width = side;
        circ.height = side;
      }
    }
    const cv = document.getElementById("ob-merc-cv");
    if (cv) {
      const box = document.getElementById("sn-merc-host") || cv.parentElement;
      const cw = cv.clientWidth || box?.clientWidth || 520;
      const w = Math.max(320, Math.round(cw * dpr));
      const h = Math.max(160, Math.round(w / 2));
      if (cv.width !== w || cv.height !== h) {
        cv.width = w;
        cv.height = h;
      }
    }
  }
  var api = { pin, merge, size, legacyGlobal: "GaiaEarthAmalgam", v: 2 };
  register("earth-amalgam", api);
})();
