/**
 * gaia-globe-core — thin globe chassis · FootPrint tip owns paint
 * Protein: emitted/gaia-globe-core.js · MEITOU RNA · run-it-back 2026-12-11
 * Golgi: cellMembrane/ ≡ golgiBody
 */
// @ts-nocheck
import { register } from "../amalgam-bus";

/* REDOX · Wave D 2026-12-09 · gaia-globe-core thin chassis  * Full 271KB jelly fossilized. GIS Earth = FootPrint tip globe.  * Loads: petalTongue host + lithosphere emit. Legacy only with ?legacyChassis=1  */ (function () {   "use strict";   window.G = window.G || {     PI: Math.PI,     TAU: Math.PI * 2,     DEG: Math.PI / 180,     cx: 0,     cy: 0,     R: 0,     W: 0,     H: 0,     drawModules: [],     chassis: "thin-2026-12-09",     gisOwner: "footprint-tip",   };   function load(src, id) {     if (id && document.getElementById(id)) return;     if (document.querySelector('script[src="' + src.split("?")[0] + '"]')) return;     var s = document.createElement("script");     if (id) s.id = id;     s.src = src;     s.async = true;     document.head.appendChild(s);   }   if (!window.GaiaPtHost) load("/static/js/gaia-pt-host.js?v=56", "gaia-pt-host-js");   load("/static/js/redox/emitted/globe-lithosphere.js?v=jelly-d", "globe-lithosphere-js");   var q = location.search || "";   var wantLegacy =     /[?&]legacyChassis=1\b/.test(q) ||     document.documentElement.getAttribute("data-legacy-chassis") === "1" ||     !!document.querySelector("[data-legacy-chassis],#gaia-globe-canvas,[data-hud-chassis=full]");   if (wantLegacy) {     load("/static/js/gaia-globe-core.legacy.js?v=fossil", "gaia-globe-core-legacy");   } else {     console.info(       "[gaia-globe-core] thin chassis · GIS → FootPrint tip · legacy=?legacyChassis=1",     );   }   window.GAIA_GLOBE_CORE = {     thin: true,     legacy: wantLegacy,     gis: "https://footprint.primals.eco/footprint/?view=globe",   }; })();

register("gaia-globe-core", {
  thin: true,
  legacyGlobal: "GAIA_GLOBE_CORE",
  v: 1,
});
window.GaiaGlobeCore = window.GAIA_GLOBE_CORE;