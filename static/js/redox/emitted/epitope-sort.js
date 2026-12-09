/* MEITOU protein · emitted from RNA petals/epitope-sort.ts · do not hand-edit */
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

  // ../../../../../../Development/FORGE/sporeGarden/rustscript/src/option.ts
  var NONE = Object.freeze({ some: false });

  // src/types/common.ts
  var STACK_LAW = "github>hud-skin>nest-body~primals";

  // src/petals/epitope-sort.ts
  function laneOf(href) {
    if (/water|nestgate|maze|mesh|hud\.|senses/i.test(href)) return "oral";
    if (/wiki|anderson|alexandria|detroit|spore|clutch|tuebor|publicrecord/i.test(href)) return "written";
    return "lossy";
  }
  function levelOf(kind) {
    const k = String(kind || "").toLowerCase();
    if (/is|was|will|tense|temporal/.test(k)) return "tense";
    if (/epitope|behavior|cluster|membrane|hiit|sprint|tempo|recovery/.test(k)) return "epitope";
    return "alpha";
  }
  function bitsHint(level) {
    if (level === "tense") return 1.2;
    if (level === "epitope") return 2.4;
    return 4.8;
  }
  function paint(host) {
    const el = host || document.getElementById("sn-epitope");
    if (!el) return null;
    el.hidden = false;
    el.innerHTML = `
    <div style="font:10px/1.3 ui-monospace,monospace;color:#fdba74;margin:4px 0">
      <b>EPITOPE SORT</b>
      <span style="color:#64748b"> alpha &lt; epitope &lt; tense \xB7 ${STACK_LAW}</span>
    </div>
    <div style="display:flex;flex-wrap:wrap;gap:4px">
      <span class="grx-vbtn" style="font-size:9px">\u03B1 ${bitsHint("alpha").toFixed(1)}b</span>
      <span class="grx-vbtn" style="font-size:9px">epitope ${bitsHint("epitope").toFixed(1)}b</span>
      <span class="grx-vbtn" style="font-size:9px">tense ${bitsHint("tense").toFixed(1)}b</span>
    </div>
    <p style="margin:4px 0 0;font:9px ui-monospace,monospace">
      <a class="grx-vbtn" href="https://protokarya.github.io/sporePrint/cogen/epitope-sort-compression/">coGen #14 \u2197</a>
      <a class="grx-vbtn" href="https://tuebor.primals.eco/">tuebor sort \u2197</a>
      <a class="grx-vbtn" href="https://detroit.primals.eco/">detroit \u2197</a>
    </p>`;
    return el;
  }
  function boot() {
    paint();
  }
  var api = {
    v: 3,
    rna: true,
    laneOf,
    levelOf,
    bitsHint,
    paint,
    boot,
    stack: STACK_LAW,
    legacyGlobal: "GaiaEpitope"
  };
  register("epitope-sort", api);
  var w = window;
  w.GaiaEpitope = api;
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", () => setTimeout(boot, 500));
  else setTimeout(boot, 500);
})();
