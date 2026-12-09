/* MEITOU protein · emitted from RNA petals/regime.ts · do not hand-edit */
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

  // src/petals/regime.ts
  var boot = () => {
  };
  (function() {
    let PHI = (1 + Math.sqrt(5)) / 2, SIDE = 1 / (PHI * PHI * PHI * PHI), MAIN = 1 / PHI, CTX = 1 / (PHI * PHI * PHI);
    let GLYPH = { watch: "\u25EF", single: "\u25AE", square: "\u25A2", compact: "\u25AC", split: "\u25AD" };
    let root = document.documentElement, last = null;
    function name(w, h) {
      if (w < 280) return "watch";
      if (w < 600) return "single";
      if (w / h < 1.3) return "square";
      if (w < 1100) return "compact";
      return "split";
    }
    function read() {
      let w = window.innerWidth || root.clientWidth || 0, h = window.innerHeight || root.clientHeight || 1;
      let n = name(w, h), a = w / h, split = n === "split";
      let r = {
        name: n,
        glyph: GLYPH[n],
        w,
        h,
        aspect: a,
        diagonal: Math.atan2(h, w) * 180 / Math.PI,
        main: Math.round(split ? w * MAIN : w),
        side: Math.round(split ? w * SIDE : 0),
        ctx: Math.round(split ? w * CTX : 0)
      };
      r.say = r.glyph + " " + a.toFixed(2) + (Math.abs(a - PHI) < 0.1 ? " \u2248\u03C6" : "") + " \xB7 " + Math.round(r.diagonal) + "\xB0 \xB7 " + (split ? "\u03C6-split" : n) + " " + w + "\xD7" + h;
      return r;
    }
    function set() {
      let r = read(), changed = !last || last.name !== r.name;
      root.setAttribute("data-regime", r.name);
      root.style.setProperty("--regime-main", r.main + "px");
      root.style.setProperty("--regime-side", r.side + "px");
      root.style.setProperty("--regime-ctx", r.ctx + "px");
      Array.prototype.forEach.call(document.querySelectorAll("[data-regime-say]"), function(el) {
        el.textContent = r.say;
      });
      last = window.regime = r;
      if (changed) {
        try {
          document.dispatchEvent(new CustomEvent("regime", { detail: r }));
        } catch (e) {
        }
      }
    }
    let wait = false;
    function soon() {
      if (!wait) {
        wait = true;
        (window.requestAnimationFrame || setTimeout)(function() {
          wait = false;
          set();
        });
      }
    }
    set();
    window.addEventListener("resize", soon);
    window.addEventListener("orientationchange", soon);
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", set);
    if (typeof init === "function") boot = init;
    else if (typeof set === "function") boot = set;
  })();
  var api = { v: 2, rna: true, boot: () => {
    try {
      boot();
    } catch (e) {
    }
  }, stack: STACK_LAW };
  register("regime", api);
  if (typeof document !== "undefined") {
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", () => api.boot());
    else api.boot();
  }
})();
