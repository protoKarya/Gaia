/* MEITOU protein · emitted from RNA petals/old-faithful.ts · do not hand-edit */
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

  // src/petals/old-faithful.ts
  var st = { hooks: [], erupt: 0, tissue: null, drop: "" };
  function qp(k) {
    try {
      return new URLSearchParams(location.search).get(k) || "";
    } catch (_) {
      return "";
    }
  }
  function paint() {
    let m = document.getElementById("cr-metrics") || document.getElementById("of-metrics");
    let t = document.getElementById("cr-title") || document.getElementById("of-title");
    let r = document.getElementById("cr-renvois") || document.getElementById("of-hooks");
    if (t) t.textContent = st.drop ? "\u03C8 drop \xB7 " + st.drop.slice(0, 48) : "Old Faithful \xB7 water geyser";
    if (m) {
      let tissues = st.tissue && st.tissue.models ? st.tissue.models.length : "\u2026";
      m.textContent = "erupt #" + st.erupt + " \xB7 LAN tissue " + tissues + " \xB7 spine nestgate.io/rss \xB7 gut\u2192water \xB7 mesh fan-out";
    }
    if (r) {
      let html = "";
      (st.hooks || []).forEach(function(h) {
        html += '<a class="grx-vbtn" href="' + h.href + '">' + (h.label || h.href) + "</a>";
      });
      r.innerHTML = html;
    }
  }
  function erupt() {
    st.erupt += 1;
    paint();
    try {
      fetch("/api/wateringhole", { cache: "no-store" }).then(function(x) {
        return x.json();
      }).then(function(d) {
        if (!d || !d.ok) return;
        let hooks = [
          { href: "/senses", label: "\u2083\u2081 Trefoil HUD" },
          { href: "/ide", label: "\u29C9 LITHO DESK" },
          { href: "/api/tissue", label: "\u{1F9E0} tissue AI" },
          { href: "/api/water", label: "\u{1F4A7} water LAN" },
          { href: "/static/cf-water-down.json", label: "cf-water-down" },
          { href: "https://nestgate.io/rss", label: "RSS spine" }
        ];
        (d.handoffs || []).slice(0, 4).forEach(function(h) {
          hooks.push({ href: h.url || "/wateringhole/handoffs/" + h.file, label: (h.file || "handoff").slice(0, 28) });
        });
        st.hooks = hooks;
        paint();
      }).catch(function() {
      });
    } catch (_) {
    }
  }
  function loadTissue() {
    fetch("/api/tissue", { cache: "no-store" }).then(function(r) {
      return r.json();
    }).then(function(d) {
      st.tissue = d;
      paint();
    }).catch(function() {
      fetch("/static/cf-water-down.json", { cache: "no-store" }).then(function(r) {
        return r.json();
      }).then(function(d) {
        st.tissue = d && d.tissue || null;
        paint();
      }).catch(function() {
      });
    });
  }
  function boot() {
    st.drop = qp("drop") || qp("path") || "";
    document.body.setAttribute("data-water", "old-faithful");
    document.body.setAttribute("data-gut", "1");
    paint();
    erupt();
    loadTissue();
    setInterval(erupt, 92e3);
  }
  var api = {
    v: 2,
    rna: true,
    state: st,
    boot,
    stack: STACK_LAW,
    legacyGlobal: "GaiaOldFaithful"
  };
  register("old-faithful", api);
  window.GaiaOldFaithful = api;
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();
