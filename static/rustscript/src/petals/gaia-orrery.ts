/**
 * gaia-orrery — orrery RETIRED stub → FootPrint CIS
 * Protein: emitted/gaia-orrery.js · MEITOU RNA · run-it-back 2026-12-11
 * Golgi: cellMembrane/ ≡ golgiBody
 */
// @ts-nocheck
import { register } from "../amalgam-bus";

(function () {
"use strict";

/* REDOX · Wave D 2026-12-09 · gaia-orrery RETIRED → FootPrint CIS orrery
 * GIS/solar sphere SoT: FootPrint ?view=orrery (tip paint-solar).
 * This stub keeps window.GAIA_ORRERY for legacy IDE turn/torque callers.
 */
(function (G) {
  "use strict";
  G = G || (window.G = window.G || {});
  G.drawModules = G.drawModules || [];
  var PI4 = Math.PI / 4;
  var models = [
    { name: "FootPrint", year: 2026, type: "cis-member", turn: 0, color: [242, 200, 90] },
  ];
  var synthase = { currentModel: 0, rotation: 0, torque: 0, catalyticSites: 3, angularVelocity: 0 };
  function fpOrrery() {
    var bo = window.GaiaBodyOrigin;
    var base = (bo && bo.fpUrl && bo.fpUrl()) || "https://footprint.primals.eco/footprint/";
    return String(base).replace(/\/?$/, "/") + "?view=orrery&keepView=1&cis=1";
  }
  function rotate(dir) {
    dir = dir == null ? 1 : dir;
    synthase.rotation = (synthase.rotation + dir * PI4) % (Math.PI * 2);
    synthase.currentModel = 0;
    return models[0];
  }
  window.GAIA_ORRERY = {
    retired: true,
    prefer: "footprint-orrery",
    models: models,
    synthase: synthase,
    rotate: rotate,
    url: fpOrrery,
    law: "WAN/LAN FootPrint owns solar orrery · this file is a retired stub",
  };
  if (window.GAIA_IDE && window.GAIA_IDE.commands) {
    window.GAIA_IDE.commands.orrery = {
      desc: "Orbital models → FootPrint",
      run: function () {
        return "ORRERY retired · open " + fpOrrery();
      },
    };
    window.GAIA_IDE.commands.turn = {
      desc: "Rotate π/4 (stub)",
      run: function (args) {
        rotate(args && args[0] === "back" ? -1 : 1);
        return "stub turn · prefer FootPrint ?view=orrery";
      },
    };
  }
  console.info("[gaia-orrery] RETIRED →", fpOrrery());
})(window.G);

})();