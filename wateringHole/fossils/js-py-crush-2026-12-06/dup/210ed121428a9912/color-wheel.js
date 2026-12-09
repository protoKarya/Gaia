/* MEITOU protein · emitted from RNA petals/color-wheel.ts · do not hand-edit */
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

  // src/petals/color-wheel.ts
  var boot = () => {
  };
  (function() {
    let PHI = (1 + Math.sqrt(5)) / 2;
    let GOLDEN_ANGLE = 360 * (2 - PHI);
    function hue(i) {
      return i * GOLDEN_ANGLE % 360;
    }
    function hsl(i, s, l) {
      return "hsl(" + hue(i) + "," + (s != null ? s : 60) + "%," + (l != null ? l : 50) + "%)";
    }
    function hsla(i, s, l, a) {
      return "hsla(" + hue(i) + "," + (s != null ? s : 60) + "%," + (l != null ? l : 50) + "%," + (a != null ? a : 1) + ")";
    }
    function palette(n, s, l) {
      let colors = [];
      for (let i = 0; i < n; i++) {
        colors.push(hsl(i, s, l));
      }
      return colors;
    }
    function valueToHue(v) {
      return v * 360 * PHI % 360;
    }
    function complement(i) {
      return (hue(i) + 180) % 360;
    }
    function triad(i) {
      let h = hue(i);
      return [h, (h + 120) % 360, (h + 240) % 360];
    }
    function paint(selector, property, s, l) {
      let els = document.querySelectorAll(selector);
      let prop = property || "color";
      for (let i = 0; i < els.length; i++) {
        els[i].style[prop] = hsl(i, s, l);
      }
    }
    function setCSSVar(i, varName) {
      document.documentElement.style.setProperty(
        varName || "--cw-hue-" + i,
        String(hue(i))
      );
    }
    window.ColorWheel = {
      GOLDEN_ANGLE,
      PHI,
      hue,
      hsl,
      hsla,
      palette,
      valueToHue,
      complement,
      triad,
      paint,
      setCSSVar,
      // Backward compat
      hueFromIndex: hue,
      hslFromIndex: hsl
    };
    boot = function() {
    };
  })();
  var api = {
    v: 2,
    rna: true,
    boot: () => boot(),
    stack: STACK_LAW
  };
  register("color-wheel", api);
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", () => boot());
  else boot();
})();
