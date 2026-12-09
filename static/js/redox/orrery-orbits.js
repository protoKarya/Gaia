/* LARVAL compat shim · Wave F 2026-12-09
 * Old WAN shell loaded /static/js/redox/orrery-orbits.js → HTML fallback.
 * Redirect to emitted RNA petal. Safe for mobile/old caches.
 */
(function () {
  "use strict";
  var SRC = "/static/js/redox/emitted/orrery-orbits.js?v=jelly-f-shim";
  if (document.querySelector('script[src*="redox/emitted/orrery-orbits.js"]')) return;
  var s = document.createElement("script");
  s.src = SRC;
  s.defer = true;
  document.head.appendChild(s);
})();
