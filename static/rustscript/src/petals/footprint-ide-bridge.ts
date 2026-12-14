/**
 * footprint-ide-bridge — MEITOU RNA absorb · petal
 * Protein: emitted/footprint-ide-bridge.js · run-it-back execute 027 · 2026-12-11
 * Golgi: cellMembrane/ ≡ golgiBody
 */
// @ts-nocheck
import { register } from "../amalgam-bus";

"use strict";
(() => {
  const LAW =
    "FootPrint = IDE · Local/World/Globe packs · TS + @protokarya/rustscript → evolve HUD · eastGate desk";
  const w = window;
  w.GaiaFootPrintIde = w.GaiaFootPrintIde || {
    law: LAW,
    wan: "https://footprint.primals.eco/",
    packs: ["local", "world", "globe"],
    globeSources: ["globe-land", "globe-plates", "globe-biomes", "globe-hydrosphere"],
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
    // Mobile / L seat: π-budget owns chrome — no bottom stamp over the globe
    try {
      const tall = window.innerHeight > window.innerWidth;
      const seat = (document.documentElement.dataset.aspectSeat || "").toLowerCase();
      if (tall || seat === "l" || (window.matchMedia && window.matchMedia("(max-width:900px)").matches)) {
        return;
      }
    } catch {}
    if (document.getElementById("fp-ide-stamp")) return;
    const bar = document.createElement("div");
    bar.id = "fp-ide-stamp";
    bar.setAttribute("data-law", LAW);
    bar.style.cssText =
      "position:fixed;left:10px;bottom:28px;z-index:9998;font:11px/1.35 ui-monospace,monospace;color:#94a3b8;background:rgba(7,9,14,.82);border:1px solid #334155;border-radius:10px;padding:6px 10px;max-width:min(420px,70vw)";
    bar.innerHTML =
      "<b style='color:#2dd4bf'>FootPrint IDE</b> · globe overlay · " +
      "<a href='https://hud.primals.eco/senses?unify=fp#earth' style='color:#7dd3fc'>↑ HUD</a> · " +
      "<a href='https://nestgate.io/' style='color:#86efac'>BODY</a> · " +
      "<span style='color:#fde68a'>TS/rustscript</span>";
    document.body.appendChild(bar);
  }

  function boot() {
    stampChrome();
    if (preferGlobe()) {
      // let FootPrint finish wiring btn-view-* then force globe pack
      setTimeout(() => clickPack("globe"), 400);
      setTimeout(() => clickPack("globe"), 1400);
    }
    try {
      document.documentElement.dataset.fpIde = "1";
      document.documentElement.dataset.fpGlobe = preferGlobe() ? "1" : "0";
    } catch {}
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();


try { register("footprint-ide-bridge", { rna: true, v: 1, kind: "petal" }); } catch (e) { /* */ }