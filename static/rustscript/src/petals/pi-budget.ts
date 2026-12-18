/**
 * pi-budget — chrome ≤ 1/π in view · content ≥ 1−1/π · φ spacing lives in senses-redox
 * Protein: emitted/pi-budget.js
 * Law: π decides WHAT is in view vs hidden · φ decides HOW far objects sit apart
 * Golgi: cellMembrane/ ≡ golgiBody
 */
// @ts-nocheck
import { register } from "../amalgam-bus";

(function () {
  "use strict";

  const WANT = 4;
  if (window.GaiaPiBudget && window.GaiaPiBudget.v >= WANT) return;

  const PI = Math.PI;
  const INV_PI = 1 / PI;
  const CONTENT = 1 - INV_PI;
  const PHI = 1.618033988749895;
  const PHI_INV = 1 / PHI;
  const PHI_INV2 = 1 / (PHI * PHI);
  const D = document;
  const W = window;

  const LAW =
    "φ = spacing · π = view budget · chrome ≤ 1/π hidden excess · content ≥ 1−1/π always in view";

  function isFootPrint() {
    const h = (location.hostname || "").toLowerCase();
    const p = location.pathname || "";
    return (
      h.startsWith("footprint.") ||
      p.includes("/footprint") ||
      (!!D.getElementById("map") && !!D.getElementById("toolbar") && !!D.getElementById("layer-panel"))
    );
  }

  function isHud() {
    return (
      !!D.querySelector(".sn-dissolve-fold, .sn-trefoil, #hud-display, main[data-pane], [data-fly='1']") ||
      (location.hostname || "").includes("primals.eco") ||
      (location.hostname || "").includes("nestgate")
    );
  }

  function seatOf() {
    const seat = (D.documentElement.dataset.aspectSeat || "").toLowerCase();
    if (seat === "l" || seat === "r" || seat === "gaia") return seat === "gaia" ? "Gaia" : seat.toUpperCase();
    const q = (new URLSearchParams(location.search).get("aspect") || "").toLowerCase();
    if (/^(9:16|l|mobile|phone|portrait)$/.test(q)) return "L";
    if (/^(16:9|r|desk|desktop|landscape)$/.test(q)) return "R";
    if (/^(1:1|9:9|16:16|gaia|square)$/.test(q)) return "Gaia";
    if ((W.innerHeight || 0) > (W.innerWidth || 0)) return "L";
    return "R";
  }

  function modeOf(seat) {
    if (seat === "L") return "mobile";
    if (seat === "Gaia") return "square";
    return "desk";
  }

  function ensureCss() {
    let st = D.getElementById("gaia-pi-budget-css");
    if (!st) {
      st = D.createElement("style");
      st.id = "gaia-pi-budget-css";
      (D.head || D.documentElement).appendChild(st);
    }
    st.textContent = [
      "html[data-pi-budget='1']{--pi-chrome-max:" + INV_PI + ";--pi-content-min:" + CONTENT + ";--phi:" + PHI + ";--phi-inv:" + PHI_INV + ";--phi-inv2:" + PHI_INV2 + "}",
      /* FootPrint map */
      "html[data-pi-budget='1'] #map{position:relative!important;z-index:1;min-height:calc(100dvh * var(--pi-content-min))!important;pointer-events:auto!important;touch-action:none}",
      "html[data-pi-budget='1'] #map .leaflet-container,html[data-pi-budget='1'] #map canvas{pointer-events:auto!important}",
      "html[data-pi-budget='1'] #layer-panel,html[data-pi-budget='1'] #props-panel{",
      "  position:fixed!important;z-index:5000;overflow:auto;box-shadow:0 8px 28px #000a;",
      "  max-height:min(48vh,calc(100dvh * var(--pi-chrome-max)))}",
      "html[data-pi-budget='1'] #layer-panel{left:0;top:var(--toolbar-h,48px);width:min(320px,92vw)}",
      "html[data-pi-budget='1'] #props-panel{right:0;top:var(--toolbar-h,48px);width:min(300px,92vw)}",
      "html[data-pi-budget='1'] #layer-panel:not(.pi-open),html[data-pi-budget='1'] #props-panel:not(.pi-open){",
      "  display:none!important;pointer-events:none!important}",
      "html[data-pi-budget='1'] #hud-ide-chrome,html[data-pi-budget='1'] #fp-ide-stamp,html[data-pi-budget='1'] #chrome-wire-up{display:none!important}",
      "html[data-pi-budget='1'] #hud-aspect-triad{display:none!important}",
      "html[data-pi-mode='mobile'] #toolbar{max-height:52px;overflow:hidden;flex-wrap:nowrap!important}",
      "html[data-pi-mode='mobile'] #toolbar .toolbar-center,html[data-pi-mode='mobile'] #toolbar .toolbar-right{display:none!important}",
      "html[data-pi-mode='mobile'].pi-tools-open #toolbar{max-height:calc(100dvh * var(--pi-chrome-max));overflow:auto;flex-wrap:wrap!important}",
      "html[data-pi-mode='mobile'].pi-tools-open #toolbar .toolbar-center,html[data-pi-mode='mobile'].pi-tools-open #toolbar .toolbar-right{",
      "  display:flex!important;order:3;width:100%;flex-basis:100%;flex-wrap:wrap;gap:4px}",
      "html[data-pi-mode='desk'] #toolbar{max-height:56px;overflow:hidden}",
      "html[data-pi-mode='desk']:not(.pi-tools-open) #toolbar .toolbar-right button:nth-child(n+12){display:none}",
      "html[data-pi-mode='desk'].pi-tools-open #toolbar{max-height:calc(100dvh * var(--pi-chrome-max));overflow:auto}",
      "html[data-pi-mode='square'] #toolbar{max-height:52px;overflow:hidden}",
      "html[data-pi-mode='square'] #map{aspect-ratio:1/1;margin:0 auto}",
      "#pi-budget-dock{position:fixed;right:8px;top:8px;z-index:10050;display:flex;gap:4px;align-items:center;",
      "  font:600 11px/1 ui-monospace,monospace;padding:4px;border-radius:12px;background:rgba(5,7,10,.72);border:1px solid #243044}",
      "#pi-budget-dock button{min-width:40px;min-height:40px;border-radius:10px;border:1px solid #334155;",
      "  background:rgba(8,10,14,.92);color:#e0dcd6;padding:6px 8px;cursor:pointer}",
      "#pi-budget-dock button.on{border-color:#fde047;color:#fde68a;box-shadow:0 0 0 1px #fde04755 inset}",
      "#pi-budget-dock .pi-mark{color:#7dd3fc;font-size:11px;padding:0 4px}",
      "#pi-budget-dock .pi-seat{color:#94a3b8;font-size:10px;padding:0 2px}",
      /* HUD content always in view */
      "html[data-pi-budget='1'] [data-pi-role='content'],html[data-pi-budget='1'] [data-pi-view='1']{",
      "  min-height:calc((100dvh - var(--rail-t,32px) - var(--rail-b,32px)) * var(--pi-content-min,0.6817))}",
      "html[data-pi-budget='1']:not([data-pi-reveal='1']) [data-pi-tier='2'],",
      "html[data-pi-budget='1']:not([data-pi-reveal='1']) [data-pi-hide='1']{display:none!important}",
      "#pi-budget-chip{position:fixed;right:calc(var(--rail-r,32px) + 6px);top:calc(var(--rail-t,32px) + 6px);",
      "  z-index:10048;font:600 10px/1 ui-monospace,monospace;padding:5px 9px;border-radius:999px;",
      "  border:1px solid #334155;background:rgba(5,8,14,.9);color:#7dd3fc;cursor:pointer}",
      "#pi-budget-chip[aria-pressed='true']{border-color:#fde047;color:#fde68a}"
    ].join("");
  }

  function tagHudViewHide() {
    const content = [
      ".sn-fold-body",
      "#klein-fold-fp",
      "#klein-fold-bingo",
      "#hud-display",
      "#hud-stage",
      "#fly-body-frame",
      "#sn-footprint-live",
      "iframe.fp-live-frame",
      "#map"
    ];
    content.forEach((sel) => {
      D.querySelectorAll(sel).forEach((el) => {
        el.setAttribute("data-pi-role", "content");
        el.setAttribute("data-pi-view", "1");
        el.removeAttribute("data-pi-hide");
      });
    });

    const chromeHide = [
      "#klein-fold-hud .loc",
      "#object-membrane-panel",
      "#bingo-bag-modal",
      "#hud-ide-chrome",
      "#fp-ide-stamp"
    ];
    chromeHide.forEach((sel) => {
      D.querySelectorAll(sel).forEach((el) => {
        el.setAttribute("data-pi-tier", "2");
        el.setAttribute("data-pi-hide", "1");
      });
    });

    // face copy stays in view (tier 1) · localities already tier 2 via CSS
    const face = D.getElementById("klein-fold-skin");
    if (face) {
      face.setAttribute("data-pi-role", "chrome");
      face.setAttribute("data-pi-tier", "1");
    }
    const body = D.getElementById("klein-fold-body");
    if (body) {
      body.setAttribute("data-pi-role", "content");
      body.setAttribute("data-pi-view", "1");
    }
  }

  /** Measure chrome height vs 1/π · hide more tier-2 if over budget */
  function enforceBudget() {
    const vh = W.innerHeight || D.documentElement.clientHeight || 800;
    const maxChrome = vh * INV_PI;
    const rails = [".sn-top", ".sn-bottom", ".sn-fold-skin", "#toolbar"].map((s) => D.querySelector(s)).filter(Boolean);
    let chromeH = 0;
    rails.forEach((el) => {
      const r = el.getBoundingClientRect();
      if (r.height > 0) chromeH += r.height;
    });
    // left/right rails are width — don't double-count height
    const root = D.documentElement;
    root.dataset.piChromePx = String(Math.round(chromeH));
    root.dataset.piChromeMaxPx = String(Math.round(maxChrome));
    const over = chromeH > maxChrome * 1.08;
    root.dataset.piOver = over ? "1" : "0";
    if (over && root.dataset.piReveal !== "1") {
      // hide secondary face chrome
      D.querySelectorAll("#klein-fold-hud .row:nth-child(n+3), .sn-fold-lede, .sn-fold-actions a:nth-child(n+3)").forEach((el) => {
        el.setAttribute("data-pi-hide", "1");
        el.setAttribute("data-pi-tier", "2");
      });
    }
    return { chromeH, maxChrome, over, contentMin: vh * CONTENT };
  }

  function collapsePanels() {
    ["layer-panel", "props-panel"].forEach((id) => {
      const el = D.getElementById(id);
      if (!el) return;
      el.classList.add("collapsed");
      el.classList.remove("pi-open");
      el.setAttribute("aria-hidden", "true");
    });
  }

  function togglePanel(id) {
    const el = D.getElementById(id);
    if (!el) return;
    const open = el.classList.toggle("pi-open");
    if (open) {
      el.classList.remove("collapsed");
      el.style.display = "";
      el.setAttribute("aria-hidden", "false");
      ["layer-panel", "props-panel"].forEach((other) => {
        if (other === id) return;
        const o = D.getElementById(other);
        if (o) {
          o.classList.remove("pi-open");
          o.classList.add("collapsed");
        }
      });
    } else {
      el.classList.add("collapsed");
      el.setAttribute("aria-hidden", "true");
    }
  }

  function paintDock() {
    const dock = D.getElementById("pi-budget-dock");
    if (!dock) return;
    const root = D.documentElement;
    const seatEl = dock.querySelector(".pi-seat");
    if (seatEl) seatEl.textContent = root.dataset.aspectSeat || root.dataset.piMode || "";
    dock.querySelectorAll("button[data-pi]").forEach((b) => {
      const id = b.getAttribute("data-pi");
      let on = false;
      if (id === "globe") {
        on =
          !D.getElementById("layer-panel")?.classList.contains("pi-open") &&
          !D.getElementById("props-panel")?.classList.contains("pi-open") &&
          !root.classList.contains("pi-tools-open") &&
          !root.classList.contains("pi-hud-open");
      } else if (id === "layers") on = !!D.getElementById("layer-panel")?.classList.contains("pi-open");
      else if (id === "props") on = !!D.getElementById("props-panel")?.classList.contains("pi-open");
      else if (id === "tools") on = root.classList.contains("pi-tools-open");
      else if (id === "hud") on = root.classList.contains("pi-hud-open");
      b.classList.toggle("on", on);
    });
  }

  function ensureDock(fp) {
    if (!fp) {
      const old = D.getElementById("pi-budget-dock");
      if (old) old.remove();
      return;
    }
    let dock = D.getElementById("pi-budget-dock");
    if (!dock) {
      dock = D.createElement("div");
      dock.id = "pi-budget-dock";
      dock.setAttribute("role", "toolbar");
      dock.setAttribute("aria-label", "π budget · chrome ≤ 1/π");
      dock.innerHTML =
        '<span class="pi-mark" title="' +
        LAW +
        '">π</span>' +
        '<span class="pi-seat"></span>' +
        '<button type="button" data-pi="layers" title="Layers">☰</button>' +
        '<button type="button" data-pi="tools" title="Tools">⋯</button>' +
        '<button type="button" data-pi="props" title="Properties">▣</button>' +
        '<button type="button" data-pi="hud" title="HUD chrome">ℹ</button>' +
        '<button type="button" data-pi="globe" title="Focus content" class="on">⊕</button>';
      D.body.appendChild(dock);
      dock.addEventListener("click", (ev) => {
        const t = ev.target.closest("button[data-pi]");
        if (!t) return;
        const k = t.getAttribute("data-pi");
        const root = D.documentElement;
        if (k === "layers") {
          togglePanel("layer-panel");
          root.classList.remove("pi-tools-open", "pi-hud-open");
        } else if (k === "props") {
          togglePanel("props-panel");
          root.classList.remove("pi-tools-open", "pi-hud-open");
        } else if (k === "tools") {
          root.classList.toggle("pi-tools-open");
          collapsePanels();
          root.classList.remove("pi-hud-open");
        } else if (k === "hud") {
          root.classList.toggle("pi-hud-open");
          collapsePanels();
          root.classList.remove("pi-tools-open");
        } else if (k === "globe") {
          collapsePanels();
          root.classList.remove("pi-tools-open", "pi-hud-open");
          const map = D.getElementById("map") || D.getElementById("klein-fold-fp");
          if (map) {
            try {
              map.scrollIntoView({ block: "center" });
              W.dispatchEvent(new Event("resize"));
            } catch (_) {}
          }
        }
        paintDock();
      });
    }
    paintDock();
  }

  function ensureHudChip() {
    if (isFootPrint()) {
      const c = D.getElementById("pi-budget-chip");
      if (c) c.remove();
      return;
    }
    if (!isHud()) return;
    let chip = D.getElementById("pi-budget-chip");
    if (!chip) {
      chip = D.createElement("button");
      chip.type = "button";
      chip.id = "pi-budget-chip";
      chip.title = LAW + " · click = reveal hidden chrome";
      D.body.appendChild(chip);
      chip.addEventListener("click", () => {
        const root = D.documentElement;
        const on = root.dataset.piReveal === "1";
        root.dataset.piReveal = on ? "0" : "1";
        chip.setAttribute("aria-pressed", on ? "false" : "true");
        paintHudChip();
        enforceBudget();
      });
    }
    paintHudChip();
  }

  function paintHudChip() {
    const chip = D.getElementById("pi-budget-chip");
    if (!chip) return;
    const root = D.documentElement;
    const reveal = root.dataset.piReveal === "1";
    const over = root.dataset.piOver === "1";
    chip.setAttribute("aria-pressed", reveal ? "true" : "false");
    chip.textContent =
      "π " +
      (reveal ? "reveal" : "budget") +
      (over ? " · over" : "") +
      " · φ";
  }

  function apply() {
    ensureCss();
    const fp = isFootPrint();
    const hud = isHud();
    const seat = seatOf();
    const mode = modeOf(seat);
    const root = D.documentElement;
    root.dataset.piBudget = "1";
    root.dataset.piMode = mode;
    root.dataset.piSeat = seat;
    root.dataset.piChromeMax = String(INV_PI);
    root.dataset.piContentMin = String(CONTENT);
    root.dataset.phi = String(PHI);
    root.dataset.piLaw = "chrome≤1/π · content≥1−1/π · φ=spacing";
    root.style.setProperty("--pi-chrome-max", String(INV_PI));
    root.style.setProperty("--pi-content-min", String(CONTENT));
    root.style.setProperty("--phi", String(PHI));
    root.style.setProperty("--phi-inv", String(PHI_INV));
    root.style.setProperty("--phi-inv2", String(PHI_INV2));

    if (fp) {
      if (!root.classList.contains("pi-tools-open") && !root.classList.contains("pi-hud-open")) {
        collapsePanels();
      }
      ensureDock(true);
      const triad = D.getElementById("hud-aspect-triad");
      if (triad) triad.setAttribute("hidden", "");
    } else {
      ensureDock(false);
    }

    if (hud || fp) {
      tagHudViewHide();
      enforceBudget();
      ensureHudChip();
    }

    paintDock();
    return { fp, hud, seat, mode, invPi: INV_PI, content: CONTENT, phi: PHI, law: LAW };
  }

  const api = {
    law: LAW,
    INV_PI,
    CONTENT,
    PHI,
    PHI_INV,
    PHI_INV2,
    apply,
    enforceBudget,
    tagHudViewHide,
    isFootPrint,
    isHud,
    seatOf,
    modeOf,
    v: WANT
  };
  W.GaiaPiBudget = api;

  const boot = () => apply();
  if (D.readyState === "loading") D.addEventListener("DOMContentLoaded", boot);
  else boot();
  W.addEventListener("resize", () => apply());
  W.addEventListener("orientationchange", () => setTimeout(apply, 120));
  W.addEventListener("footprint:aspect-changed", () => apply());
  W.addEventListener("gaia-klein-fold", () => setTimeout(apply, 80));

  try {
    register("pi-budget", api);
  } catch (_) {}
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
