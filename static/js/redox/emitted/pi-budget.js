/* MEITOU protein · pi-budget v3 · cross-seat
 * Law: chrome ≤ 1/π · content ≥ 1−1/π
 * Learn: mobile declutter → desk · desk function → mobile drawers
 */
"use strict";
(() => {
  // allow hot bump via ?pi=3 even if prior v loaded
  const WANT = 3;
  if (window.GaiaPiBudget && window.GaiaPiBudget.v >= WANT) return;

  const PI = Math.PI;
  const INV_PI = 1 / PI;
  const CONTENT = 1 - INV_PI;
  const D = document;
  const W = window;

  function isFootPrint() {
    const h = (location.hostname || "").toLowerCase();
    const p = location.pathname || "";
    return (
      h.startsWith("footprint.") ||
      p.includes("/footprint") ||
      (!!D.getElementById("map") && !!D.getElementById("toolbar") && !!D.getElementById("layer-panel"))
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
      "html[data-pi-budget='1']{--pi-chrome-max:" + INV_PI + ";--pi-content-min:" + CONTENT + "}",
      /* —— shared: map/globe always touchable —— */
      "html[data-pi-budget='1'] #map{position:relative!important;z-index:1;min-height:calc(100dvh * var(--pi-content-min))!important;pointer-events:auto!important;touch-action:none}",
      "html[data-pi-budget='1'] #map .leaflet-container,html[data-pi-budget='1'] #map canvas{pointer-events:auto!important}",
      /* —— drawers (mobile learned → both seats) —— */
      "html[data-pi-budget='1'] #layer-panel,html[data-pi-budget='1'] #props-panel{",
      "  position:fixed!important;z-index:5000;overflow:auto;box-shadow:0 8px 28px #000a;",
      "  max-height:min(48vh,calc(100dvh * var(--pi-chrome-max)))}",
      "html[data-pi-budget='1'] #layer-panel{left:0;top:var(--toolbar-h,48px);width:min(320px,92vw)}",
      "html[data-pi-budget='1'] #props-panel{right:0;top:var(--toolbar-h,48px);width:min(300px,92vw)}",
      "html[data-pi-budget='1'] #layer-panel:not(.pi-open),html[data-pi-budget='1'] #props-panel:not(.pi-open){",
      "  display:none!important;pointer-events:none!important}",
      /* —— chrome noise off until asked —— */
      "html[data-pi-budget='1'] #hud-ide-chrome,html[data-pi-budget='1'] #fp-ide-stamp,html[data-pi-budget='1'] #chrome-wire-up{display:none!important}",
      "html[data-pi-budget='1'] #hud-aspect-triad{display:none!important}",
      /* —— MOBILE (L): desk function via drawers —— */
      "html[data-pi-mode='mobile'] #toolbar{max-height:52px;overflow:hidden;flex-wrap:nowrap!important}",
      "html[data-pi-mode='mobile'] #toolbar .toolbar-center,html[data-pi-mode='mobile'] #toolbar .toolbar-right{display:none!important}",
      "html[data-pi-mode='mobile'].pi-tools-open #toolbar{max-height:calc(100dvh * var(--pi-chrome-max));overflow:auto;flex-wrap:wrap!important}",
      "html[data-pi-mode='mobile'].pi-tools-open #toolbar .toolbar-center,html[data-pi-mode='mobile'].pi-tools-open #toolbar .toolbar-right{",
      "  display:flex!important;order:3;width:100%;flex-basis:100%;flex-wrap:wrap;gap:4px}",
      "html[data-pi-mode='mobile'] #fp-reality-lock,html[data-pi-mode='mobile'] #fp-orient-dock{",
      "  max-height:28px!important;max-width:min(46vw,160px)!important;overflow:hidden!important;opacity:.55;pointer-events:none!important;font-size:9px!important}",
      "html[data-pi-mode='mobile'].pi-hud-open #fp-reality-lock,html[data-pi-mode='mobile'].pi-hud-open #fp-orient-dock{",
      "  max-height:none!important;max-width:min(92vw,320px)!important;overflow:auto!important;opacity:1;pointer-events:auto!important}",
      "html[data-pi-mode='mobile'] .fp-triad-guide{transform:scale(.72);transform-origin:bottom center;opacity:.7;pointer-events:none!important}",
      "html[data-pi-mode='mobile'].pi-hud-open .fp-triad-guide{pointer-events:auto!important;opacity:1;transform:none}",
      "html[data-pi-mode='mobile'] #status-bar{font-size:10px;max-height:22px;overflow:hidden}",
      "html[data-pi-mode='mobile'] #agent-panel,html[data-pi-mode='mobile'] .agent-panel{max-height:36px;overflow:hidden}",
      /* —— DESK (R): mobile declutter learned —— */
      "html[data-pi-mode='desk'] #toolbar{max-height:56px;overflow:hidden}",
      "html[data-pi-mode='desk']:not(.pi-tools-open) #toolbar .toolbar-right button:nth-child(n+12){display:none}",
      "html[data-pi-mode='desk'].pi-tools-open #toolbar{max-height:calc(100dvh * var(--pi-chrome-max));overflow:auto}",
      "html[data-pi-mode='desk'] #fp-reality-lock,html[data-pi-mode='desk'] #fp-orient-dock{",
      "  max-width:220px;max-height:34vh;overflow:auto;opacity:.85}",
      "html[data-pi-mode='desk'].pi-hud-open #fp-reality-lock,html[data-pi-mode='desk'].pi-hud-open #fp-orient-dock{",
      "  max-height:none;opacity:1}",
      "html[data-pi-mode='desk']:not(.pi-hud-open) .fp-triad-guide{opacity:.75}",
      /* —— SQUARE (Gaia): fuse —— */
      "html[data-pi-mode='square'] #toolbar{max-height:52px;overflow:hidden}",
      "html[data-pi-mode='square']:not(.pi-tools-open) #toolbar .toolbar-right{max-width:55vw;overflow:hidden}",
      "html[data-pi-mode='square'] #map{aspect-ratio:1/1;margin:0 auto}",
      /* —— dock both seats —— */
      "#pi-budget-dock{position:fixed;right:8px;top:8px;z-index:10050;display:flex;gap:4px;align-items:center;",
      "  font:600 11px/1 ui-monospace,monospace;padding:4px;border-radius:12px;background:rgba(5,7,10,.72);border:1px solid #243044}",
      "#pi-budget-dock button{min-width:40px;min-height:40px;border-radius:10px;border:1px solid #334155;",
      "  background:rgba(8,10,14,.92);color:#e0dcd6;padding:6px 8px;cursor:pointer}",
      "#pi-budget-dock button.on{border-color:#fde047;color:#fde68a;box-shadow:0 0 0 1px #fde04755 inset}",
      "#pi-budget-dock .pi-mark{color:#7dd3fc;font-size:11px;padding:0 4px}",
      "#pi-budget-dock .pi-seat{color:#94a3b8;font-size:10px;padding:0 2px}",
      "html[data-pi-mode='desk'] #pi-budget-dock{opacity:.92}",
      "html[data-pi-mode='desk'] #pi-budget-dock:hover{opacity:1}"
    ].join("");
  }

  function collapsePanels() {
    ["layer-panel", "props-panel"].forEach((id) => {
      const el = D.getElementById(id);
      if (!el) return;
      el.classList.add("collapsed");
      el.classList.remove("pi-open");
      el.setAttribute("aria-hidden", "true");
    });
    const btn = D.getElementById("btn-toggle-layers");
    if (btn) btn.setAttribute("aria-expanded", "false");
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
      dock.setAttribute(
        "aria-label",
        "π budget · mobile declutter · desk function · chrome ≤ 1/π"
      );
      dock.innerHTML =
        '<span class="pi-mark" title="chrome ≤ 1/π · content ≥ 1−1/π">π</span>' +
        '<span class="pi-seat"></span>' +
        '<button type="button" data-pi="layers" title="Layers (desk function on mobile)">☰</button>' +
        '<button type="button" data-pi="tools" title="Full desk tools / packs / worlds">⋯</button>' +
        '<button type="button" data-pi="props" title="Properties">▣</button>' +
        '<button type="button" data-pi="hud" title="Reality · ONE NORTH · guides">ℹ</button>' +
        '<button type="button" data-pi="globe" title="Focus globe (mobile declutter on desk)" class="on">⊕</button>';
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
          const map = D.getElementById("map");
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

  function apply() {
    ensureCss();
    const fp = isFootPrint();
    const seat = seatOf();
    const mode = modeOf(seat);
    const root = D.documentElement;
    root.dataset.piBudget = "1";
    root.dataset.piMode = mode;
    root.dataset.piSeat = seat;
    root.dataset.piChromeMax = String(INV_PI);
    root.dataset.piContentMin = String(CONTENT);
    root.dataset.piCross = "mobile→desk declutter · desk→mobile function";
    root.style.setProperty("--pi-chrome-max", String(INV_PI));
    root.style.setProperty("--pi-content-min", String(CONTENT));

    if (fp) {
      // both seats start globe-first (mobile lesson → desk)
      if (!root.classList.contains("pi-tools-open") && !root.classList.contains("pi-hud-open")) {
        collapsePanels();
      }
      ensureDock(true);
      const triad = D.getElementById("hud-aspect-triad");
      if (triad) triad.setAttribute("hidden", "");
    } else {
      ensureDock(false);
    }
    paintDock();
    return { fp, seat, mode, invPi: INV_PI, content: CONTENT, cross: true };
  }

  const api = {
    law: "chrome ≤ 1/π · content ≥ 1−1/π · mobile declutter ↔ desk function",
    INV_PI,
    CONTENT,
    apply,
    isFootPrint,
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
})();
