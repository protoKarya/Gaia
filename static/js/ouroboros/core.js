/* MEITOU protein · emitted from RNA petals/ouroboros-core.ts · do not hand-edit */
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

  // src/petals/ouroboros-core.ts
  var boot = () => {
  };
  (function() {
    let W = window;
    "use strict";
    if (W.GaiaOuroborosHUD) return;
    let D = document, B = W.__GaiaOuroBase;
    let DEG = B.DEG, LAYERS = B.LAYERS, OCTANTS = B.OCTANTS, CRON_RINGS = B.CRON_RINGS, SOLAR_BANDS = B.SOLAR_BANDS, FLEET_CLOUDS = B.FLEET_CLOUDS, JET_CORRIDORS = B.JET_CORRIDORS, state = B.state, DEFAULT_BEACONS = B.DEFAULT_BEACONS, encodeTriWord = B.encodeTriWord, decodeTriWord = B.decodeTriWord, googleEarth3dUrl = B.googleEarth3dUrl, googleStreetViewUrl = B.googleStreetViewUrl, exportGaiaKml = B.exportGaiaKml, clamp = B.clamp, wrapLon = B.wrapLon, latToMercNorm = B.latToMercNorm, mercNormToLat = B.mercNormToLat, projectMercator = B.projectMercator, unprojectMercator = B.unprojectMercator, projectOuroboros = B.projectOuroboros, greatCirclePoints = B.greatCirclePoints, nowMs = B.nowMs, getSunMoon = B.getSunMoon, solarAltitudeDeg = B.solarAltitudeDeg, bandForAltitude = B.bandForAltitude, playSolarBand = B.playSolarBand, playSolarChord = B.playSolarChord, computeStationWeather = B.computeStationWeather, syncLiveMeteorology = B.syncLiveMeteorology;
    function injectStyles() {
      if (W.__GaiaOuroInjectStyles) W.__GaiaOuroInjectStyles(D);
    }
    let secEl = null, circleCv = null, mercCv = null, matrixTbody = null, specStrip = null, readoutEl = null;
    function buildMatrixHTML() {
      let headCols = OCTANTS.map(function(o) {
        return '<th title="' + o.label + '">' + o.code + "</th>";
      }).join("");
      let rowsHTML = LAYERS.map(function(layer) {
        let cells = OCTANTS.map(function(oct) {
          let cloudIdx = -1;
          for (let k = 0; k < FLEET_CLOUDS.length; k++) {
            if (FLEET_CLOUDS[k].row === layer.idx && FLEET_CLOUDS[k].col === oct.idx) {
              cloudIdx = k;
              break;
            }
          }
          let st = cloudIdx >= 0 ? FLEET_CLOUDS[cloudIdx] : null;
          let label = st ? "\u25CF " + st.id.slice(0, 5) : "\xB7";
          let title = layer.short + " \xD7 " + oct.label + (st ? " \u2014 " + st.name + " (" + st.role + ")" : " \u2014 orthogonal field cell");
          return '<td data-r="' + layer.idx + '" data-c="' + oct.idx + '" data-cloud="' + cloudIdx + '" title="' + title + '">' + label + "</td>";
        }).join("");
        return '<tr><th class="row-hdr" style="color:' + layer.color + '" title="' + layer.atm + '">' + layer.short + "</th>" + cells + "</tr>";
      }).join("");
      return '<table class="ob-matrix" aria-label="8 by 8 Dot orthogonal to Grid Matrix"><thead><tr><th class="row-hdr">\xB7 \u27C2 \u229E</th>' + headCols + '</tr></thead><tbody id="ob-matrix-body">' + rowsHTML + "</tbody></table>";
    }
    function buildSection() {
      let existing = D.getElementById("hud-ouroboros");
      if (existing && existing.getAttribute("data-ob-ready") === "1") return existing;
      secEl = existing || D.createElement("section");
      secEl.id = "hud-ouroboros";
      secEl.setAttribute("data-ob-ready", "1");
      if (!existing) secEl.className = "hud-masked";
      secEl.setAttribute("data-ob-mode", state.mode);
      secEl.setAttribute("aria-label", "Ouroboros Eternal Cron Cross-Section, Conformal Mercator Map, Dot orthogonal to Grid Matrix, Solar Spectrum, and Fleet Cloud Meteorology");
      secEl.innerHTML = [
        '<div class="ob-topbar">',
        '  <div class="ob-title-group">',
        '    <span class="ob-badge">\u229E GIS/GPS IS THE HUD \xB7 LIVE MERCATOR</span>',
        '    <span class="ob-sub">Public VPS GIS inner \xB7 celestial outer \xB7 wheel zoom \xB7 drag pan \xB7 LAN private</span>',
        "  </div>",
        '  <div class="ob-controls">',
        '    <button type="button" class="ob-btn active" data-mode="dual" title="Globe of Earth + solar system. Mercator is the corner minimap. Nestgate corona is the face-on ecliptic.">\u{1F30D} Dual Totality</button>',
        '    <button type="button" class="ob-btn" data-mode="ouroboros" title="Full-scale Ouroboros Flat-Circle Cross-Section">\u{1F40D} Ouroboros Circle</button>',
        '    <button type="button" class="ob-btn" data-mode="mercator" title="Full-scale Conformal Mercator World & Fleet Meteorology Projection">\u229E Mercator Map</button>',
        '    <button type="button" class="ob-btn" data-mode="matrix" title="0D Dot Singularity orthogonal to 2D 8\xD78 Layer\xD7Octant Matrix">\xB7\u27C2\u229E Dot \xD7 Matrix</button>',
        '    <button type="button" class="ob-btn amber active" id="ob-tog-meteo" title="Toggle Synoptic Isobars (hPa), H/L Centers, WMO Wind Barbs & Cloud Cover">\u2601\uFE0F Fleet Meteo</button>',
        '    <button type="button" class="ob-btn amber active" id="ob-tog-spec" title="Toggle 380\u2013700nm Solar Spectrum Dispersion & Harmonic Mapping">\u2600\uFE0F\u{1F308} Spectrum</button>',
        '    <button type="button" class="ob-btn sound" id="ob-play-chord" title="Play live 40th-octave Solar Electromagnetic \u2192 Web Audio Harmonic Chord">\u{1F50A} Solar Chord</button>',
        '    <button type="button" class="ob-btn" id="ob-live-wx" title="Pull live global atmospheric hPa, wind knots, and cloud cover for the 11 Fleet coordinates via Open-Meteo">\u{1F504} Live Sky hPa</button>',
        '    <button type="button" class="ob-btn active" id="ob-zoom-gis" title="Zoom conformal Mercator into the public GIS triangle VA \xB7 FSN \xB7 Tokyo">\u25B3 Zoom GIS</button>',
        "  </div>",
        "</div>",
        '<div class="ob-geolock-bar" aria-label="Sovereign Inner 3-Words GIS, OSINT Geo-Beacons, and Google Earth Supercharge">',
        '  <span style="font-size:10px;color:#9ca3af;font-weight:700">/// INNER 3-WORDS:</span>',
        '  <input type="text" id="ob-tri-input" class="ob-tri-input" value="///diamond.graphene.lens" spellcheck="false" title="Type any Gaia ///word.word.word or lat,lon and press Enter to lock globally">',
        '  <button type="button" class="ob-btn" id="ob-tri-go">Lock ///</button>',
        '  <select id="ob-beacon-sel" class="ob-beacon-sel" aria-label="Select Reality, \u03C0-Body, grapheneGate, or OSINT Geo-Beacon"></select>',
        '  <a id="ob-ge-3d" class="ob-earth-link" href="https://earth.google.com/web/@41.633,24.782,12000000a,0d,35y,0h,0t,0r" target="_blank" rel="noopener" title="Google Earth \xB7 public VPS triangle \xB7 LAN private">\u{1F30D} Google Earth public \u2197</a>',
        '  <a id="ob-ge-sv" class="ob-earth-link sv" href="https://www.google.com/maps/@?api=1&amp;map_action=pano&amp;viewpoint=42.7318,-84.5548" target="_blank" rel="noopener" title="Drop straight into Google Street View infrastructure layer (streetlights, utility covers, storm drains, signage)">\u{1F6E3}\uFE0F Street View OSINT \u2197</a>',
        '  <button type="button" class="ob-btn" id="ob-export-kml" title="Download KML layer of all \u03C0-Body Gates, grapheneGate, MSU Science, and 113K-edge OSINT Geo-Beacons for Google Earth Projects">\u{1F4E5} .KML \u2192 Google Earth</button>',
        "</div>",
        '<div class="ob-grid">',
        '  <div class="ob-card ob-left-col">',
        '    <div class="ob-card-head">',
        "      <strong>\u{1F40D} Eternal Outer Cron \xB7 Cross-Section (r, \u03B8)</strong>",
        '      <span id="ob-cron-clock">00:00:00 UTC \xB7 \u03C6 0.618</span>',
        "    </div>",
        '    <div class="ob-canvas-wrap"><canvas id="ob-circle-cv" width="520" height="520"></canvas></div>',
        '    <div class="ob-card-head" style="font-size:9.5px;color:#6b7280">',
        "      <span>Center = +90\xB0N / Null Plumb \xB7 Rim = -90\xB0S + 7 Cron Rings (1s\u219223h56m)</span>",
        "      <span>Click any Dot to lock orthogonal axes</span>",
        "    </div>",
        "  </div>",
        '  <div class="ob-right-col" style="display:flex;flex-direction:column;gap:10px;min-width:0">',
        '    <div class="ob-card ob-merc-card">',
        '      <div class="ob-card-head">',
        "        <strong>\u229E GIS/GPS HUD \xB7 conformal Mercator \xB7 live sky</strong>",
        '        <span>Drag pan \xB7 wheel = breath \xB7 Ctrl-wheel = zoom \xB7 <button type="button" id="ob-merc-reset" style="background:none;border:none;color:#60a5fa;cursor:pointer;font:inherit;padding:0">Reset world</button></span>',
        "      </div>",
        '      <canvas id="ob-merc-cv" width="820" height="400"></canvas>',
        "    </div>",
        '    <div class="ob-card ob-matrix-card">',
        '      <div class="ob-card-head">',
        "        <strong>\xB7 Dot (0D Impulse) \u27C2 \u229E Orthogonal Matrix (8 Layers \xD7 8 Cron Octants)</strong>",
        '        <span id="ob-eigen-label">|\u03C8\u27E9 = L1 GROUND \u2297 06h\xB7Home</span>',
        "      </div>",
        '      <div class="ob-matrix-wrap">' + buildMatrixHTML() + "</div>",
        "    </div>",
        "  </div>",
        "</div>",
        '<div class="ob-spectrum-strip" id="ob-spectrum-strip" aria-label="Visible Solar Spectrum 700nm to 393nm mapped to Audio Pitch"></div>',
        '<div class="ob-readout" id="ob-readout"></div>'
      ].join("\n");
      if (!existing) {
        let stage = D.getElementById("hud-stage") || D.body;
        stage.insertBefore(secEl, stage.firstChild);
      }
      circleCv = D.getElementById("ob-circle-cv");
      mercCv = D.getElementById("ob-merc-cv");
      matrixTbody = D.getElementById("ob-matrix-body");
      specStrip = D.getElementById("ob-spectrum-strip");
      readoutEl = D.getElementById("ob-readout");
      buildSpectrumStrip();
      bindInteractions();
      return secEl;
    }
    function buildSpectrumStrip() {
      if (!specStrip) return;
      specStrip.innerHTML = SOLAR_BANDS.map(function(b, idx) {
        return '<button type="button" class="ob-spec-band" data-band="' + idx + '" title="' + b.nm + " nm (" + b.name + ") \u2192 40th-octave pitch " + b.hz + " Hz (" + b.note + ') \u2014 click to hear"><div class="ob-spec-swatch" style="background:' + b.hex + '"></div><span class="ob-spec-nm">' + b.nm + 'nm</span><span class="ob-spec-hz">' + b.note + "\xB7" + Math.round(b.hz) + "Hz</span></button>";
      }).join("");
    }
    function updateControlPills() {
      if (!secEl) return;
      secEl.setAttribute("data-ob-mode", state.mode);
      Array.prototype.forEach.call(secEl.querySelectorAll("[data-mode]"), function(b) {
        b.classList.toggle("active", b.getAttribute("data-mode") === state.mode);
      });
      let bm = D.getElementById("ob-tog-meteo");
      if (bm) bm.classList.toggle("active", state.showMeteo);
      let bs = D.getElementById("ob-tog-spec");
      if (bs) bs.classList.toggle("active", state.showSpectrum);
      if (specStrip) specStrip.style.display = state.showSpectrum ? "grid" : "none";
      let bc = D.getElementById("ob-play-chord");
      if (bc) bc.classList.toggle("active", state.soundArmed);
      let bw = D.getElementById("ob-live-wx");
      if (bw) {
        bw.classList.toggle("active", state.liveWeatherSynced);
        bw.textContent = state.liveWeatherSynced ? "\u2713 Live Sky hPa" : "\u{1F504} Live Sky hPa";
      }
    }
    function syncGeoLockUI(lat, lon, label, triOverride) {
      let tri = triOverride || encodeTriWord(lat, lon);
      let tInp = D.getElementById("ob-tri-input");
      if (tInp && D.activeElement !== tInp) tInp.value = tri;
      let g3 = D.getElementById("ob-ge-3d");
      if (g3) {
        g3.href = googleEarth3dUrl(lat, lon, state.mercZoom > 3 ? 280 : 650);
        g3.title = "Open " + (label || tri) + " in Google Earth 3D (" + lat.toFixed(5) + ", " + lon.toFixed(5) + ")";
      }
      let gsv = D.getElementById("ob-ge-sv");
      if (gsv) {
        gsv.href = googleStreetViewUrl(lat, lon);
        gsv.title = "Open Google Street View OSINT layer at " + (label || tri);
      }
    }
    function populateBeaconSelect() {
      let sel = D.getElementById("ob-beacon-sel");
      if (!sel) return;
      sel.innerHTML = state.beacons.map(function(b, idx) {
        let icon = b.kind === "pi" ? "\u{1F48E} " : b.kind === "science" ? "\u{1F9EC} " : "\u{1F3AF} ";
        return '<option value="' + idx + '">' + icon + b.label + " (" + (b.tri || encodeTriWord(b.lat, b.lon)) + ")</option>";
      }).join("");
    }
    function selectBeacon(bIdx, zoomIn) {
      let b = state.beacons[bIdx];
      if (!b) return;
      state.activeBeacon = b;
      let selEl = D.getElementById("ob-beacon-sel");
      if (selEl) selEl.value = String(bIdx);
      if (zoomIn) {
        state.mercZoom = Math.max(state.mercZoom, 7.2);
        state.mercCenterLon = b.lon;
        state.mercCenterY = clamp(latToMercNorm(b.lat), 0.14, 0.86);
      }
      syncGeoLockUI(b.lat, b.lon, b.label, b.tri);
      let ms = nowMs();
      let sm = getSunMoon(ms);
      let alt = solarAltitudeDeg(b.lat, b.lon, sm.sun);
      playSolarBand(bandForAltitude(alt), 0.45);
    }
    function selectFleetDot(idx, playTone) {
      state.selectedIdx = clamp(idx, 0, FLEET_CLOUDS.length - 1);
      state.activeBeacon = null;
      let st = FLEET_CLOUDS[state.selectedIdx];
      syncGeoLockUI(st.lat, st.lon, st.name);
      let ms = nowMs();
      let sm = getSunMoon(ms);
      let alt = solarAltitudeDeg(st.lat, st.lon, sm.sun);
      let band = bandForAltitude(alt);
      if (playTone) {
        state.soundArmed = true;
        playSolarBand(band, 0.55);
        updateControlPills();
      }
      if (matrixTbody) {
        Array.prototype.forEach.call(matrixTbody.querySelectorAll("td"), function(td) {
          let r = +td.getAttribute("data-r");
          let c = +td.getAttribute("data-c");
          let isDot = r === st.row && c === st.col;
          let isAxis = r === st.row || c === st.col;
          td.classList.toggle("ortho-dot", isDot);
          td.classList.toggle("ortho-axis", !isDot && isAxis);
        });
      }
      if (specStrip) {
        Array.prototype.forEach.call(specStrip.querySelectorAll(".ob-spec-band"), function(el, i) {
          el.classList.toggle("lit", SOLAR_BANDS[i] === band);
        });
      }
      let eigenEl = D.getElementById("ob-eigen-label");
      if (eigenEl) {
        eigenEl.textContent = "|\u03C8\u27E9 = " + LAYERS[st.row].short + " \u2297 " + OCTANTS[st.col].code + " \u2192 " + st.name;
      }
      if (playTone && W.NestGateHooks && typeof W.NestGateHooks.pull === "function") {
        try {
          W.NestGateHooks.pull(st.hook || "?", st.organ || "signal", {});
        } catch (e) {
        }
      }
      updateReadout(st, ms, sm, alt, band);
    }
    function updateReadout(st, ms, sm, alt, band) {
      if (!readoutEl) return;
      let wx = computeStationWeather(st, ms);
      let targetLat = state.activeBeacon ? state.activeBeacon.lat : st.lat;
      let targetLon = state.activeBeacon ? state.activeBeacon.lon : st.lon;
      let targetName = state.activeBeacon ? state.activeBeacon.label : st.name;
      let tri = state.activeBeacon && state.activeBeacon.tri || encodeTriWord(targetLat, targetLon);
      let latStr = Math.abs(targetLat).toFixed(4) + "\xB0" + (targetLat >= 0 ? "N" : "S");
      let lonStr = Math.abs(targetLon).toFixed(4) + "\xB0" + (targetLon >= 0 ? "E" : "W");
      readoutEl.innerHTML = [
        "<span><b>\xB7 LOCK:</b> " + targetName + " (" + latStr + ", " + lonStr + ') \xB7 <code style="color:#4ade80">' + tri + "</code></span>",
        '<span class="ob-pill-stat"><b>\u229E MATRIX:</b> Row ' + (st.row + 1) + " (" + LAYERS[st.row].id + ") \xD7 Col " + (st.col + 1) + " (" + OCTANTS[st.col].code + ")</span>",
        '<span class="ob-pill-stat"><b>\u2601\uFE0F METEO:</b> ' + wx.glyph + " " + wx.hpa + " hPa (" + wx.sys + ") \xB7 Wind " + wx.deg + "\xB0 @ " + wx.kt + " kt \xB7 " + wx.temp + "\xB0C</span>",
        '<span class="ob-pill-stat" style="border-color:' + band.hex + '"><b>\u2600\uFE0F\u2192\u{1F50A} SUN:</b> ' + band.nm + " nm (" + band.note + " \xB7 " + band.hz + " Hz)</span>"
      ].join(" ");
    }
    function bindInteractions() {
      if (!secEl) return;
      function on(id, ev, fn) {
        let el = D.getElementById(id);
        if (el) el.addEventListener(ev, fn);
      }
      Array.prototype.forEach.call(secEl.querySelectorAll("[data-mode]"), function(b) {
        b.addEventListener("click", function() {
          state.mode = b.getAttribute("data-mode");
          updateControlPills();
        });
      });
      on("ob-tog-meteo", "click", function() {
        state.showMeteo = !state.showMeteo;
        updateControlPills();
      });
      on("ob-tog-spec", "click", function() {
        state.showSpectrum = !state.showSpectrum;
        updateControlPills();
      });
      on("ob-play-chord", "click", playSolarChord);
      on("ob-live-wx", "click", syncLiveMeteorology);
      on("ob-merc-reset", "click", function() {
        if (W.GaiaGisHud) W.GaiaGisHud.zoomGis("world");
        else {
          state.mercZoom = 1;
          state.mercCenterLon = 20;
          state.mercCenterY = 0.44;
        }
      });
      on("ob-zoom-gis", "click", function() {
        if (W.GaiaGisHud) W.GaiaGisHud.zoomGis("tri");
        else {
          state.mercZoom = 2.15;
          state.mercCenterLon = 20;
          state.mercCenterY = 0.42;
        }
      });
      on("ob-export-kml", "click", exportGaiaKml);
      let bSel = D.getElementById("ob-beacon-sel");
      if (bSel) {
        populateBeaconSelect();
        bSel.addEventListener("change", function() {
          selectBeacon(+bSel.value, true);
        });
      }
      let runTriSearch = function() {
        let inp = D.getElementById("ob-tri-input");
        if (!inp) return;
        let res = decodeTriWord(inp.value);
        if (res) {
          state.activeBeacon = res.beacon || { id: "custom-tri", kind: "pi", tri: encodeTriWord(res.lat, res.lon), label: "Locked Point", lat: res.lat, lon: res.lon };
          state.mercZoom = Math.max(state.mercZoom, 6);
          state.mercCenterLon = res.lon;
          state.mercCenterY = clamp(latToMercNorm(res.lat), 0.14, 0.86);
          syncGeoLockUI(res.lat, res.lon, state.activeBeacon.label, state.activeBeacon.tri);
        }
      };
      on("ob-tri-go", "click", runTriSearch);
      on("ob-tri-input", "keydown", function(e) {
        if (e.key === "Enter") runTriSearch();
      });
      if (specStrip) {
        specStrip.addEventListener("click", function(e) {
          let btn = e.target.closest("[data-band]");
          if (!btn) return;
          state.soundArmed = true;
          playSolarBand(SOLAR_BANDS[+btn.getAttribute("data-band")], 0.75);
          updateControlPills();
        });
      }
      if (matrixTbody) {
        matrixTbody.addEventListener("click", function(e) {
          let td = e.target.closest("td[data-r]");
          if (!td) return;
          let cIdx = +td.getAttribute("data-cloud");
          if (cIdx >= 0) {
            selectFleetDot(cIdx, true);
          } else {
            let r = +td.getAttribute("data-r"), c = +td.getAttribute("data-c");
            state.hoverCell = { row: r, col: c };
            let band = SOLAR_BANDS[(r + c) % SOLAR_BANDS.length];
            state.soundArmed = true;
            playSolarBand(band, 0.45);
            updateControlPills();
          }
        });
      }
      if (circleCv) circleCv.addEventListener("click", function(e) {
        let r = circleCv.getBoundingClientRect();
        let sx = (e.clientX - r.left) * (circleCv.width / r.width);
        let sy = (e.clientY - r.top) * (circleCv.height / r.height);
        let cx = circleCv.width / 2, cy = circleCv.height / 2, R = Math.min(cx, cy) - 8;
        let best = -1, bestD = 9999;
        let asGlobe = state.mode !== "ouroboros";
        let earthR = R * (asGlobe ? 0.92 : 0.81);
        FLEET_CLOUDS.forEach(function(st, idx) {
          let p = asGlobe && B.projectGlobe ? B.projectGlobe(st.lat, st.lon, cx, cy, earthR) : projectOuroboros(st.lat, st.lon, cx, cy, R);
          if (!p) return;
          let d = Math.hypot(p.x - sx, p.y - sy);
          if (d < bestD) {
            bestD = d;
            best = idx;
          }
        });
        if (best >= 0 && bestD < 44) selectFleetDot(best, true);
      });
      if (!mercCv) return;
      mercCv.addEventListener("pointerdown", function(e) {
        state.draggingMerc = true;
        state.dragStart = { x: e.clientX, y: e.clientY, lon: state.mercCenterLon, cy: state.mercCenterY, moved: false };
        try {
          mercCv.setPointerCapture(e.pointerId);
        } catch (_) {
        }
      });
      mercCv.addEventListener("pointermove", function(e) {
        if (!state.draggingMerc || !state.dragStart) return;
        let dx = e.clientX - state.dragStart.x;
        let dy = e.clientY - state.dragStart.y;
        if (Math.hypot(dx, dy) > 4) state.dragStart.moved = true;
        let r = mercCv.getBoundingClientRect();
        state.mercCenterLon = wrapLon(state.dragStart.lon - dx / r.width * (360 / state.mercZoom));
        state.mercCenterY = clamp(state.dragStart.cy - dy / r.height / state.mercZoom, 0.12, 0.88);
      });
      mercCv.addEventListener("pointerup", function(e) {
        let wasMoved = state.dragStart && state.dragStart.moved;
        state.draggingMerc = false;
        if (!wasMoved) {
          let r = mercCv.getBoundingClientRect();
          let sx = (e.clientX - r.left) * (mercCv.width / r.width);
          let sy = (e.clientY - r.top) * (mercCv.height / r.height);
          let pad = { x: 0, y: 22, w: mercCv.width, h: mercCv.height - 44 };
          let bestB = -1, bestBD = 9999;
          state.beacons.forEach(function(b, bIdx) {
            let bp = projectMercator(b.lat, b.lon, pad);
            let bd = Math.hypot(bp.x - sx, bp.y - sy);
            if (bd < bestBD) {
              bestBD = bd;
              bestB = bIdx;
            }
          });
          let best = -1, bestD = 9999;
          FLEET_CLOUDS.forEach(function(st, idx) {
            let p = projectMercator(st.lat, st.lon, pad);
            let d = Math.hypot(p.x - sx, p.y - sy);
            if (d < bestD) {
              bestD = d;
              best = idx;
            }
          });
          if (bestB >= 0 && bestBD < 18 && bestBD <= bestD) {
            selectBeacon(bestB, false);
          } else if (best >= 0 && bestD < 26) {
            selectFleetDot(best, true);
          } else if (sy >= pad.y && sy <= pad.y + pad.h) {
            let u = (sx - pad.x) / pad.w;
            let v = (sy - pad.y) / pad.h;
            let lonClick = wrapLon(state.mercCenterLon + (u - 0.5) * (360 / state.mercZoom));
            let mercNormClick = clamp(state.mercCenterY + (v - 0.5) / state.mercZoom, 0.02, 0.98);
            let yMerc = (0.5 - mercNormClick) * (2 * MERC_MAX_Y);
            let latClick = clamp((2 * Math.atan(Math.exp(yMerc)) - Math.PI / 2) / DEG, -85, 85);
            let triClick = encodeTriWord(latClick, lonClick);
            state.activeBeacon = {
              id: "click-cell",
              kind: "pi",
              tri: triClick,
              label: "3-Word Cell Lock",
              lat: latClick,
              lon: lonClick
            };
            syncGeoLockUI(latClick, lonClick, "3-Word Cell Lock", triClick);
          }
        }
      });
      mercCv.addEventListener("wheel", function(e) {
        e.preventDefault();
        let factor = e.deltaY < 0 ? 1.2 : 1 / 1.2;
        state.mercZoom = clamp(state.mercZoom * factor, 0.55, 48);
      }, { passive: false });
    }
    let _R = W.__GaiaOuroCreateRenderers({
      DEG,
      LAYERS,
      OCTANTS,
      CRON_RINGS,
      SOLAR_BANDS,
      FLEET_CLOUDS,
      JET_CORRIDORS,
      state,
      clamp,
      wrapLon,
      projectMercator,
      unprojectMercator,
      latToMercNorm,
      projectOuroboros,
      greatCirclePoints,
      solarAltitudeDeg,
      bandForAltitude,
      computeStationWeather,
      encodeTriWord,
      getCircleCv: function() {
        return circleCv;
      },
      getMercCv: function() {
        return mercCv;
      }
    });
    let drawOuroborosCircle = _R.drawOuroborosCircle;
    let drawMercatorMap = _R.drawMercatorMap;
    let spinning = false;
    function grabCv() {
      if (!secEl) secEl = D.getElementById("hud-ouroboros");
      if (!mercCv || !mercCv.isConnected) mercCv = D.getElementById("ob-merc-cv");
      if (!circleCv || !circleCv.isConnected) circleCv = D.getElementById("ob-circle-cv");
    }
    function frame() {
      spinning = true;
      grabCv();
      if (secEl && !secEl.classList.contains("hud-masked")) {
        state.animPhase = performance.now() / 1e4 % 1;
        let ms = nowMs();
        let sm = getSunMoon(ms);
        try {
          if (state.mode !== "mercator") drawOuroborosCircle(ms, sm);
          if (state.mode !== "ouroboros" && state.mode !== "matrix") drawMercatorMap(ms, sm);
        } catch (e) {
        }
        let sel = FLEET_CLOUDS[state.selectedIdx];
        if (sel) {
          let alt = solarAltitudeDeg(sel.lat, sel.lon, sm.sun);
          updateReadout(sel, ms, sm, alt, bandForAltitude(alt));
        }
      }
      W.requestAnimationFrame(frame);
    }
    function loadGeography() {
      fetch("/static/atlas-earth.json", { cache: "no-store" }).then(function(r) {
        return r.ok ? r.json() : null;
      }).then(function(j) {
        if (j && j.land) state.earth = j;
      }).catch(function() {
      });
      fetch("/static/atlas-pins.json").then(function(r) {
        return r.ok ? r.json() : null;
      }).then(function(j) {
        if (j && j.pins) state.pins = j.pins;
      }).catch(function() {
      });
      let geoUrl = /^hud\./i.test(W.location.hostname || "") ? "https://primals.eco/chiasm?beacons=1" : "/chiasm?beacons=1";
      fetch(geoUrl, { headers: { "Accept": "application/json" } }).then(function(r) {
        return r.ok ? r.json() : fetch("/api/geo-beacons").then(function(r2) {
          return r2.ok ? r2.json() : null;
        });
      }).then(function(j) {
        if (!j || !j.ok) return;
        let inv = j.investigation_gis || {};
        if (inv.graph_stats) state.osintStats = inv.graph_stats;
        let addrs = inv.geographic_pins && inv.geographic_pins.addresses || [];
        addrs.forEach(function(a) {
          if (typeof a.lat !== "number" || typeof a.lon !== "number") return;
          let exists = state.beacons.some(function(b) {
            return Math.abs(b.lat - a.lat) < 1e-3 && Math.abs(b.lon - a.lon) < 1e-3;
          });
          if (!exists) {
            state.beacons.push({
              id: a.id || "osint-" + state.beacons.length,
              kind: "osint",
              tri: encodeTriWord(a.lat, a.lon),
              label: "OSINT: " + (a.label || a.address || "Pin"),
              lat: a.lat,
              lon: a.lon,
              note: (a.address || "") + (a.role ? " \xB7 " + a.role : "")
            });
          }
        });
        populateBeaconSelect();
      }).catch(function() {
      });
    }
    function init() {
      try {
        injectStyles();
        buildSection();
      } catch (e) {
      }
      grabCv();
      loadGeography();
      try {
        selectFleetDot(5, false);
      } catch (e) {
      }
      let tabs = D.getElementById("hud-tabs");
      if (tabs) {
        Array.prototype.forEach.call(tabs.querySelectorAll("button"), function(b) {
          let txt = (b.textContent || "").toLowerCase();
          if (txt.indexOf("ouroboros") >= 0 || txt.indexOf("mercator") >= 0 || txt.indexOf("research") >= 0 || txt.indexOf("resume") >= 0) {
            b.setAttribute("data-ortho-primary", "1");
          }
        });
      }
      W.addEventListener("hashchange", function() {
        let h = (W.location.hash || "").replace("#", "").toLowerCase();
        if (h === "mercator" || h === "mercator-map") {
          state.mode = "mercator";
          updateControlPills();
          if (W.hudOne && typeof W.hudOne.show === "function") W.hudOne.show("ouroboros");
        } else if (h === "matrix" || h === "orthogonal") {
          state.mode = "matrix";
          updateControlPills();
          if (W.hudOne && typeof W.hudOne.show === "function") W.hudOne.show("ouroboros");
        }
      });
      let initHash = (W.location.hash || "").replace("#", "").toLowerCase();
      if (initHash === "mercator" || initHash === "mercator-map") {
        state.mode = "mercator";
        updateControlPills();
      } else if (initHash === "matrix" || initHash === "orthogonal") {
        state.mode = "matrix";
        updateControlPills();
      }
      W.requestAnimationFrame(frame);
    }
    W.GaiaOuroborosHUD = {
      selectDot: selectFleetDot,
      selectBeacon,
      encodeTriWord,
      decodeTriWord,
      exportKml: exportGaiaKml,
      lockGis: function(kind) {
        if (W.GaiaGisHud) W.GaiaGisHud.zoomGis(kind || "tri");
        else {
          state.mode = "mercator";
          state.mercZoom = 2.15;
          state.mercCenterLon = 20;
          updateControlPills();
        }
      },
      openGoogleEarthCurrent: function() {
        let lat = state.activeBeacon ? state.activeBeacon.lat : FLEET_CLOUDS[state.selectedIdx].lat;
        let lon = state.activeBeacon ? state.activeBeacon.lon : FLEET_CLOUDS[state.selectedIdx].lon;
        W.open(googleEarth3dUrl(lat, lon, 320), "_blank", "noopener");
      },
      setMode: function(m) {
        state.mode = m;
        updateControlPills();
        if (W.hudOne && typeof W.hudOne.show === "function") W.hudOne.show("ouroboros");
      },
      playChord: playSolarChord,
      syncWeather: syncLiveMeteorology,
      kick: function() {
        grabCv();
        if (!spinning) W.requestAnimationFrame(frame);
      }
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
  register("ouroboros-core", api);
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", () => boot());
  else boot();
})();
