/**
 * fp-overpass — MEITOU RNA absorb · petal
 * Protein: emitted/fp-overpass.js · run-it-back execute 027 · 2026-12-11
 * Golgi: cellMembrane/ ≡ golgiBody
 */
// @ts-nocheck
import { register } from "../amalgam-bus";

export function isOverpassNode(el) {
    return el.type === 'node';
}
export function isOverpassWay(el) {
    return el.type === 'way';
}
export function isOverpassRelation(el) {
    return el.type === 'relation';
}
//# sourceMappingURL=overpass.js.map

try { register("fp-overpass", { rna: true, v: 1, kind: "petal" }); } catch (e) { /* */ }