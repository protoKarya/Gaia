/* MEITOU protein · emitted from RNA petals/ouroboros-orthogonal-hud.ts · do not hand-edit */
"use strict";
(() => {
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

  // ../../../../../../Development/FORGE/sporeGarden/rustscript/src/option.ts
  var NONE = Object.freeze({ some: false });

  // src/types/common.ts
  var STACK_LAW = "github>hud-skin>nest-body~primals";

  // src/petals/ouroboros-orthogonal-hud.ts
  function boot() {
    const w = window;
    if (w.__gaiaOuroLoading) return;
    w.__gaiaOuroLoading = true;
    const v = w.GAIA_MESH_V || Date.now();
    const files = [
      `/static/js/redox/emitted/ouroboros-data-math.js?v=${v}`,
      `/static/js/redox/emitted/ouroboros-styles.js?v=${v}`,
      `/static/js/redox/emitted/ouroboros-render.js?v=${v}`,
      `/static/js/redox/emitted/ouroboros-core.js?v=${v}`,
      `/static/js/redox/emitted/ouroboros-earth-sky-zoom.js?v=${v}`
    ];
    const next = (i) => {
      if (i >= files.length) return;
      const s = document.createElement("script");
      s.src = files[i];
      s.async = false;
      s.onload = () => next(i + 1);
      document.head.appendChild(s);
    };
    next(0);
  }
  var api = {
    v: 2,
    rna: true,
    boot,
    stack: STACK_LAW,
    legacyGlobal: "__gaiaOuroLoading"
  };
  register("ouroboros-orthogonal-hud", api);
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();
