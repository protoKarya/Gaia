/* chrome-wire — SHARED mesh · Gaia IP o.69.0.96.O = GAIA@HOME = localhost for ALL pages · v2 */
"use strict";
(() => {
  const ORGANISM = "o.69.0.96.O";
  const HOME = "GAIA@HOME";
  const host = (location.hostname || "").toLowerCase();

  // Gaia IS localhost. No 127. split. local/WAN dissolve into one tube.
  document.documentElement.dataset.organism = ORGANISM;
  document.documentElement.dataset.gaiaHome = HOME;
  document.documentElement.dataset.mesh = "shared";
  if (document.body) {
    document.body.dataset.organism = ORGANISM;
    document.body.dataset.mesh = "shared";
  }

  // Shared mesh destinations — same paths on every face (tube through Gaia mouth)
  const MAP = {
    gut: "/as/nestgate.io/?from=hud-trefoil",
    brain: "/as/nestgate.io/reedit?from=hud-trefoil",
    body: "/as/nestgate.io/atlas?from=hud-trefoil",
    nest: "/as/nestgate.io/?from=hud-trefoil",
    desk: "/senses?sovereign=1&up=1#desks",
    land: "/as/primals.eco/",
    water: "/as/water.primals.eco/",
    kevin: "/as/kevin.primals.eco/",
    detroit: "/as/detroit.primals.eco/",
    tuebor: "/as/tuebor.primals.eco/",
    dissolve: "/as/hud.primals.eco/",
    fold: "/senses#klein-fold",
    mesh: "/senses#mesh",
    membrane: "/senses#membrane",
    paintings: "/paintings",
    gaia: "/as/gaia.primals.eco/",
    rss: "/rss"
  };

  // Public absolutes only when the page is NOT already on a Gaia mouth
  const PUBLIC = {
    gut: "https://nestgate.io/?from=hud-trefoil",
    brain: "https://nestgate.io/reedit?from=hud-trefoil",
    body: "https://nestgate.io/atlas?from=hud-trefoil",
    nest: "https://nestgate.io/?from=hud-trefoil",
    desk: "https://primals.eco/",
    land: "https://primals.eco/",
    water: "https://water.primals.eco/",
    kevin: "https://kevin.primals.eco/",
    detroit: "https://detroit.primals.eco/",
    tuebor: "https://tuebor.primals.eco/",
    dissolve: "https://hud.primals.eco/",
    fold: "https://hud.home.primals.eco/senses#klein-fold",
    mesh: "https://primals.eco/senses#mesh",
    membrane: "https://primals.eco/senses#membrane",
    paintings: "https://hud.primals.eco/paintings",
    gaia: "https://gaia.primals.eco/",
    rss: "https://nestgate.io/rss"
  };

  function onGaiaMouth() {
    // Gaia names · organism · hud.gaia · *.primals.eco · nestgate · port 8795 tube
    if (
      host === "gaia" ||
      host === "gaia.home" ||
      host === "gaia.local" ||
      host === "o.69.0.96.o" ||
      host.endsWith(".gaia") ||
      host.startsWith("hud.gaia") ||
      host.endsWith(".primals.eco") ||
      host === "primals.eco" ||
      host.endsWith("nestgate.io") ||
      host === "home.primals.eco" ||
      location.port === "8795" ||
      location.pathname.indexOf("/as/") === 0
    ) {
      return true;
    }
    // never prefer 127. identity — if somehow loopback, still treat as Gaia mouth
    if (host === "127.0.0.1" || host === "localhost") return true;
    return false;
  }

  function pick(k) {
    if (onGaiaMouth()) return MAP[k] || null;
    return PUBLIC[k] || MAP[k] || null;
  }

  function strandOf(a) {
    const s = (a.getAttribute("data-strand") || "").toLowerCase();
    if (s) return s;
    const dive = (a.getAttribute("data-tf-dive") || "").toLowerCase();
    const href = (a.getAttribute("href") || "").toLowerCase();
    const txt = (a.textContent || "").trim().toLowerCase();
    if (dive === "up" || txt.includes("desk")) return "desk";
    if (txt === "nest" || href.includes("nestgate.io/?")) return "nest";
    if (txt === "gut") return "gut";
    if (txt === "brain" || href.includes("/reedit")) return "brain";
    if (txt === "body" || href.includes("/atlas")) return "body";
    if (txt === "water") return "water";
    if (txt === "kevin") return "kevin";
    if (txt === "detroit") return "detroit";
    if (txt === "tuebor") return "tuebor";
    if (txt === "mesh" || href.includes("#mesh")) return "mesh";
    if (txt === "membrane" || href.includes("#membrane")) return "membrane";
    if (txt === "365" || href.includes("paintings")) return "paintings";
    if (txt === "rss" || href.endsWith("/rss")) return "rss";
    if (href.includes("hud.primals.eco") && !href.includes("paintings")) return "dissolve";
    if (txt.includes("land") || href.endsWith("primals.eco/") || href === "https://primals.eco/") return "land";
    if (href.includes("klein-fold") || txt.includes("fold")) return "fold";
    if (href.includes("gaia.primals")) return "gaia";
    return null;
  }

  function wire() {
    document.querySelectorAll("a[href]").forEach((a) => {
      const key = strandOf(a);
      const dest = key && pick(key);
      if (!dest) return;
      const cur = a.getAttribute("href") || "";
      if (
        a.closest(".sn-links, .sn-left, .sn-right, .sn-bottom, #hud-ide-chrome, .gaia-nav, .sn-triptych") ||
        a.hasAttribute("data-strand") ||
        a.hasAttribute("data-tf-dive") ||
        /nestgate\.io|\/senses#|\/paintings$|127\.0\.0\.1|localhost/.test(cur)
      ) {
        if (cur !== dest) {
          a.setAttribute("href", dest);
          a.dataset.chromeWire = key;
          a.dataset.mesh = "shared";
        }
      }
    });
    // scrub any leftover 127./localhost hrefs in chrome
    document.querySelectorAll("a[href*='127.0.0.1'], a[href*='localhost']").forEach((a) => {
      const u = a.getAttribute("href") || "";
      a.setAttribute("href", u.replace(/https?:\/\/(127\.0\.0\.1|localhost)/gi, "http://hud.gaia"));
      a.dataset.mesh = "shared";
    });
    if (/nestgate\.io$/i.test(host) || location.pathname.includes("/as/nestgate.io")) {
      let up = document.getElementById("chrome-wire-up");
      if (!up) {
        up = document.createElement("a");
        up.id = "chrome-wire-up";
        up.className = "grx-vbtn active";
        up.style.cssText =
          "position:fixed;right:12px;bottom:56px;z-index:99990;padding:6px 10px;border-radius:999px;background:#071018;border:1px solid #58a6ff;color:#93c5fd;font:11px ui-monospace,monospace;text-decoration:none";
        up.textContent = "↑ HUD IDE · " + HOME;
        up.href = pick("desk");
        up.dataset.organism = ORGANISM;
        document.body.appendChild(up);
      }
    }
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", wire);
  else wire();
  window.GaiaChromeWire = { wire, map: MAP, organism: ORGANISM, home: HOME, shared: true };
})();
