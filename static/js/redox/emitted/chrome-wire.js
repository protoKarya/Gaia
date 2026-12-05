/* chrome-wire — WAN mesh ONLY · primals.eco · primal.eco · nestgate.io · v3 */
"use strict";
(() => {
  const ORGANISM = "o.69.0.96.O";
  const HOME = "GAIA@HOME";
  document.documentElement.dataset.organism = ORGANISM;
  document.documentElement.dataset.gaiaHome = HOME;
  document.documentElement.dataset.mesh = "wan";
  document.documentElement.dataset.meshLaw = "primals.eco|primal.eco|nestgate.io";
  if (document.body) {
    document.body.dataset.organism = ORGANISM;
    document.body.dataset.mesh = "wan";
  }

  // FULLY hosted UP AND INTO the WAN mesh — no /as/ · no 127. · no hud.gaia chrome
  const MAP = {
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
    fold: "https://primals.eco/senses#klein-fold",
    mesh: "https://primals.eco/senses#mesh",
    membrane: "https://primals.eco/senses#membrane",
    paintings: "https://hud.primals.eco/paintings",
    gaia: "https://gaia.primals.eco/",
    rss: "https://nestgate.io/rss",
    up: "https://primal.eco/",
    zenith: "https://primal.eco/"
  };

  function pick(k) {
    return MAP[k] || null;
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
    if (txt.includes("land") || href.includes("primals.eco/") && !href.includes("water.") && !href.includes("kevin.") && !href.includes("detroit.")) return "land";
    if (href.includes("klein-fold") || txt.includes("fold")) return "fold";
    if (href.includes("gaia.primals")) return "gaia";
    if (href.includes("primal.eco") || txt.includes("zenith") || txt === "up") return "up";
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
        /\/as\/|127\.0\.0\.1|localhost|hud\.gaia|:8795/.test(cur)
      ) {
        if (cur !== dest) {
          a.setAttribute("href", dest);
          a.dataset.chromeWire = key;
          a.dataset.mesh = "wan";
        }
      }
    });
    // scrub local/tube leftovers into WAN mouths
    document.querySelectorAll("a[href*='/as/'], a[href*='127.0.0.1'], a[href*='localhost'], a[href*='hud.gaia']").forEach((a) => {
      const u = a.getAttribute("href") || "";
      if (u.includes("nestgate")) a.setAttribute("href", MAP.nest);
      else if (u.includes("water")) a.setAttribute("href", MAP.water);
      else if (u.includes("kevin")) a.setAttribute("href", MAP.kevin);
      else if (u.includes("detroit")) a.setAttribute("href", MAP.detroit);
      else if (u.includes("tuebor")) a.setAttribute("href", MAP.tuebor);
      else if (u.includes("hud.primals") || u.includes("dissolve")) a.setAttribute("href", MAP.dissolve);
      else a.setAttribute("href", MAP.land);
      a.dataset.mesh = "wan";
    });
    if (/nestgate\.io$/i.test(location.hostname)) {
      let up = document.getElementById("chrome-wire-up");
      if (!up) {
        up = document.createElement("a");
        up.id = "chrome-wire-up";
        up.className = "grx-vbtn active";
        up.style.cssText =
          "position:fixed;right:12px;bottom:56px;z-index:99990;padding:6px 10px;border-radius:999px;background:#071018;border:1px solid #58a6ff;color:#93c5fd;font:11px ui-monospace,monospace;text-decoration:none";
        up.textContent = "↑ primals.eco";
        up.href = MAP.land;
        up.dataset.organism = ORGANISM;
        document.body.appendChild(up);
      }
    }
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", wire);
  else wire();
  window.GaiaChromeWire = { wire, map: MAP, organism: ORGANISM, home: HOME, mesh: "wan", mouths: ["primals.eco", "primal.eco", "nestgate.io"] };
})();
