/* MEITOU protein · emitted from RNA petals/helix-twist.ts · do not hand-edit */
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

  // src/petals/helix-twist.ts
  var boot = () => {
  };
  (function() {
    let PI = Math.PI;
    let TWIST = 45 / PI;
    let INVERSE = PI / 45;
    let COUNTER = -1;
    function findLayers() {
      let selectors = [
        { sel: "header, nav, .hud-nav", name: "nav", epoch: 10 },
        { sel: "#epitope-ring-svg, .epitope-ring", name: "epitope", epoch: 6 },
        { sel: '#membrane-svg, .membrane-container, [id*="membrane"]', name: "membrane", epoch: 4 },
        { sel: ".hud-card, .hud-section", name: "cards", epoch: 5 },
        { sel: '#chipmunk-pane, .chipmunk-talk, [id*="chipmunk"]', name: "chipmunk", epoch: 8 },
        { sel: '.pin, [id*="pi-budget"], [id*="hub-lens"]', name: "pins", epoch: 2 },
        { sel: "footer, .hud-footer", name: "footer", epoch: 0 },
        { sel: "#null-shadow-indicator", name: "shadow", epoch: 3 },
        { sel: "#iron-peak-heart", name: "heart", epoch: 1 },
        { sel: "#klein-window-overlay", name: "klein", epoch: 8 },
        { sel: "svg", name: "svg", epoch: 6 }
      ];
      let layers2 = [];
      selectors.forEach(function(s) {
        let els = document.querySelectorAll(s.sel);
        if (els.length > 0) {
          layers2.push({ name: s.name, elements: els, epoch: s.epoch });
        }
      });
      layers2.sort(function(a, b) {
        let aPi = a.epoch * TWIST % 360;
        let bPi = b.epoch * TWIST % 360;
        return aPi - bPi;
      });
      return layers2;
    }
    function applyTwist(layers2, t) {
      let tSec = t * 1e-3;
      layers2.forEach(function(layer, i) {
        let baseAngle = i * TWIST;
        let direction = i % 2 === 0 ? 1 : COUNTER;
        let drift = tSec * INVERSE * direction;
        let angle = baseAngle + drift;
        let prevDir = i > 0 ? (i - 1) % 2 === 0 ? 1 : -1 : 0;
        let isBend = direction === prevDir;
        let skew = isBend ? Math.sin(tSec * 0.5) * 2 : 0;
        for (let j = 0; j < layer.elements.length; j++) {
          let el = layer.elements[j];
          let existing = el.style.transform || "";
          if (existing.indexOf("helix") === -1) {
            el.style.transformOrigin = "50% 50%";
            el.dataset.helixBase = existing;
          }
          let helixTransform = "rotate(" + (angle * 0.15).toFixed(2) + "deg)" + (skew ? " skewY(" + skew.toFixed(2) + "deg)" : "");
          el.style.transform = (el.dataset.helixBase || "") + " " + helixTransform;
        }
      });
    }
    function createIndicator() {
      let el = document.getElementById("helix-indicator");
      if (el) return el;
      el = document.createElement("div");
      el.id = "helix-indicator";
      el.style.cssText = "position:fixed;top:12px;left:12px;z-index:9999;font:8px SF Mono,monospace;color:#484f58;pointer-events:none;opacity:0.5";
      document.body.appendChild(el);
      return el;
    }
    function updateIndicator(el, layers2, t) {
      let tSec = t * 1e-3;
      let totalTwist = (layers2.length * TWIST + tSec * INVERSE) % 360;
      let bends = 0;
      for (let i = 1; i < layers2.length; i++) {
        let dir = i % 2 === 0 ? 1 : -1;
        let prev = (i - 1) % 2 === 0 ? 1 : -1;
        if (dir === prev) bends++;
      }
      el.innerHTML = "\u27F3 " + totalTwist.toFixed(1) + "\xB0 \xB7 " + layers2.length + " layers \xB7 " + bends + " bends \xB7 45/\u03C0=" + TWIST.toFixed(2) + "\xB0";
    }
    let layers = null;
    let indicator = null;
    function animate(t) {
      if (!layers) {
        layers = findLayers();
        indicator = createIndicator();
      }
      applyTwist(layers, t);
      if (indicator && t % 3e3 < 50) {
        updateIndicator(indicator, layers, t);
      }
      requestAnimationFrame(animate);
    }
    function __bootInner() {
      setTimeout(function() {
        requestAnimationFrame(animate);
      }, 2e3);
    }
    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", boot);
    } else {
      boot();
    }
    window._helixTwist = {
      TWIST,
      INVERSE,
      findLayers,
      refresh: function() {
        layers = findLayers();
      }
    };
    boot = __bootInner;
  })();
  var api = {
    v: 2,
    rna: true,
    boot: () => boot(),
    stack: STACK_LAW
  };
  register("helix-twist", api);
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", () => boot());
  else boot();
})();
