/**
 * pendulum-eyes — evolved from static/js/pendulum-eyes.js (RNA).
 * Protein: emitted/pendulum-eyes.js
 */
// @ts-nocheck
import { register } from "../amalgam-bus";
import { STACK_LAW } from "../types/common";

let boot: () => void = () => {};
(function () {
let PI = Math.PI;
  let TWIST = 45 / PI; // 14.3239° per observation
  let PERIOD = PI;     // 3.14159 seconds per full swing
  let VIOLET = '#d2a8ff';

  // ═══ THE 1D LINE ═══
  function createPendulumLine() {
    let el = document.getElementById('pendulum-line');
    if (el) return el;

    el = document.createElement('div');
    el.id = 'pendulum-line';
    el.style.cssText = 'position:fixed;top:50%;left:0;right:0;height:1px;z-index:9997;' +
      'pointer-events:none;opacity:0.3;' +
      'background:linear-gradient(90deg,transparent 5%,' + VIOLET + ' 50%,transparent 95%)';

    // L label
    let lLabel = document.createElement('span');
    lLabel.style.cssText = 'position:absolute;left:8px;top:-8px;font:7px SF Mono,monospace;color:' + VIOLET;
    lLabel.textContent = 'L→';
    el.appendChild(lLabel);

    // R label
    let rLabel = document.createElement('span');
    rLabel.style.cssText = 'position:absolute;right:8px;top:-8px;font:7px SF Mono,monospace;color:' + VIOLET;
    rLabel.textContent = '←R';
    el.appendChild(rLabel);

    // fold point marker (center)
    let fold = document.createElement('span');
    fold.id = 'pendulum-fold';
    fold.style.cssText = 'position:absolute;left:50%;top:-4px;transform:translateX(-50%);' +
      'width:8px;height:8px;border-radius:50%;border:1px solid ' + VIOLET + ';' +
      'background:transparent;transition:all 0.3s';
    el.appendChild(fold);

    // eye dots container
    let dots = document.createElement('div');
    dots.id = 'pendulum-dots';
    dots.style.cssText = 'position:absolute;left:0;right:0;top:-3px;height:6px;pointer-events:none';
    el.appendChild(dots);

    document.body.appendChild(el);
    return el;
  }

  // ═══ COLLECT PURPLE ELEMENTS ═══
  function collectVioletElements() {
    let all = document.querySelectorAll('circle, [fill="' + VIOLET + '"], [stroke="' + VIOLET + '"]');
    let violets = [];
    for (let i = 0; i < all.length; i++) {
      let el = all[i];
      let fill = el.getAttribute('fill') || '';
      let stroke = el.getAttribute('stroke') || '';
      if (fill.indexOf('d2a8') !== -1 || stroke.indexOf('d2a8') !== -1) {
        violets.push(el);
      }
    }
    return violets;
  }

  // ═══ ANIMATE PENDULUM ═══
  function animate(t) {
    let tSec = t * 0.001;
    let dotsContainer = document.getElementById('pendulum-dots');
    let foldEl = document.getElementById('pendulum-fold');
    if (!dotsContainer) { requestAnimationFrame(animate); return; }

    // pendulum phase: sin(t/π) gives L→R→L oscillation
    let phase = Math.sin(tSec / PERIOD * PI);  // -1 to +1
    let centerPct = 50 + phase * 35;           // 15% to 85%

    // collect current violet elements
    let violets = collectVioletElements();

    // clear and rebuild dots
    while (dotsContainer.firstChild) dotsContainer.removeChild(dotsContainer.firstChild);

    for (let i = 0; i < violets.length; i++) {
      let v = violets[i];
      let cx = parseFloat(v.getAttribute('cx')) || 0;
      let cy = parseFloat(v.getAttribute('cy')) || 0;
      let r = parseFloat(v.getAttribute('r')) || 2;

      // project 2D position onto 1D line
      // use x-position relative to SVG center as the 1D coordinate
      let svg = v.closest('svg');
      let svgW = svg ? svg.getBoundingClientRect().width : window.innerWidth;
      let normalizedX = (cx / (svgW * 0.5)) * 100; // rough normalization

      // L→R phase for this dot: offset by its position
      let dotPhase = Math.sin(tSec / PERIOD * PI + i * 0.5);
      let dotPct = 50 + normalizedX * 0.3 + dotPhase * 10;
      dotPct = Math.max(5, Math.min(95, dotPct));

      // size = saccade amplitude (bigger when moving fast, smaller at edges)
      let speed = Math.abs(Math.cos(tSec / PERIOD * PI + i * 0.5));
      let dotSize = 2 + speed * 4;

      let dot = document.createElement('span');
      dot.style.cssText = 'position:absolute;left:' + dotPct.toFixed(1) + '%;top:50%;' +
        'transform:translate(-50%,-50%);width:' + dotSize.toFixed(1) + 'px;height:' + dotSize.toFixed(1) + 'px;' +
        'border-radius:50%;background:' + VIOLET + ';opacity:' + (0.3 + speed * 0.4).toFixed(2);
      dotsContainer.appendChild(dot);
    }

    // fold point pulses when L→R crosses R→L (phase near 0)
    if (foldEl) {
      let crossIntensity = 1 - Math.abs(phase);
      foldEl.style.background = crossIntensity > 0.8
        ? VIOLET
        : 'transparent';
      foldEl.style.opacity = (0.3 + crossIntensity * 0.7).toFixed(2);
      foldEl.style.width = (6 + crossIntensity * 6) + 'px';
      foldEl.style.height = (6 + crossIntensity * 6) + 'px';
    }

    requestAnimationFrame(animate);
  }

  // ═══ BOOT ═══
  function __bootInner() {
    createPendulumLine();
    requestAnimationFrame(animate);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function () { setTimeout(boot, 3000); });
  } else {
    setTimeout(boot, 3000);
  }

  window._pendulumEyes = {
    collectVioletElements: collectVioletElements,
    TWIST: TWIST,
    PERIOD: PERIOD
  };

  boot = __bootInner;

})();
const api = {
  v: 2,
  rna: true,
  boot: () => boot(),
  stack: STACK_LAW,
};
register("pendulum-eyes", api);
if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", () => boot());
else boot();
export { api as pendulumEyes };
