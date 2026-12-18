/**
 * hud-persistent-ide — MEITOU RNA absorb · petal
 * Protein: emitted/hud-persistent-ide.js · run-it-back execute 027 · 2026-12-11
 * Golgi: cellMembrane/ ≡ golgiBody
 */
// @ts-nocheck
import { register } from "../amalgam-bus";

"use strict";
(() => {
  const ORGANISM = "o.69.0.96.O";
  const HOME = "GAIA@HOME";
  const LAW = "HUD SHADOW edges on ALL *.primals.eco · WAN mesh ONLY · primals.eco · primal.eco · nestgate.io · middle=display · browser+IDE+desk";
  const host = (location.hostname || "").toLowerCase();
  const onWan =
    host === "primals.eco" ||
    host.endsWith(".primals.eco") ||
    host === "primal.eco" ||
    host.endsWith(".primal.eco") ||
    host === "nestgate.io" ||
    host.endsWith(".nestgate.io");
  if (!onWan) return;
  // FootPrint mobile: π-budget owns chrome — skip SHADOW bar over the globe
  try {
    const fp =
      host.startsWith("footprint.") ||
      (location.pathname || "").includes("/footprint");
    const mobile =
      window.innerHeight > window.innerWidth ||
      (window.matchMedia && window.matchMedia("(max-width:900px), (orientation: portrait)").matches);
    if (fp && mobile) return;
  } catch {}
  if (document.documentElement.dataset.hudIde === "1" && document.getElementById("hud-ide-chrome")) return;

  const root = document.documentElement;
  root.dataset.hudIde = "1";
  root.dataset.hudChrome = "shadow-edges";
  root.dataset.hudLayer = "shadow";
  root.dataset.hudRole = "browser-ide-desk";
  root.dataset.organism = ORGANISM;
  root.dataset.gaiaHome = HOME;
  root.dataset.mesh = "wan";
  if (document.body) {
    document.body.dataset.hudIde = "browser-ide-desk";
    document.body.dataset.hudLayer = "shadow";
    document.body.dataset.organism = ORGANISM;
    document.body.dataset.mesh = "wan";
  }

  const mid =
    document.getElementById("hud-display") ||
    document.getElementById("hud-stage") ||
    document.querySelector("main.sn-wrap, main, .zh-body, .phi-major");
  if (mid) {
    mid.dataset.hudPane = "display";
    mid.dataset.hudLayer = "middle";
  }

  [
    [".sn-top, header.sn-top", "edge-top"],
    [".sn-left, aside.sn-left", "edge-left"],
    [".sn-right, aside.sn-right", "edge-right"],
    [".sn-bottom, footer.sn-bottom", "edge-bottom"]
  ].forEach(([sel, edge]) => {
    document.querySelectorAll(sel).forEach((el) => {
      el.dataset.hudLayer = "shadow";
      el.dataset.hudEdge = edge;
    });
  });

  const CSS = `#hud-ide-chrome{position:fixed;left:8px;right:8px;bottom:8px;z-index:99980;display:flex;flex-wrap:nowrap;overflow-x:auto;overflow-y:hidden;max-height:40px;gap:6px;align-items:center;padding:6px 8px;border:1px solid #58a6ff66;border-radius:12px;background:#05070ecc;backdrop-filter:blur(8px);color:#e0dcd6;font:11px/1.3 ui-monospace,monospace;pointer-events:auto}
html:has(#sn-campfire) #hud-ide-chrome{left:calc(var(--mesh-side, min(220px, 100vw / 5.236)) + 16px)}
body:has(#hud-ide-chrome){padding-bottom:52px}
#hud-ide-chrome b{color:#58a6ff;letter-spacing:.04em}
#hud-ide-chrome a{color:#86efac;text-decoration:none;padding:2px 7px;border:1px solid #243044;border-radius:999px;white-space:nowrap;flex:0 0 auto}
#hud-ide-chrome a.hot{border-color:#58a6ff;color:#93c5fd}
#hud-ide-chrome .law{color:#8a857e;margin-left:auto;max-width:42vw;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;flex:0 0 auto}
[data-hud-pane='display'],[data-hud-layer='middle']{position:relative;z-index:1}
[data-hud-edge]{z-index:2}`;

  function bar() {
    if (document.getElementById("hud-ide-chrome")) return;
    if (!document.getElementById("hud-ide-chrome-css")) {
      const s = document.createElement("style");
      s.id = "hud-ide-chrome-css";
      s.textContent = CSS;
      document.head.appendChild(s);
    }
    const el = document.createElement("nav");
    el.id = "hud-ide-chrome";
    el.setAttribute("aria-label", "HUD shadow edge · WAN mesh");
    el.dataset.hudLayer = "shadow";
    el.dataset.hudEdge = "edge-bottom";
    el.dataset.mesh = "wan";
    el.title = LAW;
    el.innerHTML =
      "<b>SHADOW</b>" +
      "<span style=color:#c084fc>WAN</span>" +
      '<a class="hot" data-strand="land" href="https://primals.eco/">primals</a>' +
      '<a data-strand="up" href="https://primal.eco/">primal ↑</a>' +
      '<a data-strand="nest" href="https://nestgate.io/?from=hud-ide">nestgate</a>' +
      '<a data-strand="play" href="https://nestgate.io/play">PLAY</a>' +
      '<a data-strand="water" href="https://water.primals.eco/">water</a>' +
      '<a data-strand="kevin" href="https://kevin.primals.eco/">kevin</a>' +
      '<a data-strand="detroit" href="https://detroit.primals.eco/">detroit</a>' +
      '<a data-strand="desk" href="https://primals.eco/">desk ↑</a>' +
      '<span class="law">EDGES · middle=display · browser+IDE+desk · ' +
      HOME +
      "</span>";
    document.body.appendChild(el);
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", bar);
  else bar();
  window.GaiaHudShadow = { law: LAW, organism: ORGANISM, home: HOME, mesh: "wan", mouths: ["primals.eco", "primal.eco", "nestgate.io"], roles: ["browser", "IDE", "desk"] };
})();


try { register("hud-persistent-ide", { rna: true, v: 1, kind: "petal" }); } catch (e) { /* */ }