/* hud-persistent-ide — SHADOW layer = screen EDGES · middle = display · browser+IDE+desk · v3 */
"use strict";
(() => {
  const ORGANISM = "o.69.0.96.O";
  const HOME = "GAIA@HOME";
  const LAW = "HUD = SHADOW between LAN↔WAN mirror · EDGES of screen · cross-nav mesh · ALL *.primals.eco · middle = display · browser+IDE+desk";
  const host = (location.hostname || "").toLowerCase();
  const onGaia =
    host === "gaia" ||
    host === "gaia.home" ||
    host === "gaia.local" ||
    host === "o.69.0.96.o" ||
    host.endsWith(".gaia") ||
    host.startsWith("hud.gaia") ||
    host === "primals.eco" ||
    host.endsWith(".primals.eco") ||
    host.endsWith("nestgate.io") ||
    location.port === "8795" ||
    host === "127.0.0.1" ||
    host === "localhost";
  if (!onGaia) return;
  if (document.documentElement.dataset.hudIde === "1" && document.getElementById("hud-ide-chrome")) return;

  const root = document.documentElement;
  root.dataset.hudIde = "1";
  root.dataset.hudChrome = "shadow-edges";
  root.dataset.hudLayer = "shadow";
  root.dataset.hudRole = "browser-ide-desk";
  root.dataset.organism = ORGANISM;
  root.dataset.gaiaHome = HOME;
  root.dataset.mesh = "shared";
  if (document.body) {
    document.body.dataset.hudIde = "browser-ide-desk";
    document.body.dataset.hudLayer = "shadow";
    document.body.dataset.organism = ORGANISM;
    document.body.dataset.mesh = "shared";
  }

  // Middle = display. Mark main/stage as the pane inside the edges.
  const mid =
    document.getElementById("hud-stage") ||
    document.querySelector("main.sn-wrap, main, .zh-body, .phi-major");
  if (mid) {
    mid.dataset.hudPane = "display";
    mid.dataset.hudLayer = "middle";
  }

  // Existing trefoil edges already ARE the shadow chrome — tag them.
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

  const CSS = `#hud-ide-chrome{position:fixed;left:8px;right:8px;bottom:8px;z-index:99980;display:flex;flex-wrap:wrap;gap:6px;align-items:center;padding:6px 8px;border:1px solid #58a6ff66;border-radius:12px;background:#05070ecc;backdrop-filter:blur(8px);color:#e0dcd6;font:11px/1.3 ui-monospace,monospace;pointer-events:auto}
#hud-ide-chrome b{color:#58a6ff;letter-spacing:.04em}
#hud-ide-chrome a{color:#86efac;text-decoration:none;padding:2px 7px;border:1px solid #243044;border-radius:999px}
#hud-ide-chrome a.hot{border-color:#58a6ff;color:#93c5fd}
#hud-ide-chrome .law{color:#8a857e;margin-left:auto;max-width:42vw;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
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
    el.setAttribute("aria-label", "HUD shadow edge · browser IDE desk");
    el.dataset.hudLayer = "shadow";
    el.dataset.hudEdge = "edge-bottom";
    el.dataset.organism = ORGANISM;
    el.title = LAW;
    el.innerHTML =
      "<b>SHADOW</b>" +
      "<span style=color:#c084fc>" +
      ORGANISM +
      "</span>" +
      '<a class="hot" data-strand="land" href="/as/primals.eco/">land</a>' +
      '<a data-strand="water" href="/as/water.primals.eco/">water</a>' +
      '<a data-strand="kevin" href="/as/kevin.primals.eco/">kevin</a>' +
      '<a data-strand="detroit" href="/as/detroit.primals.eco/">detroit</a>' +
      '<a data-strand="nest" href="/as/nestgate.io/?from=hud-ide">nest</a>' +
      '<a data-strand="fold" href="/senses#klein-fold">fold</a>' +
      '<a data-strand="desk" data-tf-dive="up" href="/senses?sovereign=1&up=1#desks">desk ↑</a>' +
      '<span class="law">EDGES · middle=display · browser+IDE+desk · ' +
      HOME +
      "</span>";
    document.body.appendChild(el);
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", bar);
  else bar();
  window.GaiaHudShadow = { law: LAW, organism: ORGANISM, home: HOME, roles: ["browser", "IDE", "desk"] };
})();
