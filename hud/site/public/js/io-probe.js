/* MEITOU protein · emitted from RNA petals/io-probe.ts · do not hand-edit */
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

  // src/petals/io-probe.ts
  var boot = () => {
  };
  (function() {
    const IO = {
      channels: {},
      ts: Date.now(),
      probed: false,
      // === PROBE ===
      probe: function() {
        const ch = {};
        ch.display = {
          direction: "output",
          type: "visual",
          active: true,
          width: window.innerWidth,
          height: window.innerHeight,
          dpr: window.devicePixelRatio || 1,
          orientation: screen.orientation ? screen.orientation.type : window.innerWidth > window.innerHeight ? "landscape" : "portrait",
          colorDepth: screen.colorDepth || 24,
          bandwidth: window.innerWidth * window.innerHeight * (window.devicePixelRatio || 1)
        };
        const hasTouch = "ontouchstart" in window || navigator.maxTouchPoints > 0;
        ch.touch = {
          direction: "input",
          type: "tactile",
          active: hasTouch,
          points: navigator.maxTouchPoints || 0,
          coarse: matchMedia("(pointer: coarse)").matches,
          bandwidth: hasTouch ? navigator.maxTouchPoints * 60 : 0
          // touches × framerate
        };
        const hasFinePointer = matchMedia("(pointer: fine)").matches;
        const hasHover = matchMedia("(hover: hover)").matches;
        ch.mouse = {
          direction: "input",
          type: "pointer",
          active: hasFinePointer,
          hover: hasHover,
          fine: hasFinePointer,
          bandwidth: hasFinePointer ? 1e3 : 0
          // ~1000 Hz polling
        };
        ch.keyboard = {
          direction: "input",
          type: "symbolic",
          active: !hasTouch || hasFinePointer,
          // likely has physical keyboard
          virtual: hasTouch && !hasFinePointer,
          // likely virtual keyboard
          bandwidth: 15
          // ~15 wpm average
        };
        ch.speaker = {
          direction: "output",
          type: "audio",
          active: typeof AudioContext !== "undefined" || typeof webkitAudioContext !== "undefined",
          bandwidth: 44100
          // sample rate
        };
        ch.mic = {
          direction: "input",
          type: "audio",
          active: !!(navigator.mediaDevices && navigator.mediaDevices.getUserMedia),
          mirror: "speaker",
          // a speaker from the other side
          bandwidth: 44100,
          // don't probe permission until user asks
          permitted: null
        };
        ch.camera = {
          direction: "input",
          type: "visual",
          active: !!(navigator.mediaDevices && navigator.mediaDevices.getUserMedia),
          mirror: "display",
          // a display from the other side
          bandwidth: 0,
          permitted: null
        };
        ch.gyro = {
          direction: "input",
          type: "spatial",
          active: typeof DeviceOrientationEvent !== "undefined",
          bandwidth: hasTouch ? 60 : 0
          // usually only on mobile
        };
        ch.vibrate = {
          direction: "output",
          type: "tactile",
          active: typeof navigator.vibrate === "function",
          mirror: "touch",
          // touch from the other side
          bandwidth: 1
          // binary on/off
        };
        const conn = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
        ch.network = {
          direction: "bidirectional",
          type: "data",
          active: navigator.onLine,
          effectiveType: conn ? conn.effectiveType : "unknown",
          downlink: conn ? conn.downlink : null,
          // Mbps
          rtt: conn ? conn.rtt : null,
          // ms
          saveData: conn ? conn.saveData : false,
          bandwidth: conn ? conn.downlink * 1e6 : null
        };
        ch.storage = {
          direction: "bidirectional",
          type: "persistence",
          active: typeof localStorage !== "undefined",
          quota: null,
          // probe async below
          bandwidth: 1e7
          // ~10MB/s for localStorage
        };
        ch.battery = {
          direction: "input",
          type: "energy",
          active: typeof navigator.getBattery === "function",
          level: null,
          charging: null
        };
        ch.gps = {
          direction: "input",
          type: "position",
          active: typeof navigator.geolocation !== "undefined",
          permitted: null,
          bandwidth: 1
          // 1 Hz update rate
        };
        this.channels = ch;
        this.ts = Date.now();
        this.probed = true;
        this._probeAsync();
        return ch;
      },
      _probeAsync: async function() {
        if (navigator.getBattery) {
          try {
            const batt = await navigator.getBattery();
            this.channels.battery.level = batt.level;
            this.channels.battery.charging = batt.charging;
            this.channels.battery.active = true;
          } catch (e) {
          }
        }
        if (navigator.storage && navigator.storage.estimate) {
          try {
            const est = await navigator.storage.estimate();
            this.channels.storage.quota = est.quota;
            this.channels.storage.usage = est.usage;
          } catch (e) {
          }
        }
        window.dispatchEvent(new CustomEvent("io-probed", { detail: this }));
      },
      // === CLASSIFY ===
      // What kind of surface is this?
      classify: function() {
        const ch = this.channels;
        if (!this.probed) this.probe();
        const surface = {
          // Input capabilities
          canTouch: ch.touch.active,
          canPoint: ch.mouse.active,
          canType: ch.keyboard.active && !ch.keyboard.virtual,
          canSpeak: ch.mic.active,
          canSee: ch.camera.active,
          canMove: ch.gyro.active,
          // Output capabilities
          canShow: ch.display.active,
          canSound: ch.speaker.active,
          canVibrate: ch.vibrate.active,
          // Display metrics
          viewport: ch.display.width * ch.display.height,
          dpr: ch.display.dpr,
          orientation: ch.display.orientation,
          // Network
          online: ch.network.active,
          fast: ch.network.effectiveType === "4g" || ch.network.downlink > 5,
          saveData: ch.network.saveData,
          // Energy
          lowPower: ch.battery.level !== null && ch.battery.level < 0.15 && !ch.battery.charging
        };
        surface.profile = [];
        if (surface.canTouch && !surface.canPoint) surface.profile.push("touch-only");
        if (surface.canTouch && surface.canPoint) surface.profile.push("hybrid");
        if (!surface.canTouch && surface.canPoint) surface.profile.push("pointer-only");
        if (surface.viewport < 4e5) surface.profile.push("small");
        else if (surface.viewport < 12e5) surface.profile.push("medium");
        else surface.profile.push("large");
        if (surface.canMove) surface.profile.push("spatial");
        if (surface.lowPower) surface.profile.push("conserve");
        if (surface.saveData) surface.profile.push("conserve");
        document.body.classList.remove(
          "io-touch-only",
          "io-hybrid",
          "io-pointer-only",
          "io-small",
          "io-medium",
          "io-large",
          "io-spatial",
          "io-conserve"
        );
        surface.profile.forEach((p) => document.body.classList.add("io-" + p));
        document.documentElement.style.setProperty("--io-width", ch.display.width + "px");
        document.documentElement.style.setProperty("--io-height", ch.display.height + "px");
        document.documentElement.style.setProperty("--io-dpr", ch.display.dpr);
        document.documentElement.style.setProperty("--io-touch-points", ch.touch.points);
        const minTap = surface.canTouch ? 44 : 24;
        document.documentElement.style.setProperty("--io-min-tap", minTap + "px");
        this.surface = surface;
        return surface;
      },
      // === PORES ===
      // The collapsed view. 13 channels become ~7 pores.
      // Each pore has inward + outward permeability. No input/output.
      // A display is a visual pore with high outward permeability.
      // A camera is the same pore from the other side.
      // A single photon diffracts any frame with a localized bubble of permeability.
      pores: function() {
        if (!this.probed) this.probe();
        let ch = this.channels;
        let pores = {};
        let vOut = ch.display.active ? ch.display.bandwidth : 0;
        let vIn = ch.camera.active ? ch.camera.bandwidth : 0;
        let vTotal = vOut + vIn;
        pores.visual = {
          medium: "visual",
          chirality: "left-right",
          outward: vTotal > 0 ? vOut / vTotal : 0,
          inward: vTotal > 0 ? vIn / vTotal : 0,
          bandwidth: vTotal,
          open: vTotal > 0
        };
        let aOut = ch.speaker.active ? ch.speaker.bandwidth : 0;
        let aIn = ch.mic.active ? ch.mic.bandwidth : 0;
        let aTotal = aOut + aIn;
        pores.audio = {
          medium: "audio",
          chirality: "near-far",
          outward: aTotal > 0 ? aOut / aTotal : 0,
          inward: aTotal > 0 ? aIn / aTotal : 0,
          bandwidth: aTotal,
          open: aTotal > 0
        };
        let tOut = ch.vibrate.active ? ch.vibrate.bandwidth : 0;
        let tIn = ch.touch.active ? ch.touch.bandwidth : 0;
        let tTotal = tOut + tIn;
        pores.tactile = {
          medium: "tactile",
          chirality: "cause-effect",
          outward: tTotal > 0 ? tOut / tTotal : 0,
          inward: tTotal > 0 ? tIn / tTotal : 0,
          bandwidth: tTotal,
          open: tTotal > 0
        };
        if (ch.mouse.active) {
          pores.pointer = {
            medium: "pointer",
            chirality: "identity",
            inward: 0.95,
            outward: 0.05,
            bandwidth: ch.mouse.bandwidth,
            open: true
          };
        }
        if (ch.keyboard.active) {
          let isVirtual = ch.keyboard.virtual;
          pores.symbolic = {
            medium: "symbolic",
            chirality: "identity",
            inward: isVirtual ? 0.7 : 0.9,
            outward: isVirtual ? 0.3 : 0.1,
            bandwidth: ch.keyboard.bandwidth,
            open: true
          };
        }
        if (ch.gyro.active) {
          pores.spatial = {
            medium: "spatial",
            chirality: "identity",
            inward: 0.9,
            outward: 0.1,
            bandwidth: ch.gyro.bandwidth,
            open: true
          };
        }
        if (ch.network.active) {
          pores.data = {
            medium: "data",
            chirality: "identity",
            inward: 0.5,
            outward: 0.5,
            bandwidth: ch.network.bandwidth,
            open: true
          };
        }
        if (ch.storage.active) {
          pores.persistence = {
            medium: "persistence",
            chirality: "identity",
            inward: 0.5,
            outward: 0.5,
            bandwidth: ch.storage.bandwidth,
            open: true
          };
        }
        return pores;
      },
      // === CHIRALITY ===
      // Mirror pairs have handedness. Left brain sees right.
      // The ballet dancer's left hand appears on the right in the mirror.
      chirality: {
        // camera↔display: selfie mirror — left becomes right
        "camera": { mirror: "display", type: "left-right", defaultAngle: "toward" },
        // mic↔speaker: sound from here returns from there
        "mic": { mirror: "speaker", type: "near-far", defaultAngle: "toward" },
        // touch↔vibrate: you press, it responds — same point, cause↔effect
        "touch": { mirror: "vibrate", type: "cause-effect", defaultAngle: "through" }
      },
      // Current reflection angle per mirror pair
      _angles: {},
      // === BARRE ===
      // The fixed reference the dancer holds. Channels that don't flip.
      // Network, storage, keyboard, gyro — structural, no chirality.
      barre: function() {
        if (!this.probed) this.probe();
        let mirrorNames = {};
        Object.keys(this.chirality).forEach(function(k) {
          mirrorNames[k] = true;
          mirrorNames[IO.chirality[k].mirror] = true;
        });
        return Object.entries(this.channels).filter(function(e) {
          return e[1].active && !mirrorNames[e[0]];
        }).map(function(e) {
          return e[0];
        });
      },
      // === ROTATE ===
      // Dancer turns. Same mirror, different view.
      // 'toward' = selfie/ballet (left↔right active)
      // 'away'   = rear camera (chirality cancels for visual)
      // 'through' = AR overlay (transparent, no flip)
      rotate: function(channelName, angle) {
        this._angles[channelName] = angle;
      },
      // === REFLECTION ===
      // What the dancer actually sees from each mirror at current angle.
      reflection: function() {
        let self = this;
        return Object.entries(this.chirality).map(function(e) {
          let name = e[0], spec = e[1];
          let angle = self._angles[name] || spec.defaultAngle;
          let baseChirality = spec.type;
          let effective;
          if (angle === "through") {
            effective = "identity";
          } else if (angle === "away" && baseChirality === "left-right") {
            effective = "identity";
          } else {
            effective = baseChirality;
          }
          return {
            input: name,
            output: spec.mirror,
            angle,
            baseChirality,
            effectiveChirality: effective
          };
        });
      },
      // === SUMMARY ===
      summary: function() {
        if (!this.probed) this.probe();
        const active = Object.entries(this.channels).filter(([_, ch]) => ch.active).map(([name, ch]) => name + " (" + ch.direction + "/" + ch.type + ")");
        const mirrors = Object.entries(this.channels).filter(([_, ch]) => ch.mirror).map(([name, ch]) => name + " \u2194 " + ch.mirror);
        return {
          active,
          mirrors,
          profile: this.surface ? this.surface.profile : [],
          channels: Object.keys(this.channels).length,
          openChannels: active.length,
          barre: this.barre(),
          reflection: this.reflection()
        };
      }
    };
    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", () => {
        IO.probe();
        IO.classify();
      });
    } else {
      IO.probe();
      IO.classify();
    }
    let resizeTimer;
    window.addEventListener("resize", () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        IO.probe();
        IO.classify();
      }, 250);
    });
    if (screen.orientation) {
      screen.orientation.addEventListener("change", () => {
        IO.probe();
        IO.classify();
      });
    }
    window.IO = IO;
    boot = function() {
    };
  })();
  var api = {
    v: 2,
    rna: true,
    boot: () => boot(),
    stack: STACK_LAW
  };
  register("io-probe", api);
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", () => boot());
  else boot();
})();
