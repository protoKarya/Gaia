/**
 * fp-brands — MEITOU RNA absorb · petal
 * Protein: emitted/fp-brands.js · run-it-back execute 027 · 2026-12-11
 * Golgi: cellMembrane/ ≡ golgiBody
 */
// @ts-nocheck
import { register } from "../amalgam-bus";

import { Ok, Err } from '@protokarya/rustscript';
let _counter = 0;
/** Generate a new unique EntityId. Always succeeds. */
export function entityId() {
    return `e_${Date.now().toString(36)}_${(_counter++).toString(36)}`;
}
/** Parse a raw string into an EntityId with validation. */
export function parseEntityId(raw) {
    if (typeof raw !== 'string' || raw.length === 0) {
        return Err({ kind: 'InvalidId', raw, reason: 'empty string' });
    }
    if (!raw.startsWith('e_')) {
        return Err({ kind: 'InvalidId', raw, reason: 'must start with "e_"' });
    }
    return Ok(raw);
}
/**
 * Unchecked cast for deserialization of trusted data.
 * Equivalent to Rust's `unsafe` -- caller asserts validity.
 */
export function entityIdUnchecked(raw) {
    return raw;
}
const HEX_RE = /^#(?:[0-9a-fA-F]{3}|[0-9a-fA-F]{6}|[0-9a-fA-F]{8})$/;
/** Parse a raw string into a HexColor with validation. */
export function parseHexColor(raw) {
    if (!HEX_RE.test(raw)) {
        return Err({ kind: 'InvalidColor', raw, reason: 'must be #RGB, #RRGGBB, or #RRGGBBAA' });
    }
    return Ok(raw.toLowerCase());
}
/**
 * Unchecked cast for trusted data.
 * Equivalent to Rust's `unsafe`.
 */
export function hexColorUnchecked(raw) {
    return raw;
}
export function layerId(raw) {
    return raw;
}
export function projectName(raw) {
    return raw;
}
export function dataSourceId(raw) {
    return raw;
}
/** Unchecked alias for trusted literals (backward compat). */
export { hexColorUnchecked as hexColor };
//# sourceMappingURL=brands.js.map

try { register("fp-brands", { rna: true, v: 1, kind: "petal" }); } catch (e) { /* */ }