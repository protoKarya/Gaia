/* MEITOU protein · emitted from RNA petals/iron-peak.ts · do not hand-edit */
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

  // src/petals/iron-peak.ts
  var boot = () => {
  };
  (function() {
    let PI = Math.PI;
    let HEARTBEAT_MS = 3141;
    let DELTA_HISTORY = [];
    let MAX_HISTORY = 60;
    let lastState = null;
    let beatCount = 0;
    let SOURCES = [
      { name: "pulse", url: "/data/pulse.json", vital: true },
      { name: "topology", url: "/data/topology.json", vital: true },
      { name: "handshake", url: "/data/klein-handshake.json", vital: false },
      { name: "weather", url: "https://hud.primals.eco/api/pulse.json", vital: false }
    ];
    function fetchSource(src) {
      return fetch(src.url, { cache: "no-store" }).then(function(r) {
        return r.ok ? r.json() : null;
      }).catch(function() {
        return null;
      });
    }
    function detectDeltas(newState) {
      if (!lastState) {
        lastState = newState;
        return [];
      }
      let deltas = [];
      Object.keys(newState).forEach(function(key) {
        let oldVal = lastState[key];
        let newVal = newState[key];
        if (!oldVal || !newVal) return;
        if (newVal.ts && oldVal.ts && newVal.ts !== oldVal.ts) {
          deltas.push({ type: "gold", source: key, what: "updated", from: oldVal.ts, to: newVal.ts });
        }
        if (newVal.ts && oldVal.ts && newVal.ts === oldVal.ts) {
          deltas.push({ type: "brown", source: key, what: "stale", ts: newVal.ts });
        }
        if (newVal && typeof newVal === "object") {
          Object.keys(newVal).forEach(function(field) {
            if (oldVal[field] === void 0 && newVal[field] !== void 0) {
              deltas.push({ type: "white_filled", source: key, field, value: newVal[field] });
            }
            if (oldVal[field] !== void 0 && newVal[field] === void 0) {
              deltas.push({ type: "black", source: key, field, was: oldVal[field] });
            }
          });
        }
      });
      lastState = newState;
      return deltas;
    }
    function createHeartbeat() {
      let el = document.getElementById("iron-peak-heart");
      if (el) return el;
      el = document.createElement("div");
      el.id = "iron-peak-heart";
      el.style.cssText = "position:fixed;bottom:36px;left:12px;z-index:9999;font:9px SF Mono,monospace;color:#6e7681;pointer-events:none;transition:color 0.3s,opacity 0.3s;opacity:0.7";
      document.body.appendChild(el);
      return el;
    }
    function renderBeat(el, deltas) {
      beatCount++;
      let goldCount = deltas.filter(function(d) {
        return d.type === "gold";
      }).length;
      let brownCount = deltas.filter(function(d) {
        return d.type === "brown";
      }).length;
      let blackCount = deltas.filter(function(d) {
        return d.type === "black";
      }).length;
      let whiteCount = deltas.filter(function(d) {
        return d.type === "white_filled";
      }).length;
      let color = goldCount > 0 ? "#f0883e" : (
        // orange — gold found!
        brownCount > 2 ? "#8b6914" : (
          // brown — mostly stale
          "#3fb950"
        )
      );
      el.style.color = color;
      el.innerHTML = "\u2665 " + beatCount + (goldCount ? ' <span style="color:#f0e68c">Au:' + goldCount + "</span>" : "") + (brownCount ? ' <span style="color:#8b6914">Fe:' + brownCount + "</span>" : "") + (blackCount ? ' <span style="color:#484f58">\u2B1B' + blackCount + "</span>" : "") + (whiteCount ? ' <span style="color:#fff">\u2B1C' + whiteCount + "</span>" : "");
      el.style.opacity = "1";
      setTimeout(function() {
        el.style.opacity = "0.5";
      }, 500);
    }
    function updateHUD(state) {
      if (state.pulse && state.pulse.gas_ratio) {
        let gasEl = document.getElementById("gas");
        if (gasEl) gasEl.textContent = state.pulse.gas_ratio;
      }
      if (state.handshake) {
        let sg = document.getElementById("stuck-game");
        if (sg && state.handshake.counts) {
          let c = state.handshake.counts;
          sg.textContent = (c.CONSTANCE || 0) + " constance \xB7 " + (c.COST || 0) + " cost \xB7 " + (c.LIVE || 0) + " live";
          sg.style.color = "#3fb950";
        }
      }
      if (state.pulse && state.pulse.wave) {
        let waveEls = document.querySelectorAll("[data-wave]");
        for (let i = 0; i < waveEls.length; i++) {
          waveEls[i].textContent = "w" + state.pulse.wave;
        }
      }
    }
    function logDelta(deltas) {
      DELTA_HISTORY.push({ ts: (/* @__PURE__ */ new Date()).toISOString(), beat: beatCount, deltas });
      if (DELTA_HISTORY.length > MAX_HISTORY) DELTA_HISTORY.shift();
    }
    function beat() {
      let el = createHeartbeat();
      let promises = SOURCES.map(fetchSource);
      Promise.all(promises).then(function(results) {
        let state = {};
        SOURCES.forEach(function(src, i) {
          state[src.name] = results[i];
        });
        let deltas = detectDeltas(state);
        renderBeat(el, deltas);
        updateHUD(state);
        logDelta(deltas);
      }).catch(function() {
        el.innerHTML = "\u2665 " + beatCount + ' <span style="color:#f85149">err</span>';
      });
    }
    window._ironPeak = {
      beat,
      history: function() {
        return DELTA_HISTORY;
      },
      beatCount: function() {
        return beatCount;
      },
      lastState: function() {
        return lastState;
      },
      HEARTBEAT_MS
    };
    function __bootInner() {
      beat();
      setInterval(beat, HEARTBEAT_MS);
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
  register("iron-peak", api);
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", () => boot());
  else boot();
})();
