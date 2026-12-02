/* MEITOU protein · emitted from RNA petals/signal-atomic.ts · do not hand-edit */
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
  function Some(value) {
    return { some: true, value };
  }
  var NONE = Object.freeze({ some: false });
  function None() {
    return NONE;
  }
  function isSome(opt) {
    return opt.some;
  }
  function fromNullable(value) {
    return value != null ? Some(value) : None();
  }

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

  // src/petals/signal-atomic.ts
  async function json(url) {
    try {
      const r = await fetch(url, { cache: "no-store" });
      if (!r.ok) return Err({ kind: "fetch", where: url });
      return Ok(await r.json());
    } catch {
      return Err({ kind: "fetch", where: url });
    }
  }
  async function refresh() {
    const hostOpt = fromNullable(document.getElementById("sig-atomic-stage"));
    if (!isSome(hostOpt)) return Err({ kind: "no_host" });
    const host = hostOpt.value;
    const [sigR, senR] = await Promise.all([json("/api/signal"), json("/api/senses")]);
    if (!sigR.ok) return sigR;
    const sig = sigR.value;
    const sen = senR.ok ? senR.value : {};
    const clk = document.getElementById("sn-utc");
    if (clk && sen.utc) clk.textContent = String(sen.utc);
    const rows = (sig.elements || []).map((e) => `
    <tr style="border-bottom:1px solid #1e293b">
      <td style="padding:4px;font-weight:700;color:#86efac">${e.symbol} \xB7 ${e.name}</td>
      <td style="padding:4px">${e.dim}</td>
      <td style="padding:4px">${e.atomic_mass}</td>
      <td style="padding:4px;color:#4ade80">${e.human_mass} g/mol</td>
      <td style="padding:4px;color:#fb7185">${e.bot_mass} g/mol</td>
    </tr>`).join("");
    const w2 = window;
    const vine = w2.GaiaVineGossipDeck ? w2.GaiaVineGossipDeck.render(sen) : "";
    host.innerHTML = `
    <div class="sn-box" style="border-color:#2dd4bf66">
      <h3>
        <span>\u{1F9EA} SOVEREIGN SIGNAL \xB7 Periodic Molar Chemistry (sporePrint/atomic-tensor) \u27C2 Campfire |i^\u03C0| = ${sig.human_ceiling_norm}</span>
        <span class="sn-pill">Selectivity 1/\u03C0 = ${sig.selectivity_inv_pi}</span>
      </h3>
      <div class="sn-kv" style="display:flex;flex-wrap:wrap;gap:14px">
        <span>Sovereign Molecule: <b style="color:#4ade80">${sig.sovereign_molar_mass} / ${sig.max_molar_mass} g/mol</b> (settles into nucleus)</span>
        <span>Bot Carbon Dust: <b style="color:#fb7185">${sig.bot_molar_mass} g/mol</b> (evaporates at perimeter)</span>
        <span>i^\u03C0 = <b>${sig.i_to_pi?.re} + ${sig.i_to_pi?.im}i</b> (|i^\u03C0| = 1.0000 exact)</span>
        <span>Campfire Humans Heard: <b style="color:#fde047">${sig.human_heard}</b> \xB7 Chorus: <b>${sig.chorus_heard}</b></span>
      </div>
    </div>
    <div class="sn-grid2">
      <div class="sn-box">${sig.signal_svg || ""}</div>
      <div class="sn-box">
        <h3><span>\u269B\uFE0F 5 Elements of Membrane Life</span><span class="sn-pill">C\xB7Fe\xB7N\xB7P\xB7S</span></h3>
        <table style="width:100%;border-collapse:collapse;font-size:10px;color:#cbd5e1">
          <thead><tr style="color:#94a3b8;text-align:left;border-bottom:1px solid #334155"><th>Element</th><th>Behavior Axis</th><th>Atomic</th><th>Sovereign</th><th>Bot Dust</th></tr></thead>
          <tbody>${rows}</tbody>
        </table>
      </div>
    </div>
    <div style="margin-top:10px">${vine}</div>`;
    return Ok(void 0);
  }
  function boot() {
    void refresh();
    setInterval(() => {
      void refresh();
    }, 6e3);
  }
  var api = { refresh, legacyGlobal: "GaiaSignalAtomic", v: 2 };
  register("signal-atomic", api);
  var w = window;
  if (!w.GaiaSignalAtomic) w.GaiaSignalAtomic = api;
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();
