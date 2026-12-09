/**
 * chipmunk-bigband-ga — evolved from static/js/chipmunk-bigband-ga.js (RNA).
 * Protein: emitted/chipmunk-bigband-ga.js
 */
// @ts-nocheck
import { register } from "../amalgam-bus";
import { STACK_LAW } from "../types/common";

let boot: () => void = () => {};
(function () {
if (window.__gaiaChipmunkLoading) return;
  window.__gaiaChipmunkLoading = true;
  let files = ['/static/js/chipmunk/ga-hotp.js?v=12', '/static/js/chipmunk/synth-stage.js?v=12'];
  function next(i) {
    if (i >= files.length) return;
    let s = document.createElement('script');
    s.src = files[i]; s.async = false;
    s.onload = function () { next(i + 1); };
    document.head.appendChild(s);
  }
  next(0);

  boot = function () {};

})();
const api = {
  v: 2,
  rna: true,
  boot: () => boot(),
  stack: STACK_LAW,
};
register("chipmunk-bigband-ga", api);
if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", () => boot());
else boot();
export { api as chipmunkBigbandGa };
