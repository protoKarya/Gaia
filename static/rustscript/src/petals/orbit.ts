/**
 * orbit — solar orbital orientation stub (RNA).
 * Protein: emitted/orbit.js
 */
// @ts-nocheck
import { register } from "../amalgam-bus";
import { STACK_LAW } from "../types/common";

let PI = Math.PI;
  // Earth orbital period in seconds
  let YEAR_S = 365.25 * 24 * 3600;
  // Current position in orbit (fraction of year, 0=vernal equinox)
  function orbitalPhase() {
    let now = new Date();
    let equinox = new Date(now.getFullYear(), 2, 20); // ~March 20
    let diff = (now - equinox) / 1000;
    if (diff < 0) diff += YEAR_S;
    return diff / YEAR_S;
  }
  // Solar hour angle at observer longitude
  function solarAngle(lonDeg) {
    let now = new Date();
    let utcHours = now.getUTCHours() + now.getUTCMinutes()/60;
    let solarNoon = 12 - (lonDeg / 15);
    let hourAngle = (utcHours - solarNoon) * 15;
    return hourAngle;
  }
  // Expose

function boot(): void {
  (() => {})();
}

const api = {
  v: 2,
  rna: true,
  orbitalPhase: orbitalPhase,
  solarAngle: solarAngle,
  YEAR_S: YEAR_S,
  boot,
  stack: STACK_LAW,
  legacyGlobal: "Orbit",
};
register("orbit", api);
(window as unknown as Record<string, unknown>).Orbit = api;
if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", () => boot());
else boot();
export { api as orbit };
