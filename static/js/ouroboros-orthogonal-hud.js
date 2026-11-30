// ouroboros-orthogonal-hud.js — Modular Loader Shim (<30L)
(function () {
  if (window.__gaiaOuroLoading) return;
  window.__gaiaOuroLoading = true;
  var v = window.GAIA_MESH_V || Date.now();
  var files = ['/static/js/ouroboros/data-math.js?v='+v, '/static/js/ouroboros/styles.js?v='+v, '/static/js/ouroboros/render.js?v='+v, '/static/js/ouroboros/core.js?v='+v];
  function next(i) {
    if (i >= files.length) return;
    var s = document.createElement('script');
    s.src = files[i]; s.async = false;
    s.onload = function () { next(i + 1); };
    document.head.appendChild(s);
  }
  next(0);
})();
