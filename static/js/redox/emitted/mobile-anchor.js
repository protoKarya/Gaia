/* MEITOU protein · emitted from RNA petals/mobile-anchor.ts · do not hand-edit */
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

  // src/petals/mobile-anchor.ts
  function detectDevice() {
    const ua = navigator.userAgent || "";
    if (/iPhone|iPad|iPod/i.test(ua)) return "\u{1F34E} iPhone \xB7 iosGate";
    if (/Pixel/i.test(ua)) return "\u{1F4F1} Pixel \xB7 grapheneGate";
    if (/Android/i.test(ua)) return "\u{1F916} Android Anchor";
    return "\u{1F4BB} Browser Anchor";
  }
  var qs = new URLSearchParams(location.search);
  var st = {
    x: 0.24,
    gx: 0.5,
    gy: 0.5,
    vantage: "local",
    veil: "spotlight",
    rttMs: 0,
    locked: false,
    room: qs.get("room") || qs.get("chiasm") || "house",
    device: detectDevice()
  };
  function updatePad(nx, ny) {
    st.gx = Math.max(0.05, Math.min(0.95, nx));
    st.gy = Math.max(0.05, Math.min(0.95, ny));
  }
  async function stepWalkIn() {
    const t0 = performance.now();
    try {
      const payload = {
        chiasm: st.room,
        eye: "left",
        device: st.device,
        gx: st.gx,
        gy: st.gy,
        view: st.veil,
        vantage: st.vantage,
        veil: st.veil,
        reveal_x: st.x,
        ts: Date.now()
      };
      const r = await fetch("/chiasm", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(payload)
      }).then((x) => x.json());
      st.rttMs = Math.round(performance.now() - t0);
      const near = st.rttMs < 95 ? 0.24 : 0.14;
      st.x = Math.min(1, +(st.x + near).toFixed(2));
      st.locked = !!(r.trinocular || r.left_paired || st.x >= 0.85);
      return Ok(st);
    } catch {
      return Err({ kind: "chiasm" });
    }
  }
  async function veilCells() {
    try {
      const v = await fetch(
        `/api/bingocube/veil?seed=${encodeURIComponent(st.room)}&x=${st.x}&mode=${st.veil}`,
        { headers: { Accept: "application/json" } }
      ).then((r) => r.json());
      return Ok(v);
    } catch {
      return Err({ kind: "veil" });
    }
  }
  var api = { st, stepWalkIn, updatePad, veilCells, legacyGlobal: "GaiaMobileAnchor", v: 2 };
  register("mobile-anchor", api);
  var w = window;
  if (!w.GaiaMobileAnchor) w.GaiaMobileAnchor = api;
})();
