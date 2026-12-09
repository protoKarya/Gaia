/* biomeGate FootPrint + orrery + celestial bridge — LAN heart host */
(function () {
  const HEART = "http://192.168.4.114:8096";
  const w = window;
  w.GaiaBodyOrigin = w.GaiaBodyOrigin || {};
  const prev = w.GaiaBodyOrigin.fpUrl;
  w.GaiaBodyOrigin.fpUrl = function () {
    try {
      return HEART + "/gardens/proto/footPrint/";
    } catch (e) {
      return typeof prev === "function" ? prev() : "https://footprint.primals.eco/";
    }
  };
  w.GaiaBodyOrigin.realityUrl = function (name) {
    return HEART + "/data/reality/" + (name || "globe-land.json");
  };
  w.GaiaBodyOrigin.orreryUrl = function () {
    return HEART + "/static/js/gaia-orrery.js";
  };
  w.GaiaBodyOrigin.celestialUrl = function () {
    return HEART + "/data/reality/solar-celestial-triad.json";
  };
  document.documentElement.dataset.fpHeart = "biomegate";
  document.documentElement.dataset.fpHost = HEART;
  // soft-load orrery + relief when senses mounts
  function load(src) {
    if (document.querySelector('script[src="' + src + '"]')) return;
    const s = document.createElement("script");
    s.src = src;
    s.defer = true;
    document.head.appendChild(s);
  }
  if (/senses|foot|globe|orrery|celestial/i.test(location.pathname + location.hash)) {
    load(HEART + "/static/js/gaia-orrery.js");
    load(HEART + "/static/js/redox/emitted/orrery-orbits.js");
    load(HEART + "/static/js/redox/emitted/footprint-relief.js");
  }
  console.info("[biomegate-footprint-bridge] heart", HEART);
})();
