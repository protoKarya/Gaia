/**
 * helix-twist — evolved from static/js/helix-twist.js (RNA).
 * Protein: emitted/helix-twist.js
 */
// @ts-nocheck
import { register } from "../amalgam-bus";
import { STACK_LAW } from "../types/common";

let boot: () => void = () => {};
(function () {
let PI = Math.PI;
  let TWIST = 45 / PI;           // 14.3239°
  let INVERSE = PI / 45;         // 0.0698 rad = the period
  let COUNTER = -1;              // alternating sign for counter-rotation

  // ═══ FIND ALL LAYERS ═══
  function findLayers() {
    // layers = major visual sections of the HUD
    let selectors = [
      { sel: 'header, nav, .hud-nav', name: 'nav', epoch: 10 },
      { sel: '#epitope-ring-svg, .epitope-ring', name: 'epitope', epoch: 6 },
      { sel: '#membrane-svg, .membrane-container, [id*="membrane"]', name: 'membrane', epoch: 4 },
      { sel: '.hud-card, .hud-section', name: 'cards', epoch: 5 },
      { sel: '#chipmunk-pane, .chipmunk-talk, [id*="chipmunk"]', name: 'chipmunk', epoch: 8 },
      { sel: '.pin, [id*="pi-budget"], [id*="hub-lens"]', name: 'pins', epoch: 2 },
      { sel: 'footer, .hud-footer', name: 'footer', epoch: 0 },
      { sel: '#null-shadow-indicator', name: 'shadow', epoch: 3 },
      { sel: '#iron-peak-heart', name: 'heart', epoch: 1 },
      { sel: '#klein-window-overlay', name: 'klein', epoch: 8 },
      { sel: 'svg', name: 'svg', epoch: 6 }
    ];

    let layers = [];
    selectors.forEach(function (s) {
      let els = document.querySelectorAll(s.sel);
      if (els.length > 0) {
        layers.push({ name: s.name, elements: els, epoch: s.epoch });
      }
    });

    // sort by epoch (pi-sorted)
    layers.sort(function (a, b) {
      let aPi = (a.epoch * TWIST) % 360;
      let bPi = (b.epoch * TWIST) % 360;
      return aPi - bPi;
    });

    return layers;
  }

  // ═══ APPLY TWIST ═══
  function applyTwist(layers, t) {
    let tSec = t * 0.001;

    layers.forEach(function (layer, i) {
      // base rotation: layer index × 45/π
      let baseAngle = i * TWIST;

      // counter-rotation: even layers CW, odd layers CCW
      let direction = (i % 2 === 0) ? 1 : COUNTER;

      // time-varying component: slow drift
      let drift = tSec * INVERSE * direction;

      // final angle
      let angle = baseAngle + drift;

      // if adjacent layers counter-rotate: net = 0 (straight)
      // if same direction: net accumulates (bend!)
      // we encode this as a slight skew on bends
      let prevDir = i > 0 ? ((i - 1) % 2 === 0 ? 1 : -1) : 0;
      let isBend = (direction === prevDir);
      let skew = isBend ? Math.sin(tSec * 0.5) * 2 : 0;

      // apply to all elements in this layer
      for (let j = 0; j < layer.elements.length; j++) {
        let el = layer.elements[j];
        let existing = el.style.transform || '';

        // don't override critical transforms, ADD to them
        if (existing.indexOf('helix') === -1) {
          el.style.transformOrigin = '50% 50%';
          el.dataset.helixBase = existing;
        }

        let helixTransform = 'rotate(' + (angle * 0.15).toFixed(2) + 'deg)' +
          (skew ? ' skewY(' + skew.toFixed(2) + 'deg)' : '');

        // apply subtle — don't break layout
        el.style.transform = (el.dataset.helixBase || '') + ' ' + helixTransform;
      }
    });
  }

  // ═══ HELIX INDICATOR ═══
  function createIndicator() {
    let el = document.getElementById('helix-indicator');
    if (el) return el;

    el = document.createElement('div');
    el.id = 'helix-indicator';
    el.style.cssText = 'position:fixed;top:12px;left:12px;z-index:9999;' +
      'font:8px SF Mono,monospace;color:#484f58;pointer-events:none;opacity:0.5';
    document.body.appendChild(el);
    return el;
  }

  function updateIndicator(el, layers, t) {
    let tSec = t * 0.001;
    let totalTwist = (layers.length * TWIST + tSec * INVERSE) % 360;
    let bends = 0;
    for (let i = 1; i < layers.length; i++) {
      let dir = (i % 2 === 0) ? 1 : -1;
      let prev = ((i - 1) % 2 === 0) ? 1 : -1;
      if (dir === prev) bends++;
    }
    el.innerHTML = '⟳ ' + totalTwist.toFixed(1) + '°' +
      ' · ' + layers.length + ' layers' +
      ' · ' + bends + ' bends' +
      ' · 45/π=' + TWIST.toFixed(2) + '°';
  }

  // ═══ ANIMATE ═══
  let layers = null;
  let indicator = null;

  function animate(t) {
    if (!layers) {
      layers = findLayers();
      indicator = createIndicator();
    }
    applyTwist(layers, t);
    if (indicator && t % 3000 < 50) {
      updateIndicator(indicator, layers, t);
    }
    requestAnimationFrame(animate);
  }

  // ═══ BOOT ═══
  function __bootInner() {
    // delay to let other scripts render first
    setTimeout(function () {
      requestAnimationFrame(animate);
    }, 2000);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }

  window._helixTwist = {
    TWIST: TWIST,
    INVERSE: INVERSE,
    findLayers: findLayers,
    refresh: function () { layers = findLayers(); }
  };

  boot = __bootInner;

})();
const api = {
  v: 2,
  rna: true,
  boot: () => boot(),
  stack: STACK_LAW,
};
register("helix-twist", api);
if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", () => boot());
else boot();
export { api as helixTwist };
