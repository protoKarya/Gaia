/**
 * swivel — viewport swivel angle (RNA).
 * Protein: emitted/swivel.js
 */
// @ts-nocheck
import { register } from "../amalgam-bus";
import { STACK_LAW } from "../types/common";

let angle = 0;
  function swivel(deg) { angle = (angle + deg) % 360; document.body.style.setProperty("--swivel-angle", angle + "deg"); }
  function reset() { angle = 0; document.body.style.setProperty("--swivel-angle", "0deg"); }
  function current() { return angle; }

function boot(): void {
  (() => {})();
}

const api = {
  v: 2,
  rna: true,
  swivel: swivel,
  reset: reset,
  current: current,
  boot,
  stack: STACK_LAW,
  legacyGlobal: "Swivel",
};
register("swivel", api);
(window as unknown as Record<string, unknown>).Swivel = api;
if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", () => boot());
else boot();
export { api as swivel };
