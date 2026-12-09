/**
 * synesthesia — cross-modal pore perception (RNA).
 * Protein: emitted/synesthesia.js
 */
// @ts-nocheck
import { register } from "../amalgam-bus";
import { STACK_LAW } from "../types/common";

let PORE_HZ = { visual:440, audio:261.6, tactile:174.6, pointer:329.6, symbolic:392, spatial:349.2, data:523.3, persistence:293.7 };
  function poreToColor(pore) {
    let hz = PORE_HZ[pore] || 440;
    let hue = ((hz - 174.6) / (523.3 - 174.6)) * 360;
    return "hsl(" + hue + ",60%,50%)";
  }
  function dataToTone(value, min, max) {
    let t = (value - min) / (max - min);
    return 174.6 + t * (523.3 - 174.6);
  }

function boot(): void {
  (() => {})();
}

const api = {
  v: 2,
  rna: true,
  PORE_HZ: PORE_HZ,
  poreToColor: poreToColor,
  dataToTone: dataToTone,
  boot,
  stack: STACK_LAW,
  legacyGlobal: "Synesthesia",
};
register("synesthesia", api);
(window as unknown as Record<string, unknown>).Synesthesia = api;
if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", () => boot());
else boot();
export { api as synesthesia };
