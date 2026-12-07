/* MEITOU protein · emitted from RNA petals/klein-watcher.ts · do not hand-edit */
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

  // src/petals/klein-watcher.ts
  var boot = () => {
  };
  (function() {
    let PI = Math.PI;
    let TENSOR = {
      timestamp: null,
      systems: {},
      // keyed by system name
      summary: { is: 0, isnt: 0, couldBe: 0 },
      pulse: 0
      // heartbeat count when last observed
    };
    function observe() {
      TENSOR.timestamp = Date.now();
      TENSOR.summary = { is: 0, isnt: 0, couldBe: 0 };
      observeImpact();
      observeHeartbeat();
      observeHelix();
      observePendulum();
      observeKaleidoscope();
      observeKleinWindow();
      observeShadow();
      observeDOM();
      return TENSOR;
    }
    function score(name, is, isnt, couldBe, detail) {
      TENSOR.systems[name] = {
        is,
        isnt,
        couldBe,
        detail: detail || null
      };
      TENSOR.summary.is += is;
      TENSOR.summary.isnt += isnt;
      TENSOR.summary.couldBe += couldBe;
    }
    function observeImpact() {
      if (!window._impact) {
        score("impact", 0, 1, 0, "impact.js not loaded");
        return;
      }
      let e = window._impact.energy();
      let t = window._impact.tectonic ? window._impact.tectonic() : null;
      let bodies = window._impact.bodies();
      let isCount = bodies.length;
      let isntCount = 0;
      let couldBe = 0;
      let expectedTypes = ["orbit", "null", "pendulum", "fold", "heartbeat", "center", "chroma"];
      let foundTypes = {};
      for (let i = 0; i < bodies.length; i++) {
        foundTypes[bodies[i].type] = (foundTypes[bodies[i].type] || 0) + 1;
      }
      for (let j = 0; j < expectedTypes.length; j++) {
        if (!foundTypes[expectedTypes[j]]) isntCount++;
      }
      if (t) {
        isntCount += t.frozen.length;
        couldBe += t.pressure.length;
      }
      if (e.potential > 0.01) couldBe++;
      score("impact", isCount, isntCount, couldBe, {
        energy: e,
        bodies: bodies.length,
        frozen: t ? t.frozen.length : 0,
        pressure: t ? t.pressure.length : 0,
        stuck: t ? t.stuck.length : 0
      });
    }
    function observeHeartbeat() {
      if (!window._ironPeak) {
        score("heartbeat", 0, 1, 0, "iron-peak.js not loaded");
        return;
      }
      let beatCount = window._ironPeak.beatCount();
      let lastState = window._ironPeak.lastState();
      let history = window._ironPeak.history();
      let isCount = 1;
      let isntCount = 0;
      let couldBe = 0;
      if (lastState) {
        let sources = ["pulse", "topology", "handshake", "weather"];
        for (let s = 0; s < sources.length; s++) {
          if (lastState[sources[s]]) isCount++;
          else isntCount++;
        }
      }
      if (history && history.length > 0) {
        let lastEntry = history[history.length - 1];
        if (lastEntry.deltas) {
          let golds = lastEntry.deltas.filter(function(d) {
            return d.type === "gold";
          });
          if (golds.length > 0) couldBe += golds.length;
        }
      }
      TENSOR.pulse = beatCount;
      score("heartbeat", isCount, isntCount, couldBe, {
        beats: beatCount,
        sources_live: isCount - 1,
        sources_dead: isntCount
      });
    }
    function observeHelix() {
      if (!window._helixTwist) {
        score("helix", 0, 1, 0, "helix-twist.js not loaded");
        return;
      }
      let layers = window._helixTwist.findLayers();
      let isCount = layers ? layers.length : 0;
      let isntCount = 0;
      let couldBe = 0;
      let EXPECTED_LAYERS = 11;
      isntCount = Math.max(0, EXPECTED_LAYERS - isCount);
      if (isCount > 0 && isCount < 25) {
        couldBe = 1;
      }
      score("helix", isCount, isntCount, couldBe, {
        layers: isCount,
        totalTwist: isCount * (45 / PI),
        toMobius: 180 - isCount * (45 / PI),
        gapLayers: EXPECTED_LAYERS - isCount
      });
    }
    function observePendulum() {
      if (!window._pendulumEyes) {
        score("pendulum", 0, 1, 0, "pendulum-eyes.js not loaded");
        return;
      }
      let violets = window._pendulumEyes.collectVioletElements();
      let line = document.getElementById("pendulum-line");
      let fold = document.getElementById("pendulum-fold");
      let isCount = 0;
      if (line) isCount++;
      if (fold) isCount++;
      isCount += violets.length;
      let isntCount = violets.length === 0 ? 1 : 0;
      let couldBe = fold ? 1 : 0;
      score("pendulum", isCount, isntCount, couldBe, {
        violetElements: violets.length,
        lineExists: !!line,
        foldExists: !!fold,
        period: window._pendulumEyes.PERIOD
      });
    }
    function observeKaleidoscope() {
      if (!window._nullKaleidoscope) {
        score("kaleidoscope", 0, 1, 0, "null-kaleidoscope.js not loaded");
        return;
      }
      let center = window._nullKaleidoscope.getCenter();
      let planes = window._nullKaleidoscope.PLANES;
      let isCount = 0;
      let isntCount = 0;
      let couldBe = 0;
      if (center) isCount++;
      else isntCount++;
      let orbits = ["real", "imaginary", "mechanical", "unreal"];
      for (let o = 0; o < orbits.length; o++) {
        let dot = document.getElementById("orbit-dot-" + orbits[o]);
        if (dot) isCount++;
        else isntCount++;
      }
      for (let n = 0; n < 3; n++) {
        let nDot = document.getElementById("pi-null-" + n);
        if (nDot) isCount++;
        else isntCount++;
      }
      let kRing = document.getElementById("kaleid-ring");
      if (kRing) couldBe++;
      score("kaleidoscope", isCount, isntCount, couldBe, {
        center: !!center,
        orbits: isCount - 1,
        nullPoints: 3 - isntCount,
        kaleidoscope: !!kRing
      });
    }
    function observeKleinWindow() {
      if (!window._kleinWindow) {
        score("kleinWindow", 0, 1, 0, "klein-window.js not loaded");
        return;
      }
      let overlay = document.getElementById("klein-window-overlay");
      let isCount = overlay ? 1 : 0;
      let isntCount = overlay ? 0 : 1;
      if (overlay) {
        let dots = overlay.querySelectorAll('[style*="border-radius:50%"]');
        isCount += dots.length;
        isntCount += Math.max(0, 5 - dots.length);
      }
      let couldBe = 2;
      score("kleinWindow", isCount, isntCount, couldBe, {
        overlay: !!overlay,
        chromaDots: overlay ? overlay.querySelectorAll('[style*="border-radius:50%"]').length : 0,
        humanLooks: window._kleinWindow.humanLooksFor(),
        agentLooks: window._kleinWindow.agentLooksFor()
      });
    }
    function observeShadow() {
      if (!window._nullShadow) {
        score("shadow", 0, 1, 0, "null-shadow.js not loaded");
        return;
      }
      let indicator = document.getElementById("null-shadow-indicator");
      let shadow = window._nullShadow.getMoonPhase();
      let isCount = indicator ? 2 : 1;
      let isntCount = indicator ? 0 : 1;
      let couldBe = 1;
      score("shadow", isCount, isntCount, couldBe, {
        phase: shadow.fraction,
        illumination: shadow.illumination,
        waxing: shadow.waxing,
        indicator: !!indicator
      });
    }
    function observeDOM() {
      let expected = [
        { id: "membrane-svg", name: "membrane" },
        { id: "epitope-ring-svg", name: "epitopeRing" },
        { id: "chipmunk-pane", name: "chipmunk" },
        { id: "iron-peak-heart", name: "heartIndicator" },
        { id: "helix-indicator", name: "helixIndicator" },
        { id: "pendulum-line", name: "pendulumLine" },
        { id: "null-shadow-indicator", name: "shadowIndicator" },
        { id: "klein-window-overlay", name: "kleinOverlay" },
        { id: "impact-indicator", name: "impactIndicator" },
        { id: "tectonic-indicator", name: "tectonicIndicator" },
        { id: "null-orbits", name: "nullOrbits" },
        { id: "kaleid-ring", name: "kaleidRing" },
        { id: "impact-heat-layer", name: "heatLayer" }
      ];
      let isCount = 0, isntCount = 0;
      let present = [], absent = [];
      for (let i = 0; i < expected.length; i++) {
        let el = document.getElementById(expected[i].id);
        if (el) {
          isCount++;
          present.push(expected[i].name);
        } else {
          isntCount++;
          absent.push(expected[i].name);
        }
      }
      score("dom", isCount, isntCount, 0, {
        present,
        absent,
        total: expected.length
      });
    }
    function createWatcher() {
      let el = document.getElementById("klein-watcher");
      if (el) return el;
      el = document.createElement("div");
      el.id = "klein-watcher";
      el.style.cssText = "position:fixed;top:30px;right:12px;z-index:10000;font:8px SF Mono,monospace;color:#6e7681;pointer-events:none;text-align:right;max-width:160px;opacity:0.5;transition:opacity 0.3s";
      document.body.appendChild(el);
      el.addEventListener("mouseenter", function() {
        el.style.opacity = "0.9";
        el.style.pointerEvents = "auto";
      });
      el.addEventListener("mouseleave", function() {
        el.style.opacity = "0.5";
        el.style.pointerEvents = "none";
      });
      return el;
    }
    function renderWatcher(el) {
      let s = TENSOR.summary;
      let total = s.is + s.isnt + s.couldBe;
      if (total === 0) total = 1;
      let isPct = Math.round(s.is / total * 100);
      let isntPct = Math.round(s.isnt / total * 100);
      let couldPct = 100 - isPct - isntPct;
      let dominant = s.is >= s.isnt && s.is >= s.couldBe ? "#3fb950" : s.isnt > s.couldBe ? "#f85149" : "#d2a8ff";
      let html = '<div style="color:' + dominant + '">\u25C9 Klein</div>';
      html += '<div style="display:flex;height:3px;width:100%;gap:1px;margin:2px 0">';
      html += '<div style="flex:' + s.is + ';background:#3fb950;border-radius:1px" title="IS: ' + s.is + '"></div>';
      if (s.isnt > 0) html += '<div style="flex:' + s.isnt + `;background:#f85149;border-radius:1px" title="ISN'T: ` + s.isnt + '"></div>';
      if (s.couldBe > 0) html += '<div style="flex:' + s.couldBe + ';background:#d2a8ff;border-radius:1px" title="COULD BE: ' + s.couldBe + '"></div>';
      html += "</div>";
      html += '<span style="color:#3fb950">' + s.is + "</span>";
      html += ' <span style="color:#f85149">' + s.isnt + "</span>";
      html += ' <span style="color:#d2a8ff">' + s.couldBe + "</span>";
      let systems = Object.keys(TENSOR.systems);
      let alerts = [];
      for (let i = 0; i < systems.length; i++) {
        let sys = TENSOR.systems[systems[i]];
        if (sys.isnt > 0) {
          alerts.push('<span style="color:#f85149">' + systems[i] + "\xB7" + sys.isnt + "</span>");
        }
      }
      if (alerts.length > 0) {
        html += "<br>" + alerts.join(" ");
      }
      if (TENSOR.pulse > 0) {
        html += '<br><span style="color:#484f58">\u2665' + TENSOR.pulse + "</span>";
      }
      el.innerHTML = html;
    }
    let WATCH_INTERVAL = 3141;
    let watchCount = 0;
    function watch() {
      watchCount++;
      observe();
      let el = createWatcher();
      renderWatcher(el);
    }
    window._kleinWatcher = {
      observe,
      tensor: function() {
        return TENSOR;
      },
      watchCount: function() {
        return watchCount;
      },
      // thought speed query: what IS, what ISN'T, what COULD BE
      is: function() {
        let result = {};
        let systems = Object.keys(TENSOR.systems);
        for (let i = 0; i < systems.length; i++) {
          if (TENSOR.systems[systems[i]].is > 0) result[systems[i]] = TENSOR.systems[systems[i]];
        }
        return result;
      },
      isnt: function() {
        let result = {};
        let systems = Object.keys(TENSOR.systems);
        for (let i = 0; i < systems.length; i++) {
          if (TENSOR.systems[systems[i]].isnt > 0) result[systems[i]] = TENSOR.systems[systems[i]];
        }
        return result;
      },
      couldBe: function() {
        let result = {};
        let systems = Object.keys(TENSOR.systems);
        for (let i = 0; i < systems.length; i++) {
          if (TENSOR.systems[systems[i]].couldBe > 0) result[systems[i]] = TENSOR.systems[systems[i]];
        }
        return result;
      }
    };
    function __bootInner() {
      setTimeout(function() {
        watch();
        setInterval(watch, WATCH_INTERVAL);
      }, 5e3);
    }
    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", boot);
    } else {
      boot();
    }
    boot = __bootInner;
  })();
  var api = {
    v: 2,
    rna: true,
    boot: () => boot(),
    stack: STACK_LAW
  };
  register("klein-watcher", api);
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", () => boot());
  else boot();
})();
