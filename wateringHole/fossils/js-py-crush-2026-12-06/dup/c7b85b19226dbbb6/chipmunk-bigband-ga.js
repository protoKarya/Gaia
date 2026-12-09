/* MEITOU protein · emitted from RNA petals/chipmunk-bigband-ga.ts · do not hand-edit */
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

  // src/petals/chipmunk-bigband-ga.ts
  var boot = () => {
  };
  (function() {
    if (window.__gaiaChipmunkLoading) return;
    window.__gaiaChipmunkLoading = true;
    let files = ["/static/js/chipmunk/ga-hotp.js?v=12", "/static/js/chipmunk/synth-stage.js?v=12"];
    function next(i) {
      if (i >= files.length) return;
      let s = document.createElement("script");
      s.src = files[i];
      s.async = false;
      s.onload = function() {
        next(i + 1);
      };
      document.head.appendChild(s);
    }
    next(0);
    boot = function() {
    };
  })();
  var api = {
    v: 2,
    rna: true,
    boot: () => boot(),
    stack: STACK_LAW
  };
  register("chipmunk-bigband-ga", api);
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", () => boot());
  else boot();
})();
