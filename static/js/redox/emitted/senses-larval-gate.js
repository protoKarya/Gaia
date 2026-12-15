/* MEITOU protein · emitted from RNA petals/senses-larval-gate.ts · do not hand-edit */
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

  // static/rustscript/src/hud-o1.ts
  var HUD_SHELL = [
    "hud-desk-edge",
    "hud-body-origin",
    "hud-unified-front",
    "hud-dual-ide-inject",
    "pi-ide-compose",
    "hud-aperture-cross",
    "hud-unify-one",
    "hud-layer-cam"
  ];
  var ONE_IMAGE = "https://footprint.primals.eco/footprint/?view=globe&embed=1&keepView=1";
  function oneImageUrl() {
    return ONE_IMAGE;
  }
  function protein(name) {
    return `/static/js/redox/emitted/${name}.js?v=o1`;
  }
  function detectTier() {
    try {
      const q = new URLSearchParams(location.search || "");
      const force = (q.get("tier") || q.get("sensesTier") || "").toLowerCase();
      if (force === "mobile" || force === "reduced" || force === "desk") return force;
      if (q.get("fullChassis") === "1") return "desk";
    } catch {
    }
    const ua = navigator.userAgent || "";
    const mobile = /Android|iPhone|iPad|iPod|Mobile|webOS|BlackBerry|Opera Mini|IEMobile/i.test(ua) || typeof navigator.maxTouchPoints === "number" && navigator.maxTouchPoints > 1 && screen.width < 900;
    if (mobile) return "mobile";
    const save = navigator.connection;
    if (save?.saveData || /2g/i.test(String(save?.effectiveType || ""))) return "reduced";
    return "desk";
  }
  function holdTier() {
    const el = document.documentElement;
    const held = el.dataset.sensesTier;
    if (held === "mobile" || held === "reduced" || held === "desk") return held;
    const tier = detectTier();
    el.dataset.sensesTier = tier;
    return tier;
  }

  // static/rustscript/src/types/common.ts
  var STACK_LAW = "crown:github.io>HEAD:hud+footprint+numinous>BODY:nestgate~primals";

  // static/rustscript/src/petals/senses-larval-gate.ts
  var V = "jelly-f";
  var SHELL = HUD_SHELL.map((name) => protein(name));
  function already(src) {
    const bare = src.split("?")[0];
    return !!document.querySelector(`script[src="${src}"],script[src^="${bare}"]`);
  }
  function load(src) {
    if (already(src)) return;
    if (/gaia-globe-core\.legacy|gaia-orrery\.js/i.test(src)) return;
    const s = document.createElement("script");
    s.src = src.includes("?") ? src : `${src}?v=${V}`;
    s.defer = true;
    document.head.appendChild(s);
  }
  function ensureMobileEscape() {
    if (document.getElementById("sn-fp-cis-escape") || document.getElementById("sn-footprint-live")) return;
    const stage = document.getElementById("hud-stage") || document.body;
    if (!stage) return;
    const globe = oneImageUrl();
    const box = document.createElement("div");
    box.id = "sn-fp-cis-escape";
    box.setAttribute("data-law", "LARVAL mobile tier \xB7 FootPrint CIS");
    box.style.cssText = "position:relative;z-index:50;margin:12px auto;max-width:1100px;width:100%;padding:8px";
    box.innerHTML = `<div class="sn-box" style="border-color:#2dd4bf55"><h3><span>LARVAL \xB7 MOBILE/LIGHT</span><span class="sn-pill">FootPrint CIS</span></h3><p class="sn-kv">Protective interphase \xB7 heavy HUD petals skipped \xB7 GIS lives on FootPrint tip</p><div style="display:flex;gap:6px;flex-wrap:wrap;margin:8px 0"><a class="grx-vbtn hot" href="${globe}" target="_blank" rel="noopener">open FootPrint</a><a class="grx-vbtn" href="?tier=desk">desk tier</a><a class="grx-vbtn" href="https://nestgate.io/" rel="noopener">nestgate</a></div></div>`;
    stage.prepend(box);
  }
  function boot() {
    const tier = holdTier();
    document.documentElement.dataset.larvalGate = "1";
    document.documentElement.dataset.stack = STACK_LAW;
    const list = [];
    if (tier === "mobile") {
      ensureMobileEscape();
    } else {
      list.push(...SHELL);
    }
    for (const src of list) load(src);
    console.info(`[senses-larval-gate] tier=${tier} shell=${list.length} O(1)`);
  }
  var api = {
    v: 1,
    rna: true,
    boot,
    detectTier,
    load,
    legacyGlobal: "GaiaSensesLarvalGate",
    stack: STACK_LAW,
    law: "O(1) HUD \xB7 constant shell \xB7 one face \xB7 no catalog"
  };
  register("senses-larval-gate", api);
  window.GaiaSensesLarvalGate = api;
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();
