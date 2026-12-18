/* MEITOU protein · emitted from RNA petals/gaia-pt-host.ts · do not hand-edit */
"use strict";
(() => {
  // shim:amalgam-shim
  function register(id, api) {
    const w = window;
    if (!w.GaiaAmalgam || !w.GaiaAmalgam.register) {
      console.warn("[emit] GaiaAmalgam missing for", id);
      return { ok: false, err: "no-bus" };
    }
    api.rna = true;
    api.emit = true;
    return w.GaiaAmalgam.register(id, api);
  }

  // src/petals/gaia-pt-host.ts
  (function(window2, document2) {
    "use strict";
    if (window2.GaiaPtHost && window2.GaiaPtHost._booted) return;
    let WASM_CANDIDATES = [
      "/static/js/wasm/petal_tongue_wasm.js",
      "/static/wasm/petal_tongue_wasm.js",
      "/wasm/petal_tongue_wasm.js",
      "/sporePrint/static/wasm/petal_tongue_wasm.js",
      "/js/../wasm/petal_tongue_wasm.js"
    ];
    let DEG = Math.PI / 180;
    let host = {
      _booted: true,
      ready: false,
      wasm: null,
      error: null,
      status: "booting",
      lastIr: null,
      lastSvg: null
    };
    function llToXyz(lat, lon, r) {
      r = r == null ? 1 : r;
      let phi = lat * DEG;
      let lam = lon * DEG;
      return [
        r * Math.cos(phi) * Math.cos(lam),
        r * Math.cos(phi) * Math.sin(lam),
        r * Math.sin(phi)
      ];
    }
    function len3(v) {
      return Math.sqrt(v[0] * v[0] + v[1] * v[1] + v[2] * v[2]) || 1;
    }
    function norm3(v) {
      let L = len3(v);
      return [v[0] / L, v[1] / L, v[2] / L];
    }
    function cross3(a, b) {
      return [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
    }
    function dot3(a, b) {
      return a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
    }
    function makeGeodeBasis(homeLat, homeLon) {
      let nadir = norm3(llToXyz(homeLat, homeLon, 1));
      let down = [0, -1, 0];
      let axis = cross3(nadir, down);
      let axisLen = len3(axis);
      let c = dot3(nadir, down);
      if (axisLen < 1e-6) {
        return c > 0 ? { apply: function(v) {
          return v;
        } } : { apply: function(v) {
          return [v[0], -v[1], -v[2]];
        } };
      }
      axis = [axis[0] / axisLen, axis[1] / axisLen, axis[2] / axisLen];
      let s = axisLen;
      let K = [
        [0, -axis[2], axis[1]],
        [axis[2], 0, -axis[0]],
        [-axis[1], axis[0], 0]
      ];
      let K2 = [
        [
          K[0][0] * K[0][0] + K[0][1] * K[1][0] + K[0][2] * K[2][0],
          K[0][0] * K[0][1] + K[0][1] * K[1][1] + K[0][2] * K[2][1],
          K[0][0] * K[0][2] + K[0][1] * K[1][2] + K[0][2] * K[2][2]
        ],
        [
          K[1][0] * K[0][0] + K[1][1] * K[1][0] + K[1][2] * K[2][0],
          K[1][0] * K[0][1] + K[1][1] * K[1][1] + K[1][2] * K[2][1],
          K[1][0] * K[0][2] + K[1][1] * K[1][2] + K[1][2] * K[2][2]
        ],
        [
          K[2][0] * K[0][0] + K[2][1] * K[1][0] + K[2][2] * K[2][0],
          K[2][0] * K[0][1] + K[2][1] * K[1][1] + K[2][2] * K[2][1],
          K[2][0] * K[0][2] + K[2][1] * K[1][2] + K[2][2] * K[2][2]
        ]
      ];
      let oc = 1 - c;
      function apply(v) {
        return [
          v[0] + s * (K[0][0] * v[0] + K[0][1] * v[1] + K[0][2] * v[2]) + oc * (K2[0][0] * v[0] + K2[0][1] * v[1] + K2[0][2] * v[2]),
          v[1] + s * (K[1][0] * v[0] + K[1][1] * v[1] + K[1][2] * v[2]) + oc * (K2[1][0] * v[0] + K2[1][1] * v[1] + K2[1][2] * v[2]),
          v[2] + s * (K[2][0] * v[0] + K[2][1] * v[1] + K[2][2] * v[2]) + oc * (K2[2][0] * v[0] + K2[2][1] * v[1] + K2[2][2] * v[2])
        ];
      }
      return { apply, nadir };
    }
    function mercatorXY(lat, lon, w, h) {
      let x = (lon + 180) / 360 * w;
      let latCl = Math.max(-85, Math.min(85, lat));
      let n = Math.log(Math.tan((90 + latCl) * Math.PI / 360));
      let y = h / 2 - n * h / (2 * Math.PI);
      return [x, y];
    }
    function sphereBinding(litho, home, liveQuakes, crustFc) {
      let xs = [];
      let ys = [];
      let zs = [];
      let labels = [];
      let lat, lon, i, j, xyz, pl, q, r, ang, n, k, m, maxF, feat, layer, ring, line;
      let hLat = home && typeof home.lat === "number" ? home.lat : 42.689;
      let hLon = home && typeof home.lon === "number" ? home.lon : -84.543;
      let basis = makeGeodeBasis(hLat, hLon);
      function push(lat0, lon0, rad, label) {
        xyz = basis.apply(llToXyz(lat0, lon0, rad));
        xs.push(xyz[0]);
        ys.push(xyz[1]);
        zs.push(xyz[2]);
        labels.push(label);
      }
      for (i = 0; i < 8; i++) {
        xs.push(0);
        ys.push(0);
        zs.push(0);
        labels.push("GAIA-NULL");
      }
      for (r = 0.05; r <= 1; r += 0.05) {
        xyz = basis.apply(llToXyz(hLat, hLon, r));
        xs.push(xyz[0]);
        ys.push(xyz[1]);
        zs.push(xyz[2]);
        labels.push(r > 0.9 ? "SIGNAL\xB7crust" : "SIGNAL\u2192core");
      }
      for (lat = -60; lat <= 60; lat += 60) {
        for (lon = -180; lon < 180; lon += 60) {
          push(lat, lon, 0.55, "mantle");
        }
      }
      for (lat = -80; lat <= 80; lat += 40) {
        for (lon = -180; lon < 180; lon += 40) {
          push(lat, lon, 0.97, "shell");
        }
      }
      if (litho && litho.plates) {
        for (i = 0; i < litho.plates.length; i++) {
          pl = litho.plates[i];
          let local = pl.under_feet || pl.local || pl.id === "north_america";
          for (j = 0; j < pl.coords.length; j++) {
            lon = pl.coords[j][0];
            lat = pl.coords[j][1];
            push(lat, lon, local ? 1 : 1.01, (local ? "FEET:" : "") + pl.type + ":" + pl.id);
          }
        }
      }
      function pushQuake(q2, tag) {
        r = 1 - Math.min(0.15, (q2.depth_km || 10) / 4e3);
        push(q2.lat, q2.lon, r, tag + " M" + (q2.mag || 0).toFixed(1));
      }
      if (litho && litho.quakes && litho.quakes.memory) {
        litho.quakes.memory.forEach(function(q2) {
          pushQuake(q2, "mem");
        });
      }
      (liveQuakes || []).forEach(function(q2) {
        pushQuake(q2, "live");
      });
      for (i = 0; i < 12; i++) {
        ang = i / 12 * Math.PI * 2;
        let dlat = 0.08 * Math.cos(ang);
        let dlon = 0.08 * Math.sin(ang) / Math.max(0.2, Math.cos(hLat * DEG));
        push(hLat + dlat, hLon + dlon, 1.03, "FEET\xB7surface-null");
      }
      push(hLat, hLon, 1.04, "HOME\xB7nadir");
      function pushCoord(lon0, lat0, rad, label) {
        if (typeof lat0 !== "number" || typeof lon0 !== "number") return;
        if (lat0 < -90 || lat0 > 90 || lon0 < -180 || lon0 > 180) return;
        push(lat0, lon0, rad, label);
      }
      function walkGeom(geom, layer2) {
        if (!geom) return;
        let t = geom.type;
        let c = geom.coordinates;
        let k2, m2, n2;
        if (t === "Point") pushCoord(c[0], c[1], 1.025, "CRUST:" + layer2);
        else if (t === "MultiPoint") {
          for (k2 = 0; k2 < c.length; k2++) pushCoord(c[k2][0], c[k2][1], 1.025, "CRUST:" + layer2);
        } else if (t === "LineString") {
          for (k2 = 0; k2 < c.length; k2 += Math.max(1, Math.floor(c.length / 12))) {
            pushCoord(c[k2][0], c[k2][1], 1.02, "CRUST:" + layer2);
          }
        } else if (t === "MultiLineString") {
          for (k2 = 0; k2 < c.length; k2++) {
            let line2 = c[k2];
            for (m2 = 0; m2 < line2.length; m2 += Math.max(1, Math.floor(line2.length / 8))) {
              pushCoord(line2[m2][0], line2[m2][1], 1.02, "CRUST:" + layer2);
            }
          }
        } else if (t === "Polygon") {
          let ring2 = c[0] || [];
          for (k2 = 0; k2 < ring2.length; k2 += Math.max(1, Math.floor(ring2.length / 10))) {
            pushCoord(ring2[k2][0], ring2[k2][1], 1.03, "CRUST:" + layer2);
          }
        } else if (t === "MultiPolygon") {
          for (k2 = 0; k2 < c.length; k2++) {
            ring = c[k2] && c[k2][0] || [];
            for (m2 = 0; m2 < ring.length; m2 += Math.max(1, Math.floor(ring.length / 8))) {
              pushCoord(ring[m2][0], ring[m2][1], 1.03, "CRUST:" + layer2);
            }
          }
        }
      }
      if (crustFc && crustFc.features) {
        let maxF2 = Math.min(crustFc.features.length, 480);
        for (n = 0; n < maxF2; n++) {
          let feat2 = crustFc.features[n];
          let layer2 = feat2.properties && feat2.properties.geode_layer || "city";
          walkGeom(feat2.geometry, layer2);
        }
      }
      push(-hLat, hLon + 180 > 180 ? hLon - 180 : hLon + 180, 1.12, "SKY\xB7zenith");
      for (i = 0; i < 16; i++) {
        ang = i / 16 * Math.PI * 2;
        push(hLat * 0.2, hLon + ang * 180 / Math.PI, 1.08, "sky");
      }
      return {
        channel_type: "scatter3d",
        id: "node-atomic-geode",
        label: "NODE atomic \xB7 Lansing GEODE \xB7 null-core",
        x: xs,
        y: ys,
        z: zs,
        point_labels: labels,
        x_label: "X",
        y_label: "Y\xB7nadir\u2193",
        z_label: "Z",
        unit: "Earth radii"
      };
    }
    function mercatorBinding(litho, home, liveQuakes, w, h) {
      w = w || 800;
      h = h || 400;
      let xs = [];
      let ys = [];
      let labels = [];
      let i, j, pl, xy, q;
      if (litho && litho.plates) {
        for (i = 0; i < litho.plates.length; i++) {
          pl = litho.plates[i];
          for (j = 0; j < pl.coords.length; j++) {
            xy = mercatorXY(pl.coords[j][1], pl.coords[j][0], w, h);
            xs.push(xy[0]);
            ys.push(xy[1]);
            labels.push(pl.type);
          }
        }
      }
      function pushQ(q2, tag) {
        xy = mercatorXY(q2.lat, q2.lon, w, h);
        xs.push(xy[0]);
        ys.push(xy[1]);
        labels.push(tag + q2.mag);
      }
      if (litho && litho.quakes && litho.quakes.memory) {
        litho.quakes.memory.forEach(function(q2) {
          pushQ(q2, "M");
        });
      }
      (liveQuakes || []).forEach(function(q2) {
        pushQ(q2, "L");
      });
      if (home) {
        xy = mercatorXY(home.lat, home.lon, w, h);
        xs.push(xy[0]);
        ys.push(xy[1]);
        labels.push("HOME");
      }
      return {
        channel_type: "scatter",
        id: "node-atomic-mercator",
        label: "NODE atomic \xB7 mercator lithosphere",
        x: xs,
        y: ys,
        point_labels: labels,
        x_label: "\u03BB",
        y_label: "\u03C6\u2032",
        unit: "px"
      };
    }
    async function loadWasmModule() {
      let lastErr = null;
      for (let i = 0; i < WASM_CANDIDATES.length; i++) {
        try {
          let mod = await import(WASM_CANDIDATES[i]);
          if (typeof mod.default === "function") await mod.default();
          if (typeof mod.init === "function") {
            try {
              mod.init();
            } catch (e) {
            }
          }
          host.wasm = mod;
          host.ready = true;
          host.status = "live";
          host.error = null;
          console.log("[GaiaPtHost] petalTongue WASM LIVE \xB7", WASM_CANDIDATES[i]);
          return mod;
        } catch (e) {
          lastErr = e;
        }
      }
      host.ready = false;
      host.status = "fallback-canvas";
      host.error = String(lastErr && lastErr.message ? lastErr.message : lastErr);
      console.warn("[GaiaPtHost] WASM failed \u2014 canvas emergency only", host.error);
      return null;
    }
    let initPromise = null;
    function init() {
      if (!initPromise) initPromise = loadWasmModule();
      return initPromise;
    }
    function renderWebgl(binding, domain) {
      if (!host.wasm || typeof host.wasm.render_binding_webgl !== "function") return null;
      try {
        let raw = host.wasm.render_binding_webgl(JSON.stringify(binding), domain || "lithosphere");
        if (typeof raw === "string" && raw.length > 15e5) {
          console.warn("[GaiaPtHost] IR refused", raw.length);
          return null;
        }
        let ir = typeof raw === "string" ? JSON.parse(raw) : raw;
        host.lastIr = ir;
        if (!ir || ir.error) {
          console.warn("[GaiaPtHost] render_binding_webgl", ir && ir.error);
          return null;
        }
        return ir;
      } catch (e) {
        console.warn("[GaiaPtHost] render_binding_webgl", e);
        return null;
      }
    }
    function renderSvg(binding, domain) {
      if (!host.wasm) return null;
      try {
        let fn = host.wasm.render_binding_to_modality || host.wasm.render_binding || null;
        if (!fn) return null;
        let raw = fn.length >= 3 ? fn(JSON.stringify(binding), domain || "lithosphere", "svg") : fn(JSON.stringify(binding), domain || "lithosphere");
        if (!raw || String(raw).indexOf("Error:") === 0 || String(raw).indexOf('{"error"') === 0) {
          console.warn("[GaiaPtHost] renderSvg", raw);
          return null;
        }
        host.lastSvg = raw;
        return raw;
      } catch (e) {
        console.warn("[GaiaPtHost] renderSvg", e);
        return null;
      }
    }
    function paintIrCanvas2d(canvas, ir) {
      if (!canvas || !ir || ir.error) return false;
      let ctx = canvas.getContext("2d");
      if (!ctx) return false;
      let w = Math.max(2, canvas.clientWidth || ir.viewport && ir.viewport[0] || 640);
      let h = Math.max(2, canvas.clientHeight || ir.viewport && ir.viewport[1] || 480);
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }
      let verts = ir.vertices || [];
      if (!verts.length) return false;
      let stride = verts.length % 7 === 0 ? 7 : 3;
      let vw = ir.viewport && ir.viewport[0] || 800;
      let vh = ir.viewport && ir.viewport[1] || 600;
      ctx.fillStyle = "#050a14";
      ctx.fillRect(0, 0, w, h);
      ctx.beginPath();
      ctx.arc(w / 2, h / 2, Math.min(w, h) * 0.42, 0, Math.PI * 2);
      ctx.fillStyle = "#0a1628";
      ctx.fill();
      ctx.strokeStyle = "rgba(88,166,255,0.35)";
      ctx.stroke();
      for (let i = 0; i + stride - 1 < verts.length; i += stride) {
        let x = verts[i];
        let y = verts[i + 1];
        let sx = x / vw * w;
        let sy = y / vh * h;
        let r = stride >= 7 ? verts[i + 3] : 0.35;
        let g = stride >= 7 ? verts[i + 4] : 0.75;
        let b = stride >= 7 ? verts[i + 5] : 1;
        let a = stride >= 7 ? verts[i + 6] : 0.9;
        ctx.fillStyle = "rgba(" + Math.round(r * 255) + "," + Math.round(g * 255) + "," + Math.round(b * 255) + "," + a + ")";
        ctx.beginPath();
        ctx.arc(sx, sy, 2.2, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.fillStyle = "rgba(63,185,80,0.95)";
      ctx.font = "11px ui-monospace, monospace";
      ctx.fillText("PT WASM LIVE \xB7 IR\u2192canvas \xB7 NODE atomic", 12, h - 14);
      return true;
    }
    function paintWebglCanvas(canvas, ir) {
      if (!canvas || !ir || ir.error) return false;
      let gl = canvas._gaiaGl || canvas.getContext("webgl", { alpha: true, antialias: true, preserveDrawingBuffer: true }) || canvas.getContext("experimental-webgl", { alpha: true, antialias: true });
      if (!gl) return paintIrCanvas2d(canvas, ir);
      canvas._gaiaGl = gl;
      let w = Math.max(2, canvas.clientWidth || ir.viewport && ir.viewport[0] || 640);
      let h = Math.max(2, canvas.clientHeight || ir.viewport && ir.viewport[1] || 480);
      let cap = 1280;
      if (w > cap) {
        h = Math.max(2, Math.round(h * cap / w));
        w = cap;
      }
      if (h > cap) {
        w = Math.max(2, Math.round(w * cap / h));
        h = cap;
      }
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }
      gl.viewport(0, 0, w, h);
      gl.clearColor(0.02, 0.04, 0.09, 1);
      gl.enable(gl.DEPTH_TEST);
      gl.enable(gl.BLEND);
      gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
      gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
      let verts = ir.vertices || [];
      if (!verts.length || typeof verts[0] !== "number") return false;
      let strideFloats = verts.length % 7 === 0 ? 7 : 3;
      let nVert = Math.floor(verts.length / strideFloats);
      if (!nVert || nVert > 25e4) return false;
      let slot = canvas._gaiaDraw;
      if (!slot || slot.gl !== gl) {
        let sh = function(t, src) {
          let s = gl.createShader(t);
          gl.shaderSource(s, src);
          gl.compileShader(s);
          return s;
        };
        let vs = "attribute vec3 aPos; attribute vec4 aCol; varying vec4 vCol;uniform mat4 uVP; uniform vec2 uView; uniform float uMode;void main(){  if (uMode < 0.5) {    float nx = (aPos.x / max(uView.x,1.0)) * 2.0 - 1.0;    float ny = 1.0 - (aPos.y / max(uView.y,1.0)) * 2.0;    gl_Position = vec4(nx, ny, clamp(aPos.z, -1.0, 1.0) * 0.01, 1.0);  } else {    gl_Position = uVP * vec4(aPos, 1.0);  }  vCol = aCol; gl_PointSize = 4.0;}";
        let fs = "precision mediump float; varying vec4 vCol;void main(){ gl_FragColor = vCol; }";
        let vsh = sh(gl.VERTEX_SHADER, vs);
        let fsh = sh(gl.FRAGMENT_SHADER, fs);
        let prog = gl.createProgram();
        gl.attachShader(prog, vsh);
        gl.attachShader(prog, fsh);
        gl.linkProgram(prog);
        gl.deleteShader(vsh);
        gl.deleteShader(fsh);
        if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
          gl.deleteProgram(prog);
          return false;
        }
        slot = canvas._gaiaDraw = {
          gl,
          prog,
          buf: gl.createBuffer(),
          ibo: gl.createBuffer(),
          locP: gl.getAttribLocation(prog, "aPos"),
          locC: gl.getAttribLocation(prog, "aCol"),
          uVP: gl.getUniformLocation(prog, "uVP"),
          uView: gl.getUniformLocation(prog, "uView"),
          uMode: gl.getUniformLocation(prog, "uMode")
        };
      }
      gl.useProgram(slot.prog);
      gl.bindBuffer(gl.ARRAY_BUFFER, slot.buf);
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(verts), gl.DYNAMIC_DRAW);
      let byteStride = strideFloats * 4;
      let locP = slot.locP;
      gl.enableVertexAttribArray(locP);
      gl.vertexAttribPointer(locP, 3, gl.FLOAT, false, byteStride, 0);
      let locC = slot.locC;
      if (locC >= 0) {
        if (strideFloats >= 7) {
          gl.enableVertexAttribArray(locC);
          gl.vertexAttribPointer(locC, 4, gl.FLOAT, false, byteStride, 12);
        } else {
          gl.disableVertexAttribArray(locC);
          gl.vertexAttrib4f(locC, 0.35, 0.85, 1, 0.9);
        }
      }
      let vp = ir.view_projection;
      if (vp && vp.length === 16) gl.uniformMatrix4fv(slot.uVP, false, new Float32Array(vp));
      else gl.uniformMatrix4fv(slot.uVP, false, new Float32Array([1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1]));
      let vw = ir.viewport && ir.viewport[0] || w;
      let vh = ir.viewport && ir.viewport[1] || h;
      gl.uniform2f(slot.uView, vw, vh);
      let mode = 0;
      if (nVert > 0) {
        let ax = Math.abs(verts[0]);
        let ay = Math.abs(verts[1]);
        if (ax <= 2.5 && ay <= 2.5) mode = 1;
      }
      gl.uniform1f(slot.uMode, mode);
      let indices = ir.indices || [];
      let draws = ir.draw_calls || [];
      if (indices.length && draws.length) {
        gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, slot.ibo);
        gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint32Array(indices), gl.DYNAMIC_DRAW);
        let ext = gl.getExtension("OES_element_index_uint");
        let idxType = ext ? gl.UNSIGNED_INT : gl.UNSIGNED_SHORT;
        if (!ext) {
          gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array(indices), gl.STATIC_DRAW);
        }
        for (let d = 0; d < draws.length; d++) {
          let dc = draws[d];
          let topo = String(dc.topology || "Points");
          let mode2 = topo === "Triangles" || topo === "triangles" ? gl.TRIANGLES : topo === "Lines" || topo === "lines" ? gl.LINES : gl.POINTS;
          let off = (dc.index_offset || 0) * (ext ? 4 : 2);
          gl.drawElements(mode2, dc.index_count || 0, idxType, off);
        }
      } else {
        gl.drawArrays(gl.POINTS, 0, nVert);
      }
      return true;
    }
    function injectSvg(container, svgText) {
      if (!container || !svgText) return false;
      let wrap = container.querySelector(".gaia-pt-svg") || document2.createElement("div");
      wrap.className = "gaia-pt-svg";
      wrap.style.cssText = "position:absolute;inset:0;pointer-events:none;opacity:0.85;z-index:3;overflow:hidden;";
      wrap.innerHTML = svgText.indexOf("<svg") >= 0 ? svgText : '<svg xmlns="http://www.w3.org/2000/svg" width="100%" height="100%">' + svgText + "</svg>";
      if (!wrap.parentNode) {
        container.style.position = container.style.position || "relative";
        container.appendChild(wrap);
      }
      return true;
    }
    host.init = init;
    host.sphereBinding = sphereBinding;
    host.mercatorBinding = mercatorBinding;
    host.lithosphereBinding = sphereBinding;
    host.renderWebgl = renderWebgl;
    host.renderSvg = renderSvg;
    host.paintWebglCanvas = paintWebglCanvas;
    host.paintIrCanvas2d = paintIrCanvas2d;
    host.injectSvg = injectSvg;
    host.llToXyz = llToXyz;
    register("gaia-pt-host", host);
    window2.GaiaPtHost = host;
    init();
    const hostName = (location.hostname || "").toLowerCase();
    const path = location.pathname || "";
    if (hostName === "hud.primals.eco" && (path === "/" || /^\/senses\/?$/.test(path)) && !document2.querySelector('script[src*="hud-vitruvian-live.js?v=foot12"]')) {
      const cross = document2.createElement("script");
      cross.src = "/static/js/redox/emitted/hud-vitruvian-live.js?v=foot12";
      cross.onload = () => {
        try {
          window2.GaiaVitruvianLive?.mount?.();
        } catch {
        }
      };
      (document2.head || document2.documentElement).appendChild(cross);
    }
  })(window, document);
})();
