/* MEITOU protein · emitted from RNA petals/null-kaleidoscope.ts · do not hand-edit */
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

  // src/petals/null-kaleidoscope.ts
  var boot = () => {
  };
  (function() {
    let PI = Math.PI, TAU = PI * 2;
    let PLANES = [
      { name: "real", color: "rgba(63,185,80,0.12)", stroke: "#3fb950", omega: PI / 31, tilt: 0 },
      { name: "imaginary", color: "rgba(210,168,255,0.10)", stroke: "#d2a8ff", omega: -PI / 23, tilt: 90 },
      { name: "mechanical", color: "rgba(139,155,168,0.08)", stroke: "#8b9ba8", omega: PI / 37, tilt: 45 },
      { name: "unreal", color: "rgba(240,136,62,0.08)", stroke: "#f0883e", omega: -PI / 41, tilt: 135 }
    ];
    let NULL_COLORS = ["#3fb950", "#d2a8ff", "#8b9ba8"];
    let nullPhase = 0;
    let dragState = null;
    function getCenter() {
      let svg = document.querySelector('#membrane-svg, svg[id*="membrane"], .membrane-svg');
      if (!svg) return null;
      let rect = svg.getBoundingClientRect();
      return {
        svg,
        cx: rect.width / 2,
        cy: rect.height / 2,
        w: rect.width,
        h: rect.height,
        el: svg
      };
    }
    function createOrbitRings(c) {
      let g = document.createElementNS("http://www.w3.org/2000/svg", "g");
      g.id = "null-orbits";
      g.setAttribute("pointer-events", "none");
      let baseR = Math.min(c.w, c.h) * 0.28;
      PLANES.forEach(function(plane, i) {
        let ring = document.createElementNS("http://www.w3.org/2000/svg", "ellipse");
        ring.id = "orbit-" + plane.name;
        ring.setAttribute("cx", c.cx);
        ring.setAttribute("cy", c.cy);
        ring.setAttribute("rx", baseR + i * 18);
        ring.setAttribute("ry", (baseR + i * 18) * 0.35);
        ring.setAttribute("fill", "none");
        ring.setAttribute("stroke", plane.stroke);
        ring.setAttribute("stroke-width", "0.6");
        ring.setAttribute("stroke-opacity", "0.25");
        ring.setAttribute("stroke-dasharray", "4,6");
        ring.dataset.omega = plane.omega;
        ring.dataset.tilt = plane.tilt;
        g.appendChild(ring);
        let dot = document.createElementNS("http://www.w3.org/2000/svg", "circle");
        dot.id = "orbit-dot-" + plane.name;
        dot.setAttribute("r", "2.5");
        dot.setAttribute("fill", plane.stroke);
        dot.setAttribute("opacity", "0.5");
        g.appendChild(dot);
      });
      for (let n = 0; n < 3; n++) {
        let nullDot = document.createElementNS("http://www.w3.org/2000/svg", "circle");
        nullDot.id = "pi-null-" + n;
        nullDot.setAttribute("r", "3");
        nullDot.setAttribute("fill", "none");
        nullDot.setAttribute("stroke", NULL_COLORS[n]);
        nullDot.setAttribute("stroke-width", "1");
        nullDot.setAttribute("stroke-opacity", "0.4");
        nullDot.setAttribute("stroke-dasharray", "2,2");
        g.appendChild(nullDot);
      }
      c.svg.appendChild(g);
      return g;
    }
    function createKaleidoscope(c) {
      let defs = c.svg.querySelector("defs") || c.svg.insertBefore(
        document.createElementNS("http://www.w3.org/2000/svg", "defs"),
        c.svg.firstChild
      );
      let filter = document.createElementNS("http://www.w3.org/2000/svg", "filter");
      filter.id = "kaleidoscope";
      filter.setAttribute("x", "-50%");
      filter.setAttribute("y", "-50%");
      filter.setAttribute("width", "200%");
      filter.setAttribute("height", "200%");
      let blur = document.createElementNS("http://www.w3.org/2000/svg", "feGaussianBlur");
      blur.setAttribute("in", "SourceGraphic");
      blur.setAttribute("stdDeviation", "1.5");
      blur.setAttribute("result", "blur");
      filter.appendChild(blur);
      let colorMatrix = document.createElementNS("http://www.w3.org/2000/svg", "feColorMatrix");
      colorMatrix.setAttribute("in", "blur");
      colorMatrix.setAttribute("type", "hueRotate");
      colorMatrix.setAttribute("values", "0");
      colorMatrix.id = "kaleid-hue";
      filter.appendChild(colorMatrix);
      defs.appendChild(filter);
      let kRing = document.createElementNS("http://www.w3.org/2000/svg", "circle");
      kRing.id = "kaleid-ring";
      kRing.setAttribute("cx", c.cx);
      kRing.setAttribute("cy", c.cy);
      kRing.setAttribute("r", "24");
      kRing.setAttribute("fill", "none");
      kRing.setAttribute("stroke", "url(#kaleid-grad)");
      kRing.setAttribute("stroke-width", "6");
      kRing.setAttribute("stroke-opacity", "0.15");
      kRing.setAttribute("filter", "url(#kaleidoscope)");
      kRing.setAttribute("pointer-events", "none");
      let grad = document.createElementNS("http://www.w3.org/2000/svg", "linearGradient");
      grad.id = "kaleid-grad";
      let stops = [
        { offset: "0%", color: "#3fb950" },
        { offset: "25%", color: "#d2a8ff" },
        { offset: "50%", color: "#8b9ba8" },
        { offset: "75%", color: "#f0883e" },
        { offset: "100%", color: "#3fb950" }
      ];
      stops.forEach(function(s) {
        let stop = document.createElementNS("http://www.w3.org/2000/svg", "stop");
        stop.setAttribute("offset", s.offset);
        stop.setAttribute("stop-color", s.color);
        grad.appendChild(stop);
      });
      defs.appendChild(grad);
      c.svg.appendChild(kRing);
    }
    function animate(c, t) {
      let tSec = t * 1e-3;
      let baseR = Math.min(c.w, c.h) * 0.28;
      PLANES.forEach(function(plane, i) {
        let ring = document.getElementById("orbit-" + plane.name);
        let dot = document.getElementById("orbit-dot-" + plane.name);
        if (!ring) return;
        let angle = tSec * plane.omega;
        let r = baseR + i * 18;
        let ry = r * 0.35;
        let tilt = plane.tilt + tSec * 2;
        ring.setAttribute(
          "transform",
          "rotate(" + tilt.toFixed(1) + " " + c.cx + " " + c.cy + ")"
        );
        if (dot) {
          let dx = c.cx + r * Math.cos(angle);
          let dy = c.cy + ry * Math.sin(angle);
          let rad = tilt * PI / 180;
          let rx2 = c.cx + (dx - c.cx) * Math.cos(rad) - (dy - c.cy) * Math.sin(rad);
          let ry2 = c.cy + (dx - c.cx) * Math.sin(rad) + (dy - c.cy) * Math.cos(rad);
          dot.setAttribute("cx", rx2.toFixed(1));
          dot.setAttribute("cy", ry2.toFixed(1));
          dot.setAttribute("opacity", (0.3 + 0.3 * Math.sin(angle)).toFixed(2));
        }
      });
      let nullR = 16;
      for (let n = 0; n < 3; n++) {
        let nAngle = n * (TAU / 3) + tSec * 0.14159265;
        let nx = c.cx + nullR * Math.cos(nAngle);
        let ny = c.cy + nullR * Math.sin(nAngle);
        let nEl = document.getElementById("pi-null-" + n);
        if (nEl) {
          nEl.setAttribute("cx", nx.toFixed(1));
          nEl.setAttribute("cy", ny.toFixed(1));
          nEl.setAttribute("r", (2.5 + Math.sin(tSec * PI + n * 2) * 1).toFixed(1));
        }
      }
      let hue = document.getElementById("kaleid-hue");
      if (hue) hue.setAttribute("values", (tSec * 15 % 360).toFixed(0));
      let kRing = document.getElementById("kaleid-ring");
      if (kRing) {
        kRing.setAttribute(
          "stroke-opacity",
          (0.1 + 0.08 * Math.sin(tSec * PI / 3.14159)).toFixed(3)
        );
      }
      requestAnimationFrame(function(t2) {
        animate(c, t2);
      });
    }
    function setupClicks(c) {
      c.svg.addEventListener("click", function(e) {
        let rect = c.svg.getBoundingClientRect();
        let x = e.clientX - rect.left;
        let y = e.clientY - rect.top;
        let dx = x - c.cx, dy = y - c.cy;
        let dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 30) {
          c.svg.classList.toggle("null-pinned");
          let indicator = document.getElementById("null-pin-indicator");
          if (!indicator) {
            indicator = document.createElement("div");
            indicator.id = "null-pin-indicator";
            indicator.style.cssText = "position:fixed;top:50%;left:50%;transform:translate(-50%,-50%);font:10px monospace;color:#6e7681;pointer-events:none;z-index:9999;opacity:0.7";
            document.body.appendChild(indicator);
          }
          indicator.textContent = c.svg.classList.contains("null-pinned") ? "\u2295 pinned \u2014 drag to orbit" : "";
          return;
        }
        let target = e.target;
        if (target.tagName === "circle" || target.tagName === "text" || target.dataset.primal) {
          let id = target.id || target.textContent || "unknown";
          showTrace(c, x, y, id);
        }
      });
      c.svg.addEventListener("mousemove", function(e) {
        if (!c.svg.classList.contains("null-pinned")) return;
        let rect = c.svg.getBoundingClientRect();
        let mx = (e.clientX - rect.left - c.cx) / c.cx;
        let my = (e.clientY - rect.top - c.cy) / c.cy;
        let orbits = document.getElementById("null-orbits");
        if (orbits) {
          orbits.setAttribute(
            "transform",
            "rotate(" + (mx * 30).toFixed(1) + " " + c.cx + " " + c.cy + ") skewX(" + (my * 10).toFixed(1) + ")"
          );
        }
      });
    }
    function showTrace(c, x, y, id) {
      let existing = document.getElementById("trace-line");
      if (existing) existing.remove();
      let g = document.createElementNS("http://www.w3.org/2000/svg", "g");
      g.id = "trace-line";
      let line = document.createElementNS("http://www.w3.org/2000/svg", "line");
      line.setAttribute("x1", x);
      line.setAttribute("y1", y);
      line.setAttribute("x2", c.cx);
      line.setAttribute("y2", c.cy);
      line.setAttribute("stroke", "#d2a8ff");
      line.setAttribute("stroke-width", "0.8");
      line.setAttribute("stroke-opacity", "0.4");
      line.setAttribute("stroke-dasharray", "3,4");
      g.appendChild(line);
      let label = document.createElementNS("http://www.w3.org/2000/svg", "text");
      label.setAttribute("x", (x + c.cx) / 2);
      label.setAttribute("y", (y + c.cy) / 2 - 6);
      label.setAttribute("fill", "#8b949e");
      label.setAttribute("font-size", "8");
      label.setAttribute("text-anchor", "middle");
      label.textContent = "\u2192 " + id.substring(0, 20);
      g.appendChild(label);
      c.svg.appendChild(g);
      setTimeout(function() {
        if (g.parentNode) g.remove();
      }, 4e3);
    }
    function __bootInner() {
      let c = getCenter();
      if (!c) {
        setTimeout(boot, 1e3);
        return;
      }
      createOrbitRings(c);
      createKaleidoscope(c);
      setupClicks(c);
      requestAnimationFrame(function(t) {
        animate(c, t);
      });
    }
    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", function() {
        setTimeout(boot, 500);
      });
    } else {
      setTimeout(boot, 500);
    }
    window._nullKaleidoscope = {
      PLANES,
      getCenter
    };
    boot = __bootInner;
  })();
  var api = {
    v: 2,
    rna: true,
    boot: () => boot(),
    stack: STACK_LAW
  };
  register("null-kaleidoscope", api);
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", () => boot());
  else boot();
})();
