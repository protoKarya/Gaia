/* biomeGate FootPrint + orrery + celestial bridge — LAN heart host
 * Wave F / senses redox 2026-12-09:
 * :8096 serves FootPrint tip ONLY — never load /static/js from HEART (404 → blank stage).
 * fpUrl → /footprint/ (gardens/proto path is dead on tip).
 */
(function () {
  const HEART = "http://192.168.4.114:8096";
  const WAN = "https://footprint.primals.eco/footprint/";
  const w = window;
  w.GaiaBodyOrigin = w.GaiaBodyOrigin || {};
  const prev = w.GaiaBodyOrigin.fpUrl;
  w.GaiaBodyOrigin.fpUrl = function () {
    try {
      return HEART + "/footprint/";
    } catch (e) {
      return typeof prev === "function" ? prev() : WAN;
    }
  };
  w.GaiaBodyOrigin.realityUrl = function (name) {
    return HEART + "/data/reality/" + (name || "globe-land.json");
  };
  w.GaiaBodyOrigin.orreryUrl = function () {
    return HEART + "/footprint/?view=orrery&keepView=1&cis=1";
  };
  w.GaiaBodyOrigin.celestialUrl = function () {
    return HEART + "/data/reality/solar-celestial-triad.json";
  };
  document.documentElement.dataset.fpHeart = "biomegate";
  document.documentElement.dataset.fpHost = HEART;
  document.documentElement.dataset.fpLaw = "tip-only-8096";
  // Same-origin petals only — never HEART:/static (tip has no organism JS docroot).
  // Do NOT load gaia-orrery.js here — WAN/eastGate still serve fat pre-jelly copies.
  function load(src) {
    var bare = src.split("?")[0];
    if (document.querySelector('script[src="' + src + '"],script[src^="' + bare + '"]')) return;
    const s = document.createElement("script");
    s.src = src;
    s.defer = true;
    document.head.appendChild(s);
  }
  if (/senses|foot|globe|orrery|celestial/i.test(location.pathname + location.hash)) {
    /* Wave F: CIS window petals only · FootPrint tip owns sphere */
    load("/static/js/redox/emitted/orrery-orbits.js?v=jelly-f");
    load("/static/js/redox/emitted/footprint-relief.js?v=jelly-f");
  }
  console.info("[biomegate-footprint-bridge] heart tip", HEART + "/footprint/");
})();
