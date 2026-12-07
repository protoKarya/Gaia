/**
 * graph-play — clutch graph playground (RNA).
 * Protein: emitted/graph-play.js
 */
// @ts-nocheck
import { register } from "../amalgam-bus";
import { STACK_LAW } from "../types/common";

let GRAPH_URL = "https://clutch.primals.eco/api/graph.json";
  let graph = null;
  function load(cb) {
    if (graph) { if (cb) cb(graph); return; }
    fetch(GRAPH_URL).then(function(r){ return r.json(); }).then(function(g){
      graph = g; if (cb) cb(g);
    }).catch(function(e){ console.warn("graph-play: fetch failed", e.message); });
  }
  function nodeCount() { return graph ? graph.nodes.length : 0; }
  function edgeCount() { return graph ? (graph.edges || graph.links || []).length : 0; }

function boot(): void {
  (() => {})();
}

const api = {
  v: 2,
  rna: true,
  load: load,
  nodeCount: nodeCount,
  edgeCount: edgeCount,
  boot,
  stack: STACK_LAW,
  legacyGlobal: "GraphPlay",
};
register("graph-play", api);
(window as unknown as Record<string, unknown>).GraphPlay = api;
if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", () => boot());
else boot();
export { api as graphPlay };
