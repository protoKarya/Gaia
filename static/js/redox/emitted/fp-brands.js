/* MEITOU protein · emitted from RNA petals/fp-brands.ts · do not hand-edit */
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

  // node_modules/@protokarya/rustscript/src/result.ts
  function Ok(value) {
    return { ok: true, value };
  }
  function Err(error) {
    return { ok: false, error };
  }

  // node_modules/@protokarya/rustscript/src/option.ts
  var NONE = Object.freeze({ some: false });

  // src/petals/fp-brands.ts
  var _counter = 0;
  function entityId() {
    return `e_${Date.now().toString(36)}_${(_counter++).toString(36)}`;
  }
  function parseEntityId(raw) {
    if (typeof raw !== "string" || raw.length === 0) {
      return Err({ kind: "InvalidId", raw, reason: "empty string" });
    }
    if (!raw.startsWith("e_")) {
      return Err({ kind: "InvalidId", raw, reason: 'must start with "e_"' });
    }
    return Ok(raw);
  }
  function entityIdUnchecked(raw) {
    return raw;
  }
  var HEX_RE = /^#(?:[0-9a-fA-F]{3}|[0-9a-fA-F]{6}|[0-9a-fA-F]{8})$/;
  function parseHexColor(raw) {
    if (!HEX_RE.test(raw)) {
      return Err({ kind: "InvalidColor", raw, reason: "must be #RGB, #RRGGBB, or #RRGGBBAA" });
    }
    return Ok(raw.toLowerCase());
  }
  function hexColorUnchecked(raw) {
    return raw;
  }
  function layerId(raw) {
    return raw;
  }
  function projectName(raw) {
    return raw;
  }
  function dataSourceId(raw) {
    return raw;
  }
  try {
    register("fp-brands", { rna: true, v: 1, kind: "petal" });
  } catch (e) {
  }
})();
