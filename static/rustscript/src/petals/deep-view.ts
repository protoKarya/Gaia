/**
 * deep-view — depth navigation overlay · PoreDepth (RNA).
 * Protein: emitted/deep-view.js
 */
// @ts-nocheck
import { register } from "../amalgam-bus";
import { STACK_LAW } from "../types/common";

function depthIndicator() {
    if (!window.PoreDepth) return null;
    let scan = window.PoreDepth.scan();
    return { deepest: scan.deepest, maxDepth: scan.maxDepth, poreCount: scan.poreCount, bagPages: scan.bagPages };
  }

function boot(): void {
  (() => {})();
}

const api = {
  v: 2,
  rna: true,
  depthIndicator: depthIndicator,
  boot,
  stack: STACK_LAW,
  legacyGlobal: "DeepView",
};
register("deep-view", api);
(window as unknown as Record<string, unknown>).DeepView = api;
if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", () => boot());
else boot();
export { api as deepView };
