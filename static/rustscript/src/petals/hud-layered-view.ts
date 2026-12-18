/**
 * hud-layered-view — layered view · not overcrowded stack
 * Protein: emitted/hud-layered-view.js
 * Law: L1 = content IN VIEW · L2 = chrome · L3 = buried/hidden until asked
 * π budget decides hide · φ spaces · layers choose which stratum is face-up
 * Golgi: cellMembrane/ ≡ golgiBody
 */
// @ts-nocheck
import { register } from "../amalgam-bus";

(function () {
  "use strict";

  const LAW =
    "LAYERED VIEW · L1 content (GIS/BODY) · L2 chrome (face/rails) · L3 buried · never stack all at once";
  const KEY = "gaia-hud-view-layer";
  const D = document;
  const W = window;

  const CSS = `
/* —— layered HUD · one stratum face-up —— */
html[data-hud-view]{--hud-view-tint:#2dd4bf}
html[data-hud-view="1"]{--hud-view-tint:#38bdf8}
html[data-hud-view="2"]{--hud-view-tint:#a78bfa}
html[data-hud-view="3"]{--hud-view-tint:#fbbf24}

#hud-layer-dock{
  position:static;order:-3;flex:0 0 auto;display:inline-flex;align-items:stretch;gap:0;
  height:auto;align-self:stretch;z-index:126;
  border:1px solid var(--hud-view-tint,#2dd4bf);border-radius:6px;overflow:hidden;
  background:var(--card,#0c0a08);font:700 var(--hud-fs-chrome,10px)/1 ui-monospace,monospace;
}
#hud-layer-dock button{
  appearance:none;border:0;border-right:1px solid #1e293b;background:transparent;
  color:#94a3b8;padding:calc(var(--hud-pad,8px)*.55) calc(var(--hud-pad,8px)*.85);
  cursor:pointer;min-width:44px;min-height:44px;touch-action:manipulation;
  -webkit-tap-highlight-color:transparent;
}
#hud-layer-dock button:last-child{border-right:0}
#hud-layer-dock button.on{
  background:color-mix(in srgb, var(--hud-view-tint,#2dd4bf) 28%, transparent);
  color:#ecfdf5;
}
#hud-layer-dock button:hover{color:#fff}
/* fixed fallback if no .sn-bottom */
body>#hud-layer-dock{
  position:fixed;left:var(--rail-l,32px);bottom:0;z-index:126;
  height:var(--rail-b,32px);border-radius:0;border-left:0;border-bottom:0;
  border-top:2px solid var(--hud-view-tint,#2dd4bf);
}

/* L1 CONTENT — GIS/BODY face-up · bury chrome noise */
html[data-hud-view="1"] .sn-fold-skin,
html[data-hud-view="1"] #klein-fold-hud,
html[data-hud-view="1"] .sn-fold-actions,
html[data-hud-view="1"] .sn-fold-lede,
html[data-hud-view="1"] .sn-fold-eyebrow,
html[data-hud-view="1"] .sn-fold-title{
  display:none!important;
}
html[data-hud-view="1"] .sn-fold-horizon{top:0;transform:none;opacity:.85}
html[data-hud-view="1"] .sn-fold-horizon::after{content:"L1 CONTENT · π BODY · GIS";top:calc(var(--hud-fs-atom,9px)*-1.6)}
html[data-hud-view="1"] .sn-fold-body,
html[data-hud-view="1"] .sn-dissolve-fold .sn-fold-body{
  top:0!important;height:100%!important;min-height:100%!important;max-height:none!important;
}
html[data-hud-view="1"] .sn-pulse,
html[data-hud-view="1"] .sn-links a:nth-child(n+5),
html[data-hud-view="1"] #hud-tabs,
html[data-hud-view="1"] #fly-compound,
html[data-hud-view="1"] #fly-nerve-cluster,
html[data-hud-view="1"] #hud-body-klein,
html[data-hud-view="1"] #coding-agent-hud,
html[data-hud-view="1"] #biome-heart,
html[data-hud-view="1"] [data-hud-bury="3"],
html[data-hud-view="1"] [data-pi-tier="2"]{
  display:none!important;
}
html[data-hud-view="1"] .sn-fold-bingo{max-width:calc(var(--rail)*4.5)}

/* L2 CHROME — face + rails + controls · bury deep clutter */
html[data-hud-view="2"] .sn-fold-skin{display:flex!important;height:var(--hud-fold-upper,38.2%);max-height:var(--hud-fold-upper,38.2%)}
html[data-hud-view="2"] .sn-fold-body{top:var(--hud-fold-upper,38.2%);height:var(--hud-fold-lower,61.8%)}
html[data-hud-view="2"] .sn-fold-horizon{top:var(--hud-fold-upper,38.2%)}
html[data-hud-view="2"] #klein-fold-hud .loc,
html[data-hud-view="2"] #object-membrane-panel,
html[data-hud-view="2"] #hud-tabs,
html[data-hud-view="2"] #hud-tabs .sn-tab,
html[data-hud-view="2"] .sn-links a:nth-child(n+10),
html[data-hud-view="2"] [data-hud-bury="3"]{
  display:none!important;
}
/* L2 may show the single active facet only (not full strip) */
html[data-hud-view="2"] #hud-tabs .sn-tab.active{
  display:inline-flex!important;
}
html[data-hud-view="2"] #hud-tabs:has(.sn-tab.active){
  display:flex!important;flex-wrap:wrap;gap:4px;
}

/* L3 BURIED — full reveal · localities · membrane · all tabs */
html[data-hud-view="3"] .sn-fold-skin{display:flex!important}
html[data-hud-view="3"] #klein-fold-hud .loc{display:grid!important}
html[data-hud-view="3"] [data-hud-bury="3"],
html[data-hud-view="3"] [data-pi-tier="2"],
html[data-hud-view="3"] [data-pi-hide="1"]{display:revert!important}
html[data-hud-view="3"] #hud-tabs .sn-tab{display:inline-flex!important}
html[data-hud-view="3"] .sn-links a{display:inline-flex!important}

/* mark strata for membrane / π */
[data-hud-bury]{transition:opacity .25s}
html[data-hud-view="1"] #hud-display{isolation:isolate}
`;

  const st = { layer: 1 };

  function ensureCss() {
    if (D.getElementById("hud-layered-view-css")) return;
    const s = D.createElement("style");
    s.id = "hud-layered-view-css";
    s.textContent = CSS;
    D.head.appendChild(s);
  }

  function readLayer() {
    try {
      const q = new URLSearchParams(location.search).get("layer") || new URLSearchParams(location.search).get("L");
      if (q && /^[123]$/.test(q)) return Number(q);
      const h = (location.hash || "").replace(/^#/, "").toLowerCase();
      if (h === "l1" || h === "content" || h === "gis") return 1;
      if (h === "l2" || h === "chrome" || h === "face") return 2;
      if (h === "l3" || h === "buried" || h === "all") return 3;
      const stored = sessionStorage.getItem(KEY);
      if (stored && /^[123]$/.test(stored)) return Number(stored);
    } catch (_) {}
    // dissolve defaults to L1 content; senses keeps L2 chrome unless asked
    if (D.querySelector(".sn-dissolve-fold, main[data-pane='dissolve']")) return 1;
    return 1;
  }

  function tagBuried() {
    const bury3 = [
      "#klein-fold-hud .loc",
      "#object-membrane-panel",
      "#bingo-bag-modal",
      "#hud-ide-chrome",
      "#fp-ide-stamp",
      "#coding-agent-hud",
      "#biome-heart",
      "#fly-nerve-cluster",
      "#hud-ouroboros",
      "#hud-tabs",
      "#fly-compound",
      "#hud-body-klein"
    ];
    bury3.forEach((sel) => {
      D.querySelectorAll(sel).forEach((el) => {
        el.setAttribute("data-hud-bury", "3");
        el.setAttribute("data-pi-tier", "2");
      });
    });
    // Ommatidia: L1 = active facet only · full strip reserved for L3
    D.querySelectorAll("#hud-tabs .sn-tab").forEach((tab) => {
      tab.setAttribute("data-hud-bury", "3");
      if (!tab.classList.contains("active")) tab.setAttribute("data-pi-tier", "2");
    });
    const content = [
      ".sn-fold-body",
      "#klein-fold-fp",
      "#klein-fold-bingo",
      "#hud-stage",
      "#fly-body-frame",
      "#sn-footprint-live"
    ];
    content.forEach((sel) => {
      D.querySelectorAll(sel).forEach((el) => {
        el.setAttribute("data-hud-bury", "1");
        el.setAttribute("data-pi-role", "content");
        el.setAttribute("data-pi-view", "1");
      });
    });
    const chrome = [".sn-fold-skin", "#klein-fold-hud", ".sn-top", ".sn-left", ".sn-right", ".sn-bottom"];
    chrome.forEach((sel) => {
      D.querySelectorAll(sel).forEach((el) => {
        if (!el.hasAttribute("data-hud-bury")) el.setAttribute("data-hud-bury", "2");
      });
    });
  }

  function apply(layer) {
    const L = Math.min(3, Math.max(1, Number(layer) || 1));
    st.layer = L;
    const root = D.documentElement;
    root.dataset.hudView = String(L);
    root.dataset.hudLayer = String(L); // alias existing cam
    root.dataset.hudViewLaw = LAW;
    try {
      sessionStorage.setItem(KEY, String(L));
    } catch (_) {}
    tagBuried();
    // sync π reveal with L3
    if (L === 3) root.dataset.piReveal = "1";
    else if (root.dataset.piReveal === "1" && L < 3) root.dataset.piReveal = "0";
    paintDock();
    W.dispatchEvent(new CustomEvent("gaia-hud-view", { detail: { layer: L, law: LAW } }));
    return L;
  }

  function paintDock() {
    const dock = D.getElementById("hud-layer-dock");
    if (!dock) return;
    dock.querySelectorAll("button[data-layer]").forEach((b) => {
      b.classList.toggle("on", Number(b.getAttribute("data-layer")) === st.layer);
    });
    dock.title = LAW + " · now L" + st.layer;
  }

  function knitDock() {
    let dock = D.getElementById("hud-layer-dock");
    if (!dock) {
      dock = D.createElement("div");
      dock.id = "hud-layer-dock";
      dock.setAttribute("role", "toolbar");
      dock.setAttribute("aria-label", "HUD layered view L1 L2 L3");
      dock.innerHTML =
        '<button type="button" data-layer="1" title="L1 · CONTENT · GIS / π BODY in view">L1</button>' +
        '<button type="button" data-layer="2" title="L2 · CHROME · face + rails">L2</button>' +
        '<button type="button" data-layer="3" title="L3 · BURIED · localities + tissue">L3</button>';
      dock.addEventListener("click", (ev) => {
        const b = ev.target.closest("button[data-layer]");
        if (!b) return;
        apply(Number(b.getAttribute("data-layer")));
      });
    }
    const bottom = D.querySelector(".sn-bottom");
    if (bottom) {
      if (dock.parentElement !== bottom) {
        const om = D.getElementById("object-membrane-chip");
        if (om && om.parentElement === bottom) bottom.insertBefore(dock, om);
        else bottom.insertBefore(dock, bottom.firstChild);
      }
    } else if (dock.parentElement !== D.body) {
      D.body.appendChild(dock);
    }
    paintDock();
    return dock;
  }

  function mount() {
    ensureCss();
    knitDock();
    apply(readLayer());
    return { ok: true, layer: st.layer, law: LAW };
  }

  const api = {
    law: LAW,
    mount,
    apply,
    layer: () => st.layer,
    L1: () => apply(1),
    L2: () => apply(2),
    L3: () => apply(3),
    v: 1,
    legacyGlobal: "GaiaHudView"
  };
  register("hud-layered-view", api);
  W.GaiaHudView = api;

  if (D.readyState === "loading") D.addEventListener("DOMContentLoaded", () => mount());
  else mount();
  W.addEventListener("hashchange", () => apply(readLayer()));
  const hostName = (location.hostname || "").toLowerCase();
  const path = location.pathname || "";
  if (hostName === "hud.primals.eco" && (path === "/" || /^\/senses\/?$/.test(path)) && !document.querySelector('script[src*="hud-vitruvian-live.js?v=foot12"]')) {
    const cross = document.createElement("script");
    cross.src = "/static/js/redox/emitted/hud-vitruvian-live.js?v=foot12";
    cross.onload = () => {
      try { W.GaiaVitruvianLive?.mount?.(); } catch { /* the seated face stays */ }
    };
    (document.head || document.documentElement).appendChild(cross);
  }
})();
