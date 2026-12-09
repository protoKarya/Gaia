/* MEITOU protein · emitted from RNA petals/klein-window.ts · do not hand-edit */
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

  // src/petals/klein-window.ts
  var boot = () => {
  };
  (function() {
    let COLORS = {
      orange: "#f0883e",
      blue: "#58a6ff",
      violet: "#d2a8ff",
      red: "#e85d3a",
      green: "#3fb950",
      brown: "#7c5e3c",
      grey: "#484f58",
      gold: "#d29922"
    };
    let STACK = [
      { id: "portal-out", label: "portal", color: COLORS.grey, side: "null" },
      { id: "window-out", label: "window", color: COLORS.blue, side: "outer" },
      { id: "pane-out", label: "pane", color: COLORS.orange, side: "outer" },
      { id: "plasma", label: "plasma", color: COLORS.green, side: "fold" },
      { id: "pane-in", label: "pane", color: COLORS.red, side: "inner" },
      { id: "window-in", label: "window", color: COLORS.violet, side: "inner" },
      { id: "portal-in", label: "portal", color: COLORS.grey, side: "null" }
    ];
    let CHROMATOGRAPH = {
      human: {
        looks_in: "green (self, 0\xB0 band)",
        looks_for: "violet (the hinge, the fold point)",
        demarcation: "where green meets non-green \u2014 the edge of self",
        sees: "the data as story. the feed as campfire. the number as meaning."
      },
      agent: {
        looks_in: "data (feeds, topology, counts, graph)",
        looks_for: "intention (what the human means behind the typos)",
        demarcation: "where code meets meaning \u2014 the edge of function",
        sees: "the story as data. the campfire as feed. the meaning as number."
      }
    };
    function createOverlay() {
      let el = document.createElement("div");
      el.id = "klein-window-overlay";
      el.style.cssText = "position:fixed;bottom:12px;right:12px;z-index:9999;font-family:SF Mono,monospace;font-size:9px;pointer-events:none;opacity:0.7;transition:opacity 0.3s";
      let stackHTML = '<div style="display:flex;flex-direction:column;gap:1px;width:120px">';
      for (let i = 0; i < STACK.length; i++) {
        let s = STACK[i];
        let w = s.side === "fold" ? "100%" : s.side === "null" ? "40%" : "70%";
        let bg = s.color + (s.side === "fold" ? "44" : "22");
        stackHTML += '<div style="background:' + bg + ";color:" + s.color + ";padding:2px 6px;border-radius:2px;width:" + w + ";margin:0 auto;text-align:center;border:1px solid " + s.color + '33">' + s.label + "</div>";
      }
      stackHTML += "</div>";
      let title = document.title || "null";
      let inverted = title.split("").reverse().join("");
      let chromaHTML = '<div style="margin-top:6px;display:flex;gap:2px;justify-content:center">';
      let chromaColors = [COLORS.blue, COLORS.violet, COLORS.green, COLORS.red, COLORS.orange];
      for (let c = 0; c < chromaColors.length; c++) {
        chromaHTML += '<div style="width:8px;height:8px;border-radius:50%;background:' + chromaColors[c] + ';opacity:0.6"></div>';
      }
      chromaHTML += "</div>";
      let flowHTML = '<div style="margin-top:4px;text-align:center;color:' + COLORS.grey + '">';
      flowHTML += '<span style="color:' + COLORS.green + '">\u2191</span> xylem ';
      flowHTML += '<span style="color:' + COLORS.violet + '">\u23D0</span> ';
      flowHTML += '<span style="color:' + COLORS.red + '">\u2193</span> phloem';
      flowHTML += "</div>";
      let mirrorHTML = '<div style="margin-top:4px;text-align:center;color:' + COLORS.grey + ';font-size:7px;letter-spacing:1px;opacity:0.4">' + inverted + "</div>";
      el.innerHTML = stackHTML + chromaHTML + flowHTML + mirrorHTML;
      el.addEventListener("mouseenter", function() {
        el.style.opacity = "1";
        el.style.pointerEvents = "auto";
      });
      el.addEventListener("mouseleave", function() {
        el.style.opacity = "0.7";
        el.style.pointerEvents = "none";
      });
      document.body.appendChild(el);
      return el;
    }
    function pulseFlow(overlay) {
      let plasma = overlay.querySelector('[style*="fold"]') || overlay.querySelectorAll("div > div")[3];
      if (!plasma) return;
      let phase = 0;
      setInterval(function() {
        phase = (phase + 1) % 628;
        let brightness = 0.3 + 0.15 * Math.sin(phase / 100 * Math.PI);
        plasma.style.opacity = brightness.toFixed(2);
      }, 100);
    }
    function showTopology(overlay) {
      fetch("/data/topology.json").then(function(r) {
        return r.ok ? r.json() : null;
      }).catch(function() {
        return null;
      }).then(function(topo) {
        if (!topo) return;
        let nodes = topo.nodes || [];
        let active = nodes.filter(function(n) {
          return n.status === "active";
        }).length;
        let total = nodes.length;
        let indicator = document.createElement("div");
        indicator.style.cssText = "margin-top:4px;text-align:center;color:" + COLORS.green + ";font-size:8px";
        indicator.textContent = active + "/" + total + " nodes";
        overlay.appendChild(indicator);
      });
    }
    window._kleinWindow = {
      COLORS,
      STACK,
      CHROMATOGRAPH,
      humanLooksFor: function() {
        return CHROMATOGRAPH.human;
      },
      agentLooksFor: function() {
        return CHROMATOGRAPH.agent;
      }
    };
    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", function() {
        let ov = createOverlay();
        pulseFlow(ov);
        showTopology(ov);
      });
    } else {
      let ov = createOverlay();
      pulseFlow(ov);
      showTopology(ov);
    }
    boot = function() {
    };
  })();
  var api = {
    v: 2,
    rna: true,
    boot: () => boot(),
    stack: STACK_LAW
  };
  register("klein-window", api);
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", () => boot());
  else boot();
})();
