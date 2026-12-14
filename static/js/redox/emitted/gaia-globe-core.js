/* MEITOU protein · emitted from RNA petals/gaia-globe-core.ts · do not hand-edit */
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

  // src/petals/gaia-globe-core.ts
  (function() {
    "use strict";
    window.G = window.G || { PI: Math.PI, TAU: Math.PI * 2, DEG: Math.PI / 180, cx: 0, cy: 0, R: 0, W: 0, H: 0, drawModules: [], chassis: "thin-2026-12-09", gisOwner: "footprint-tip" };
    function load(src, id) {
      if (id && document.getElementById(id)) return;
      if (document.querySelector('script[src="' + src.split("?")[0] + '"]')) return;
      var s = document.createElement("script");
      if (id) s.id = id;
      s.src = src;
      s.async = true;
      document.head.appendChild(s);
    }
    if (!window.GaiaPtHost) load("/static/js/gaia-pt-host.js?v=56", "gaia-pt-host-js");
    load("/static/js/redox/emitted/globe-lithosphere.js?v=jelly-d", "globe-lithosphere-js");
    var q = location.search || "";
    var wantLegacy = /[?&]legacyChassis=1\b/.test(q) || document.documentElement.getAttribute("data-legacy-chassis") === "1" || !!document.querySelector("[data-legacy-chassis],#gaia-globe-canvas,[data-hud-chassis=full]");
    if (wantLegacy) {
      load("/static/js/gaia-globe-core.legacy.js?v=fossil", "gaia-globe-core-legacy");
    } else {
      console.info("[gaia-globe-core] thin chassis \xB7 GIS \u2192 FootPrint tip \xB7 legacy=?legacyChassis=1");
    }
    window.GAIA_GLOBE_CORE = { thin: true, legacy: wantLegacy, gis: "https://footprint.primals.eco/footprint/?view=globe" };
  })();
  register("gaia-globe-core", {
    thin: true,
    legacyGlobal: "GAIA_GLOBE_CORE",
    v: 1
  });
  window.GaiaGlobeCore = window.GAIA_GLOBE_CORE;
})();
