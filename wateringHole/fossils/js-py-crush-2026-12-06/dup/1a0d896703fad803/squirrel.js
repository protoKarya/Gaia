/* MEITOU protein · emitted from RNA petals/squirrel.ts · do not hand-edit */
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

  // src/petals/squirrel.ts
  var boot = () => {
  };
  (function() {
    function fmt(n) {
      return n.toLocaleString("en-US");
    }
    function setText(id, val) {
      let el = document.getElementById(id);
      if (el) el.textContent = val;
    }
    function loadGraph() {
      let url = "/graph.json";
      let xhr = new XMLHttpRequest();
      xhr.open("GET", url, true);
      xhr.onreadystatechange = function() {
        if (xhr.readyState !== 4) return;
        if (xhr.status !== 200) return;
        try {
          let g = JSON.parse(xhr.responseText);
          processGraph(g);
        } catch (e) {
          console.warn("[squirrel] Could not parse graph.json:", e);
        }
      };
      xhr.send();
    }
    function processGraph(g) {
      let nodes = g.nodes || [];
      let edges = g.edges || [];
      let nodeCount = nodes.length;
      let edgeCount = edges.length;
      let edgeTypes = {};
      let degree = {};
      for (let i = 0; i < edges.length; i++) {
        let e = edges[i];
        edgeTypes[e.type] = (edgeTypes[e.type] || 0) + 1;
        degree[e.source] = (degree[e.source] || 0) + 1;
        degree[e.target] = (degree[e.target] || 0) + 1;
      }
      let typeCount = Object.keys(edgeTypes).length;
      let totalDeg = 0;
      let degreeKeys = Object.keys(degree);
      for (let j = 0; j < degreeKeys.length; j++) {
        totalDeg += degree[degreeKeys[j]];
      }
      let avgDeg = degreeKeys.length > 0 ? (totalDeg / degreeKeys.length).toFixed(1) : "0";
      let nodeIdSet = {};
      for (let k = 0; k < nodes.length; k++) {
        nodeIdSet[nodes[k].id] = true;
      }
      let pendants = 0;
      let islands = 0;
      for (let m = 0; m < nodes.length; m++) {
        let d = degree[nodes[m].id] || 0;
        if (d === 0) islands++;
        else if (d === 1) pendants++;
      }
      let articleCount = 0;
      for (let n = 0; n < nodes.length; n++) {
        if (nodes[n].class === "article" || nodes[n].id && nodes[n].id.indexOf("article_") === 0) {
          articleCount++;
        }
      }
      let singletons = 0;
      let typeKeys = Object.keys(edgeTypes);
      for (let p = 0; p < typeKeys.length; p++) {
        if (edgeTypes[typeKeys[p]] === 1) singletons++;
      }
      let nodeTypes = {};
      for (let q = 0; q < edges.length; q++) {
        let ee = edges[q];
        if (!nodeTypes[ee.source]) nodeTypes[ee.source] = {};
        if (!nodeTypes[ee.target]) nodeTypes[ee.target] = {};
        nodeTypes[ee.source][ee.type] = true;
        nodeTypes[ee.target][ee.type] = true;
      }
      let topPolyglot = "";
      let topPolyCount = 0;
      let ntKeys = Object.keys(nodeTypes);
      for (let r = 0; r < ntKeys.length; r++) {
        let ct = Object.keys(nodeTypes[ntKeys[r]]).length;
        if (ct > topPolyCount) {
          topPolyCount = ct;
          topPolyglot = ntKeys[r];
        }
      }
      setText("live-node-count", fmt(nodeCount) + " nodes");
      setText("live-edge-count", fmt(edgeCount) + " documented connections");
      setText("live-edge-types", fmt(typeCount) + " edge types");
      setText("game-total-nodes", fmt(nodeCount));
      setText("v-nodes", fmt(nodeCount));
      setText("v-edges", fmt(edgeCount));
      setText("v-types", fmt(typeCount));
      setText("v-degree", avgDeg);
      setText("v-pendants", fmt(pendants));
      setText("v-islands", fmt(islands));
      setText("sq-articles", fmt(articleCount));
      setText("sq-languages", fmt(typeCount));
      let topoLabel = document.getElementById("topo-label");
      if (topoLabel) {
        topoLabel.textContent = fmt(nodeCount) + " nodes, " + fmt(edgeCount) + " edges \u2014 who connects to whom, through what";
      }
      let sqStats = document.getElementById("squirrel-stats");
      if (sqStats) {
        sqStats.textContent = fmt(nodeCount) + " nodes. " + fmt(edgeCount) + " edges. " + fmt(typeCount) + " languages. " + fmt(articleCount) + " articles. " + fmt(singletons) + " singleton connections. The tree is alive.";
      }
      window.__graphVitals = {
        nodes: nodeCount,
        edges: edgeCount,
        types: typeCount,
        avgDegree: parseFloat(avgDeg),
        pendants,
        islands,
        articles: articleCount,
        singletons,
        topPolyglot,
        topPolyCount
      };
    }
    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", loadGraph);
    } else {
      loadGraph();
    }
    boot = function() {
    };
  })();
  var api = {
    v: 2,
    rna: true,
    boot: () => boot(),
    stack: STACK_LAW
  };
  register("squirrel", api);
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", () => boot());
  else boot();
})();
