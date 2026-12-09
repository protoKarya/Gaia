/* MEITOU protein · emitted from RNA petals/impact.ts · do not hand-edit */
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

  // src/petals/impact.ts
  var boot = () => {
  };
  (function() {
    let PI = Math.PI, TAU = PI * 2;
    let PAIRS = {};
    let IMPACTS = [];
    let MAX_IMPACTS = 24;
    let IMPACT_THRESHOLD = 0.035;
    let HEAT_DECAY = 0.92;
    let POTENTIAL_RATE = 3e-3;
    let audioCtx = null;
    let audioUnlocked = false;
    let masterGain = null;
    function ensureAudio() {
      if (audioCtx) return true;
      try {
        audioCtx = new (window.AudioContext || window.webkitAudioContext)();
        masterGain = audioCtx.createGain();
        masterGain.gain.value = 0.08;
        masterGain.connect(audioCtx.destination);
        audioUnlocked = true;
        return true;
      } catch (e) {
        return false;
      }
    }
    function unlockAudio() {
      if (audioUnlocked) return;
      ensureAudio();
      if (audioCtx && audioCtx.state === "suspended") {
        audioCtx.resume();
      }
    }
    document.addEventListener("click", unlockAudio, { once: false });
    document.addEventListener("touchstart", unlockAudio, { once: false });
    let TIMBRES = {
      orbit_orbit: { type: "sine", attack: 0.01, decay: 0.4, baseHz: 440 },
      // bell
      orbit_null: { type: "triangle", attack: 0.02, decay: 0.8, baseHz: 110 },
      // hum
      pendulum_fold: { type: "square", attack: 1e-3, decay: 0.05, baseHz: 880 },
      // tick
      pendulum_orbit: { type: "sine", attack: 0.01, decay: 0.3, baseHz: 330 },
      // chime
      heartbeat: { type: "sine", attack: 0.01, decay: 0.6, baseHz: 55 },
      // thump
      helix_align: { type: "sawtooth", attack: 0.05, decay: 1, baseHz: 165 },
      // drone
      default: { type: "sine", attack: 0.01, decay: 0.3, baseHz: 220 }
    };
    function playImpactSound(timbreKey, velocity, energy) {
      if (!audioCtx || audioCtx.state !== "running") return;
      let t = TIMBRES[timbreKey] || TIMBRES.default;
      let now = audioCtx.currentTime;
      let hz = t.baseHz * (1 + velocity * 2);
      hz = Math.max(40, Math.min(hz, 4e3));
      let osc = audioCtx.createOscillator();
      osc.type = t.type;
      osc.frequency.setValueAtTime(hz, now);
      osc.detune.setValueAtTime((Math.random() - 0.5) * 20, now);
      let env = audioCtx.createGain();
      let amp = Math.min(0.3, energy * 0.15);
      env.gain.setValueAtTime(0, now);
      env.gain.linearRampToValueAtTime(amp, now + t.attack);
      env.gain.exponentialRampToValueAtTime(1e-3, now + t.attack + t.decay);
      osc.connect(env);
      env.connect(masterGain);
      osc.start(now);
      osc.stop(now + t.attack + t.decay + 0.05);
    }
    let heatContainer = null;
    function ensureHeatContainer() {
      if (heatContainer) return heatContainer;
      heatContainer = document.createElement("div");
      heatContainer.id = "impact-heat-layer";
      heatContainer.style.cssText = "position:fixed;top:0;left:0;width:100%;height:100%;pointer-events:none;z-index:9996;overflow:hidden";
      document.body.appendChild(heatContainer);
      return heatContainer;
    }
    function createHeatSpot(x, y, color, intensity) {
      let container = ensureHeatContainer();
      let spot = document.createElement("div");
      spot.className = "impact-heat-spot";
      let size = 20 + intensity * 60;
      spot.style.cssText = "position:absolute;left:" + (x - size / 2) + "px;top:" + (y - size / 2) + "px;width:" + size + "px;height:" + size + "px;border-radius:50%;background:radial-gradient(circle," + color + " 0%,transparent 70%);opacity:" + Math.min(0.6, intensity * 0.3).toFixed(2) + ";mix-blend-mode:screen;transition:opacity 0.1s";
      spot.dataset.born = Date.now();
      spot.dataset.life = (1e3 + intensity * 2e3).toFixed(0);
      container.appendChild(spot);
      return spot;
    }
    function decayHeatSpots() {
      if (!heatContainer) return;
      let spots = heatContainer.querySelectorAll(".impact-heat-spot");
      let now = Date.now();
      for (let i = 0; i < spots.length; i++) {
        let age = now - parseInt(spots[i].dataset.born);
        let life = parseInt(spots[i].dataset.life);
        if (age > life) {
          spots[i].remove();
        } else {
          let fade = 1 - age / life;
          spots[i].style.opacity = (fade * 0.4).toFixed(3);
        }
      }
    }
    function blendColors(c1, c2) {
      let r1 = parseInt(c1.slice(1, 3), 16), g1 = parseInt(c1.slice(3, 5), 16), b1 = parseInt(c1.slice(5, 7), 16);
      let r2 = parseInt(c2.slice(1, 3), 16), g2 = parseInt(c2.slice(3, 5), 16), b2 = parseInt(c2.slice(5, 7), 16);
      let r = Math.min(255, r1 + r2), g = Math.min(255, g1 + g2), b = Math.min(255, b1 + b2);
      return "rgb(" + r + "," + g + "," + b + ")";
    }
    function createColorFlash(x, y, c1, c2, intensity) {
      let container = ensureHeatContainer();
      let flash = document.createElement("div");
      let blended = blendColors(c1, c2);
      let size = 6 + intensity * 12;
      flash.style.cssText = "position:absolute;left:" + (x - size / 2) + "px;top:" + (y - size / 2) + "px;width:" + size + "px;height:" + size + "px;border-radius:50%;background:" + blended + ";opacity:" + Math.min(0.7, intensity * 0.4).toFixed(2) + ";mix-blend-mode:screen;pointer-events:none;animation:impact-flash 0.6s ease-out forwards";
      container.appendChild(flash);
      setTimeout(function() {
        if (flash.parentNode) flash.remove();
      }, 700);
    }
    (function injectCSS() {
      if (document.getElementById("impact-css")) return;
      let style = document.createElement("style");
      style.id = "impact-css";
      style.textContent = "@keyframes impact-flash{0%{transform:scale(1);opacity:0.7}50%{transform:scale(2.5);opacity:0.4}100%{transform:scale(4);opacity:0}}@keyframes impact-ripple{0%{transform:scale(0);opacity:0.5;border-width:2px}100%{transform:scale(3);opacity:0;border-width:0.5px}}";
      document.head.appendChild(style);
    })();
    function gatherBodies() {
      let bodies = [];
      let vw = window.innerWidth, vh = window.innerHeight;
      let orbitNames = ["real", "imaginary", "mechanical", "unreal"];
      let orbitColors = ["#3fb950", "#d2a8ff", "#8b9ba8", "#f0883e"];
      for (let oi = 0; oi < orbitNames.length; oi++) {
        let dot = document.getElementById("orbit-dot-" + orbitNames[oi]);
        if (dot) {
          let cx = parseFloat(dot.getAttribute("cx"));
          let cy = parseFloat(dot.getAttribute("cy"));
          let svg = dot.closest("svg");
          if (svg) {
            let rect = svg.getBoundingClientRect();
            bodies.push({
              id: "orbit-" + orbitNames[oi],
              type: "orbit",
              x: (rect.left + cx) / vw,
              y: (rect.top + cy) / vh,
              screenX: rect.left + cx,
              screenY: rect.top + cy,
              color: orbitColors[oi],
              mass: 1
            });
          }
        }
      }
      let nullColors = ["#3fb950", "#d2a8ff", "#8b9ba8"];
      for (let ni = 0; ni < 3; ni++) {
        let nDot = document.getElementById("pi-null-" + ni);
        if (nDot) {
          let ncx = parseFloat(nDot.getAttribute("cx"));
          let ncy = parseFloat(nDot.getAttribute("cy"));
          let nsvg = nDot.closest("svg");
          if (nsvg) {
            let nrect = nsvg.getBoundingClientRect();
            bodies.push({
              id: "null-" + ni,
              type: "null",
              x: (nrect.left + ncx) / vw,
              y: (nrect.top + ncy) / vh,
              screenX: nrect.left + ncx,
              screenY: nrect.top + ncy,
              color: nullColors[ni],
              mass: 0.5
              // lighter — they're null points
            });
          }
        }
      }
      let pDots = document.querySelectorAll("#pendulum-dots span");
      for (let pi = 0; pi < pDots.length; pi++) {
        let pLeft = parseFloat(pDots[pi].style.left) / 100;
        bodies.push({
          id: "pendulum-" + pi,
          type: "pendulum",
          x: pLeft,
          y: 0.5,
          // always on the 50% horizontal line
          screenX: pLeft * vw,
          screenY: vh * 0.5,
          color: "#d2a8ff",
          mass: 0.3
        });
      }
      let foldEl = document.getElementById("pendulum-fold");
      if (foldEl) {
        bodies.push({
          id: "fold-point",
          type: "fold",
          x: 0.5,
          y: 0.5,
          screenX: vw * 0.5,
          screenY: vh * 0.5,
          color: "#d2a8ff",
          mass: 2
          // heavy — the fold is significant
        });
      }
      let heartEl = document.getElementById("iron-peak-heart");
      if (heartEl) {
        let hRect = heartEl.getBoundingClientRect();
        bodies.push({
          id: "heartbeat",
          type: "heartbeat",
          x: (hRect.left + hRect.width / 2) / vw,
          y: (hRect.top + hRect.height / 2) / vh,
          screenX: hRect.left + hRect.width / 2,
          screenY: hRect.top + hRect.height / 2,
          color: "#f0883e",
          mass: 3
          // heavy — the heart drives everything
        });
      }
      let kRing = document.getElementById("kaleid-ring");
      if (kRing) {
        let kcx = parseFloat(kRing.getAttribute("cx"));
        let kcy = parseFloat(kRing.getAttribute("cy"));
        let ksvg = kRing.closest("svg");
        if (ksvg) {
          let krect = ksvg.getBoundingClientRect();
          bodies.push({
            id: "kaleid-center",
            type: "center",
            x: (krect.left + kcx) / vw,
            y: (krect.top + kcy) / vh,
            screenX: krect.left + kcx,
            screenY: krect.top + kcy,
            color: "#3fb950",
            mass: 1.5
          });
        }
      }
      let kleinOverlay = document.getElementById("klein-window-overlay");
      if (kleinOverlay) {
        let chromaDots = kleinOverlay.querySelectorAll('[style*="border-radius:50%"]');
        let chromaColors = ["#58a6ff", "#d2a8ff", "#3fb950", "#e85d3a", "#f0883e"];
        for (let ci = 0; ci < chromaDots.length; ci++) {
          let cRect = chromaDots[ci].getBoundingClientRect();
          bodies.push({
            id: "chroma-" + ci,
            type: "chroma",
            x: (cRect.left + cRect.width / 2) / vw,
            y: (cRect.top + cRect.height / 2) / vh,
            screenX: cRect.left + cRect.width / 2,
            screenY: cRect.top + cRect.height / 2,
            color: chromaColors[ci] || "#ffffff",
            mass: 0.2
          });
        }
      }
      return bodies;
    }
    let prevBodies = {};
    function detectCollisions(bodies) {
      let collisions = [];
      let currPositions = {};
      for (let b = 0; b < bodies.length; b++) {
        currPositions[bodies[b].id] = { x: bodies[b].x, y: bodies[b].y };
      }
      for (let i = 0; i < bodies.length; i++) {
        for (let j = i + 1; j < bodies.length; j++) {
          let a = bodies[i], bObj = bodies[j];
          let dx = a.x - bObj.x, dy = a.y - bObj.y;
          let dist = Math.sqrt(dx * dx + dy * dy);
          let pairKey = a.id + ":" + bObj.id;
          let pair = PAIRS[pairKey] || { kinetic: 0, latent: 0, potential: 0, lastDist: dist, impacted: false };
          let approach = pair.lastDist - dist;
          pair.kinetic = Math.max(0, approach);
          if (dist < IMPACT_THRESHOLD && !pair.impacted) {
            let energy = pair.kinetic + pair.potential;
            pair.latent += energy;
            pair.kinetic = 0;
            pair.potential = 0;
            pair.impacted = true;
            collisions.push({
              a,
              b: bObj,
              dist,
              energy,
              midX: (a.screenX + bObj.screenX) / 2,
              midY: (a.screenY + bObj.screenY) / 2
            });
          }
          if (dist > IMPACT_THRESHOLD * 1.5) {
            pair.impacted = false;
            if (approach > 0) {
              pair.potential += approach * POTENTIAL_RATE;
            }
          }
          pair.latent *= HEAT_DECAY;
          pair.lastDist = dist;
          PAIRS[pairKey] = pair;
        }
      }
      prevBodies = currPositions;
      return collisions;
    }
    function getTimbre(a, b) {
      let types = [a.type, b.type].sort().join("_");
      if (types.indexOf("orbit") !== -1 && types.indexOf("null") !== -1) return "orbit_null";
      if (types === "orbit_orbit") return "orbit_orbit";
      if (types.indexOf("pendulum") !== -1 && types.indexOf("fold") !== -1) return "pendulum_fold";
      if (types.indexOf("pendulum") !== -1 && types.indexOf("orbit") !== -1) return "pendulum_orbit";
      if (types.indexOf("heartbeat") !== -1) return "heartbeat";
      if (types.indexOf("helix") !== -1) return "helix_align";
      return "default";
    }
    function processImpacts(collisions) {
      for (let i = 0; i < collisions.length; i++) {
        let c = collisions[i];
        let timbre = getTimbre(c.a, c.b);
        let energy = Math.min(c.energy * 10, 3);
        playImpactSound(timbre, c.energy, energy);
        let heatColor = blendColors(c.a.color, c.b.color);
        createHeatSpot(c.midX, c.midY, heatColor, energy);
        createColorFlash(c.midX, c.midY, c.a.color, c.b.color, energy);
        IMPACTS.push({
          ts: Date.now(),
          a: c.a.id,
          b: c.b.id,
          energy,
          timbre
        });
        if (IMPACTS.length > MAX_IMPACTS) IMPACTS.shift();
      }
    }
    function createIndicator() {
      let el = document.getElementById("impact-indicator");
      if (el) return el;
      el = document.createElement("div");
      el.id = "impact-indicator";
      el.style.cssText = "position:fixed;top:12px;right:12px;z-index:9999;font:8px SF Mono,monospace;color:#484f58;pointer-events:none;opacity:0.5;text-align:right;max-width:180px";
      document.body.appendChild(el);
      return el;
    }
    function updateIndicator() {
      let el = createIndicator();
      if (!el) return;
      let totalKinetic = 0, totalLatent = 0, totalPotential = 0;
      let pairKeys = Object.keys(PAIRS);
      for (let i = 0; i < pairKeys.length; i++) {
        let p = PAIRS[pairKeys[i]];
        totalKinetic += p.kinetic;
        totalLatent += p.latent;
        totalPotential += p.potential;
      }
      let totalEnergy = totalKinetic + totalLatent + totalPotential;
      if (totalEnergy < 1e-3) totalEnergy = 0;
      let color = totalLatent > totalKinetic && totalLatent > totalPotential ? "#f0883e" : totalKinetic > totalPotential ? "#3fb950" : "#d2a8ff";
      let recentImpacts = IMPACTS.filter(function(imp) {
        return Date.now() - imp.ts < 5e3;
      }).length;
      el.style.color = color;
      el.innerHTML = "\u26A1 " + totalEnergy.toFixed(3) + '<br><span style="color:#3fb950">K:' + totalKinetic.toFixed(3) + '</span> <span style="color:#f0883e">L:' + totalLatent.toFixed(3) + '</span> <span style="color:#d2a8ff">P:' + totalPotential.toFixed(3) + "</span>" + (recentImpacts > 0 ? '<br><span style="color:#f0e68c">\u{1F4A5}' + recentImpacts + "</span>" : "") + (audioUnlocked ? "" : '<br><span style="color:#6e7681">\u{1F507} click for sound</span>');
      if (recentImpacts > 0) {
        el.style.opacity = "0.8";
        setTimeout(function() {
          el.style.opacity = "0.5";
        }, 300);
      }
    }
    let lastBeat = 0;
    function checkHeartbeatSync() {
      if (!window._ironPeak) return;
      let currentBeat = window._ironPeak.beatCount();
      if (currentBeat !== lastBeat) {
        lastBeat = currentBeat;
        let heartEl = document.getElementById("iron-peak-heart");
        if (heartEl) {
          let hRect = heartEl.getBoundingClientRect();
          let hx = hRect.left + hRect.width / 2;
          let hy = hRect.top + hRect.height / 2;
          createHeatSpot(hx, hy, "rgba(240,136,62,0.3)", 1.5);
          playImpactSound("heartbeat", 0.3, 1);
          IMPACTS.push({
            ts: Date.now(),
            a: "heartbeat",
            b: "all",
            energy: 1,
            timbre: "heartbeat"
          });
          if (IMPACTS.length > MAX_IMPACTS) IMPACTS.shift();
        }
      }
    }
    let lastHelixAngles = {};
    function checkHelixAlignment() {
      if (!window._helixTwist) return;
      let layers = window._helixTwist.findLayers();
      if (!layers || layers.length < 2) return;
      let TWIST_ANGLE = 45 / PI;
      for (let i = 0; i < layers.length - 1; i++) {
        let curr = i * TWIST_ANGLE % 180;
        let next = (i + 1) * TWIST_ANGLE % 180;
        let diff = Math.abs(curr - next);
        let key = "helix-" + i + ":" + (i + 1);
        let prev = lastHelixAngles[key] || diff;
        if (prev > 5 && diff < 3) {
          playImpactSound("helix_align", 0.1, 0.5);
          IMPACTS.push({
            ts: Date.now(),
            a: "helix-" + i,
            b: "helix-" + (i + 1),
            energy: 0.5,
            timbre: "helix_align"
          });
        }
        lastHelixAngles[key] = diff;
      }
    }
    let TECTONIC = {
      stuck: [],
      // bodies that haven't moved
      pressure: [],
      // pairs with high potential but no impact
      frozen: [],
      // bodies with expected motion but zero actual motion
      pinned: [],
      // bodies intentionally fixed
      plates: []
      // layer-pair tectonic states
    };
    let positionHistory = {};
    let HISTORY_LEN = 90;
    let STUCK_THRESHOLD = 5e-4;
    let PRESSURE_THRESHOLD = 0.01;
    function recordPositions(bodies) {
      let now = Date.now();
      for (let i = 0; i < bodies.length; i++) {
        let b = bodies[i];
        if (!positionHistory[b.id]) positionHistory[b.id] = [];
        positionHistory[b.id].push({ x: b.x, y: b.y, t: now });
        if (positionHistory[b.id].length > HISTORY_LEN) positionHistory[b.id].shift();
      }
    }
    function detectTectonics(bodies) {
      TECTONIC.stuck = [];
      TECTONIC.pressure = [];
      TECTONIC.frozen = [];
      for (let i = 0; i < bodies.length; i++) {
        let b = bodies[i];
        let hist = positionHistory[b.id];
        if (!hist || hist.length < 30) continue;
        let oldest = hist[0];
        let newest = hist[hist.length - 1];
        let travel = Math.sqrt(
          Math.pow(newest.x - oldest.x, 2) + Math.pow(newest.y - oldest.y, 2)
        );
        if (travel < STUCK_THRESHOLD) {
          let shouldMove = b.type === "orbit" || b.type === "null" || b.type === "pendulum";
          if (shouldMove) {
            TECTONIC.frozen.push({
              id: b.id,
              type: b.type,
              travel,
              screenX: b.screenX,
              screenY: b.screenY,
              color: b.color
            });
          } else {
            TECTONIC.stuck.push({
              id: b.id,
              type: b.type,
              travel
            });
          }
        }
      }
      let pairKeys = Object.keys(PAIRS);
      for (let p = 0; p < pairKeys.length; p++) {
        let pair = PAIRS[pairKeys[p]];
        if (pair.potential > PRESSURE_THRESHOLD && !pair.impacted) {
          TECTONIC.pressure.push({
            pair: pairKeys[p],
            potential: pair.potential,
            building: true
          });
        }
      }
      let pinnedSvg = document.querySelector(".null-pinned");
      if (pinnedSvg) {
        TECTONIC.pinned = [{ id: "null-center", reason: "user-pinned" }];
      }
      detectPlates();
    }
    function detectPlates() {
      TECTONIC.plates = [];
      if (!window._helixTwist) return;
      let layers = window._helixTwist.findLayers();
      if (!layers || layers.length < 2) return;
      for (let i = 0; i < layers.length - 1; i++) {
        let dir1 = i % 2 === 0 ? 1 : -1;
        let dir2 = (i + 1) % 2 === 0 ? 1 : -1;
        let type;
        if (dir1 !== dir2) {
          type = "transform";
        } else if (dir1 === 1) {
          type = "subduction";
        } else {
          type = "divergence";
        }
        TECTONIC.plates.push({
          layers: [layers[i].name, layers[i + 1].name],
          type,
          friction: type === "transform" ? 0.1 : type === "subduction" ? 0.8 : 0.3
        });
      }
    }
    TIMBRES.frozen_thaw = { type: "triangle", attack: 0.1, decay: 2, baseHz: 65 };
    TIMBRES.pressure_release = { type: "sawtooth", attack: 0.02, decay: 0.8, baseHz: 85 };
    TIMBRES.tectonic_shift = { type: "sine", attack: 0.3, decay: 3, baseHz: 40 };
    function processTectonics() {
      for (let f = 0; f < TECTONIC.frozen.length; f++) {
        let frozen = TECTONIC.frozen[f];
        createHeatSpot(
          frozen.screenX,
          frozen.screenY,
          "rgba(88,166,255,0.15)",
          0.3
        );
      }
      for (let p = 0; p < TECTONIC.pressure.length; p++) {
        let press = TECTONIC.pressure[p];
        if (press.potential > PRESSURE_THRESHOLD * 3) {
          playImpactSound("pressure_release", 0.05, press.potential);
        }
      }
    }
    function updateTectonicIndicator() {
      let el = document.getElementById("tectonic-indicator");
      if (!el) {
        el = document.createElement("div");
        el.id = "tectonic-indicator";
        el.style.cssText = "position:fixed;bottom:52px;right:12px;z-index:9999;font:7px SF Mono,monospace;color:#484f58;pointer-events:none;opacity:0.4;text-align:right;max-width:140px";
        document.body.appendChild(el);
      }
      let parts = [];
      if (TECTONIC.frozen.length > 0)
        parts.push('<span style="color:#58a6ff">\u2744' + TECTONIC.frozen.length + "</span>");
      if (TECTONIC.stuck.length > 0)
        parts.push('<span style="color:#8b6914">\u25AA' + TECTONIC.stuck.length + "</span>");
      if (TECTONIC.pressure.length > 0)
        parts.push('<span style="color:#f85149">\u2B06' + TECTONIC.pressure.length + "</span>");
      if (TECTONIC.pinned.length > 0)
        parts.push('<span style="color:#d2a8ff">\u{1F4CC}' + TECTONIC.pinned.length + "</span>");
      let plateTypes = {};
      for (let t = 0; t < TECTONIC.plates.length; t++) {
        plateTypes[TECTONIC.plates[t].type] = (plateTypes[TECTONIC.plates[t].type] || 0) + 1;
      }
      let plateStr = "";
      if (plateTypes.transform) plateStr += "\u21CC" + plateTypes.transform;
      if (plateTypes.subduction) plateStr += " \u2935" + plateTypes.subduction;
      if (plateTypes.divergence) plateStr += " \u2934" + plateTypes.divergence;
      el.innerHTML = parts.length > 0 ? parts.join(" ") + (plateStr ? "<br>" + plateStr : "") : "";
    }
    let frameCount = 0;
    function tick(t) {
      frameCount++;
      let bodies = gatherBodies();
      recordPositions(bodies);
      let collisions = detectCollisions(bodies);
      if (collisions.length > 0) {
        processImpacts(collisions);
      }
      if (frameCount % 3 === 0) {
        decayHeatSpots();
      }
      if (frameCount % 30 === 0) {
        checkHeartbeatSync();
      }
      if (frameCount % 60 === 0) {
        checkHelixAlignment();
      }
      if (frameCount % 45 === 0) {
        detectTectonics(bodies);
        processTectonics();
      }
      if (frameCount % 20 === 0) {
        updateIndicator();
        updateTectonicIndicator();
      }
      requestAnimationFrame(tick);
    }
    window._impact = {
      pairs: function() {
        return PAIRS;
      },
      impacts: function() {
        return IMPACTS;
      },
      bodies: gatherBodies,
      tectonic: function() {
        return TECTONIC;
      },
      energy: function() {
        let k = 0, l = 0, p = 0;
        let keys = Object.keys(PAIRS);
        for (let i = 0; i < keys.length; i++) {
          k += PAIRS[keys[i]].kinetic;
          l += PAIRS[keys[i]].latent;
          p += PAIRS[keys[i]].potential;
        }
        return { kinetic: k, latent: l, potential: p, total: k + l + p };
      },
      mute: function() {
        if (masterGain) masterGain.gain.value = 0;
      },
      unmute: function() {
        if (masterGain) masterGain.gain.value = 0.08;
      },
      volume: function(v) {
        if (masterGain) masterGain.gain.value = Math.max(0, Math.min(1, v));
      }
    };
    function __bootInner() {
      createIndicator();
      requestAnimationFrame(tick);
    }
    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", function() {
        setTimeout(boot, 3500);
      });
    } else {
      setTimeout(boot, 3500);
    }
    boot = __bootInner;
  })();
  var api = {
    v: 2,
    rna: true,
    boot: () => boot(),
    stack: STACK_LAW
  };
  register("impact", api);
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", () => boot());
  else boot();
})();
