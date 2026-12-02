/* MEITOU protein · emitted from RNA petals/desks-eyes.ts · do not hand-edit */
"use strict";
(() => {
  // ../../../../../../Development/FORGE/sporeGarden/rustscript/src/result.ts
  function Ok(value) {
    return { ok: true, value };
  }
  function Err(error) {
    return { ok: false, error };
  }

  // ../../../../../../Development/FORGE/sporeGarden/rustscript/src/option.ts
  var NONE = Object.freeze({ some: false });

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

  // src/petals/desks-eyes.ts
  async function load() {
    try {
      const r = await fetch("/api/senses?vantage=local", { cache: "no-store" });
      if (!r.ok) return Err({ kind: "fetch" });
      return Ok(await r.json());
    } catch {
      return Err({ kind: "fetch" });
    }
  }
  function mount(host) {
    if (!host) return Err({ kind: "no_host" });
    host.dataset.petal = "desks-eyes";
    void load().then((res) => {
      if (res.ok) host.dataset.loaded = "1";
    });
    return Ok(void 0);
  }
  var api = { mount, load, legacyGlobal: "GaiaDesksEyes", v: 2 };
  register("desks-eyes", api);
  var w = window;
  if (!w.GaiaDesksEyes) w.GaiaDesksEyes = api;
})();
