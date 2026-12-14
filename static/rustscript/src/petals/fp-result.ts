/**
 * fp-result — MEITOU RNA absorb · petal
 * Protein: emitted/fp-result.js · run-it-back execute 027 · 2026-12-11
 * Golgi: cellMembrane/ ≡ golgiBody
 */
// @ts-nocheck
import { register } from "../amalgam-bus";

export function Ok(value) {
    return { ok: true, value };
}
export function Err(error) {
    return { ok: false, error };
}
export function isOk(result) {
    return result.ok;
}
export function isErr(result) {
    return !result.ok;
}
/**
 * Unwrap a Result, panicking (throwing) on Err.
 * Use only when you are certain the Result is Ok, or in tests.
 * Equivalent to Rust's `.unwrap()`.
 */
export function unwrap(result) {
    if (result.ok)
        return result.value;
    throw new Error(`Called unwrap() on Err: ${String(result.error)}`);
}
/**
 * Unwrap with a default value on Err.
 * Equivalent to Rust's `.unwrap_or(default)`.
 */
export function unwrapOr(result, defaultValue) {
    return result.ok ? result.value : defaultValue;
}
/**
 * Unwrap with a lazy default on Err.
 * Equivalent to Rust's `.unwrap_or_else(f)`.
 */
export function unwrapOrElse(result, fn) {
    return result.ok ? result.value : fn(result.error);
}
/**
 * Map the Ok value, leaving Err unchanged.
 * Equivalent to Rust's `.map(f)`.
 */
export function map(result, fn) {
    return result.ok ? Ok(fn(result.value)) : result;
}
/**
 * Map the Err value, leaving Ok unchanged.
 * Equivalent to Rust's `.map_err(f)`.
 */
export function mapErr(result, fn) {
    return result.ok ? result : Err(fn(result.error));
}
/**
 * Chain Results -- flatMap for Result.
 * Equivalent to Rust's `.and_then(f)`.
 */
export function andThen(result, fn) {
    return result.ok ? fn(result.value) : result;
}
/**
 * Pattern match on a Result, handling both branches.
 * Equivalent to Rust's `match result { Ok(v) => ..., Err(e) => ... }`.
 */
export function match(result, handlers) {
    return result.ok ? handlers.ok(result.value) : handlers.err(result.error);
}
//# sourceMappingURL=result.js.map

try { register("fp-result", { rna: true, v: 1, kind: "petal" }); } catch (e) { /* */ }