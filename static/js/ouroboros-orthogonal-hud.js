// ouroboros-orthogonal-hud.js — Modular Loader Shim (<30L)
(function () {
  if (window.__gaiaOuroLoading) return;
  window.__gaiaOuroLoading = true;
  var files = ['/static/js/ouroboros/data-math.js?v=15', '/static/js/ouroboros/styles.js?v=15', '/static/js/ouroboros/render.js?v=15', '/static/js/ouroboros/core.js?v=15'];
  function next(i) {
    if (i >= files.length) return;
    var s = document.createElement('script');
    s.src = files[i]; s.async = false;
    s.onload = function () { next(i + 1); };
    document.head.appendChild(s);
  }
  next(0);
})();
