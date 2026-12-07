/**
 * reality-map — reality overlay · PiOrient/Stadial (RNA).
 * Protein: emitted/reality-map.js
 */
// @ts-nocheck
import { register } from "../amalgam-bus";
import { STACK_LAW } from "../types/common";

function realityLayer() {
    let layers = {};
    if (window.PiOrient) layers.orientation = window.PiOrient.orient("detroit");
    if (window.Stadial) layers.time = { period: window.Stadial.periodAt(0), rhythm: window.Stadial.rhythm().length };
    if (window.MobiusViewport) layers.viewport = { aspect: window.MobiusViewport.VP.aspect, nullFrac: window.MobiusViewport.nullZone().fraction };
    if (window.CNS) layers.position = window.CNS.whereAmI();
    return layers;
  }

function boot(): void {
  (() => {})();
}

const api = {
  v: 2,
  rna: true,
  realityLayer: realityLayer,
  boot,
  stack: STACK_LAW,
  legacyGlobal: "RealityMap",
};
register("reality-map", api);
(window as unknown as Record<string, unknown>).RealityMap = api;
if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", () => boot());
else boot();
export { api as realityMap };
