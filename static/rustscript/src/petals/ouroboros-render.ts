/**
 * ouroboros-render — ouroboros render · circle / mercator (RNA).
 * Protein: emitted/ouroboros-render.js
 */
// @ts-nocheck
import { register } from "../amalgam-bus";
import { STACK_LAW } from "../types/common";

let boot: () => void = () => {};
(function () {
let W = window;

  W.__GaiaOuroCreateRenderers = function(O){
    let DEG = O.DEG, LAYERS = O.LAYERS, OCTANTS = O.OCTANTS, CRON_RINGS = O.CRON_RINGS,
        SOLAR_BANDS = O.SOLAR_BANDS, FLEET_CLOUDS = O.FLEET_CLOUDS, JET_CORRIDORS = O.JET_CORRIDORS,
        state = O.state, clamp = O.clamp, wrapLon = O.wrapLon, projectMercator = O.projectMercator,
        unprojectMercator = O.unprojectMercator, latToMercNorm = O.latToMercNorm,
        projectOuroboros = O.projectOuroboros, greatCirclePoints = O.greatCirclePoints,
        solarAltitudeDeg = O.solarAltitudeDeg, bandForAltitude = O.bandForAltitude,
        computeStationWeather = O.computeStationWeather, encodeTriWord = O.encodeTriWord;
  // ── 13. Draw WMO Wind Barb Helper ────────────────────────────────────────
  function drawWindBarb(ctx, x, y, degFrom, kt, color) {
    ctx.save();
    ctx.translate(x, y);
    // Meteorological wind direction = direction FROM which wind blows
    ctx.rotate((degFrom - 90) * DEG);
    ctx.strokeStyle = color || '#93c5fd';
    ctx.fillStyle = color || '#93c5fd';
    ctx.lineWidth = 1.3;
    let len = 17;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(len, 0);
    ctx.stroke();

    let rem = Math.round(kt / 5) * 5;
    let pos = len;
    while (rem >= 50) {
      ctx.beginPath();
      ctx.moveTo(pos, 0);
      ctx.lineTo(pos - 4, -6);
      ctx.lineTo(pos - 4, 0);
      ctx.closePath();
      ctx.fill();
      pos -= 5;
      rem -= 50;
    }
    while (rem >= 10) {
      ctx.beginPath();
      ctx.moveTo(pos, 0);
      ctx.lineTo(pos + 2, -6);
      ctx.stroke();
      pos -= 3.5;
      rem -= 10;
    }
    if (rem >= 5) {
      ctx.beginPath();
      ctx.moveTo(pos, 0);
      ctx.lineTo(pos + 1, -3.5);
      ctx.stroke();
    }
    ctx.restore();
  }

  // ── 14. Render THE ETERNAL OUTER CRON OUROBOROS CROSS-SECTION ────────────
  function drawOuroborosCircle(ms, sm) {
    if (!O.getCircleCv()) return;
    let ctx = O.getCircleCv().getContext('2d');
    let Wc = O.getCircleCv().width, Hc = O.getCircleCv().height;
    let cx = Wc / 2, cy = Hc / 2;
    let asGlobe = state.mode !== 'ouroboros';
    let R = Math.min(Wc, Hc) * (asGlobe ? 0.498 : 0.475);
    let innerR = R * (asGlobe ? 0.92 : 0.81);
    let project = function (lat, lon) {
      if (asGlobe && W.__GaiaOuroBase && W.__GaiaOuroBase.projectGlobe) {
        return W.__GaiaOuroBase.projectGlobe(lat, lon, cx, cy, innerR);
      }
      return projectOuroboros(lat, lon, cx, cy, R);
    };

    ctx.clearRect(0, 0, Wc, Hc);

    // 0. NOAA NESDIS live Earth — backend to reality (GeoColor already has terminator + city lights)
    let liveEarth = W.GaiaNoaaReality && W.GaiaNoaaReality.paintGlobe(ctx, cx, cy, innerR);

    // 1. Night / Day Solar Illumination Sector inside the Flat Circle
    let sunTheta = (wrapLon(sm.sun.lon) + 180) * DEG - Math.PI / 2;
    if (liveEarth) { /* NOAA is the illumination */ } else {
    let dayGrad = ctx.createRadialGradient(
      cx + Math.cos(sunTheta) * innerR * 0.45,
      cy + Math.sin(sunTheta) * innerR * 0.45,
      6,
      cx, cy, innerR
    );
    dayGrad.addColorStop(0, 'rgba(250, 204, 21, 0.16)');
    dayGrad.addColorStop(0.55, 'rgba(56, 189, 248, 0.06)');
    dayGrad.addColorStop(1, 'rgba(3, 7, 18, 0.88)');
    ctx.fillStyle = dayGrad;
    ctx.beginPath();
    ctx.arc(cx, cy, innerR, 0, Math.PI * 2);
    ctx.fill();
    }

    // 2. Solar Visible Color Spectrum Dispersion Fan — ouroboros only (dedup Dual Totality).
    if (state.showSpectrum && !asGlobe) {
      let sunEdgeX = cx + Math.cos(sunTheta) * (R * 0.90);
      let sunEdgeY = cy + Math.sin(sunTheta) * (R * 0.90);
      SOLAR_BANDS.forEach(function (b, idx) {
        let spread = ((idx / (SOLAR_BANDS.length - 1)) - 0.5) * 0.52;
        let a1 = sunTheta + Math.PI + spread - 0.024;
        let a2 = sunTheta + Math.PI + spread + 0.024;
        ctx.beginPath();
        ctx.moveTo(sunEdgeX, sunEdgeY);
        ctx.arc(cx, cy, innerR * 0.96, a1, a2);
        ctx.closePath();
        ctx.fillStyle = b.hex + '1c';
        ctx.fill();
      });
    }

    // 3. Polar tissue + octants only in ouroboros cross-section. Dual Totality is the globe — 3D hoops live in nest-layers.
    if (!asGlobe) {
    LAYERS.forEach(function (layer) {
      let lr = R * layer.rFrac;
      ctx.beginPath();
      ctx.arc(cx, cy, lr, 0, Math.PI * 2);
      ctx.strokeStyle = layer.color + '33';
      ctx.lineWidth = 1;
      ctx.stroke();
    });
    OCTANTS.forEach(function (oct) {
      let th = (oct.deg + 180) * DEG - Math.PI / 2;
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(cx + Math.cos(th) * innerR, cy + Math.sin(th) * innerR);
      ctx.strokeStyle = 'rgba(148, 163, 184, 0.13)';
      ctx.lineWidth = 1;
      ctx.stroke();
    });
    }

    // 4. Continents: NOAA already is the globe. Polar land only when NOAA is dark and we are in ouroboros mode.
    if (state.earth && !liveEarth) {
      ctx.save();
      ctx.beginPath();
      ctx.arc(cx, cy, innerR, 0, Math.PI * 2);
      ctx.clip();

      let drawPolySet = function (polys, stroke, fill, lw) {
        ctx.strokeStyle = stroke;
        ctx.lineWidth = lw;
        if (fill) ctx.fillStyle = fill;
        polys.forEach(function (flat) {
          ctx.beginPath();
          let on = false;
          for (let i = 0; i < flat.length; i += 2) {
            let p = project(flat[i + 1] / 100, flat[i] / 100);
            if (!p) { on = false; continue; }
            if (!on) { ctx.moveTo(p.x, p.y); on = true; } else ctx.lineTo(p.x, p.y);
          }
          if (fill) ctx.fill();
          ctx.stroke();
        });
      };
      drawPolySet(state.earth.land, 'rgba(74, 222, 128, 0.36)', 'rgba(22, 101, 52, 0.18)', 0.9);
      if (state.earth.lakes) drawPolySet(state.earth.lakes, 'rgba(56, 189, 248, 0.45)', 'rgba(7, 16, 28, 0.75)', 0.7);
      ctx.restore();
    }
    if (W.GaiaTriLock) W.GaiaTriLock.paintGlobe(ctx, cx, cy, innerR);
    if (W.GaiaMercGlobe && W.GaiaMercGlobe.paintWorld) W.GaiaMercGlobe.paintWorld(ctx, cx, cy, R, sm, state);

    // Equator as polar r-circle only in ouroboros. Dual Totality equator is the NOAA disk itself.
    if (!asGlobe) {
    ctx.save();
    ctx.setLineDash([4, 4]);
    ctx.strokeStyle = 'rgba(250, 204, 21, 0.4)';
    ctx.lineWidth = 1;
    ctx.beginPath(); ctx.arc(cx, cy, innerR * 0.5, 0, Math.PI * 2); ctx.stroke();
    ctx.restore();
    }

    // 5. Synoptic Isobars & Jet-Stream Corridors inside Ouroboros
    if (state.showMeteo) {
      ctx.save();
      JET_CORRIDORS.forEach(function (pair) {
        let a = FLEET_CLOUDS.filter(function (c) { return c.id === pair[0]; })[0];
        let b = FLEET_CLOUDS.filter(function (c) { return c.id === pair[1]; })[0];
        if (!a || !b) return;
        let pts = greatCirclePoints(a, b, 24);
        ctx.beginPath();
        let on = false;
        pts.forEach(function (pt) {
          let p = project(pt.lat, pt.lon);
          if (!p) { on = false; return; }
          if (!on) { ctx.moveTo(p.x, p.y); on = true; } else ctx.lineTo(p.x, p.y);
        });
        ctx.strokeStyle = 'rgba(56, 189, 248, 0.38)';
        ctx.lineWidth = 1.4;
        ctx.stroke();

        // Moving packet / wind parcel along jet stream
        let pIdx = Math.floor(((state.animPhase * 8) % 1) * pts.length);
        let mPt = project(pts[pIdx].lat, pts[pIdx].lon);
        if (mPt) {
        ctx.fillStyle = '#fde047';
        ctx.beginPath();
        ctx.arc(mPt.x, mPt.y, 2.2, 0, Math.PI * 2);
        ctx.fill();
        }
      });
      ctx.restore();
    }

    // 6. Polar r ⟂ θ crosshairs only in ouroboros mode (they flatten the globe).
    let sel = FLEET_CLOUDS[state.selectedIdx];
    if (sel && !asGlobe) {
      let sp = projectOuroboros(sel.lat, sel.lon, cx, cy, R);
      ctx.save();
      ctx.setLineDash([3, 3]);
      ctx.strokeStyle = '#4ade80';
      ctx.lineWidth = 1.3;
      ctx.beginPath();
      ctx.arc(cx, cy, sp.r, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(cx + Math.cos(sp.theta) * (R * 0.98), cy + Math.sin(sp.theta) * (R * 0.98));
      ctx.stroke();
      ctx.restore();
    }

    // 7. Fleet Cloud Station Dots & Pressure Rings
    FLEET_CLOUDS.forEach(function (st, idx) {
      let p = project(st.lat, st.lon);
      if (!p) return;
      let wx = computeStationWeather(st, ms);
      let isSel = idx === state.selectedIdx;
      let alt = solarAltitudeDeg(st.lat, st.lon, sm.sun);
      let band = bandForAltitude(alt);

      if (state.showMeteo) {
        ctx.beginPath();
        ctx.arc(p.x, p.y, isSel ? 13 : 8, 0, Math.PI * 2);
        ctx.strokeStyle = wx.sys === 'H' ? 'rgba(96,165,250,0.45)' : wx.sys === 'L' ? 'rgba(248,113,113,0.55)' : 'rgba(148,163,184,0.25)';
        ctx.lineWidth = 1;
        ctx.stroke();
      }

      ctx.beginPath();
      ctx.arc(p.x, p.y, isSel ? 5.5 : 3.6, 0, Math.PI * 2);
      ctx.fillStyle = isSel ? '#4ade80' : band.hex;
      ctx.fill();
      ctx.strokeStyle = '#05070b';
      ctx.lineWidth = 1.2;
      ctx.stroke();

      if (isSel || st.id === 'northGate' || st.id === 'dublin' || st.id === 'picturedRocks') {
        ctx.font = (isSel ? 'bold 10px' : '9px') + ' ui-monospace, monospace';
        ctx.fillStyle = isSel ? '#ecfdf5' : '#cbd5e1';
        ctx.fillText(st.id === 'picturedRocks' ? 'chipmunk' : st.id, p.x + 7, p.y + 3);
      }
    });

    // 8. Eternal outer cron — ouroboros only. Dual Totality inflates the sphere; cron is extra.
    let secNow = ms / 1000;
    let rimR = R * 0.985;
    if (!asGlobe) {
    CRON_RINGS.forEach(function (cr, i) {
      let rr = innerR + 5 + i * ((R * 0.96 - innerR - 5) / CRON_RINGS.length);
      let phase = ((secNow % cr.periodSec) / cr.periodSec) * Math.PI * 2 - Math.PI / 2;
      ctx.beginPath();
      ctx.arc(cx, cy, rr, 0, Math.PI * 2);
      ctx.strokeStyle = cr.color + '2e';
      ctx.lineWidth = 1.5;
      ctx.stroke();

      // Active Cron Phase Arc + Bead
      ctx.beginPath();
      ctx.arc(cx, cy, rr, -Math.PI / 2, phase);
      ctx.strokeStyle = cr.color + 'aa';
      ctx.lineWidth = 1.8;
      ctx.stroke();

      ctx.beginPath();
      ctx.arc(cx + Math.cos(phase) * rr, cy + Math.sin(phase) * rr, 2.3, 0, Math.PI * 2);
      ctx.fillStyle = cr.color;
      ctx.fill();
    });

    ctx.beginPath();
    ctx.arc(cx, cy, rimR, 0, Math.PI * 2);
    ctx.strokeStyle = 'rgba(250, 204, 21, 0.72)';
    ctx.lineWidth = 2.2;
    ctx.stroke();

    for (let t = 0; t < 60; t++) {
      let a = (t / 60) * Math.PI * 2 - Math.PI / 2;
      let major = (t % 5 === 0);
      let r0 = rimR - (major ? 6 : 3);
      ctx.beginPath();
      ctx.moveTo(cx + Math.cos(a) * r0, cy + Math.sin(a) * r0);
      ctx.lineTo(cx + Math.cos(a) * rimR, cy + Math.sin(a) * rimR);
      ctx.strokeStyle = major ? 'rgba(250, 204, 21, 0.85)' : 'rgba(148, 163, 184, 0.35)';
      ctx.lineWidth = major ? 1.4 : 0.8;
      ctx.stroke();
    }

    // Ouroboros Head-Biting-Tail Emblem at 12 o'clock (-π/2 = 00:00 / 24:00 UTC)
    ctx.save();
    ctx.translate(cx, cy - rimR);
    ctx.fillStyle = '#090d13';
    ctx.beginPath();
    ctx.arc(0, 0, 8, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#facc15';
    ctx.lineWidth = 1.8;
    ctx.stroke();
    ctx.fillStyle = '#4ade80';
    ctx.beginPath();
    ctx.arc(2.5, -1.5, 1.7, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    let sx = cx + Math.cos(sunTheta) * (rimR - 10);
    let sy = cy + Math.sin(sunTheta) * (rimR - 10);
    ctx.beginPath();
    ctx.arc(sx, sy, 6, 0, Math.PI * 2);
    ctx.fillStyle = '#facc15';
    ctx.fill();
    ctx.strokeStyle = '#fef08a';
    ctx.lineWidth = 1.5;
    ctx.stroke();

    let moonTheta = (wrapLon(sm.moon.lon) + 180) * DEG - Math.PI / 2;
    let mx = cx + Math.cos(moonTheta) * (rimR - 12);
    let my = cy + Math.sin(moonTheta) * (rimR - 12);
    ctx.beginPath();
    ctx.arc(mx, my, 4.5, 0, Math.PI * 2);
    ctx.fillStyle = '#e2e8f0';
    ctx.fill();

    ctx.beginPath();
    ctx.arc(cx, cy, 4, 0, Math.PI * 2);
    ctx.fillStyle = '#38bdf8';
    ctx.fill();
    }

    let clkEl = D.getElementById('ob-cron-clock');
    if (clkEl) {
      let iso = new Date(ms).toISOString().slice(11, 19);
      clkEl.textContent = iso + ' UTC · R0..R6 locked · ☀ ' + sm.sun.lat.toFixed(1) + '°/' + sm.sun.lon.toFixed(1) + '°';
    }
  }

  // ── 15. Render TRUE CONFORMAL MERCATOR MAP PROJECTION + FLEET METEOROLOGY ─
  function drawMercatorMap(ms, sm) {
    if (!O.getMercCv()) return;
    let ctx = O.getMercCv().getContext('2d');
    let Wc = O.getMercCv().width, Hc = O.getMercCv().height;
    let cronBarH = 20;
    let rect = { x: 0, y: cronBarH, w: Wc, h: Hc - cronBarH * 2 };

    ctx.clearRect(0, 0, Wc, Hc);

    // Background Ocean
    let ocean = ctx.createLinearGradient(0, rect.y, 0, rect.y + rect.h);
    ocean.addColorStop(0, '#071222');
    ocean.addColorStop(0.5, '#09192e');
    ocean.addColorStop(1, '#071222');
    ctx.fillStyle = ocean;
    ctx.fillRect(rect.x, rect.y, rect.w, rect.h);

    ctx.save();
    ctx.beginPath();
    ctx.rect(rect.x, rect.y, rect.w, rect.h);
    ctx.clip();
    let liveMap = W.GaiaNoaaReality && W.GaiaNoaaReality.paintMerc(ctx, rect, projectMercator);
    if (W.GaiaProtistMesh) W.GaiaProtistMesh.paintMerc(ctx, rect, projectMercator);
    if (W.GaiaTriLock) W.GaiaTriLock.paintMerc(ctx, rect, projectMercator);

    // 1. Conformal Mercator Graticule (Meridians every 30°, Parallels at ±60°, ±45°, ±30°, ±15°, 0°)
    ctx.strokeStyle = 'rgba(148, 163, 184, 0.11)';
    ctx.lineWidth = 0.8;
    for (let lon = -180; lon <= 180; lon += 30) {
      let px = projectMercator(0, lon, rect).x;
      ctx.beginPath();
      ctx.moveTo(px, rect.y);
      ctx.lineTo(px, rect.y + rect.h);
      ctx.stroke();
    }
    [-75, -60, -45, -30, -15, 0, 15, 30, 45, 60, 75].forEach(function (lat) {
      let py = projectMercator(lat, 0, rect).y;
      ctx.beginPath();
      ctx.moveTo(rect.x, py);
      ctx.lineTo(rect.x + rect.w, py);
      ctx.strokeStyle = lat === 0 ? 'rgba(250, 204, 21, 0.30)' : 'rgba(148, 163, 184, 0.11)';
      ctx.stroke();
    });

    // 2. Real Continents, Islands, Great Lakes & Borders from /static/atlas-earth.json
    if (state.earth) {
      let drawMercPolys = function (polys, stroke, fill, lw) {
        ctx.strokeStyle = stroke;
        ctx.lineWidth = lw;
        if (fill) ctx.fillStyle = fill;
        // Draw across [-1, 0, +1] world wraps when panned/zoomed so Mercator wraps seamlessly like an Ouroboros cylinder!
        [-360, 0, 360].forEach(function (shiftLon) {
          polys.forEach(function (flat) {
            ctx.beginPath();
            let prevLon = null;
            for (let i = 0; i < flat.length; i += 2) {
              let lon = flat[i] / 100 + shiftLon;
              let lat = flat[i + 1] / 100;
              let dLon = (lon - state.mercCenterLon);
              let nx = 0.5 + (dLon / 360) * state.mercZoom;
              let ny = 0.5 + (latToMercNorm(lat) - state.mercCenterY) * state.mercZoom;
              let px = rect.x + nx * rect.w;
              let py = rect.y + ny * rect.h;
              if (i === 0 || (prevLon !== null && Math.abs(lon - prevLon) > 170)) ctx.moveTo(px, py);
              else ctx.lineTo(px, py);
              prevLon = lon;
            }
            ctx.closePath();
            if (fill) ctx.fill();
            ctx.stroke();
          });
        });
      };

      drawMercPolys(state.earth.land, liveMap ? 'rgba(134, 239, 172, 0.28)' : 'rgba(134, 239, 172, 0.95)', liveMap ? null : 'rgba(22, 101, 52, 0.92)', 1.2);
      if (state.earth.borders) drawMercPolys(state.earth.borders, 'rgba(148, 163, 184, 0.18)', null, 0.6);
      if (state.earth.states) drawMercPolys(state.earth.states, 'rgba(148, 163, 184, 0.16)', null, 0.5);
      if (state.earth.lakes) drawMercPolys(state.earth.lakes, 'rgba(56, 189, 248, 0.55)', liveMap ? null : '#071222', 0.8);
    }

    // 3. Astronomical Sinusoidal Day/Night Terminator Curve from gaiaSky(now)
    let tanDec = Math.tan(sm.sun.lat * DEG);
    if (Math.abs(tanDec) < 1e-4) tanDec = 1e-4;
    ctx.beginPath();
    for (let sx = 0; sx <= rect.w; sx += 4) {
      let u = unprojectMercator(rect.x + sx, rect.y + rect.h / 2, rect);
      let termLat = Math.atan(-Math.cos((u.lon - sm.sun.lon) * DEG) / tanDec) / DEG;
      let py = projectMercator(termLat, u.lon, rect).y;
      if (sx === 0) ctx.moveTo(rect.x + sx, py);
      else ctx.lineTo(rect.x + sx, py);
    }
    let nightAtNorth = (sm.sun.lat < 0);
    ctx.lineTo(rect.x + rect.w, nightAtNorth ? rect.y : rect.y + rect.h);
    ctx.lineTo(rect.x, nightAtNorth ? rect.y : rect.y + rect.h);
    ctx.closePath();
    ctx.fillStyle = 'rgba(2, 6, 14, 0.44)';
    ctx.fill();

    // Solar Spectrum Dispersion Halo around Subsolar Point on Mercator
    let sunMerc = projectMercator(sm.sun.lat, sm.sun.lon, rect);
    if (state.showSpectrum) {
      SOLAR_BANDS.forEach(function (b, idx) {
        ctx.beginPath();
        ctx.arc(sunMerc.x, sunMerc.y, 12 + idx * 3.2, 0, Math.PI * 2);
        ctx.strokeStyle = b.hex + '33';
        ctx.lineWidth = 2;
        ctx.stroke();
      });
    }
    ctx.beginPath();
    ctx.arc(sunMerc.x, sunMerc.y, 6, 0, Math.PI * 2);
    ctx.fillStyle = '#facc15';
    ctx.fill();

    // 4. SYNOPTIC METEOROLOGY FOR THE FLEET OF CLOUDS (Isobars + Jet Streams + Wind Barbs + H/L)
    if (state.showMeteo) {
      // Great-circle Jet-Stream corridors (split cleanly at wrap jumps)
      JET_CORRIDORS.forEach(function (pair) {
        let a = FLEET_CLOUDS.filter(function (c) { return c.id === pair[0]; })[0];
        let b = FLEET_CLOUDS.filter(function (c) { return c.id === pair[1]; })[0];
        if (!a || !b) return;
        let pts = greatCirclePoints(a, b, 36);
        ctx.beginPath();
        let prevX = null;
        pts.forEach(function (pt, idx) {
          let p = projectMercator(pt.lat, pt.lon, rect);
          if (idx === 0 || (prevX !== null && Math.abs(p.x - prevX) > rect.w * 0.45)) ctx.moveTo(p.x, p.y);
          else ctx.lineTo(p.x, p.y);
          prevX = p.x;
        });
        ctx.strokeStyle = 'rgba(56, 189, 248, 0.48)';
        ctx.lineWidth = 1.5;
        ctx.stroke();

        // Moving packet parcel along jet stream
        let pIdx = Math.floor(((state.animPhase * 8) % 1) * pts.length);
        let mp = projectMercator(pts[pIdx].lat, pts[pIdx].lon, rect);
        ctx.beginPath();
        ctx.arc(mp.x, mp.y, 2.4, 0, Math.PI * 2);
        ctx.fillStyle = '#fde047';
        ctx.fill();
      });

      // Synoptic Isobar Contours & H/L Centers around Fleet Weather Stations
      FLEET_CLOUDS.forEach(function (st) {
        let p = projectMercator(st.lat, st.lon, rect);
        let wx = computeStationWeather(st, ms);
        let isHigh = wx.hpa >= 1017;
        let isLow = wx.hpa <= 1006;
        if (isHigh || isLow) {
          [18, 32].forEach(function (rad, ri) {
            ctx.save();
            ctx.beginPath();
            ctx.ellipse(p.x, p.y, rad * 1.35, rad * 0.85, 0.18, 0, Math.PI * 2);
            ctx.strokeStyle = isHigh ? 'rgba(96, 165, 250, 0.28)' : 'rgba(248, 113, 113, 0.34)';
            ctx.setLineDash(ri === 1 ? [4, 3] : []);
            ctx.lineWidth = 1;
            ctx.stroke();
            ctx.restore();
          });
          ctx.font = 'bold 11px ui-monospace, monospace';
          ctx.fillStyle = isHigh ? '#60a5fa' : '#f87171';
          ctx.fillText(isHigh ? 'H' : 'L', p.x - 15, p.y - 8);
        }
        drawWindBarb(ctx, p.x, p.y, wx.deg, wx.kt, isLow ? '#fca5a5' : '#93c5fd');
      });
    }

    // 5. Orthogonal Crosshairs for Selected Dot (Meridian λ ⟂ Parallel φ)
    let sel = FLEET_CLOUDS[state.selectedIdx];
    if (sel) {
      let sp = projectMercator(sel.lat, sel.lon, rect);
      ctx.save();
      ctx.setLineDash([4, 4]);
      ctx.strokeStyle = '#4ade80';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(sp.x, rect.y);
      ctx.lineTo(sp.x, rect.y + rect.h);
      ctx.moveTo(rect.x, sp.y);
      ctx.lineTo(rect.x + rect.w, sp.y);
      ctx.stroke();
      ctx.restore();
    }

    // 5B. Reality, π-Body, grapheneGate & OSINT Investigation Geo-Beacons (Diamonds)
    if (state.showBeacons && state.beacons.length) {
      state.beacons.forEach(function (b) {
        let bp = projectMercator(b.lat, b.lon, rect);
        if (!bp.inside) return;
        let isAct = state.activeBeacon && state.activeBeacon.id === b.id;
        let col = b.kind === 'pi' ? '#38bdf8' : b.kind === 'science' ? '#4ade80' : '#f43f5e';
        let sz = isAct ? 7.5 : (state.mercZoom > 3 ? 5 : 3.2);
        ctx.save();
        ctx.translate(bp.x, bp.y);
        ctx.rotate(Math.PI / 4);
        ctx.fillStyle = isAct ? '#fde047' : col;
        ctx.fillRect(-sz / 2, -sz / 2, sz, sz);
        ctx.strokeStyle = '#05070b';
        ctx.lineWidth = 1;
        ctx.strokeRect(-sz / 2, -sz / 2, sz, sz);
        ctx.restore();

        if (isAct || state.mercZoom >= 4.5) {
          ctx.font = (isAct ? 'bold 10px' : '8.5px') + ' ui-monospace, monospace';
          ctx.fillStyle = isAct ? '#fde047' : col;
          ctx.fillText(b.label.split(' · ')[0], bp.x + 6, bp.y - 4);
        }
      });
    }

    // 6. Fleet Cloud Station Dots & Labels on Mercator
    FLEET_CLOUDS.forEach(function (st, idx) {
      let p = projectMercator(st.lat, st.lon, rect);
      let isSel = idx === state.selectedIdx;
      let alt = solarAltitudeDeg(st.lat, st.lon, sm.sun);
      let band = bandForAltitude(alt);
      let wx = computeStationWeather(st, ms);

      ctx.beginPath();
      ctx.arc(p.x, p.y, isSel ? 6 : 4, 0, Math.PI * 2);
      ctx.fillStyle = isSel ? '#4ade80' : band.hex;
      ctx.fill();
      ctx.strokeStyle = '#05070b';
      ctx.lineWidth = 1.3;
      ctx.stroke();

      ctx.font = (isSel ? 'bold 10px' : '9px') + ' ui-monospace, monospace';
      ctx.fillStyle = isSel ? '#ecfdf5' : '#cbd5e1';
      let shortName = st.id === 'picturedRocks' ? 'chipmunk' : st.id;
      ctx.fillText(shortName + (state.showMeteo ? (' ' + Math.round(wx.hpa)) : ''), p.x + 7, p.y + 3);
    });

    // 6B. OUTER celestial (sun/moon/planets) + INNER public GIS pins — GIS/GPS is the HUD
    (state.skyBodies || []).forEach(function (b) {
      let p = projectMercator(b.lat, b.lon, rect);
      if (!p.inside) return;
      ctx.beginPath();
      ctx.arc(p.x, p.y, b.kind === 'star' ? 7 : 4.2, 0, Math.PI * 2);
      ctx.fillStyle = b.col || '#fde047';
      ctx.fill();
      ctx.font = 'bold 8px ui-monospace, monospace';
      ctx.fillStyle = b.col || '#fde047';
      ctx.fillText(b.id, p.x + 6, p.y - 4);
    });
    (state.gisPins || []).forEach(function (g) {
      let p = projectMercator(g.lat, g.lon, rect);
      ctx.beginPath();
      ctx.arc(p.x, p.y, g.id === 'SURFACE' ? 8 : 7, 0, Math.PI * 2);
      ctx.strokeStyle = g.col || '#4ade80';
      ctx.lineWidth = 2;
      ctx.stroke();
      ctx.font = 'bold 8px ui-monospace, monospace';
      ctx.fillStyle = g.col || '#4ade80';
      ctx.fillText((g.id || '') + ' ' + g.lat.toFixed(2) + ',' + g.lon.toFixed(2), p.x + 8, p.y + 3);
    });

    if (W.GaiaMercGlobe && W.GaiaMercGlobe.paint) {
      try { W.GaiaMercGlobe.paint(ctx, rect, sm, state); } catch (e0) {}
    }

    ctx.restore();

    // 7. Top & Bottom Unrolled Eternal Cron Ouroboros Ruler (🐍 Head meets Tail at ±180°!)
    ctx.fillStyle = '#05080f';
    ctx.fillRect(0, 0, Wc, cronBarH);
    ctx.fillRect(0, Hc - cronBarH, Wc, cronBarH);
    ctx.strokeStyle = 'rgba(250, 204, 21, 0.45)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(0, cronBarH); ctx.lineTo(Wc, cronBarH);
    ctx.moveTo(0, Hc - cronBarH); ctx.lineTo(Wc, Hc - cronBarH);
    ctx.stroke();

    ctx.font = '9px ui-monospace, monospace';
    ctx.fillStyle = '#fde68a';
    ctx.fillText('🐍 -180° TAIL', 6, 13);
    ctx.fillText('HEAD +180° 🐍', Wc - 86, 13);

    for (let mLon = -150; mLon <= 150; mLon += 30) {
      let mx = projectMercator(0, mLon, rect).x;
      if (mx > 78 && mx < Wc - 92) {
        ctx.fillStyle = '#9ca3af';
        let lbl = (mLon >= 0 ? '+' : '') + mLon + '°';
        ctx.fillText(lbl, mx - 12, 13);
      }
    }
    ctx.fillStyle = '#93c5fd';
    ctx.fillText('UNROLLED OUROBOROS CYLINDER · CONFORMAL MERCATOR (±83.5°) · ISOBARS IN hPa · WMO WIND BARBS IN KNOTS', 8, Hc - 6);
  }

    return { drawOuroborosCircle: drawOuroborosCircle, drawMercatorMap: drawMercatorMap };
  };

  boot = function () {};

})();
const api = {
  v: 2,
  rna: true,
  boot: () => boot(),
  stack: STACK_LAW,
};
register("ouroboros-render", api);
if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", () => boot());
else boot();
export { api as ouroborosRender };
