/**
 * fp-entity — MEITOU RNA HOLD · tip/node module · protein stays emitted until tip graph emit
 * Protein HOLD: emitted/fp-entity.js (2.1 KB) · do not IIFE-emit without deps
 * Golgi: cellMembrane/ ≡ golgiBody · execute 027
 */
// @ts-nocheck
import { register } from "../amalgam-bus";

export const LAW = "HOLD · fp-entity · FootPrint/tip or node deps · RNA seat only until proper emit graph";
export const PROTEIN_HOLD = "/static/js/redox/emitted/fp-entity.js";
export const HOLD = true;

try {
  register("fp-entity", { rna: true, hold: true, protein: PROTEIN_HOLD, v: 0 });
} catch (e) { /* */ }