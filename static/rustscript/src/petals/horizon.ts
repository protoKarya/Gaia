/**
 * horizon — horizon line · membrane/null (RNA).
 * Protein: emitted/horizon.js
 */
// @ts-nocheck
import { register } from "../amalgam-bus";
import { STACK_LAW } from "../types/common";

let R_KM = 6371;
  function horizonKm(h_m) { return Math.sqrt(2 * R_KM * (h_m / 1000)); }
  function horizonPx() {
    let vp = window.MobiusViewport;
    return vp ? vp.VP.cy + vp.VP.R * 0.1 : window.innerHeight * 0.55;
  }

function boot(): void {
  (() => { document.body.style.setProperty("--horizon-y", horizonPx() + "px"); })();
}

const api = {
  v: 2,
  rna: true,
  horizonKm: horizonKm,
  horizonPx: horizonPx,
  boot,
  stack: STACK_LAW,
  legacyGlobal: "Horizon",
};
register("horizon", api);
(window as unknown as Record<string, unknown>).Horizon = api;
if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", () => boot());
else boot();
export { api as horizon };
