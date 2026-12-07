/* MEITOU protein · emitted from RNA petals/mobius-viewport.ts · do not hand-edit */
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

  // src/petals/mobius-viewport.ts
  var boot = () => {
  };
  (function() {
    "use strict";
    const PI = Math.PI;
    const VP = {
      W: window.innerWidth,
      H: window.innerHeight,
      cx: window.innerWidth / 2,
      cy: window.innerHeight / 2,
      R: 0,
      // membrane radius — π-derived
      nullR: 0,
      // null ring radius — where content exhales to void
      aspect: 1,
      // aspect ratio
      diagonal: 0,
      piPressure: 0
      // π-ratio pressure — how much to push content
    };
    function recalc() {
      VP.W = window.innerWidth;
      VP.H = window.innerHeight;
      VP.cx = VP.W / 2;
      VP.cy = VP.H / 2;
      VP.aspect = VP.W / VP.H;
      VP.diagonal = Math.sqrt(VP.W * VP.W + VP.H * VP.H);
      VP.R = Math.min(VP.W, VP.H) / 2;
      VP.nullR = VP.R * PI / 2;
      VP.piPressure = Math.abs(VP.aspect - PI) / PI;
    }
    recalc();
    const CORNERS = {
      tl: { id: "polaris", name: "Polaris", note: "North \u2014 up/left", symbol: "\u2605" },
      tr: { id: "sun", name: "Sol", note: "East \u2014 sunrise", symbol: "\u2609" },
      br: { id: "galaxy", name: "Milky Way Core", note: "South \u2014 galactic", symbol: "\u2726" },
      bl: { id: "moon", name: "Luna", note: "West \u2014 tidal", symbol: "\u263D" }
    };
    function cornerCoords() {
      const m = VP.R * 0.08;
      return {
        tl: { x: m, y: m },
        tr: { x: VP.W - m, y: m },
        br: { x: VP.W - m, y: VP.H - m },
        bl: { x: m, y: VP.H - m }
      };
    }
    function nullZone() {
      const area_rect = VP.W * VP.H;
      const area_circle = PI * VP.R * VP.R;
      const null_area = area_rect - area_circle;
      const null_fraction = null_area / area_rect;
      return {
        area: null_area,
        fraction: null_fraction,
        // how much of the viewport is null
        ringWidth: VP.diagonal / 2 - VP.R
        // distance from circle edge to corner
      };
    }
    function piDensity(x, y) {
      const dx = x - VP.cx;
      const dy = y - VP.cy;
      const r = Math.sqrt(dx * dx + dy * dy);
      if (r >= VP.nullR) return 0;
      const t = r / VP.nullR;
      const density = Math.cos(t * PI / 2);
      return density * density;
    }
    function piPlace(importance) {
      const r = Math.acos(Math.sqrt(Math.max(0, Math.min(1, importance)))) * VP.nullR / (PI / 2);
      return {
        radius: r,
        maxRadius: VP.nullR,
        density: piDensity(VP.cx + r, VP.cy)
      };
    }
    function mobiusWrap(x, y) {
      let wx = x, wy = y;
      let flipped = false;
      if (wx < 0) {
        wx = -wx;
        wy = VP.H - wy;
        flipped = !flipped;
      }
      if (wx > VP.W) {
        wx = 2 * VP.W - wx;
        wy = VP.H - wy;
        flipped = !flipped;
      }
      if (wy < 0) {
        wy = -wy;
        wx = VP.W - wx;
        flipped = !flipped;
      }
      if (wy > VP.H) {
        wy = 2 * VP.H - wy;
        wx = VP.W - wx;
        flipped = !flipped;
      }
      return { x: wx, y: wy, flipped };
    }
    function patchMG() {
      const svg = document.querySelector("#chipmunk-overlay svg");
      if (svg) {
        svg.setAttribute("preserveAspectRatio", "xMidYMid meet");
        svg.style.width = "100vw";
        svg.style.height = "100vh";
      }
    }
    function buildNullExhaust() {
      const existing = document.getElementById("mobius-null-exhaust");
      if (existing) existing.remove();
      const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
      svg.id = "mobius-null-exhaust";
      svg.setAttribute("viewBox", `0 0 ${VP.W} ${VP.H}`);
      svg.style.cssText = "position:fixed;top:0;left:0;width:100vw;height:100vh;z-index:9999;pointer-events:none;mix-blend-mode:multiply;";
      const defs = document.createElementNS("http://www.w3.org/2000/svg", "defs");
      const grad = document.createElementNS("http://www.w3.org/2000/svg", "radialGradient");
      grad.id = "null-exhaust-gradient";
      grad.setAttribute("cx", "50%");
      grad.setAttribute("cy", "50%");
      const rPct = (VP.nullR / (VP.diagonal / 2) * 100).toFixed(1);
      grad.setAttribute("r", "70.7%");
      const stop1 = document.createElementNS("http://www.w3.org/2000/svg", "stop");
      stop1.setAttribute("offset", `${(VP.R / (VP.diagonal / 2) * 100).toFixed(1)}%`);
      stop1.setAttribute("stop-color", "#000");
      stop1.setAttribute("stop-opacity", "0");
      const stop2 = document.createElementNS("http://www.w3.org/2000/svg", "stop");
      stop2.setAttribute("offset", "100%");
      stop2.setAttribute("stop-color", "#000");
      stop2.setAttribute("stop-opacity", "0.85");
      grad.appendChild(stop1);
      grad.appendChild(stop2);
      defs.appendChild(grad);
      svg.appendChild(defs);
      const rect = document.createElementNS("http://www.w3.org/2000/svg", "rect");
      rect.setAttribute("x", "0");
      rect.setAttribute("y", "0");
      rect.setAttribute("width", VP.W);
      rect.setAttribute("height", VP.H);
      rect.setAttribute("fill", "url(#null-exhaust-gradient)");
      svg.appendChild(rect);
      const cc = cornerCoords();
      for (const [pos, anchor] of Object.entries(CORNERS)) {
        const coord = cc[pos];
        const txt = document.createElementNS("http://www.w3.org/2000/svg", "text");
        txt.setAttribute("x", coord.x);
        txt.setAttribute("y", coord.y);
        txt.setAttribute("text-anchor", "middle");
        txt.setAttribute("dominant-baseline", "middle");
        txt.setAttribute("fill", "rgba(255,255,255,0.15)");
        txt.setAttribute("font-size", `${Math.max(12, VP.R * 0.06)}px`);
        txt.setAttribute("font-family", "monospace");
        txt.textContent = anchor.symbol;
        const label = document.createElementNS("http://www.w3.org/2000/svg", "text");
        label.setAttribute("x", coord.x);
        label.setAttribute("y", coord.y + (pos.startsWith("t") ? 16 : -12));
        label.setAttribute("text-anchor", "middle");
        label.setAttribute("dominant-baseline", "middle");
        label.setAttribute("fill", "rgba(255,255,255,0.08)");
        label.setAttribute("font-size", `${Math.max(8, VP.R * 0.025)}px`);
        label.setAttribute("font-family", "monospace");
        label.textContent = anchor.name;
        svg.appendChild(txt);
        svg.appendChild(label);
      }
      const nullMark = document.createElementNS("http://www.w3.org/2000/svg", "circle");
      nullMark.setAttribute("cx", VP.cx);
      nullMark.setAttribute("cy", VP.cy);
      nullMark.setAttribute("r", "2");
      nullMark.setAttribute("fill", "none");
      nullMark.setAttribute("stroke", "rgba(255,255,255,0.06)");
      nullMark.setAttribute("stroke-width", "0.5");
      svg.appendChild(nullMark);
      const nullRing = document.createElementNS("http://www.w3.org/2000/svg", "circle");
      nullRing.setAttribute("cx", VP.cx);
      nullRing.setAttribute("cy", VP.cy);
      nullRing.setAttribute("r", VP.R);
      nullRing.setAttribute("fill", "none");
      nullRing.setAttribute("stroke", "rgba(255,255,255,0.04)");
      nullRing.setAttribute("stroke-width", "0.5");
      nullRing.setAttribute("stroke-dasharray", `${PI * 2} ${PI}`);
      svg.appendChild(nullRing);
      document.body.appendChild(svg);
    }
    let resizeTimer;
    window.addEventListener("resize", function() {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(function() {
        recalc();
        patchMG();
        buildNullExhaust();
        document.body.setAttribute("data-vp-aspect", VP.aspect.toFixed(3));
        document.body.setAttribute("data-vp-pi-pressure", VP.piPressure.toFixed(3));
        document.body.setAttribute("data-vp-null-fraction", nullZone().fraction.toFixed(3));
      }, 100);
    });
    function init() {
      recalc();
      document.body.setAttribute("data-vp-aspect", VP.aspect.toFixed(3));
      document.body.setAttribute("data-vp-pi-pressure", VP.piPressure.toFixed(3));
      document.body.setAttribute("data-vp-null-fraction", nullZone().fraction.toFixed(3));
      buildNullExhaust();
      setTimeout(patchMG, 500);
      setTimeout(patchMG, 2e3);
    }
    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", init);
    } else {
      init();
    }
    window.MobiusViewport = {
      VP,
      CORNERS,
      recalc,
      cornerCoords,
      nullZone,
      piDensity,
      piPlace,
      mobiusWrap,
      patchMG
    };
    boot = function() {
      init();
    };
  })();
  var api = {
    v: 2,
    rna: true,
    boot: () => boot(),
    stack: STACK_LAW
  };
  register("mobius-viewport", api);
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", () => boot());
  else boot();
})();
