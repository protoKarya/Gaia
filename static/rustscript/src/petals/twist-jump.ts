/**
 * twist-jump — möbius twist discontinuity (RNA).
 * Protein: emitted/twist-jump.js
 */
// @ts-nocheck
import { register } from "../amalgam-bus";
import { STACK_LAW } from "../types/common";

let flipped = false;
  function twist() { flipped = !flipped; document.body.classList.toggle("mobius-flipped", flipped); return flipped; }
  function isFlipped() { return flipped; }
  function jump(from, to) {
    if (window.CNS) {
      let shift = window.CNS.availableShifts();
      if (shift.length > 0) twist();
    }
    return flipped;
  }

function boot(): void {
  (() => {})();
}

const api = {
  v: 2,
  rna: true,
  twist: twist,
  isFlipped: isFlipped,
  jump: jump,
  boot,
  stack: STACK_LAW,
  legacyGlobal: "TwistJump",
};
register("twist-jump", api);
(window as unknown as Record<string, unknown>).TwistJump = api;
if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", () => boot());
else boot();
export { api as twistJump };
