/* MEITOU protein · emitted from RNA petals/gaia-orrery.ts · do not hand-edit */
"use strict";
(() => {
  // src/petals/gaia-orrery.ts
  (function() {
    "use strict";
    (function(G) {
      "use strict";
      G = G || (window.G = window.G || {});
      G.drawModules = G.drawModules || [];
      var PI4 = Math.PI / 4;
      var models = [
        { name: "FootPrint", year: 2026, type: "cis-member", turn: 0, color: [242, 200, 90] }
      ];
      var synthase = { currentModel: 0, rotation: 0, torque: 0, catalyticSites: 3, angularVelocity: 0 };
      function fpOrrery() {
        var bo = window.GaiaBodyOrigin;
        var base = bo && bo.fpUrl && bo.fpUrl() || "https://footprint.primals.eco/footprint/";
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
        models,
        synthase,
        rotate,
        url: fpOrrery,
        law: "WAN/LAN FootPrint owns solar orrery \xB7 this file is a retired stub"
      };
      if (window.GAIA_IDE && window.GAIA_IDE.commands) {
        window.GAIA_IDE.commands.orrery = {
          desc: "Orbital models \u2192 FootPrint",
          run: function() {
            return "ORRERY retired \xB7 open " + fpOrrery();
          }
        };
        window.GAIA_IDE.commands.turn = {
          desc: "Rotate \u03C0/4 (stub)",
          run: function(args) {
            rotate(args && args[0] === "back" ? -1 : 1);
            return "stub turn \xB7 prefer FootPrint ?view=orrery";
          }
        };
      }
      console.info("[gaia-orrery] RETIRED \u2192", fpOrrery());
    })(window.G);
  })();
})();
