/* MEITOU protein · emitted from RNA petals/ouroboros-earth-sky-zoom.ts · do not hand-edit */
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

  // src/petals/ouroboros-earth-sky-zoom.ts
  var boot = () => {
  };
  (function() {
    let W = window;
    "use strict";
    if (W.GaiaEarthSky && W.GaiaEarthSky.v >= 1) return;
    let PLANETS = [
      { id: "Mercury", au: 0.39, col: "#c4b5fd", rate: 4.15, size: 3 },
      { id: "Venus", au: 0.72, col: "#fde68a", rate: 1.62, size: 4 },
      { id: "Earth", au: 1, col: "#38bdf8", rate: 1, size: 5, home: true },
      { id: "Mars", au: 1.52, col: "#fb7185", rate: 0.53, size: 4 },
      { id: "Jupiter", au: 5.2, col: "#fdba74", rate: 0.084, size: 8 },
      { id: "Saturn", au: 9.58, col: "#fcd34d", rate: 0.034, size: 7 },
      { id: "Uranus", au: 19.2, col: "#67e8f9", rate: 0.012, size: 5 },
      { id: "Neptune", au: 30.1, col: "#60a5fa", rate: 6e-3, size: 5 }
    ];
    let STARS = [
      { id: "Polaris", ra: 37.95, dec: 89.26, col: "#e2e8f0" },
      { id: "Vega", ra: 279.23, dec: 38.78, col: "#a5f3fc" },
      { id: "Sirius", ra: 101.28, dec: -16.71, col: "#f8fafc" },
      { id: "Betelgeuse", ra: 88.79, dec: 7.41, col: "#fdba74" },
      { id: "Rigel", ra: 78.63, dec: -8.2, col: "#bfdbfe" },
      { id: "Altair", ra: 297.7, dec: 8.87, col: "#f1f5f9" },
      { id: "Deneb", ra: 310.36, dec: 45.28, col: "#e0f2fe" },
      { id: "Antares", ra: 247.35, dec: -26.43, col: "#fca5a5" }
    ];
    let st = { realm: "earth", focus: "Earth", zoomLod: 1 };
    function B() {
      return W.__GaiaOuroBase;
    }
    function S() {
      return B() && B().state || W.__GaiaOuroState;
    }
    function dayPhase() {
      return Date.now() / 864e5 % 1;
    }
    function planetLon(p) {
      return (p.rate * dayPhase() * 360 + p.au * 40) % 360 - 180;
    }
    function refreshSkyBodies() {
      let state = S();
      if (!state) return;
      let bodies = [];
      let sm = B() && B().getSunMoon ? B().getSunMoon(B().nowMs()) : null;
      if (sm && sm.sun) bodies.push({ id: "\u2609 Sun", kind: "star", lat: sm.sun.lat, lon: sm.sun.lon, col: "#facc15" });
      if (sm && sm.moon) bodies.push({ id: "\u263D Moon", kind: "planet", lat: sm.moon.lat, lon: sm.moon.lon, col: "#e2e8f0" });
      PLANETS.forEach(function(p) {
        if (p.home) return;
        let lon = planetLon(p);
        bodies.push({ id: p.id, kind: "planet", lat: Math.sin(p.au) * 3.2, lon, col: p.col, au: p.au });
      });
      STARS.forEach(function(s) {
        bodies.push({ id: s.id, kind: "star", lat: s.dec, lon: (s.ra + 180) % 360 - 180, col: s.col });
      });
      state.skyBodies = bodies;
    }
    function lodLevel(z) {
      if (z < 1.4) return 0;
      if (z < 3) return 1;
      if (z < 6) return 2;
      if (z < 12) return 3;
      if (z < 24) return 4;
      return 5;
    }
    function paintLod(ctx, rect, projectMercator, state) {
      let z = state.mercZoom || 1;
      let lod = lodLevel(z);
      st.zoomLod = lod;
      let step = lod >= 5 ? 1 : lod >= 4 ? 2 : lod >= 3 ? 5 : lod >= 2 ? 10 : 30;
      if (lod >= 2) {
        ctx.strokeStyle = "rgba(148,163,184," + (0.08 + lod * 0.03) + ")";
        ctx.lineWidth = 0.6;
        let west = state.mercCenterLon - 180 / z;
        let east = state.mercCenterLon + 180 / z;
        for (let lon = Math.floor(west / step) * step; lon <= east; lon += step) {
          let px = projectMercator(0, lon, rect).x;
          ctx.beginPath();
          ctx.moveTo(px, rect.y);
          ctx.lineTo(px, rect.y + rect.h);
          ctx.stroke();
        }
      }
      let N = W.GaiaNull && W.GaiaNull.get && W.GaiaNull.get();
      let nlat = N ? N.lat : 42.6890292, nlon = N ? N.lon : -84.5431238;
      let np = projectMercator(nlat, nlon, rect);
      ctx.beginPath();
      ctx.arc(np.x, np.y, lod >= 4 ? 10 : 7, 0, Math.PI * 2);
      ctx.strokeStyle = "#fde047";
      ctx.lineWidth = 2;
      ctx.stroke();
      if (lod >= 3) {
        ctx.fillStyle = "#fde047";
        ctx.font = "bold 9px ui-monospace,monospace";
        ctx.fillText("NULL", np.x + 10, np.y - 6);
        ctx.fillStyle = "#94a3b8";
        ctx.font = "8px ui-monospace,monospace";
        ctx.fillText(nlat.toFixed(4) + " \xB7 " + nlon.toFixed(4), np.x + 10, np.y + 6);
      }
      if (lod >= 4) {
        let chips = [
          { lab: "Southgate", dlat: 2e-3, dlon: 1e-3 },
          { lab: "Homestead", dlat: -4e-3, dlon: 3e-3 },
          { lab: "eastGate", dlat: 0.043, dlon: -0.012 },
          { lab: "MSU", dlat: 0.042, dlon: 0.06 }
        ];
        chips.forEach(function(c) {
          let p = projectMercator(nlat + c.dlat, nlon + c.dlon, rect);
          ctx.fillStyle = "rgba(56,189,248,0.9)";
          ctx.beginPath();
          ctx.arc(p.x, p.y, 3, 0, Math.PI * 2);
          ctx.fill();
          ctx.font = "8px ui-monospace,monospace";
          ctx.fillText(c.lab, p.x + 5, p.y - 3);
        });
      }
      ctx.fillStyle = "rgba(15,23,42,0.75)";
      ctx.fillRect(rect.x + 6, rect.y + 6, 168, 16);
      ctx.fillStyle = "#86efac";
      ctx.font = "9px ui-monospace,monospace";
      let names = ["SOLAR/WORLD", "CONTINENT", "REGION", "METRO", "NEIGHBOR", "STREET"];
      ctx.fillText("LOD " + lod + " \xB7 " + names[lod] + " \xB7 z" + z.toFixed(1), rect.x + 10, rect.y + 17);
    }
    function paintOrrery(ctx, Wcv, Hcv) {
      let cx = Wcv / 2, cy = Hcv / 2;
      let R = Math.min(Wcv, Hcv) * 0.42;
      ctx.fillStyle = "rgba(2,6,14,0.55)";
      ctx.beginPath();
      ctx.arc(cx, cy, R * 1.05, 0, Math.PI * 2);
      ctx.fill();
      STARS.forEach(function(s, i) {
        let a = s.ra / 360 * Math.PI * 2;
        let rr = R * (0.82 + i % 3 * 0.05);
        let x = cx + Math.cos(a) * rr, y = cy + Math.sin(a) * rr * 0.72;
        ctx.fillStyle = s.col;
        ctx.beginPath();
        ctx.arc(x, y, 1.6, 0, Math.PI * 2);
        ctx.fill();
        if (st.realm === "stars" || st.focus === s.id) {
          ctx.font = "8px ui-monospace,monospace";
          ctx.fillText(s.id, x + 4, y - 2);
        }
      });
      ctx.fillStyle = "#facc15";
      ctx.shadowColor = "#facc15";
      ctx.shadowBlur = 18;
      ctx.beginPath();
      ctx.arc(cx, cy, 10, 0, Math.PI * 2);
      ctx.fill();
      ctx.shadowBlur = 0;
      PLANETS.forEach(function(p) {
        let orbit = R * (0.16 + Math.log(p.au + 1) / Math.log(32) * 0.78);
        ctx.strokeStyle = "rgba(148,163,184,0.22)";
        ctx.beginPath();
        ctx.arc(cx, cy, orbit, 0, Math.PI * 2);
        ctx.stroke();
        let ang = planetLon(p) * Math.PI / 180;
        let x = cx + Math.cos(ang) * orbit, y = cy + Math.sin(ang) * orbit;
        ctx.fillStyle = p.col;
        ctx.beginPath();
        ctx.arc(x, y, p.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.font = (st.focus === p.id ? "bold " : "") + "9px ui-monospace,monospace";
        ctx.fillStyle = st.focus === p.id ? "#fde047" : p.col;
        ctx.fillText(p.id, x + p.size + 3, y + 3);
      });
      ctx.fillStyle = "#94a3b8";
      ctx.font = "10px ui-monospace,monospace";
      ctx.textAlign = "center";
      ctx.fillText("SOLAR SYSTEM \xB7 click a world \xB7 shared NULL on Earth", cx, cy + R + 18);
      ctx.textAlign = "start";
    }
    function goEarthNull() {
      let state = S();
      if (!state) return;
      st.realm = "earth";
      st.focus = "Earth";
      let N = W.GaiaNull && W.GaiaNull.get && W.GaiaNull.get();
      state.mercCenterLon = N ? N.lon : -84.5431238;
      if (B() && B().latToMercNorm) state.mercCenterY = B().latToMercNorm(N ? N.lat : 42.6890292);
      state.mercZoom = Math.max(state.mercZoom, 6);
      state.mode = state.mode === "ouroboros" ? "dual" : state.mode;
      if (W.GaiaNull) W.GaiaNull.lockAll();
      if (W.GaiaOuroborosHUD && W.GaiaOuroborosHUD.kick) W.GaiaOuroborosHUD.kick();
    }
    function goBody(id) {
      refreshSkyBodies();
      let state = S();
      if (!state) return;
      if (id === "Earth" || id === "NULL") return goEarthNull();
      let star = STARS.filter(function(s) {
        return s.id === id;
      })[0];
      let planet = PLANETS.filter(function(p) {
        return p.id === id;
      })[0];
      st.focus = id;
      if (star) {
        st.realm = "stars";
        state.skyBodies = state.skyBodies || [];
        state.mercCenterLon = (star.ra + 180) % 360 - 180;
        if (B() && B().latToMercNorm) state.mercCenterY = B().latToMercNorm(star.dec);
        state.mercZoom = 3.2;
        state.mode = "mercator";
      } else if (planet) {
        st.realm = "solar";
        state.mercCenterLon = planetLon(planet);
        if (B() && B().latToMercNorm) state.mercCenterY = B().latToMercNorm(Math.sin(planet.au) * 3.2);
        state.mercZoom = 2.4;
        state.mode = "dual";
      }
      if (W.GaiaOuroborosHUD && W.GaiaOuroborosHUD.kick) W.GaiaOuroborosHUD.kick();
    }
    function installUi() {
      let bar = document.querySelector("#hud-ouroboros .ob-controls");
      if (!bar || document.getElementById("ob-sky-nav")) return;
      let wrap = document.createElement("span");
      wrap.id = "ob-sky-nav";
      wrap.style.cssText = "display:inline-flex;gap:4px;flex-wrap:wrap;align-items:center";
      wrap.innerHTML = '<button type="button" class="ob-btn active" data-sky="earth" title="Earth \xB7 Google-like zoom to NULL">\u{1F30D} Earth</button><button type="button" class="ob-btn" data-sky="solar" title="Solar system orrery \xB7 planets">\u{1FA90} Solar</button><button type="button" class="ob-btn" data-sky="stars" title="Bright stars">\u2728 Stars</button><select id="ob-body-sel" class="ob-beacon-sel" title="Go to planet or star" aria-label="Go to body"><option value="Earth">\u2192 Earth NULL</option>' + PLANETS.map(function(p) {
        return '<option value="' + p.id + '">' + p.id + "</option>";
      }).join("") + STARS.map(function(s) {
        return '<option value="' + s.id + '">\u2605 ' + s.id + "</option>";
      }).join("") + "</select>";
      bar.appendChild(wrap);
      wrap.addEventListener("click", function(ev) {
        let b = ev.target.closest("[data-sky]");
        if (!b) return;
        wrap.querySelectorAll("[data-sky]").forEach(function(x) {
          x.classList.toggle("active", x === b);
        });
        let k = b.getAttribute("data-sky");
        if (k === "earth") goEarthNull();
        else if (k === "solar") {
          st.realm = "solar";
          goBody("Mars");
        } else if (k === "stars") {
          st.realm = "stars";
          goBody("Polaris");
        }
      });
      let sel = document.getElementById("ob-body-sel");
      if (sel) sel.addEventListener("change", function() {
        goBody(sel.value);
      });
    }
    function patchWheelZoom() {
      let merc = document.getElementById("ob-merc-cv");
      let state = S();
      if (!merc || !state || merc.dataset.skyZoom === "1") return;
      merc.dataset.skyZoom = "1";
      merc.addEventListener("wheel", function(e) {
        e.preventDefault();
        let base = B();
        if (!base) return;
        let r = merc.getBoundingClientRect();
        let u = (e.clientX - r.left) / Math.max(1, r.width);
        let v = (e.clientY - r.top) / Math.max(1, r.height);
        let pad = { x: 0, y: 22, w: merc.width, h: merc.height - 44 };
        let before = base.unprojectMercator(pad.x + u * pad.w, pad.y + v * pad.h, pad);
        let factor = e.deltaY < 0 ? 1.22 : 1 / 1.22;
        state.mercZoom = base.clamp(state.mercZoom * factor, 0.55, 48);
        let afterCenterY = state.mercCenterY;
        let afterLon = state.mercCenterLon;
        state.mercCenterLon = base.wrapLon(before.lon - (u - 0.5) * (360 / state.mercZoom));
        let targetY = base.latToMercNorm(before.lat);
        state.mercCenterY = base.clamp(targetY - (v - 0.5) / state.mercZoom, 0.08, 0.92);
        if (state.mercZoom < 1.05) st.realm = "solar";
        else if (st.realm === "solar" && state.mercZoom > 1.6) st.realm = "earth";
        void afterCenterY;
        void afterLon;
      }, { passive: false, capture: true });
    }
    function hookPaint() {
      let prev = W.GaiaMercGlobe && W.GaiaMercGlobe.paint;
      W.GaiaMercGlobe = W.GaiaMercGlobe || {};
      W.GaiaMercGlobe.paint = function(ctx, rect, sm, state) {
        if (typeof prev === "function") try {
          prev(ctx, rect, sm, state);
        } catch (_) {
        }
        try {
          paintLod(ctx, rect, B().projectMercator, state);
        } catch (_) {
        }
      };
      let tick = function() {
        if (st.realm !== "solar" && st.realm !== "stars") return;
        let cv = document.getElementById("ob-circle-cv");
        if (!cv) return;
        let ctx = cv.getContext("2d");
        if (!ctx) return;
        try {
          paintOrrery(ctx, cv.width, cv.height);
        } catch (_) {
        }
      };
      setInterval(tick, 80);
    }
    function __bootInner() {
      refreshSkyBodies();
      installUi();
      patchWheelZoom();
      hookPaint();
      setInterval(function() {
        refreshSkyBodies();
        installUi();
        patchWheelZoom();
      }, 2e3);
    }
    W.GaiaEarthSky = {
      goBody,
      goEarthNull,
      refreshSkyBodies,
      PLANETS,
      STARS,
      st,
      lodLevel,
      v: 1
    };
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", function() {
      setTimeout(boot, 50);
    });
    else setTimeout(boot, 50);
    boot = __bootInner;
  })();
  var api = {
    v: 2,
    rna: true,
    boot: () => boot(),
    stack: STACK_LAW
  };
  register("ouroboros-earth-sky-zoom", api);
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", () => setTimeout(() => boot(), 50));
  else setTimeout(() => boot(), 50);
})();
