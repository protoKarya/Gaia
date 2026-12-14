/* MEITOU protein · emitted from RNA petals/fp-result.ts · do not hand-edit */
"use strict";
(() => {
  // shim:amalgam-shim
  function register(id, api) {
    const w = window;
    if (!w.GaiaAmalgam || !w.GaiaAmalgam.register) {
      console.warn("[emit] GaiaAmalgam missing for", id);
      return { ok: false, err: "no-bus" };
    }
    api.rna = true;
    api.emit = true;
    return w.GaiaAmalgam.register(id, api);
  }

  // src/petals/fp-result.ts
  function Ok(value) {
    return { ok: true, value };
  }
  function Err(error) {
    return { ok: false, error };
  }
  function isOk(result) {
    return result.ok;
  }
  function isErr(result) {
    return !result.ok;
  }
  function unwrap(result) {
    if (result.ok)
      return result.value;
    throw new Error(`Called unwrap() on Err: ${String(result.error)}`);
  }
  function unwrapOr(result, defaultValue) {
    return result.ok ? result.value : defaultValue;
  }
  function unwrapOrElse(result, fn) {
    return result.ok ? result.value : fn(result.error);
  }
  function map(result, fn) {
    return result.ok ? Ok(fn(result.value)) : result;
  }
  function mapErr(result, fn) {
    return result.ok ? result : Err(fn(result.error));
  }
  function andThen(result, fn) {
    return result.ok ? fn(result.value) : result;
  }
  function match(result, handlers) {
    return result.ok ? handlers.ok(result.value) : handlers.err(result.error);
  }
  try {
    register("fp-result", { rna: true, v: 1, kind: "petal" });
  } catch (e) {
  }
})();
