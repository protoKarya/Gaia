/* MEITOU protein · emitted from RNA petals/fp-gate-eye-spots.ts · do not hand-edit */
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

  // src/petals/fp-gate-eye-spots.ts
  var HOUSE1_BR = {
    lat: 42.68860425,
    lng: -84.5432722,
    name: "4422 Southgate \xB7 BR interior"
  };
  var M_LAT = 1 / 111320;
  var M_LON = 1 / (111320 * Math.cos(HOUSE1_BR.lat * Math.PI / 180));
  var D = 1.2;
  var LAN2_CROSS_TARGET = {
    id: "lan2-h2",
    name: "641 Samantha \xB7 LAN2 \xB7 HINDBRAIN",
    lat: 42.688559690886436,
    lng: -84.54339419225548
  };
  var GATE_EYE_SPOTS = {
    left: {
      gate: "northGate/POLARIS",
      ip: "192.168.4.147",
      organ: "HEART",
      rgb: "R",
      color: "#e74c3c",
      cardinal: "S",
      viewRotationDeg: 180,
      // South faces up — Polaris looks south
      lat: HOUSE1_BR.lat - D * M_LAT,
      // south
      lng: HOUSE1_BR.lng,
      zoom: 21,
      label: "LEFT \xB7 R \xB7 POLARIS \xB7 S"
    },
    center: {
      gate: "eastGate",
      ip: "192.168.4.248",
      organ: "BRAIN",
      rgb: "G",
      color: "#2ecc71",
      cardinal: "E",
      viewRotationDeg: -90,
      // East faces up
      lat: HOUSE1_BR.lat,
      lng: HOUSE1_BR.lng + D * M_LON,
      // east
      zoom: 21,
      label: "CENTER \xB7 G \xB7 eastGate \xB7 E"
    },
    right: {
      gate: "biomeGate",
      ip: "192.168.4.114",
      organ: "HEART",
      rgb: "B",
      color: "#3498db",
      cardinal: "W",
      viewRotationDeg: 90,
      // West faces up
      lat: HOUSE1_BR.lat,
      lng: HOUSE1_BR.lng - D * M_LON,
      // west
      zoom: 21,
      label: "RIGHT \xB7 B \xB7 biomeGate \xB7 W"
    }
  };
  function cardinalBearingDeg(cardinal) {
    switch (cardinal) {
      case "N":
        return 0;
      case "E":
        return 90;
      case "S":
        return 180;
      case "W":
        return 270;
    }
  }
  function cardinalEndpoint(lat, lng, cardinal, meters = 4) {
    const dLat = meters * M_LAT;
    const dLon = meters * M_LON;
    switch (cardinal) {
      case "N":
        return [lat + dLat, lng];
      case "S":
        return [lat - dLat, lng];
      case "E":
        return [lat, lng + dLon];
      case "W":
        return [lat, lng - dLon];
    }
  }
  function findNorthMarker() {
    return {
      lat: HOUSE1_BR.lat + D * M_LAT * 2,
      lng: HOUSE1_BR.lng
    };
  }
  function backCardinal(cardinal) {
    switch (cardinal) {
      case "N":
        return "S";
      case "S":
        return "N";
      case "E":
        return "W";
      case "W":
        return "E";
    }
  }
  function sharedCompassRays() {
    return Object.keys(GATE_EYE_SPOTS).map((role) => {
      const eye = GATE_EYE_SPOTS[role];
      const back = backCardinal(eye.cardinal);
      return {
        role,
        rgb: eye.rgb,
        color: eye.color,
        face: eye.cardinal,
        back,
        faceBearingDeg: cardinalBearingDeg(eye.cardinal),
        backBearingDeg: cardinalBearingDeg(back),
        viewRotationDeg: eye.viewRotationDeg,
        gate: eye.gate
      };
    });
  }
  function bearingDeltaDeg(a, b) {
    let d = Math.abs(a - b) % 360;
    if (d > 180)
      d = 360 - d;
    return d;
  }
  function analyzeSharedCompass() {
    const rays = sharedCompassRays();
    const r = rays.find((x) => x.rgb === "R");
    const g = rays.find((x) => x.rgb === "G");
    const b = rays.find((x) => x.rgb === "B");
    return {
      shape: "peace-birdfoot",
      law: "Overlay 3 eyes as-is \xB7 BACK vectors = peace/birdfoot \xB7 rotate until R-back stem = MAP NORTH \xB7 that is the shared compass",
      rays,
      faceAnglesDeg: {
        rg: bearingDeltaDeg(r.faceBearingDeg, g.faceBearingDeg),
        gb: bearingDeltaDeg(g.faceBearingDeg, b.faceBearingDeg),
        br: bearingDeltaDeg(b.faceBearingDeg, r.faceBearingDeg)
      },
      backAnglesDeg: {
        rg: bearingDeltaDeg(r.backBearingDeg, g.backBearingDeg),
        gb: bearingDeltaDeg(g.backBearingDeg, b.backBearingDeg),
        br: bearingDeltaDeg(b.backBearingDeg, r.backBearingDeg)
      },
      // R back is already N (0°) — no extra rotate needed when bearings are true map
      rotateToNorthDeg: (360 - r.backBearingDeg % 360) % 360,
      northStem: { rgb: "R", back: "N", bearingDeg: r.backBearingDeg }
    };
  }
  try {
    register("fp-gate-eye-spots", { rna: true, v: 1, kind: "petal" });
  } catch (e) {
  }
})();
