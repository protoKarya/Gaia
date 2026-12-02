/* MEITOU protein · emitted from RNA petals/layers-data.ts · do not hand-edit */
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

  // src/petals/layers-data.ts
  var LAYERS = [
    { n: 8, id: "skin", e: "armor", t: "will", color: "#5aad72", r: "1+3/\u03C0 \u2192 \u221E" },
    { n: 7, id: "head", e: "sensor", t: "will", color: "#ff8c6b", r: "1+2/\u03C0" },
    { n: 6, id: "brain", e: "compute", t: "is", color: "#9b7ed4", r: "1+1/\u03C0" },
    { n: 5, id: "heart", e: "pulse", t: "is", color: "#fb923c", r: "1 = \u03C0/\u03C0" },
    { n: 4, id: "guts", e: "investigation", t: "is", color: "#ffd93d", r: "3/\u03C0" },
    { n: 3, id: "metab", e: "immune", t: "was", color: "#f0883e", r: "2/\u03C0" },
    { n: 2, id: "muscle", e: "gate", t: "was", color: "#d45b5b", r: "1/\u03C0" },
    { n: 1, id: "ground", e: "origin", t: "was", color: "#fde047", r: "0" }
  ];
  var WINDOWS = [
    { id: "null", k: 0, label: "NULL \xB7 void", zone: "void" },
    { id: "soft", k: 0.67, label: "SOFT \xB7 flux", zone: "flux" },
    { id: "hard", k: 1, label: "HARD \xB7 atmosphere", zone: "skin" }
  ];
  var TABZONE = {
    skunky: "skin",
    desks: "flux",
    mesh: "flux",
    rain: "flux",
    anderson: "flux",
    ouroboros: "skin",
    ectoderm: "skin",
    layers: "skin",
    membrane: "skin",
    research: "forge",
    resume: "forge",
    chipmunk: "forge"
  };
  var CRON = [
    { id: "R0", hz: "1.2 Hz", label: "lub-DUB" },
    { id: "R1", hz: "0.3 Hz", label: "breath" },
    { id: "R2", hz: "1/15s", label: "squirrel" },
    { id: "R3", hz: "1/60s", label: "crossPole" },
    { id: "R4", hz: "3d", label: "gutSieve" },
    { id: "R5", hz: "27d", label: "skinArmor" },
    { id: "R6", hz: "365d", label: "365-Art" }
  ];
  var api = { LAYERS, WINDOWS, TABZONE, CRON, BODIES: [], legacyGlobal: "GaiaRedoxLayers", v: 2 };
  register("layers-data", api);
  var w = window;
  if (!w.GaiaRedoxLayers) w.GaiaRedoxLayers = api;
})();
