// chipmunk-bigband-ga.js — Modular Loader Shim (<30L)
(function () {
  if (window.__gaiaChipmunkLoading) return;
  window.__gaiaChipmunkLoading = true;
  var files = ['/static/js/chipmunk/ga-hotp.js?v=12', '/static/js/chipmunk/synth-stage.js?v=12'];
  function next(i) {
    if (i >= files.length) return;
    var s = document.createElement('script');
    s.src = files[i]; s.async = false;
    s.onload = function () { next(i + 1); };
    document.head.appendChild(s);
  }
  next(0);
})();
