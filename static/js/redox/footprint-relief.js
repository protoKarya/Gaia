/* LARVAL compat shim · Wave F 2026-12-09
 * Old WAN shell loaded /static/js/redox/footprint-relief.js → HTML fallback.
 * Redirect to emitted RNA petal.
 */
(function () {
  "use strict";
  var SRC = "/static/js/redox/emitted/footprint-relief.js?v=jelly-f-shim";
  if (document.querySelector('script[src*="redox/emitted/footprint-relief.js"]')) return;
  var s = document.createElement("script");
  s.src = SRC;
  s.defer = true;
  document.head.appendChild(s);
})();
