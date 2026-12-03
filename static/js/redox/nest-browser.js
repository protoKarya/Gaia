// nest-browser.js — alias → sovereign-browse (browser in a browser / RSS pore)
(function () {
  'use strict';
  if (window.__gaiaNestBrowseAlias) return;
  window.__gaiaNestBrowseAlias = 1;
  var s = document.createElement('script');
  s.src = '/static/js/redox/sovereign-browse.js?v=1';
  s.async = true;
  document.head.appendChild(s);
})();
