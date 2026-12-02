/* MEITOU protein · emitted from RNA petals/anderson-rebalance.ts · do not hand-edit */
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

  // src/petals/anderson-rebalance.ts
  async function load() {
    try {
      const r = await fetch("/api/anderson", { cache: "no-store" });
      if (!r.ok) {
        const s = await fetch("/api/senses", { cache: "no-store" });
        if (!s.ok) return Err({ kind: "fetch" });
        return Ok(await s.json());
      }
      return Ok(await r.json());
    } catch {
      return Err({ kind: "fetch" });
    }
  }
  function mount(host) {
    if (!host) return Err({ kind: "no_host" });
    host.dataset.petal = "anderson-rebalance";
    void load();
    return Ok(void 0);
  }
  var api = { mount, load, legacyGlobal: "GaiaAndersonRebalance", v: 2 };
  register("anderson-rebalance", api);
  var w = window;
  if (!w.GaiaAndersonRebalance) w.GaiaAndersonRebalance = api;
})();
