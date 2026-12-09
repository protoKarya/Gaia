/* MEITOU protein · emitted from RNA petals/day-angles-eye.ts · do not hand-edit */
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

  // src/petals/day-angles-eye.ts
  var boot = () => {
  };
  (function() {
    if (window.FootPrintDayAnglesBoot) return;
    window.FootPrintDayAnglesBoot = 1;
    let DEG = Math.PI / 180;
    let RAD = 180 / Math.PI;
    let CH = "footprint-origin-v1";
    let RAY_KM = 0.45;
    let HOURS = { left: -6, center: 0, right: 6 };
    let LABEL = {
      left: "dawn \xB7 sun AM",
      center: "noon \xB7 sun zenith",
      right: "dusk \xB7 sun PM"
    };
    function eye() {
      let e = (new URLSearchParams(location.search).get("eye") || "center").toLowerCase();
      return e === "left" || e === "right" ? e : "center";
    }
    function jd(dt) {
      let y0 = dt.getUTCFullYear(), m0 = dt.getUTCMonth() + 1;
      let day = dt.getUTCDate() + (dt.getUTCHours() + dt.getUTCMinutes() / 60 + dt.getUTCSeconds() / 3600) / 24;
      let y = y0, m = m0;
      if (m <= 2) {
        y -= 1;
        m += 12;
      }
      let A = Math.floor(y / 100);
      let B = 2 - A + Math.floor(A / 4);
      return Math.floor(365.25 * (y + 4716)) + Math.floor(30.6001 * (m + 1)) + day + B - 1524.5;
    }
    function sunAltAz(lat, lon, dt) {
      let J = jd(dt);
      let T = (J - 2451545) / 36525;
      let L0 = (280.46646 + 36000.76983 * T + 3032e-7 * T * T) % 360;
      let M = (357.52911 + 35999.05029 * T - 1537e-7 * T * T) % 360;
      let Mr = M * DEG;
      let C = (1.914602 - 4817e-6 * T) * Math.sin(Mr) + (0.019993 - 101e-6 * T) * Math.sin(2 * Mr) + 289e-6 * Math.sin(3 * Mr);
      let trueLong = L0 + C;
      let omega = 125.04 - 1934.136 * T;
      let lam = trueLong - 569e-5 - 478e-5 * Math.sin(omega * DEG);
      let eps0 = 23 + (26 + (21.448 - T * (46.815 + T * (59e-5 - T * 1813e-6))) / 60) / 60;
      let eps = eps0 + 256e-5 * Math.cos(omega * DEG);
      let alpha = Math.atan2(Math.cos(eps * DEG) * Math.sin(lam * DEG), Math.cos(lam * DEG)) * RAD;
      let delta = Math.asin(Math.sin(eps * DEG) * Math.sin(lam * DEG)) * RAD;
      let t = (J - 2451545) / 36525;
      let gmst = (280.46061837 + 360.98564736629 * (J - 2451545) + 387933e-9 * t * t) % 360;
      let lst = (gmst + lon) % 360;
      let ha = (lst - alpha + 540) % 360 - 180;
      let latr = lat * DEG, dec = delta * DEG, har = ha * DEG;
      let sinAlt = Math.sin(latr) * Math.sin(dec) + Math.cos(latr) * Math.cos(dec) * Math.cos(har);
      let alt = Math.asin(Math.max(-1, Math.min(1, sinAlt))) * RAD;
      let cosAz = (Math.sin(dec) - Math.sin(latr) * sinAlt) / (Math.cos(latr) * Math.cos(alt * DEG) + 1e-12);
      let az = Math.acos(Math.max(-1, Math.min(1, cosAz))) * RAD;
      if (Math.sin(har) > 0) az = 360 - az;
      return { alt, az: (az % 360 + 360) % 360 };
    }
    function moonAltAz(lat, lon, dt) {
      let J = jd(dt);
      let T = (J - 2451545) / 36525;
      let Lp = (218.3164477 + 481267.88123421 * T) % 360;
      let D = (297.8501921 + 445267.1114034 * T) % 360;
      let M = (357.5291092 + 35999.0502909 * T) % 360;
      let Mp = (134.9633964 + 477198.8675055 * T) % 360;
      let F = (93.272095 + 483202.0175233 * T) % 360;
      let lonM = Lp + 6.289 * Math.sin(Mp * DEG) + 1.274 * Math.sin((2 * D - Mp) * DEG) + 0.658 * Math.sin(2 * D * DEG);
      let latM = 5.128 * Math.sin(F * DEG) + 0.28 * Math.sin((Mp + F) * DEG);
      let eps = 23.439291 - 0.0130042 * T;
      let alpha = Math.atan2(Math.sin(lonM * DEG) * Math.cos(eps * DEG) - Math.tan(latM * DEG) * Math.sin(eps * DEG), Math.cos(lonM * DEG)) * RAD;
      let delta = Math.asin(Math.sin(latM * DEG) * Math.cos(eps * DEG) + Math.cos(latM * DEG) * Math.sin(eps * DEG) * Math.sin(lonM * DEG)) * RAD;
      let t = (J - 2451545) / 36525;
      let gmst = (280.46061837 + 360.98564736629 * (J - 2451545) + 387933e-9 * t * t) % 360;
      let lst = (gmst + lon) % 360;
      let ha = (lst - alpha + 540) % 360 - 180;
      let latr = lat * DEG, dec = delta * DEG, har = ha * DEG;
      let sinAlt = Math.sin(latr) * Math.sin(dec) + Math.cos(latr) * Math.cos(dec) * Math.cos(har);
      let alt = Math.asin(Math.max(-1, Math.min(1, sinAlt))) * RAD;
      let cosAz = (Math.sin(dec) - Math.sin(latr) * sinAlt) / (Math.cos(latr) * Math.cos(alt * DEG) + 1e-12);
      let az = Math.acos(Math.max(-1, Math.min(1, cosAz))) * RAD;
      if (Math.sin(har) > 0) az = 360 - az;
      return { alt, az: (az % 360 + 360) % 360 };
    }
    function dest(lat, lon, bearing, distKm) {
      let R = 6371.0088, d = distKm / R, br = bearing * DEG, p1 = lat * DEG, l1 = lon * DEG;
      let p2 = Math.asin(Math.sin(p1) * Math.cos(d) + Math.cos(p1) * Math.sin(d) * Math.cos(br));
      let l2 = l1 + Math.atan2(Math.sin(br) * Math.sin(d) * Math.cos(p1), Math.cos(d) - Math.sin(p1) * Math.sin(p2));
      return { lat: p2 * RAD, lon: (l2 * RAD + 540) % 360 - 180 };
    }
    function eyeDate(e) {
      let d = /* @__PURE__ */ new Date();
      d.setHours(12, 0, 0, 0);
      d.setHours(d.getHours() + (HOURS[e] || 0));
      return d;
    }
    function __bootInner(map2) {
      if (!map2 || !window.L) return;
      let e = eye();
      let layer = L.layerGroup().addTo(map2);
      let bc = typeof BroadcastChannel !== "undefined" ? new BroadcastChannel(CH) : null;
      let applying = false;
      function paint() {
        let c = map2.getCenter();
        let lat = c.lat, lon = c.lng;
        let dt = eyeDate(e);
        let sun = sunAltAz(lat, lon, dt);
        let moon = moonAltAz(lat, lon, dt);
        layer.clearLayers();
        let sEnd = dest(lat, lon, sun.az, RAY_KM);
        let mEnd = dest(lat, lon, moon.az, RAY_KM * 0.75);
        L.circleMarker([lat, lon], { radius: 5, color: "#facc15", fillColor: "#fde68a", fillOpacity: 0.95, weight: 2 }).bindTooltip("ORIGIN \xB7 " + e + " \xB7 " + LABEL[e]).addTo(layer);
        L.polyline([[lat, lon], [sEnd.lat, sEnd.lon]], { color: "#f97316", weight: 3, opacity: 0.92 }).bindTooltip("\u2600 sun az " + sun.az.toFixed(0) + "\xB0 alt " + sun.alt.toFixed(0) + "\xB0 \xB7 " + dt.toLocaleTimeString()).addTo(layer);
        L.polyline([[lat, lon], [mEnd.lat, mEnd.lon]], { color: "#93c5fd", weight: 2, opacity: 0.75, dashArray: "6 4" }).bindTooltip("\u263E moon az " + moon.az.toFixed(0) + "\xB0 alt " + moon.alt.toFixed(0) + "\xB0").addTo(layer);
        let pill = document.getElementById("status-cas");
        if (pill) {
          pill.textContent = "DAY " + e + ": \u2600" + sun.az.toFixed(0) + "\xB0/" + sun.alt.toFixed(0) + "\xB0 \u263E" + moon.az.toFixed(0) + "\xB0";
          pill.title = LABEL[e] + " \xB7 same ORIGIN \xB7 different day angle";
        }
        if (bc && !applying) bc.postMessage({ type: "origin", eye: e, lat, lon, zoom: map2.getZoom(), at: Date.now() });
      }
      map2.on("moveend", paint);
      map2.on("zoomend", paint);
      paint();
      if (bc) {
        bc.onmessage = function(ev) {
          let m = ev.data;
          if (!m || m.type !== "origin" || m.eye === e) return;
          if (typeof m.lat !== "number" || typeof m.lon !== "number") return;
          let cur = map2.getCenter();
          if (Math.abs(cur.lat - m.lat) < 1e-7 && Math.abs(cur.lng - m.lon) < 1e-7) return;
          applying = true;
          map2.setView([m.lat, m.lon], typeof m.zoom === "number" ? m.zoom : map2.getZoom(), { animate: false });
          applying = false;
          paint();
        };
      }
      window.FootPrintDayAngles = { eye: e, label: LABEL[e], hours: HOURS[e], paint };
    }
    function waitMap() {
      if (window.__FP_MAP__) {
        boot(window.__FP_MAP__);
        return;
      }
      window.addEventListener("fp-map-ready", function(ev) {
        boot(ev.detail || window.__FP_MAP__);
      }, { once: true });
      let n = 0;
      let iv = setInterval(function() {
        n++;
        if (window.__FP_MAP__) {
          clearInterval(iv);
          boot(window.__FP_MAP__);
        }
        if (n > 100) clearInterval(iv);
      }, 200);
    }
    boot = __bootInner;
  })();
  var api = {
    v: 2,
    rna: true,
    boot: () => boot(),
    stack: STACK_LAW
  };
  register("day-angles-eye", api);
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", () => boot());
  else boot();
})();
