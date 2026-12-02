/* MEITOU protein · emitted from RNA petals/campfire.ts · do not hand-edit */
"use strict";
(() => {
  // shim:amalgam-shim
  function register(id, api2) {
    const w2 = window;
    if (!w2.GaiaAmalgam || !w2.GaiaAmalgam.register) {
      console.warn("[emit] GaiaAmalgam missing for", id);
      return { ok: false, err: "no-bus" };
    }
    api2.rna = true;
    api2.emit = true;
    return w2.GaiaAmalgam.register(id, api2);
  }

  // src/petals/campfire.ts
  var TERN = "1 > .000 < 0";
  function seatOf(returns) {
    const r = Number(returns) || 0;
    if (r >= 1) return "true";
    return "pi";
  }
  function returnTri(n) {
    return seatOf(n) === "true" ? '<span class="tri tri-true" title="TRUE return">\u21BA1</span>' : '<span class="tri tri-pi" title="\u03C0-range \xB7 not false">.000</span>';
  }
  var api = { TERN, seatOf, returnTri, tern: TERN, legacyGlobal: "GaiaCampfire", v: 4 };
  register("campfire", api);
  var w = window;
  if (!w.GaiaCampfire) w.GaiaCampfire = api;
})();
