/* hud-persistent-ide — HUD chrome = human-browser IDE · Gaia IP o.69.0.96.O = GAIA@HOME · shared mesh · v2 */
"use strict";
(() => {
  const ORGANISM = "o.69.0.96.O";
  const HOME = "GAIA@HOME";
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
  if (document.documentElement.dataset.hudIde === "1") return;
  document.documentElement.dataset.hudIde = "1";
  document.documentElement.dataset.hudChrome = "persistent";
  document.documentElement.dataset.organism = ORGANISM;
  document.documentElement.dataset.gaiaHome = HOME;
  document.documentElement.dataset.mesh = "shared";
  document.body && (document.body.dataset.hudIde = "browser");
  document.body && (document.body.dataset.organism = ORGANISM);

  const CSS = `#hud-ide-chrome{position:fixed;left:8px;right:8px;bottom:8px;z-index:99980;display:flex;flex-wrap:wrap;gap:6px;align-items:center;padding:6px 8px;border:1px solid #58a6ff66;border-radius:12px;background:#05070ecc;backdrop-filter:blur(8px);color:#e0dcd6;font:11px/1.3 ui-monospace,monospace;pointer-events:auto}
#hud-ide-chrome b{color:#58a6ff;letter-spacing:.04em}
#hud-ide-chrome a{color:#86efac;text-decoration:none;padding:2px 7px;border:1px solid #243044;border-radius:999px}
#hud-ide-chrome a.hot{border-color:#58a6ff;color:#93c5fd}
#hud-ide-chrome .law{color:#8a857e;margin-left:auto}`;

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
    el.setAttribute("aria-label", "HUD persistent IDE · shared mesh");
    el.dataset.organism = ORGANISM;
    el.innerHTML =
      "<b>HUD IDE</b>" +
      "<span style=color:#c084fc>" +
      ORGANISM +
      "</span>" +
      '<a class="hot" data-strand="land" href="/as/primals.eco/">primals · land</a>' +
      '<a data-strand="water" href="/as/water.primals.eco/">water · below</a>' +
      '<a data-strand="kevin" href="/as/kevin.primals.eco/">kevin</a>' +
      '<a data-strand="detroit" href="/as/detroit.primals.eco/">detroit</a>' +
      '<a data-strand="nest" href="/as/nestgate.io/?from=hud-ide">nestgate</a>' +
      '<a data-strand="fold" href="/senses#klein-fold">Klein fold</a>' +
      '<a data-strand="desk" data-tf-dive="up" href="/senses?sovereign=1&up=1#desks">desk ↑</a>' +
      '<span class="law">' +
      HOME +
      " · shared mesh · no 127. · hud=DISSOLVE</span>";
    document.body.appendChild(el);
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", bar);
  else bar();
})();
