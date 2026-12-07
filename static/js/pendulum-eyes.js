/* MEITOU protein · emitted from RNA petals/pendulum-eyes.ts · do not hand-edit */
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

  // src/petals/pendulum-eyes.ts
  var boot = () => {
  };
  (function() {
    let PI = Math.PI;
    let TWIST = 45 / PI;
    let PERIOD = PI;
    let VIOLET = "#d2a8ff";
    function createPendulumLine() {
      let el = document.getElementById("pendulum-line");
      if (el) return el;
      el = document.createElement("div");
      el.id = "pendulum-line";
      el.style.cssText = "position:fixed;top:50%;left:0;right:0;height:1px;z-index:9997;pointer-events:none;opacity:0.3;background:linear-gradient(90deg,transparent 5%," + VIOLET + " 50%,transparent 95%)";
      let lLabel = document.createElement("span");
      lLabel.style.cssText = "position:absolute;left:8px;top:-8px;font:7px SF Mono,monospace;color:" + VIOLET;
      lLabel.textContent = "L\u2192";
      el.appendChild(lLabel);
      let rLabel = document.createElement("span");
      rLabel.style.cssText = "position:absolute;right:8px;top:-8px;font:7px SF Mono,monospace;color:" + VIOLET;
      rLabel.textContent = "\u2190R";
      el.appendChild(rLabel);
      let fold = document.createElement("span");
      fold.id = "pendulum-fold";
      fold.style.cssText = "position:absolute;left:50%;top:-4px;transform:translateX(-50%);width:8px;height:8px;border-radius:50%;border:1px solid " + VIOLET + ";background:transparent;transition:all 0.3s";
      el.appendChild(fold);
      let dots = document.createElement("div");
      dots.id = "pendulum-dots";
      dots.style.cssText = "position:absolute;left:0;right:0;top:-3px;height:6px;pointer-events:none";
      el.appendChild(dots);
      document.body.appendChild(el);
      return el;
    }
    function collectVioletElements() {
      let all = document.querySelectorAll('circle, [fill="' + VIOLET + '"], [stroke="' + VIOLET + '"]');
      let violets = [];
      for (let i = 0; i < all.length; i++) {
        let el = all[i];
        let fill = el.getAttribute("fill") || "";
        let stroke = el.getAttribute("stroke") || "";
        if (fill.indexOf("d2a8") !== -1 || stroke.indexOf("d2a8") !== -1) {
          violets.push(el);
        }
      }
      return violets;
    }
    function animate(t) {
      let tSec = t * 1e-3;
      let dotsContainer = document.getElementById("pendulum-dots");
      let foldEl = document.getElementById("pendulum-fold");
      if (!dotsContainer) {
        requestAnimationFrame(animate);
        return;
      }
      let phase = Math.sin(tSec / PERIOD * PI);
      let centerPct = 50 + phase * 35;
      let violets = collectVioletElements();
      while (dotsContainer.firstChild) dotsContainer.removeChild(dotsContainer.firstChild);
      for (let i = 0; i < violets.length; i++) {
        let v = violets[i];
        let cx = parseFloat(v.getAttribute("cx")) || 0;
        let cy = parseFloat(v.getAttribute("cy")) || 0;
        let r = parseFloat(v.getAttribute("r")) || 2;
        let svg = v.closest("svg");
        let svgW = svg ? svg.getBoundingClientRect().width : window.innerWidth;
        let normalizedX = cx / (svgW * 0.5) * 100;
        let dotPhase = Math.sin(tSec / PERIOD * PI + i * 0.5);
        let dotPct = 50 + normalizedX * 0.3 + dotPhase * 10;
        dotPct = Math.max(5, Math.min(95, dotPct));
        let speed = Math.abs(Math.cos(tSec / PERIOD * PI + i * 0.5));
        let dotSize = 2 + speed * 4;
        let dot = document.createElement("span");
        dot.style.cssText = "position:absolute;left:" + dotPct.toFixed(1) + "%;top:50%;transform:translate(-50%,-50%);width:" + dotSize.toFixed(1) + "px;height:" + dotSize.toFixed(1) + "px;border-radius:50%;background:" + VIOLET + ";opacity:" + (0.3 + speed * 0.4).toFixed(2);
        dotsContainer.appendChild(dot);
      }
      if (foldEl) {
        let crossIntensity = 1 - Math.abs(phase);
        foldEl.style.background = crossIntensity > 0.8 ? VIOLET : "transparent";
        foldEl.style.opacity = (0.3 + crossIntensity * 0.7).toFixed(2);
        foldEl.style.width = 6 + crossIntensity * 6 + "px";
        foldEl.style.height = 6 + crossIntensity * 6 + "px";
      }
      requestAnimationFrame(animate);
    }
    function __bootInner() {
      createPendulumLine();
      requestAnimationFrame(animate);
    }
    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", function() {
        setTimeout(boot, 3e3);
      });
    } else {
      setTimeout(boot, 3e3);
    }
    window._pendulumEyes = {
      collectVioletElements,
      TWIST,
      PERIOD
    };
    boot = __bootInner;
  })();
  var api = {
    v: 2,
    rna: true,
    boot: () => boot(),
    stack: STACK_LAW
  };
  register("pendulum-eyes", api);
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", () => boot());
  else boot();
})();
