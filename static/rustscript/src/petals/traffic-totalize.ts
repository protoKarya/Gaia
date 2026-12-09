/**
 * traffic-totalize — traffic aggregation (RNA).
 * Protein: emitted/traffic-totalize.js
 */
// @ts-nocheck
import { register } from "../amalgam-bus";
import { STACK_LAW } from "../types/common";

function totals() {
    let dash = document.querySelector("[data-dashboard]");
    if (dash) {
      try { return JSON.parse(dash.getAttribute("data-dashboard")); } catch(e){}
    }
    return { humans: 0, fleet: 0, ratio: 0 };
  }

function boot(): void {
  (() => {})();
}

const api = {
  v: 2,
  rna: true,
  totals: totals,
  boot,
  stack: STACK_LAW,
  legacyGlobal: "TrafficTotalize",
};
register("traffic-totalize", api);
(window as unknown as Record<string, unknown>).TrafficTotalize = api;
if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", () => boot());
else boot();
export { api as trafficTotalize };
