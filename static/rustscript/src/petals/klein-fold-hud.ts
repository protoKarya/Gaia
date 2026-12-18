/**
 * klein-fold-hud — UPPER = Klein face/skin · HORIZON = fold · LOWER = FootPrint GIS + bingoCube π BODY
 * Protein: emitted/klein-fold-hud.js
 * Law: after the horizontal line, Klein face folds over nestgate.io π BODY (GIS + bingoCube)
 * Golgi: cellMembrane/ ≡ golgiBody
 */
// @ts-nocheck
import { register } from "../amalgam-bus";

(function () {
  "use strict";

  const LAW =
    "UPPER = Klein face · HORIZON = fold · LOWER = SELF FootPrint GIS (nestgate π BODY) + bingoCube · NOT Earth globe";
  const BODY = "https://nestgate.io/";
  const WORLD_FP = "https://footprint.primals.eco/"; /* Earth globe — OTHER organ */
  const SELF_FP = "/senses#self-fp";

  const CSS = `
/* sizes relative to senses-redox --hud-* · face < BODY GIS · bingo < FootPrint */
#hud-display:has(.sn-dissolve-fold), body.sn-dissolve-fold #hud-display {
  position: relative; min-height: calc(100vh - var(--rail-t) - var(--rail-b));
  padding: 0 !important; max-width: none !important;
}
.sn-dissolve-fold {
  position: relative; width: 100%;
  min-height: calc(100vh - var(--rail-t) - var(--rail-b));
  perspective: 1400px; perspective-origin: 50% 50%;
  max-width: none !important; margin: 0 !important; padding: 0 !important; text-align: left !important;
}
.sn-fold-skin {
  position: absolute; left: 0; right: 0; top: 0; height: var(--hud-fold-upper, 42%);
  z-index: 12; overflow: auto;
  display: flex; flex-direction: column; align-items: center; justify-content: flex-start;
  transform-origin: center bottom;
  transition: transform .7s cubic-bezier(.2,.8,.2,1), box-shadow .7s;
  background: linear-gradient(180deg, rgba(8,6,14,.97) 0%, rgba(10,8,18,.92) 100%);
  border-bottom: 0; padding: var(--hud-pad, 8px) var(--hud-pad-lg, 12px) calc(var(--hud-pad, 8px) * 2);
  text-align: center; backface-visibility: hidden; gap: var(--hud-gap, 6px);
}
.sn-fold-skin.folded {
  transform: rotateX(-78deg);
  box-shadow: 0 24px 60px rgba(192,132,252,.25);
  pointer-events: none;
}
.sn-fold-eyebrow {
  font-size: var(--hud-fs-atom, 9px); letter-spacing: .14em; color: #c084fc; margin: 0;
}
.sn-fold-title {
  color: #f5e8ff; font-size: var(--hud-fs-title, 20px); font-weight: 700;
  margin: 0; line-height: 1.2; max-width: 42rem;
}
.sn-fold-lede {
  color: #94a3b8; font-size: var(--hud-fs-kv, 11px); line-height: 1.45;
  max-width: 40rem; margin: 0 auto;
}
.sn-fold-actions {
  display: flex; gap: var(--hud-gap, 6px); justify-content: center; flex-wrap: wrap; margin: 0;
}
.sn-fold-horizon {
  position: absolute; left: 0; right: 0; top: var(--hud-fold-upper, 42%); height: 3px; z-index: 20;
  transform: translateY(-50%);
  background: linear-gradient(90deg, #ef4444, #f97316, #22c55e 50%, #38bdf8, #a78bfa);
  box-shadow: 0 0 18px rgba(249,115,22,.55);
  pointer-events: none;
}
.sn-fold-horizon::after {
  content: "KLEIN FOLD · face over π BODY";
  position: absolute; left: 50%; top: calc(var(--hud-fs-atom, 9px) * -1.8); transform: translateX(-50%);
  font: 600 var(--hud-fs-atom, 9px)/1 ui-monospace, monospace; color: #fde68a; letter-spacing: .08em;
  white-space: nowrap; text-shadow: 0 0 8px #000;
}
.sn-fold-body {
  position: absolute; left: 0; right: 0; top: var(--hud-fold-upper, 42%); bottom: 0;
  height: var(--hud-fold-lower, 58%);
  z-index: 8; display: flex; flex-direction: column; gap: 0;
  background: #02060e; border-top: 1px solid #334155;
}
.sn-fold-body-chrome {
  flex: 0 0 auto; display: flex; flex-wrap: wrap; gap: var(--hud-gap, 6px); align-items: center;
  padding: calc(var(--hud-pad, 8px) * 0.7) var(--hud-pad, 8px); background: rgba(6,10,16,.95);
  font-size: var(--hud-fs-label, 12px); color: #94a3b8; border-bottom: 1px solid #1e293b;
}
.sn-fold-body-chrome b {
  color: #6ee7b7; font-size: calc(var(--hud-fs-label, 12px) * 1.08);
}
.sn-fold-body-chrome a, .sn-fold-body-chrome .grx-vbtn {
  border: 1px solid #334155; border-radius: 999px;
  padding: calc(var(--hud-pad, 8px) * 0.35) calc(var(--hud-pad, 8px) * 0.9);
  color: #cbd5e1; text-decoration: none; background: #0b1220;
  font-size: var(--hud-fs-chrome, 10px);
}
.sn-fold-body-chrome a:hover { border-color: #38bdf8; color: #bae6fd; }
.sn-fold-split {
  flex: 1 1 auto; display: grid;
  grid-template-columns: var(--hud-bingo-fr, 0.22fr) var(--hud-gis-fr, 0.78fr);
  min-height: 0; height: 100%;
}
@media (max-width: 720px) {
  .sn-fold-split {
    grid-template-columns: 1fr;
    grid-template-rows: minmax(calc(var(--rail) * 2.2), 28%) 1fr;
  }
}
.sn-fold-bingo {
  border-right: 1px solid #1e293b; padding: var(--hud-pad, 8px); overflow: auto; background: #060a12;
  font-size: var(--hud-fs-kv, 11px);
}
.sn-fold-bingo .bc-grid {
  display: grid; grid-template-columns: repeat(5, 1fr); gap: calc(var(--hud-gap, 6px) * 0.6);
  width: min(100%, calc(var(--rail) * 4.2)); margin: var(--hud-gap, 6px) auto;
}
.sn-fold-bingo .bc-cell {
  aspect-ratio: 1; border-radius: 4px; background: #12141a; border: 1px solid #2a3040;
}
.sn-fold-bingo .bc-cell.on { background: #a78bfa55; border-color: #a78bfa; }
.sn-fold-fp, #klein-fold-fp.sfp-host {
  width: 100%; height: 100%; border: 0; background: #02060e; display: block;
  min-height: calc(var(--rail) * 4); overflow: auto;
}
#klein-fold-hud {
  margin: var(--hud-gap, 6px) auto 0; width: min(42rem, 96%);
  padding: var(--hud-pad, 8px);
  border: 1px solid #c084fc66; border-radius: 12px; background: #0a0812;
  color: #e8e0f0; font: var(--hud-fs-kv, 11px)/1.35 ui-monospace, monospace; text-align: left;
  flex: 0 1 auto; max-height: 55%; overflow: auto;
}
#klein-fold-hud b { color: #d8b4fe; }
#klein-fold-hud .law { color: #a78bfa; margin: 0 0 var(--hud-gap, 6px); font-size: var(--hud-fs-chrome, 10px); }
#klein-fold-hud .row { display: flex; flex-wrap: wrap; gap: var(--hud-gap, 6px); margin: var(--hud-gap, 6px) 0; }
#klein-fold-hud .pill {
  padding: calc(var(--hud-pad, 8px) * 0.4) calc(var(--hud-pad, 8px) * 0.95);
  border-radius: 999px; border: 1px solid #c084fc55;
  background: #12081a; color: #e8e0f0; text-decoration: none; cursor: pointer;
  font-size: var(--hud-fs-control, 11px);
}
#klein-fold-hud .pill.on { border-color: #4ade80; color: #86efac; }
#klein-fold-hud code { color: #fde047; }
#klein-fold-hud .loc {
  display: grid; grid-template-columns: repeat(auto-fill, minmax(calc(var(--rail) * 2.6), 1fr));
  gap: calc(var(--hud-gap, 6px) * 0.7); margin-top: var(--hud-gap, 6px);
}
#klein-fold-hud .card {
  border: 1px solid #3b2460; border-radius: 8px;
  padding: calc(var(--hud-pad, 8px) * 0.5) calc(var(--hud-pad, 8px) * 0.7); background: #06040c;
}
#klein-fold-hud .card a { color: #86efac; text-decoration: none; font-size: var(--hud-fs-chrome, 10px); }
#klein-fold-hud .card em { color: #c4b5fd; font-style: normal; font-size: var(--hud-fs-atom, 9px); display: block; }
`;

  const st = { card: null, cats: null, folded: false };

  function ensureCss() {
    if (document.getElementById("klein-fold-hud-css")) return;
    const s = document.createElement("style");
    s.id = "klein-fold-hud-css";
    s.textContent = CSS;
    document.head.appendChild(s);
  }

  function locs() {
    const list = (st.card && st.card.localities) || (st.cats && st.cats.localities) || [];
    if (!list.length) return "<div style='color:#8a857e'>loading localities…</div>";
    return (
      '<div class="loc">' +
      list
        .map((L) => {
          const tubes = (L.tube || L.tubes || []).join(" · ") || "—";
          return (
            '<div class="card"><a href="' +
            (L.face || "#") +
            '">' +
            (L.id || "?") +
            '</a><em>fold · ' +
            (L.fold || "") +
            "</em><em>tubes · " +
            tubes +
            "</em></div>"
          );
        })
        .join("") +
      "</div>"
    );
  }

  function paintControls(host) {
    if (!host) return;
    const d = st.card || {};
    const dns = d.dns_safe || {};
    const fp = d.footprint || {};
    host.innerHTML =
      '<div class="law"><b>KLEIN FOLD</b> · ' +
      LAW +
      "</div>" +
      '<div class="row">' +
      '<span class="pill ' +
      (d.ok ? "on" : "") +
      '">' +
      (d.ok ? "API LIVE" : "API …") +
      "</span>" +
      '<button type="button" class="pill on" id="kf-toggle-fold">' +
      (st.folded ? "unfold face ↑" : "fold Klein face ↓ over π BODY") +
      "</button>" +
      '<a class="pill" href="/api/klein-fold" target="_blank" rel="noopener">/api/klein-fold ↗</a>' +
      '<a class="pill" href="' +
      BODY +
      '" rel="noopener">nestgate BODY ↗</a>' +
      '<a class="pill" href="/bingo">bingoCube ↗</a>' +
      '<a class="pill" href="' +
      (dns.hud_fold || "https://hud.home.primals.eco/senses") +
      '">fold WAN</a>' +
      '<a class="pill" href="https://detroit.primals.eco/">detroit</a>' +
      "</div>" +
      '<div class="row"><span class="pill on">horizon = fold line · LOWER = GIS FootPrint + bingoCube π BODY</span></div>' +
      "<div>FootPrint · " +
      (fp.may || "nestgate.io π BODY mapped onto Earth") +
      " · <em style=color:#8a857e>" +
      (fp.hold || "mesh HOLD") +
      "</em></div>" +
      locs();
    const btn = host.querySelector("#kf-toggle-fold");
    if (btn) {
      btn.onclick = () => {
        st.folded = !st.folded;
        applyFold();
        paintControls(host);
      };
    }
  }

  function applyFold() {
    const skin = document.getElementById("klein-fold-skin");
    document.body.classList.toggle("klein-face-folded", st.folded);
    if (skin) skin.classList.toggle("folded", st.folded);
    window.dispatchEvent(
      new CustomEvent("gaia-klein-fold", { detail: { folded: st.folded, law: LAW } })
    );
  }

  function paintBingo(host) {
    if (!host) return;
    let html =
      '<div style="color:#a78bfa;font:11px ui-monospace,monospace;margin-bottom:4px"><b>bingoCube</b> · π BODY gaze</div>';
    html += '<div class="bc-grid" id="kf-bc-grid">';
    for (let i = 0; i < 25; i++) {
      const on = i === 12 || i === 6 || i === 18;
      html += '<div class="bc-cell' + (on ? " on" : "") + '" data-i="' + i + '"></div>';
    }
    html +=
      '</div><div style="font:10px ui-monospace,monospace;color:#64748b;text-align:center;margin-top:6px">nestgate.io · A×C×I</div>';
    html +=
      '<div style="display:flex;gap:4px;flex-wrap:wrap;justify-content:center;margin-top:6px">' +
      '<a class="grx-vbtn" href="/bingo">open bingoCube</a>' +
      '<a class="grx-vbtn" href="' +
      BODY +
      '">nestgate</a></div>';
    host.innerHTML = html;
    // if live petal present, ask it to paint
    if (window.GaiaBingoCubeLive && typeof window.GaiaBingoCubeLive.mount === "function") {
      try {
        window.GaiaBingoCubeLive.mount(host);
      } catch (_) {}
    }
  }

  function wireFoldBtn() {
    const foldBtn = document.getElementById("kf-fold-btn");
    if (!foldBtn || foldBtn.dataset.wired === "1") return;
    foldBtn.dataset.wired = "1";
    foldBtn.onclick = () => {
      st.folded = !st.folded;
      applyFold();
      foldBtn.textContent = st.folded ? "unfold ↑" : "fold Klein ↓";
      const host = document.getElementById("klein-fold-hud");
      if (host) paintControls(host);
    };
  }

  function ensureLowerPane() {
    let root = document.querySelector(".sn-dissolve-fold");
    if (!root) {
      // retrofit dissolve main into fold layout
      const main =
        document.querySelector('main[data-pane="dissolve"]') ||
        document.querySelector("main.sn-wrap") ||
        document.getElementById("hud-display");
      if (!main) return null;
      root = document.createElement("div");
      root.className = "sn-dissolve-fold";
      root.dataset.kleinFold = "1";
      root.dataset.piBody = "1";
      const skin = document.createElement("section");
      skin.id = "klein-fold-skin";
      skin.className = "sn-fold-skin";
      skin.dataset.fold = "above";
      while (main.firstChild) skin.appendChild(main.firstChild);
      let controls = skin.querySelector("#klein-fold-hud");
      if (!controls) {
        controls = document.createElement("div");
        controls.id = "klein-fold-hud";
        controls.dataset.kleinFold = "1";
        skin.appendChild(controls);
      }
      const horizon = document.createElement("div");
      horizon.id = "klein-fold-horizon";
      horizon.className = "sn-fold-horizon";
      horizon.setAttribute("role", "separator");
      horizon.setAttribute("aria-label", "Klein fold horizon");
      const body = document.createElement("section");
      body.id = "klein-fold-body";
      body.className = "sn-fold-body";
      body.dataset.fold = "below";
      body.dataset.piBody = "1";
      body.innerHTML =
        '<div class="sn-fold-body-chrome"><b>π BODY</b> · nestgate.io · SELF FootPrint GIS + bingoCube' +
        '<a href="' +
        BODY +
        '">nestgate</a><a href="/bingo">bingoCube</a>' +
        '<a href="' +
        SELF_FP +
        '">SELF FP</a>' +
        '<a href="' +
        WORLD_FP +
        '" rel="noopener" title="OTHER organ · Earth globe">World Earth ↗</a>' +
        '<button type="button" class="grx-vbtn" id="kf-fold-btn">fold Klein ↓</button></div>' +
        '<div class="sn-fold-split">' +
        '<aside class="sn-fold-bingo" id="klein-fold-bingo" aria-label="bingoCube π BODY"></aside>' +
        '<div id="klein-fold-fp" class="sn-fold-fp sfp-host" data-gis="self" data-pi-role="content" aria-label="SELF FootPrint · nestgate π BODY · NOT Earth"></div></div>';
      root.appendChild(skin);
      root.appendChild(horizon);
      root.appendChild(body);
      main.appendChild(root);
      main.classList.add("sn-dissolve-fold-host");
    }
    document.body.classList.add("sn-dissolve-fold");
    wireFoldBtn();
    // knit SELF FootPrint (never Earth globe) into lower pane
    try {
      if (window.GaiaSelfFootPrint && window.GaiaSelfFootPrint.claimKlein) {
        window.GaiaSelfFootPrint.claimKlein();
      }
    } catch (_) {}
    return root;
  }

  async function probe() {
    try {
      st.card = await fetch("/api/klein-fold", { cache: "no-store" }).then((r) => r.json());
      if (!st.card || st.card.ok === false) st.card = null;
    } catch (_) {
      st.card = null;
    }
    try {
      st.cats = await fetch("/static/klein-fold-localities.json", { cache: "no-store" }).then((r) =>
        r.json()
      );
    } catch (_) {
      st.cats = null;
    }
  }

  async function mount(el) {
    ensureCss();
    ensureLowerPane();
    let host = el || document.getElementById("klein-fold-hud");
    if (!host) {
      host = document.createElement("div");
      host.id = "klein-fold-hud";
      const skin = document.getElementById("klein-fold-skin");
      if (skin) skin.appendChild(host);
      else (document.querySelector("main") || document.body).appendChild(host);
    }
    host.dataset.petal = "klein-fold-hud";
    paintControls(host);
    paintBingo(document.getElementById("klein-fold-bingo"));
    try {
      if (window.GaiaSelfFootPrint && window.GaiaSelfFootPrint.claimKlein) {
        window.GaiaSelfFootPrint.claimKlein();
      }
    } catch (_) {}
    await probe();
    paintControls(host);
    // hash #fold or #klein auto-folds once
    const h = (location.hash || "").replace(/^#/, "").toLowerCase();
    if (["fold", "klein", "klein-fold"].includes(h)) {
      st.folded = true;
      applyFold();
      paintControls(host);
    }
    setInterval(async () => {
      await probe();
      paintControls(host);
    }, 30000);
    return { ok: true, law: LAW };
  }

  const api = {
    law: LAW,
    mount,
    fold: (on) => {
      st.folded = on !== false;
      applyFold();
    },
    fpUrl: SELF_FP,
    worldFp: WORLD_FP,
    legacyGlobal: "GaiaKleinFold",
    v: 3
  };
  register("klein-fold-hud", api);
  window.GaiaKleinFold = api;

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", () => mount());
  else mount();

  const hostName = (location.hostname || "").toLowerCase();
  const path = location.pathname || "";
  if (hostName === "hud.primals.eco" && (path === "/" || /^\/senses\/?$/.test(path)) && !document.querySelector('script[src*="hud-vitruvian-live.js?v=foot12"]')) {
    const cross = document.createElement("script");
    cross.src = "/static/js/redox/emitted/hud-vitruvian-live.js?v=foot12";
    cross.onload = () => {
      try { (window as unknown as { GaiaVitruvianLive?: { mount?: () => void } }).GaiaVitruvianLive?.mount?.(); } catch { /* the seated face stays */ }
    };
    (document.head || document.documentElement).appendChild(cross);
  }
})();
