/**
 * fp-source — MEITOU RNA absorb · petal
 * Protein: emitted/fp-source.js · run-it-back execute 027 · 2026-12-11
 * Golgi: cellMembrane/ ≡ golgiBody
 */
// @ts-nocheck
import { register } from "../amalgam-bus";

export function isVectorSource(def) {
    return !def.type || def.type === 'vector';
}
export function isTileSource(def) {
    return def.type === 'tiles';
}
export function isWmsSource(def) {
    return def.type === 'wms';
}
//# sourceMappingURL=source.js.map

try { register("fp-source", { rna: true, v: 1, kind: "petal" }); } catch (e) { /* */ }