/* chrome-wire — rewrite nestgate↔HUD chrome buttons for LAN /as/ + WAN absolutes · v1 */
"use strict";
(() => {
  const host = (location.hostname || "").toLowerCase();
  const lan = host === "127.0.0.1" || host === "localhost" || host.startsWith("hud.gaia") || host.endsWith(".lan");
  const MAP = {
    gut: { wan: "https://nestgate.io/?from=hud-trefoil", lan: "/as/nestgate.io/?from=hud-trefoil" },
    brain: { wan: "https://nestgate.io/reedit?from=hud-trefoil", lan: "/as/nestgate.io/reedit?from=hud-trefoil" },
    body: { wan: "https://nestgate.io/atlas?from=hud-trefoil", lan: "/as/nestgate.io/atlas?from=hud-trefoil" },
    nest: { wan: "https://nestgate.io/?from=hud-trefoil", lan: "/as/nestgate.io/?from=hud-trefoil" },
    desk: { wan: "https://primals.eco/", lan: "/senses?sovereign=1&up=1#desks" },
    land: { wan: "https://primals.eco/", lan: "/as/primals.eco/" },
    water: { wan: "https://water.primals.eco/", lan: "/as/water.primals.eco/" },
    kevin: { wan: "https://kevin.primals.eco/", lan: "/as/kevin.primals.eco/" },
    detroit: { wan: "https://detroit.primals.eco/", lan: "/as/detroit.primals.eco/" },
    tuebor: { wan: "https://tuebor.primals.eco/", lan: "/as/tuebor.primals.eco/" },
    dissolve: { wan: "https://hud.primals.eco/", lan: "/as/hud.primals.eco/" },
    fold: { wan: "https://primals.eco/senses#klein-fold", lan: "/senses#klein-fold" },
    mesh: { wan: "https://primals.eco/senses#mesh", lan: "/senses#mesh" },
    membrane: { wan: "https://primals.eco/senses#membrane", lan: "/senses#membrane" },
    paintings: { wan: "https://hud.primals.eco/paintings", lan: "/paintings" },
    gaia: { wan: "https://gaia.primals.eco/", lan: "/as/gaia.primals.eco/" },
    rss: { wan: "https://nestgate.io/rss", lan: "/rss" }
  };

  function pick(k) {
    const m = MAP[k];
    if (!m) return null;
    // Prefer /as/ tube when already on gaia-hud (LAN or WAN mirror). Absolute WAN only off-tube.
    const onTube = lan || /primals\.eco$|nestgate\.io$|hud\.gaia/.test(host) || location.port === "8795";
    return onTube ? m.lan : m.wan;
  }

  function strandOf(a) {
    const s = (a.getAttribute("data-strand") || "").toLowerCase();
    if (s) return s;
    const dive = (a.getAttribute("data-tf-dive") || "").toLowerCase();
    const href = (a.getAttribute("href") || "").toLowerCase();
    const txt = (a.textContent || "").trim().toLowerCase();
    if (dive === "up" || txt.includes("desk")) return "desk";
    if (txt === "nest" || href.includes("nestgate.io/?") || href.includes("nestgate.io/?")) return "nest";
    if (txt === "gut" || href.includes("nestgate.io/") && !href.includes("reedit") && !href.includes("atlas")) return "gut";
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
    if (href.includes("primals.eco") && (txt.includes("land") || href === "https://primals.eco/" || href.endsWith("primals.eco/"))) return "land";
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
      // only rewrite chrome / trefoil / known strand targets
      if (
        a.closest(".sn-links, .sn-left, .sn-right, .sn-bottom, #hud-ide-chrome, .gaia-nav, .sn-triptych") ||
        a.hasAttribute("data-strand") ||
        a.hasAttribute("data-tf-dive") ||
        /nestgate\.io|hud\.primals\.eco\/senses#detroit|\/senses#|\/paintings$/.test(cur)
      ) {
        if (cur !== dest) {
          a.setAttribute("href", dest);
          a.dataset.chromeWire = key;
        }
      }
    });
    // nestgate BODY pages: expose ↑ HUD pull that lands on LAN senses / WAN primals
    if (/nestgate\.io$/i.test(host) || location.pathname.includes("/as/nestgate.io")) {
      let up = document.getElementById("chrome-wire-up");
      if (!up) {
        up = document.createElement("a");
        up.id = "chrome-wire-up";
        up.className = "grx-vbtn active";
        up.style.cssText = "position:fixed;right:12px;bottom:56px;z-index:99990;padding:6px 10px;border-radius:999px;background:#071018;border:1px solid #58a6ff;color:#93c5fd;font:11px ui-monospace,monospace;text-decoration:none";
        up.textContent = "↑ HUD IDE";
        up.href = pick("desk");
        document.body.appendChild(up);
      }
    }
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", wire);
  else wire();
  window.GaiaChromeWire = { wire, map: MAP, lan };
})();
