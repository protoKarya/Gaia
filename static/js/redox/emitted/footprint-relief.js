/* MEITOU protein · emitted from RNA petals/footprint-relief.ts · do not hand-edit */
"use strict";
(() => {
  // shim:amalgam-shim
  function register(id, api2) {
    const w2 = window;
    if (!w2.GaiaAmalgam || !w2.GaiaAmalgam.register) {
      console.warn("[emit] GaiaAmalgam missing for", id);
      return { ok: false, err: "no-bus" };
    }
    api2.rna = true;
    api2.emit = true;
    return w2.GaiaAmalgam.register(id, api2);
  }

  // src/petals/footprint-relief.ts
  (function() {
    if (window.GaiaFootprintRelief) return;
    var TAU = Math.PI * 2;
    var R_FRAC = window.GaiaPiBody && window.GaiaPiBody.EARTH_R_FRAC || 0.42;
    var LAYER_Z = {
      roads: 0.15,
      bus: 0.2,
      mail: 0.25,
      libraries: 0.35,
      schools: 0.45,
      hospitals: 0.55,
      trails: 0.65,
      parks: 0.75,
      anchor: 0.95,
      city: 0.4
    };
    var ZODIAC = [
      { name: "Aries", bright: false },
      { name: "Taurus", bright: false },
      { name: "Gemini", bright: false },
      { name: "Cancer", bright: false },
      { name: "Leo", bright: false },
      { name: "Virgo", bright: false },
      { name: "Libra", bright: true },
      { name: "Scorpio", bright: false },
      { name: "Sagittarius", bright: true },
      { name: "Capricorn", bright: false },
      { name: "Aquarius", bright: false },
      { name: "Pisces", bright: false }
    ];
    var FIGURES = {
      Libra: [
        [-0.55, 0.15],
        [0.55, 0.15],
        [0, 0.55],
        [-0.55, 0.15],
        [-0.7, -0.55],
        [0.55, 0.15],
        [0.7, -0.55]
      ],
      Sagittarius: [
        [-0.2, 0.55],
        [0.15, 0.35],
        [0.45, 0.15],
        [0.2, -0.1],
        [-0.15, -0.05],
        [-0.35, 0.25],
        [-0.2, 0.55],
        [0.15, 0.35],
        [0.55, 0.45],
        [0.75, 0.2],
        [0.45, 0.15],
        [0.2, -0.1],
        [0.35, -0.45],
        [-0.15, -0.05],
        [-0.4, -0.4]
      ],
      Leo: [[-0.5, 0.1], [-0.2, 0.45], [0.2, 0.4], [0.55, 0.1], [0.3, -0.35], [-0.25, -0.3], [-0.5, 0.1]],
      Scorpio: [[-0.7, 0.2], [-0.4, 0.25], [-0.1, 0.15], [0.2, 0], [0.45, -0.2], [0.55, -0.45], [0.7, -0.35]],
      Gemini: [[-0.35, 0.5], [-0.35, -0.5], [-0.35, 0.1], [0.35, 0.1], [0.35, 0.5], [0.35, -0.5]],
      Virgo: [[-0.4, 0.5], [0, 0.35], [0.4, 0.5], [0, 0.35], [0, -0.2], [-0.25, -0.55], [0.25, -0.55]]
    };
    var state = {
      crust: null,
      illuminate: null,
      home: { lat: 42.6890292, lon: -84.5431238 },
      bbox: { w: -84.7, s: 42.6, e: -84.4, n: 42.82 },
      ready: false,
      pts: [],
      houses: []
    };
    function goldByDistance(z, nearness) {
      z = Math.max(0, Math.min(1, z));
      nearness = Math.max(0, Math.min(1, nearness == null ? 0.5 : nearness));
      var lum = 0.12 + nearness * nearness * 0.88;
      var r = Math.round(160 + z * 40 + lum * 95);
      var g = Math.round(120 + z * 35 + lum * 90);
      var b = Math.round(45 + z * 25 + lum * 50);
      var a = 0.12 + lum * 0.85 + z * 0.08;
      return "rgba(" + r + "," + g + "," + b + "," + Math.min(1, a).toFixed(3) + ")";
    }
    function goldSkyFar(z) {
      z = Math.max(0, Math.min(1, z));
      return "rgba(150,125,70," + (0.1 + z * 0.18).toFixed(3) + ")";
    }
    function fetchJson(url) {
      return fetch(url, { cache: "no-store" }).then(function(r) {
        return r.ok ? r.json() : null;
      }).catch(function() {
        return null;
      });
    }
    function houseOf(azi) {
      var t = (azi % TAU + TAU) % TAU;
      return Math.floor(t / TAU * 12) % 12;
    }
    function validPosition(lon, lat) {
      return Number.isFinite(lon) && Math.abs(lon) <= 180 && Number.isFinite(lat) && Math.abs(lat) <= 90;
    }
    function isSeed(g) {
      return g && g.type === "Point" && Array.isArray(g.coordinates) && validPosition(g.coordinates[0], g.coordinates[1]);
    }
    function validBounds(w2, s, e, n) {
      return validPosition(w2, s) && validPosition(e, n) && w2 < e && s < n;
    }
    function buildPoints() {
      var pts = [];
      var crust = state.crust;
      if (crust && crust.features) {
        var max = Math.min(crust.features.length, 520);
        for (var i = 0; i < max; i++) {
          var f = crust.features[i];
          var g = f && f.geometry;
          if (!isSeed(g)) continue;
          var c = g.coordinates;
          var p = f.properties || {};
          var layer = p.geode_layer || "city";
          var z = LAYER_Z[layer];
          if (z == null) z = 0.4;
          if (typeof p.importance === "number") z = Math.min(1, z + p.importance * 0.3);
          pts.push({ lon: c[0], lat: c[1], z, layer, name: p.name || layer });
        }
      }
      var ill = state.illuminate;
      if (ill && ill.features) {
        for (var j = 0; j < ill.features.length; j++) {
          var feat = ill.features[j];
          var gg = feat && feat.geometry;
          if (!isSeed(gg)) continue;
          var pp = feat.properties || {};
          var zz = pp.alive ? 0.9 : 0.4;
          if (pp.ping && typeof pp.ping.avg_ms === "number") {
            zz = Math.min(1, 0.55 + 0.45 / (1 + pp.ping.avg_ms));
          }
          pts.push({
            lon: gg.coordinates[0],
            lat: gg.coordinates[1],
            z: zz,
            layer: "lan",
            name: pp.name || pp.id || "lan",
            lan: true
          });
        }
      }
      state.pts = pts;
      state.ready = pts.length > 0;
      buildHouses();
    }
    function buildHouses() {
      var buckets = [];
      var i;
      for (i = 0; i < 12; i++) buckets.push([]);
      var bb = state.bbox;
      var spanLon = Math.max(1e-6, bb.e - bb.w);
      var spanLat = Math.max(1e-6, bb.n - bb.s);
      for (i = 0; i < state.pts.length; i++) {
        var pt = state.pts[i];
        var nx = (pt.lon - state.home.lon) / spanLon * 2;
        var ny = (pt.lat - state.home.lat) / spanLat * 2;
        var azi = Math.atan2(ny, nx);
        var h = houseOf(azi);
        buckets[h].push({ pt, azi, nx, ny });
      }
      var houses = [];
      for (i = 0; i < 12; i++) {
        var z = ZODIAC[i];
        var bag = buckets[i];
        bag.sort(function(a, b) {
          return b.pt.z - a.pt.z;
        });
        var keep = Math.min(bag.length, z.bright ? 14 : 8);
        var stars = bag.slice(0, keep);
        houses.push({
          name: z.name,
          bright: z.bright,
          idx: i,
          azi0: (i + 0.5) * (TAU / 12),
          stars
        });
      }
      state.houses = houses;
    }
    function load() {
      return Promise.all([
        fetchJson("/data/lansing-crust.geojson"),
        fetchJson("/data/reality/lan-illuminate.geojson"),
        fetchJson("/data/lansing-geode.json"),
        fetchJson("https://footprint.primals.eco/api/projects/southgate-samantha").catch(function() {
          return null;
        })
      ]).then(function(arr) {
        state.crust = arr[0];
        state.illuminate = arr[1];
        var geode = arr[2];
        var proj = arr[3];
        if (geode && geode.city) {
          var origin = geode.city.surface_null;
          if (origin && validPosition(origin.lon, origin.lat)) state.home = { lat: origin.lat, lon: origin.lon };
          var box = geode.city.bbox;
          if (box && validBounds(box.west, box.south, box.east, box.north)) {
            state.bbox = { w: box.west, s: box.south, e: box.east, n: box.north };
          }
        }
        if (proj && proj.realitySeed && proj.realitySeed.cornerBR) {
          var br = proj.realitySeed.cornerBR;
          if (validPosition(br.lon, br.lat)) state.home = { lat: br.lat, lon: br.lon };
        }
        var bounds = state.crust && state.crust.bbox;
        if (Array.isArray(bounds) && bounds.length === 4 && validBounds(bounds[0], bounds[1], bounds[2], bounds[3])) {
          state.bbox = { w: bounds[0], s: bounds[1], e: bounds[2], n: bounds[3] };
        }
        buildPoints();
        syncPill();
      });
    }
    function bar() {
      var el = document.getElementById("sn-footprint");
      if (el) return el;
      el = document.createElement("div");
      el.id = "sn-footprint";
      el.className = "sn-box";
      el.style.cssText = "margin:8px 0;border-color:#c9a84c";
      el.innerHTML = '<h3><span>\u2726 FOOTPRINT \xB7 outer sky FAR \xB7 sun INWARD</span><span class="sn-pill" id="sn-fp-count">\u2026</span></h3><div class="sn-kv">OLD = outer dim sky \xB7 reflect IN = bright (sun near \xB7 sky far)</div><div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:6px"><a class="grx-vbtn active" href="https://footprint.primals.eco/" target="_blank" rel="noopener">\u29C9 FootPrint</a><a class="grx-vbtn" href="/data/lansing-crust.geojson" target="_blank" rel="noopener">crust</a><button class="grx-vbtn" type="button" id="sn-fp-reload">\u21BB reload</button></div>';
      el.querySelector("#sn-fp-reload").addEventListener("click", function() {
        load();
      });
      var host = document.getElementById("hud-ouroboros") || document.getElementById("hud-stage");
      if (host) host.prepend(el);
      return el;
    }
    function syncPill() {
      var pill = document.getElementById("sn-fp-count");
      if (!pill) return;
      var bright = state.houses.filter(function(h) {
        return h.bright;
      }).map(function(h) {
        return h.name;
      });
      pill.textContent = state.pts.length + " seed \u2192 " + bright.join(" \xB7 ") + " + zodiac";
    }
    function projectUVW(u, v, w2, cx, cy, elev, axis) {
      var cosE = Math.cos(elev);
      var sinE = Math.sin(elev);
      var vScreen = v * cosE - w2 * sinE;
      var depth = v * sinE + w2 * cosE;
      var ca = Math.cos(axis);
      var sa = Math.sin(axis);
      return {
        x: cx + ca * u - sa * vScreen,
        y: cy + sa * u + ca * vScreen,
        depth,
        near: Math.max(0, Math.min(1, 0.5 + depth * 0.5))
      };
    }
    function outerSkyUVW(lat, lon, z, R) {
      var bb = state.bbox;
      var spanLon = Math.max(1e-6, bb.e - bb.w);
      var spanLat = Math.max(1e-6, bb.n - bb.s);
      var nx = (lon - state.home.lon) / spanLon * 2;
      var ny = (lat - state.home.lat) / spanLat * 2;
      var mag = Math.sqrt(nx * nx + ny * ny);
      if (mag < 1e-6) {
        nx = 0.01;
        ny = 0;
        mag = 0.01;
      } else if (mag > 1.2) {
        nx *= 1.2 / mag;
        ny *= 1.2 / mag;
        mag = 1.2;
      }
      var azi = Math.atan2(ny, nx);
      var shell = R * (0.88 + 0.08 * Math.min(1, mag) + 0.02 * z);
      var u = Math.cos(azi) * shell * 0.92;
      var v = Math.sin(azi) * shell * 0.92;
      var w2 = (0.75 * ny + (z - 0.35) * 1.1) * R * 0.72;
      var len = Math.sqrt(u * u + v * v + w2 * w2) || 1e-6;
      var maxR = R * 0.98;
      if (len > maxR) {
        var s = maxR / len;
        u *= s;
        v *= s;
        w2 *= s;
      } else if (len < R * 0.82) {
        var t = R * 0.9 / len;
        u *= t;
        v *= t;
        w2 *= t;
      }
      return { u, v, w: w2, azi, mag };
    }
    function reflectInward(sky, z, R, houseAzi) {
      var len = Math.sqrt(sky.u * sky.u + sky.v * sky.v + sky.w * sky.w) || 1e-6;
      var nearR = R * (0.12 + 0.28 * (1 - z) + 0.08);
      var u = sky.u / len * nearR;
      var v = sky.v / len * nearR;
      var w2 = sky.w / len * nearR * 0.85;
      var hu = Math.cos(houseAzi) * nearR * 0.35;
      var hv = Math.sin(houseAzi) * nearR * 0.35;
      u = u * 0.7 + hu;
      v = v * 0.7 + hv;
      w2 = w2 + (z - 0.4) * R * 0.12;
      return { u, v, w: w2, nearness: 1 - nearR / R };
    }
    function paint(ctx, W, H) {
      if (!ctx || !W || !H || !state.ready) return;
      var T = window.GaiaTurn3d || { elev: Math.PI / 5, axis: Math.PI };
      var elev = typeof T.elev === "number" ? T.elev : Math.PI / 5;
      var axis = typeof T.axis === "number" ? T.axis : Math.PI;
      var cx = W / 2;
      var cy = H / 2;
      var R = Math.min(W, H) * R_FRAC;
      var i, j;
      for (i = 0; i < state.pts.length; i++) {
        var pt = state.pts[i];
        var sky = outerSkyUVW(pt.lat, pt.lon, pt.z, R);
        var sScr = projectUVW(sky.u, sky.v, sky.w, cx, cy, elev, axis);
        ctx.beginPath();
        ctx.arc(sScr.x, sScr.y, 0.7 + pt.z * 0.5, 0, TAU);
        ctx.fillStyle = goldSkyFar(pt.z);
        ctx.fill();
      }
      var sprites = [];
      var houseScr = [];
      for (i = 0; i < state.houses.length; i++) {
        var house = state.houses[i];
        var verts = [];
        for (j = 0; j < house.stars.length; j++) {
          var st = house.stars[j];
          var far = outerSkyUVW(st.pt.lat, st.pt.lon, st.pt.z, R);
          var near = reflectInward(far, st.pt.z, R, house.azi0);
          var scr = projectUVW(near.u, near.v, near.w, cx, cy, elev, axis);
          sprites.push({
            x: scr.x,
            y: scr.y,
            depth: scr.depth,
            nearness: near.nearness,
            z: st.pt.z,
            lan: !!st.pt.lan,
            bright: house.bright,
            house: house.name
          });
          verts.push({ x: scr.x, y: scr.y, depth: scr.depth, z: st.pt.z });
        }
        houseScr.push({ house, verts });
      }
      sprites.sort(function(a2, b2) {
        return a2.depth - b2.depth;
      });
      for (i = 0; i < sprites.length; i++) {
        var s = sprites[i];
        var dx = s.x - cx;
        var dy = s.y - cy;
        if (dx * dx + dy * dy > R * R * 1.05) continue;
        var rad = (1.6 + s.nearness * 3.2) * (0.7 + s.z * 0.5);
        if (s.bright) rad *= 1.25;
        if (s.lan) rad += 0.9;
        ctx.beginPath();
        ctx.arc(s.x, s.y, rad, 0, TAU);
        ctx.fillStyle = goldByDistance(s.z, s.nearness);
        if (s.nearness > 0.55 || s.bright || s.lan) {
          ctx.shadowColor = "rgba(255,230,140,0.95)";
          ctx.shadowBlur = 8 + s.nearness * 14;
        }
        ctx.fill();
        ctx.shadowBlur = 0;
      }
      for (i = 0; i < houseScr.length; i++) {
        var hs = houseScr[i];
        var H0 = hs.house;
        var fig = FIGURES[H0.name];
        if (!hs.verts.length) continue;
        var mx = 0, my = 0;
        for (j = 0; j < hs.verts.length; j++) {
          mx += hs.verts[j].x;
          my += hs.verts[j].y;
        }
        mx /= hs.verts.length;
        my /= hs.verts.length;
        var span = 0;
        for (j = 0; j < hs.verts.length; j++) {
          var ddx = hs.verts[j].x - mx;
          var ddy = hs.verts[j].y - my;
          span = Math.max(span, Math.sqrt(ddx * ddx + ddy * ddy));
        }
        span = Math.max(span, R * (H0.bright ? 0.16 : 0.1));
        if (hs.verts.length >= 2) {
          ctx.beginPath();
          var used = {};
          for (j = 0; j < hs.verts.length; j++) {
            var a = hs.verts[j];
            var best = -1, bestD = 1e9;
            for (var k = 0; k < hs.verts.length; k++) {
              if (k === j) continue;
              var key = Math.min(j, k) + ":" + Math.max(j, k);
              if (used[key]) continue;
              var b = hs.verts[k];
              var dd = (a.x - b.x) * (a.x - b.x) + (a.y - b.y) * (a.y - b.y);
              if (dd < bestD) {
                bestD = dd;
                best = k;
              }
            }
            if (best >= 0 && bestD < span * span * 2.5) {
              used[Math.min(j, best) + ":" + Math.max(j, best)] = 1;
              ctx.moveTo(a.x, a.y);
              ctx.lineTo(hs.verts[best].x, hs.verts[best].y);
            }
          }
          ctx.strokeStyle = H0.bright ? "rgba(255,215,120,0.55)" : "rgba(201,168,76,0.22)";
          ctx.lineWidth = H0.bright ? 1.2 : 0.6;
          ctx.stroke();
        }
        if (fig && H0.bright) {
          ctx.beginPath();
          for (j = 0; j < fig.length; j++) {
            var fx = mx + fig[j][0] * span;
            var fy = my + fig[j][1] * span;
            if (j === 0) ctx.moveTo(fx, fy);
            else ctx.lineTo(fx, fy);
          }
          ctx.strokeStyle = "rgba(255,230,150,0.75)";
          ctx.lineWidth = 1.4;
          ctx.stroke();
          for (j = 0; j < fig.length; j++) {
            ctx.beginPath();
            ctx.arc(mx + fig[j][0] * span, my + fig[j][1] * span, 2.4, 0, TAU);
            ctx.fillStyle = "rgba(255,240,180,0.95)";
            ctx.shadowColor = "rgba(255,200,80,1)";
            ctx.shadowBlur = 10;
            ctx.fill();
            ctx.shadowBlur = 0;
          }
        }
        if (H0.bright || hs.verts.length >= 5) {
          ctx.fillStyle = H0.bright ? "rgba(255,220,140,0.9)" : "rgba(201,168,76,0.45)";
          ctx.font = (H0.bright ? "bold 10px" : "8px") + ' "Courier New", monospace';
          ctx.textAlign = "center";
          ctx.fillText(H0.name, mx, my - span - 6);
        }
      }
      ctx.fillStyle = "rgba(255,215,120,0.8)";
      ctx.font = '8px "Courier New", monospace';
      ctx.textAlign = "left";
      ctx.fillText("OLD outer sky FAR \xB7 reflect IN = sun-bright \xB7 Libra \xB7 Sagittarius", 10, H - 28);
    }
    function boot() {
      bar();
      load();
      function hookPi() {
        if (!window.GaiaPiBody || !window.GaiaPiBody.paint || window.GaiaPiBody.paint._fpWrapped) return;
        var prev = window.GaiaPiBody.paint;
        window.GaiaPiBody.paint = function(ctx, W, H, opts) {
          prev(ctx, W, H, opts);
          paint(ctx, W, H);
        };
        window.GaiaPiBody.paint._fpWrapped = true;
      }
      hookPi();
      setTimeout(hookPi, 700);
      setInterval(function() {
        if (!state.pts.length) load();
      }, 6e4);
    }
    window.GaiaFootprintRelief = { paint, load, state };
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
    else boot();
  })();
  var api = {
    v: 1,
    rna: true,
    promoted: true,
    legacyGlobal: "GaiaFootprintRelief",
    boot: () => {
      const w2 = window;
      const g = w2["GaiaFootprintRelief"];
      g?.boot?.();
    },
    mount: (host) => {
      const w2 = window;
      const g = w2["GaiaFootprintRelief"];
      g?.mount?.(host || void 0);
    }
  };
  register("footprint-relief", api);
  var w = window;
  if (!w["GaiaFootprintRelief"]) w["GaiaFootprintRelief"] = api;
})();
