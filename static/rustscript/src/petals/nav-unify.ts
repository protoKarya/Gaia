/**
 * nav-unify — unified CNS navigation (RNA).
 * Protein: emitted/nav-unify.js
 */
// @ts-nocheck
import { register } from "../amalgam-bus";
import { STACK_LAW } from "../types/common";

function go(surfaceId, opts) {
    if (window.CNS) return window.CNS.navigateTo(surfaceId, opts || {});
    let domains = { detroit:"detroit.primals.eco", clutch:"clutch.primals.eco", sporeprint:"sporeprint.primals.eco",
      tuebor:"tuebor.primals.eco", signal:"signal.primals.eco", hud:"hud.primals.eco", water:"water.primals.eco",
      gorilla:"gorilla.primals.eco", barry:"barry.primals.eco", hypothesis:"hypothesis.primals.eco" };
    if (domains[surfaceId]) location.href = "https://" + domains[surfaceId] + (opts && opts.path || "/");
    return { navigating: true };
  }

function boot(): void {
  (() => {})();
}

const api = {
  v: 2,
  rna: true,
  go: go,
  boot,
  stack: STACK_LAW,
  legacyGlobal: "NavUnify",
};
register("nav-unify", api);
(window as unknown as Record<string, unknown>).NavUnify = api;
if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", () => boot());
else boot();
export { api as navUnify };
