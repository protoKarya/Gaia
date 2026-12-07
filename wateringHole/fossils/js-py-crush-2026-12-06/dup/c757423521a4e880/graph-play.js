/* MEITOU protein · emitted from RNA petals/graph-play.ts · do not hand-edit */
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

  // src/petals/graph-play.ts
  var GRAPH_URL = "https://clutch.primals.eco/api/graph.json";
  var graph = null;
  function load(cb) {
    if (graph) {
      if (cb) cb(graph);
      return;
    }
    fetch(GRAPH_URL).then(function(r) {
      return r.json();
    }).then(function(g) {
      graph = g;
      if (cb) cb(g);
    }).catch(function(e) {
      console.warn("graph-play: fetch failed", e.message);
    });
  }
  function nodeCount() {
    return graph ? graph.nodes.length : 0;
  }
  function edgeCount() {
    return graph ? (graph.edges || graph.links || []).length : 0;
  }
  function boot() {
    /* @__PURE__ */ (() => {
    })();
  }
  var api = {
    v: 2,
    rna: true,
    load,
    nodeCount,
    edgeCount,
    boot,
    stack: STACK_LAW,
    legacyGlobal: "GraphPlay"
  };
  register("graph-play", api);
  window.GraphPlay = api;
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", () => boot());
  else boot();
})();
