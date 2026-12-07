/* MEITOU protein · emitted from RNA petals/localize.ts · do not hand-edit */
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

  // src/petals/localize.ts
  function detect() {
    let tz = Intl.DateTimeFormat().resolvedOptions().timeZone || "";
    let lang = navigator.language || "en";
    let zone = "globe";
    if (tz.includes("America/Detroit") || tz.includes("America/New_York")) zone = "michigan";
    else if (tz.includes("America/Chicago")) zone = "midwest";
    else if (tz.includes("America/")) zone = "us";
    else if (tz.includes("Europe/")) zone = "europe";
    else if (tz.includes("Asia/")) zone = "asia";
    else if (tz.includes("Australia/")) zone = "oceania";
    document.body.setAttribute("data-locale-zone", zone);
    document.body.setAttribute("data-locale-lang", lang.slice(0, 2));
    return { zone, lang, tz };
  }
  function boot() {
    detect();
  }
  var api = {
    v: 2,
    rna: true,
    detect,
    boot,
    stack: STACK_LAW,
    legacyGlobal: "Localize"
  };
  register("localize", api);
  window.Localize = api;
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", () => boot());
  else boot();
})();
