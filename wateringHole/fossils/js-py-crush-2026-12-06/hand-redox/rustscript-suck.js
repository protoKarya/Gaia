/* MEITOU protein · emitted from RNA petals/rustscript-suck.ts · do not hand-edit */
"use strict";
(() => {
  // shim:amalgam-shim
  function register(id, api2) {
    const w = window;
    if (!w.GaiaAmalgam || !w.GaiaAmalgam.register) {
      console.warn("[emit] GaiaAmalgam missing for", id);
      return { ok: false, err: "no-bus" };
    }
    api2.rna = true;
    api2.emit = true;
    return w.GaiaAmalgam.register(id, api2);
  }

  // ../../../../../../Development/FORGE/sporeGarden/rustscript/src/option.ts
  var NONE = Object.freeze({ some: false });

  // src/types/common.ts
  var STACK_LAW = "github>hud-skin>nest-body~primals";

  // src/petals/rustscript-suck.ts
  var DOORS = [
    ["rna", "RNA", "/static/AMALGAM-redox-rustscript.json", "@protokarya/rustscript \xB7 catalog"],
    ["bus", "BUS", "/static/js/redox/emitted/amalgam-bus.js", "GaiaAmalgam.register(id)"],
    ["pilot", "PILOT", "/static/js/redox/emitted/globe-live-feeds.js", "globe-live-feeds \xB7 wave 1"],
    ["ts", "TS", "/static/rustscript/src/amalgam-bus.ts", "HUD rustScript source"],
    ["fp", "footPrint", "https://github.com/ecoPrimals", "protein that already uses rustScript"]
  ];
  function bar() {
    let el = document.getElementById("sn-rust-suck");
    if (el) return el;
    el = document.createElement("div");
    el.id = "sn-rust-suck";
    el.innerHTML = "<b>rustScript suction</b>" + DOORS.map(function(t) {
      return '<a class="grx-vbtn" data-suck="' + t[0] + '" href="' + t[2] + '" target="_blank" rel="noopener">' + t[1] + "</a>";
    }).join("") + '<span class="sn-pill" id="sn-suck-card">JS protein \u2192 rustScript RNA \u2192 Rust DNA</span>';
    el.style.cssText = "display:flex;flex-wrap:wrap;gap:5px;align-items:center;margin:4px 0;padding:5px 8px;border:1px solid #c084fc;background:#0b0614ee;color:#e6d7c3;font:11px/1.3 ui-monospace,monospace";
    el.addEventListener("click", function(e) {
      const b = e.target.closest("[data-suck]");
      if (!b) return;
      const row = DOORS.filter(function(t) {
        return t[0] === b.dataset.suck;
      })[0];
      const card = document.getElementById("sn-suck-card");
      if (card && row) card.textContent = row[3];
    });
    const host = document.getElementById("sn-cad-osint") || document.getElementById("sn-gis-hud") || document.getElementById("hud-stage") || document.getElementById("hud-ouroboros");
    if (host && host.parentNode) host.parentNode.insertBefore(el, host.nextSibling);
    else if (host) host.appendChild(el);
    else document.body.appendChild(el);
    return el;
  }
  var boot = bar;
  var api = {
    v: 2,
    rna: true,
    boot,
    stack: STACK_LAW,
    legacyGlobal: "GaiaRustSuck"
  };
  register("rustscript-suck", api);
  window.GaiaRustSuck = api;
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();
