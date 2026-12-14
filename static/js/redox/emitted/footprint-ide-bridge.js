/* MEITOU protein · emitted from RNA petals/footprint-ide-bridge.ts · do not hand-edit */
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

  // src/petals/footprint-ide-bridge.ts
  (() => {
    const LAW = "FootPrint = IDE \xB7 Local/World/Globe packs \xB7 TS + @protokarya/rustscript \u2192 evolve HUD \xB7 eastGate desk";
    const w = window;
    w.GaiaFootPrintIde = w.GaiaFootPrintIde || {
      law: LAW,
      wan: "https://footprint.primals.eco/",
      packs: ["local", "world", "globe"],
      globeSources: ["globe-land", "globe-plates", "globe-biomes", "globe-hydrosphere"]
    };
    function qs(name) {
      try {
        return new URLSearchParams(location.search).get(name);
      } catch {
        return null;
      }
    }
    function preferGlobe() {
      const v = (qs("view") || "").toLowerCase();
      if (v === "globe" || v === "3" || qs("globe") === "1") return true;
      if (qs("embed") === "1" && !v) return true;
      return false;
    }
    function clickPack(id) {
      const el = document.getElementById("btn-view-" + id);
      if (el) el.click();
    }
    function stampChrome() {
      try {
        const tall = window.innerHeight > window.innerWidth;
        const seat = (document.documentElement.dataset.aspectSeat || "").toLowerCase();
        if (tall || seat === "l" || window.matchMedia && window.matchMedia("(max-width:900px)").matches) {
          return;
        }
      } catch {
      }
      if (document.getElementById("fp-ide-stamp")) return;
      const bar = document.createElement("div");
      bar.id = "fp-ide-stamp";
      bar.setAttribute("data-law", LAW);
      bar.style.cssText = "position:fixed;left:10px;bottom:28px;z-index:9998;font:11px/1.35 ui-monospace,monospace;color:#94a3b8;background:rgba(7,9,14,.82);border:1px solid #334155;border-radius:10px;padding:6px 10px;max-width:min(420px,70vw)";
      bar.innerHTML = "<b style='color:#2dd4bf'>FootPrint IDE</b> \xB7 globe overlay \xB7 <a href='https://hud.primals.eco/senses?unify=fp#earth' style='color:#7dd3fc'>\u2191 HUD</a> \xB7 <a href='https://nestgate.io/' style='color:#86efac'>BODY</a> \xB7 <span style='color:#fde68a'>TS/rustscript</span>";
      document.body.appendChild(bar);
    }
    function boot() {
      stampChrome();
      if (preferGlobe()) {
        setTimeout(() => clickPack("globe"), 400);
        setTimeout(() => clickPack("globe"), 1400);
      }
      try {
        document.documentElement.dataset.fpIde = "1";
        document.documentElement.dataset.fpGlobe = preferGlobe() ? "1" : "0";
      } catch {
      }
    }
    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", boot);
    } else {
      boot();
    }
  })();
  try {
    register("footprint-ide-bridge", { rna: true, v: 1, kind: "petal" });
  } catch (e) {
  }
})();
