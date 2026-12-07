/* MEITOU protein · emitted from RNA petals/null-shadow.ts · do not hand-edit */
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

  // src/petals/null-shadow.ts
  var boot = () => {
  };
  (function() {
    let PI = Math.PI, TWO_PI = PI * 2;
    function getMoonPhase() {
      let synodic = 29.53058770576;
      let d = /* @__PURE__ */ new Date();
      let y = d.getUTCFullYear(), m = d.getUTCMonth() + 1, day = d.getUTCDate();
      let h = d.getUTCHours() + d.getUTCMinutes() / 60;
      if (m <= 2) {
        y--;
        m += 12;
      }
      let A = Math.floor(y / 100);
      let B = 2 - A + Math.floor(A / 4);
      let JD = Math.floor(365.25 * (y + 4716)) + Math.floor(30.6001 * (m + 1)) + day + h / 24 + B - 1524.5;
      let daysSinceNew = JD - 245155026e-2;
      let frac = (daysSinceNew % synodic + synodic) % synodic / synodic;
      let illum = (1 - Math.cos(frac * TWO_PI)) / 2;
      let waxing = frac < 0.5;
      return { fraction: frac, illumination: illum, waxing };
    }
    function phaseToShadow(phase) {
      let angle = phase.waxing ? -45 + phase.fraction * 90 : 45 - (phase.fraction - 0.5) * 90;
      let length = 2 + 6 * (1 - phase.illumination);
      let opacity = 0.08 + 0.32 * (1 - phase.illumination);
      let rad = angle * PI / 180;
      let x = Math.round(Math.sin(rad) * length);
      let y = Math.round(Math.cos(rad) * length);
      return {
        angle,
        length: Math.round(length),
        opacity: opacity.toFixed(2),
        x,
        y,
        css: x + "px " + y + "px " + Math.round(length * 1.5) + "px rgba(0,0,0," + opacity.toFixed(2) + ")",
        phase
      };
    }
    function applyShadows(shadow) {
      let selectors = [
        ".door",
        ".pane",
        ".fold",
        '[class*="pane-"]',
        "#peek-back",
        '[style*="border-radius:12px"]',
        '[style*="border-radius:8px"]'
      ];
      for (let s = 0; s < selectors.length; s++) {
        try {
          let els = document.querySelectorAll(selectors[s]);
          for (let i = 0; i < els.length; i++) {
            els[i].style.boxShadow = shadow.css;
          }
        } catch (e) {
        }
      }
      let headings = document.querySelectorAll("h1, h2, h3");
      let textShadow = shadow.x * 0.5 + "px " + shadow.y * 0.5 + "px " + shadow.length + "px rgba(0,0,0," + shadow.opacity * 0.5 + ")";
      for (let h = 0; h < headings.length; h++) {
        headings[h].style.textShadow = textShadow;
      }
    }
    function createShadowIndicator(shadow) {
      let el = document.createElement("div");
      el.id = "null-shadow-indicator";
      el.style.cssText = "position:fixed;bottom:12px;left:12px;z-index:9998;font-family:SF Mono,monospace;font-size:9px;color:#484f58;opacity:0.6;pointer-events:none";
      let emoji = shadow.phase.fraction < 0.125 ? "\u{1F311}" : shadow.phase.fraction < 0.25 ? "\u{1F312}" : shadow.phase.fraction < 0.375 ? "\u{1F313}" : shadow.phase.fraction < 0.5 ? "\u{1F314}" : shadow.phase.fraction < 0.625 ? "\u{1F315}" : shadow.phase.fraction < 0.75 ? "\u{1F316}" : shadow.phase.fraction < 0.875 ? "\u{1F317}" : "\u{1F318}";
      let dir = shadow.phase.waxing ? "\u2190 waxing" : "waning \u2192";
      el.innerHTML = emoji + " " + Math.round(shadow.phase.illumination * 100) + '%<br><span style="color:#6e7681">' + dir + '</span><br><span style="color:#484f58">shadow ' + shadow.x + "," + shadow.y + "</span>";
      document.body.appendChild(el);
    }
    function updateStaleNumbers() {
      fetch("/api/pulse.json").then(function(r) {
        return r.ok ? r.json() : null;
      }).then(function(p) {
        if (!p) return;
        let gasEls = document.querySelectorAll('#gas, [id="gas"]');
        for (let i = 0; i < gasEls.length; i++) {
          if (p.gas_ratio) gasEls[i].textContent = p.gas_ratio;
        }
      }).catch(function() {
      });
      fetch("/data/klein-handshake.json").then(function(r) {
        return r.ok ? r.json() : null;
      }).then(function(hs) {
        if (!hs || !hs.counts) return;
        let total = hs.total_feeds || 0;
        let sg = document.getElementById("stuck-game");
        if (sg) sg.textContent = (hs.counts.CONSTANCE || 0) + " constance, " + (hs.counts.COST || 0) + " cost, " + (hs.counts.LIVE || 0) + " live";
      }).catch(function() {
      });
    }
    window._nullShadow = {
      getMoonPhase,
      phaseToShadow,
      refresh: function() {
        let phase = getMoonPhase();
        let shadow = phaseToShadow(phase);
        applyShadows(shadow);
        return shadow;
      }
    };
    function __bootInner() {
      let phase = getMoonPhase();
      let shadow = phaseToShadow(phase);
      applyShadows(shadow);
      createShadowIndicator(shadow);
      updateStaleNumbers();
      setInterval(function() {
        let p = getMoonPhase();
        let s = phaseToShadow(p);
        applyShadows(s);
      }, 6e5);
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
  register("null-shadow", api);
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", () => boot());
  else boot();
})();
