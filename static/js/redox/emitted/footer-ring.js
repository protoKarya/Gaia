/* MEITOU protein · emitted from RNA petals/footer-ring.ts · do not hand-edit */
"use strict";
(() => {
  // shim:amalgam-shim
  function register(id, api2) {
    const w = window;
    if (!w.GaiaAmalgam || !w.GaiaAmalgam.register) {
      console.warn("[emit] GaiaAmalgam missing for", id);
      return { ok: false, err: "no-bus" };
    }
    api2.rna = true;
    api2.emit = true;
    return w.GaiaAmalgam.register(id, api2);
  }

  // ../../../../../../Development/FORGE/sporeGarden/rustscript/src/option.ts
  var NONE = Object.freeze({ some: false });

  // src/types/common.ts
  var STACK_LAW = "github>hud-skin>nest-body~primals";

  // src/petals/footer-ring.ts
  var boot = () => {
  };
  (function() {
    let INVESTIGATION = [
      { id: "clutch", url: "https://clutch.primals.eco", label: "clutch", desc: "walk the case" },
      { id: "detroit", url: "https://detroit.primals.eco", label: "detroit", desc: "623 pages" },
      { id: "tuebor", url: "https://tuebor.primals.eco", label: "tuebor", desc: "846 pages" },
      { id: "barry", url: "https://barry.primals.eco", label: "barry", desc: "Barry County" },
      { id: "gorilla", url: "https://gorilla.primals.eco", label: "gorilla", desc: "accountability" }
    ];
    let SCIENCE = [
      { id: "sporeprint", url: "https://sporeprint.primals.eco", label: "sporePrint", desc: "door" },
      { id: "upper", url: "https://protokarya.github.io/sporePrint/", label: "UPPER", desc: "github.io host" },
      { id: "thesis", url: "https://thesis.primals.eco", label: "thesis", desc: "answers" },
      { id: "hypothesis", url: "https://hypothesis.primals.eco", label: "hypothesis", desc: "questions" },
      { id: "cogen", url: "https://cogen.primals.eco", label: "cogen", desc: "lossy=creative" },
      { id: "lovell", url: "https://protokarya.github.io/sporePrint/science/lovell-amalgam/", label: "LOVELL", desc: "amalgam\u2192frontMatter" },
      { id: "philosophy", url: "https://philosophy.primals.eco", label: "philosophy", desc: "atlasHugged" },
      { id: "kantheosis", url: "https://kantheosis.primals.eco", label: "kantheosis", desc: "K-NOME" },
      { id: "knome", url: "https://knome.primals.eco", label: "knome", desc: "evolution" }
    ];
    let MEMBRANE = [
      { id: "hud", url: "https://hud.primals.eco/senses", label: "hud", desc: "observe" },
      { id: "mesh", url: "https://hud.primals.eco/senses#mesh", label: "mesh", desc: "topology" },
      { id: "signal", url: "https://signal.primals.eco", label: "signal", desc: "defense" },
      { id: "live", url: "https://live.primals.eco", label: "live", desc: "vitals" },
      { id: "neutron", url: "https://neutron.primals.eco", label: "neutron", desc: "discuss" },
      { id: "git", url: "https://git.primals.eco", label: "git", desc: "source" }
    ];
    let ALL = INVESTIGATION.concat(SCIENCE).concat(MEMBRANE);
    function getCurrentSite() {
      let host = window.location.hostname;
      let path = window.location.pathname || "";
      if (host.indexOf("github.io") >= 0 && path.indexOf("/sporePrint/science/lovell-amalgam") === 0) return "lovell";
      if (host.indexOf("github.io") >= 0 && path.indexOf("/sporePrint") === 0) return "upper";
      for (let i = 0; i < ALL.length; i++) {
        if (host.indexOf(ALL[i].id) === 0 || host === ALL[i].id + ".primals.eco") {
          return ALL[i].id;
        }
      }
      if (host === "primals.eco") return "hud";
      return null;
    }
    function renderGroup(sites, title, currentSite) {
      let links = sites.map(function(s) {
        if (s.id === currentSite) {
          return '<strong style="opacity:1" title="' + s.desc + '">' + s.label + "</strong>";
        }
        return '<a href="' + s.url + '" style="opacity:0.6" title="' + s.desc + '">' + s.label + "</a>";
      }).join(" \xB7 ");
      return '<span style="opacity:0.4;font-size:0.7rem">' + title + "</span> " + links;
    }
    function inject() {
      let currentSite = getCurrentSite();
      let back = window.location.hostname.indexOf("github.io") >= 0 ? '&nbsp;&nbsp;<span style="opacity:0.4;font-size:0.7rem">\u21A9</span> <a href="https://hud.primals.eco/senses#mesh" style="opacity:0.9;font-weight:600" title="back into HUD mesh">HUD \xB7 mesh</a>' : "";
      let html = renderGroup(INVESTIGATION, "\u2696", currentSite) + "&nbsp;&nbsp;" + renderGroup(SCIENCE, "\u{1F52C}", currentSite) + "&nbsp;&nbsp;" + renderGroup(MEMBRANE, "\u25C9", currentSite) + back;
      let bar = document.createElement("div");
      bar.id = "eco-footer-ring";
      bar.style.cssText = "font-size:0.8rem;margin-top:0.5rem;text-align:center;line-height:1.8;";
      bar.innerHTML = html;
      let existing = document.getElementById("eco-footer-ring");
      if (existing) {
        existing.parentNode.replaceChild(bar, existing);
        return;
      }
      let footer = document.querySelector("footer") || document.querySelector(".site-footer") || document.querySelector(".footer");
      if (footer) {
        footer.appendChild(bar);
        return;
      }
      document.body.appendChild(bar);
    }
    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", inject);
    } else {
      inject();
    }
  })();
  (function() {
    "use strict";
    if (typeof window.Neutron !== "undefined") return;
    let s = document.createElement("script");
    s.src = "https://hud.primals.eco/js/neutron.js";
    s.async = true;
    s.onload = function() {
      if (window.Neutron) {
        let ring = document.getElementById("eco-footer-ring");
        if (ring) {
          let badge = document.createElement("div");
          badge.style.cssText = "margin-top:4px;text-align:center;";
          window.Neutron.renderBadge(badge);
          ring.parentNode.insertBefore(badge, ring.nextSibling);
        }
      }
    };
    document.head.appendChild(s);
    boot = function() {
    };
  })();
  var api = {
    v: 2,
    rna: true,
    boot: () => boot(),
    stack: STACK_LAW
  };
  register("footer-ring", api);
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", () => boot());
  else boot();
})();
