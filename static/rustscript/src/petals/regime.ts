/**
 * regime — evolved from static/regime.js (RNA).
 * Protein: emitted/regime.js
 */
// @ts-nocheck
import { register } from "../amalgam-bus";
import { STACK_LAW } from "../types/common";

let boot: () => void = () => {};
(function () {
let PHI = (1 + Math.sqrt(5)) / 2, SIDE = 1 / (PHI * PHI * PHI * PHI), MAIN = 1 / PHI, CTX = 1 / (PHI * PHI * PHI);   // .146 .618 .236
  let GLYPH = {watch: '\u25EF', single: '\u25AE', square: '\u25A2', compact: '\u25AC', split: '\u25AD'};
  let root = document.documentElement, last = null;

  function name(w, h) {
    if (w < 280) return 'watch';
    if (w < 600) return 'single';
    if (w / h < 1.3) return 'square';
    if (w < 1100) return 'compact';
    return 'split';
  }
  function read() {
    let w = window.innerWidth || root.clientWidth || 0, h = window.innerHeight || root.clientHeight || 1;
    let n = name(w, h), a = w / h, split = n === 'split';
    let r = {name: n, glyph: GLYPH[n], w: w, h: h, aspect: a, diagonal: Math.atan2(h, w) * 180 / Math.PI,
             main: Math.round(split ? w * MAIN : w), side: Math.round(split ? w * SIDE : 0), ctx: Math.round(split ? w * CTX : 0)};
    r.say = r.glyph + ' ' + a.toFixed(2) + (Math.abs(a - PHI) < 0.1 ? ' \u2248\u03C6' : '') + ' \u00B7 ' + Math.round(r.diagonal) + '\u00B0 \u00B7 ' +
            (split ? '\u03C6-split' : n) + ' ' + w + '\u00D7' + h;
    return r;
  }
  function set() {
    let r = read(), changed = !last || last.name !== r.name;
    root.setAttribute('data-regime', r.name);
    root.style.setProperty('--regime-main', r.main + 'px');
    root.style.setProperty('--regime-side', r.side + 'px');
    root.style.setProperty('--regime-ctx', r.ctx + 'px');
    Array.prototype.forEach.call(document.querySelectorAll('[data-regime-say]'), function (el) { el.textContent = r.say; });
    last = window.regime = r;
    if (changed) { try { document.dispatchEvent(new CustomEvent('regime', {detail: r})); } catch (e) {} }
  }
  let wait = false;
  function soon() { if (!wait) { wait = true; (window.requestAnimationFrame || setTimeout)(function () { wait = false; set(); }); } }
  set();
  window.addEventListener('resize', soon);
  window.addEventListener('orientationchange', soon);
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', set);

  if (typeof init === "function") boot = init;
  else if (typeof set === "function") boot = set;
})();
const api = { v: 2, rna: true, boot: () => { try { boot(); } catch (e) {} }, stack: STACK_LAW };
register("regime", api);
if (typeof document !== "undefined") {
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", () => api.boot());
  else api.boot();
}
export { api as regime };
