/**
 * petal-tongue-hud — petalTongue = HUD GUI / render mouth
 * Protein: emitted/petal-tongue-hud.js
 * Law: ALL HUD faces paint through petalTongue (WASM) · lean NODE ATOMIC :7780 · SELF GIS ≠ Earth
 * Fallback: GaiaSelfFootPrint SVG grammar when WASM offline (same as petaltongue_live.rs)
 * Golgi: cellMembrane/ ≡ golgiBody
 */
// @ts-nocheck
import { register } from "../amalgam-bus";

(function () {
  "use strict";

  const LAW =
    "petalTongue = HUD GUI/render · WASM paint · ATOMIC lean · SELF FootPrint ≠ Earth globe";
  const ATOMIC =
    (typeof localStorage !== "undefined" && localStorage.getItem("gaiaAtomic")) ||
    "http://127.0.0.1:7780/v1";
  const D = document;
  const W = window;

  const CSS = `
#pt-hud-stage,#klein-fold-fp.pt-live{
  position:relative;width:100%;height:100%;min-height:calc(var(--rail,32px)*8);
  background:#02060e;isolation:isolate;
}
#pt-hud-badge{
  position:absolute;right:8px;top:8px;z-index:6;
  font:700 var(--hud-fs-atom,9px)/1 ui-monospace,monospace;
  padding:4px 8px;border-radius:999px;border:1px solid #334155;
  background:rgba(5,10,16,.9);color:#94a3b8;pointer-events:none;
}
#pt-hud-badge[data-pt="live"]{border-color:#2dd4bf;color:#5eead4}
#pt-hud-badge[data-pt="fallback"]{border-color:#fbbf24;color:#fde68a}
#pt-hud-badge[data-pt="atomic"]{border-color:#a78bfa;color:#e9d5ff}
.sn-bottom #pt-hud-chip{
  order:-4;flex:0 0 auto;align-self:stretch;
  display:inline-flex;align-items:center;gap:4px;
  border:1px solid #2dd4bf66;border-radius:6px;background:var(--card,#0c0a08);
  color:#99f6e4;font:700 var(--hud-fs-chrome,10px)/1 ui-monospace,monospace;
  padding:calc(var(--hud-pad,8px)*.5) calc(var(--hud-pad,8px)*.85);cursor:pointer;
}
`;

  const st = {
    mode: "boot", // live | fallback | atomic
    atomic: null,
    lastSvg: null,
    timer: null
  };

  function ensureCss() {
    if (D.getElementById("petal-tongue-hud-css")) return;
    const s = D.createElement("style");
    s.id = "petal-tongue-hud-css";
    s.textContent = CSS;
    D.head.appendChild(s);
  }

  function ensurePtHost() {
    if (W.GaiaPtHost) return Promise.resolve(W.GaiaPtHost);
    return new Promise((resolve) => {
      const existing = D.querySelector('script[src*="gaia-pt-host"]');
      if (existing) {
        const wait = () => (W.GaiaPtHost ? resolve(W.GaiaPtHost) : setTimeout(wait, 80));
        wait();
        return;
      }
      const s = D.createElement("script");
      s.src = "/static/js/redox/emitted/gaia-pt-host.js";
      s.id = "gaia-pt-host-js";
      s.onload = () => resolve(W.GaiaPtHost || null);
      s.onerror = () => resolve(null);
      D.head.appendChild(s);
    });
  }

  /** Grammar binding for SELF organism (not Earth lithosphere) */
  function selfBinding() {
    const paths = (W.GaiaSelfFootPrint && W.GaiaSelfFootPrint.PATHS) || [];
    const layers = (W.GaiaSelfFootPrint && W.GaiaSelfFootPrint.LAYERS) || [];
    const cats = layers.map((L) => L.id);
    const vals = layers.map((L) => {
      const n = paths.filter((p) => p.layer === L.id).length;
      return Math.max(1, n);
    });
    const layer =
      Number(D.documentElement.dataset.hudView || D.documentElement.dataset.animatLayer || 1) || 1;
    return {
      channel_type: "dashboard",
      title: "SELF FootPrint · nestgate π BODY",
      domain: "organism",
      max_columns: 2,
      bindings: [
        {
          channel_type: "gauge",
          id: "hud-layer",
          label: "HUD view layer",
          value: layer,
          min: 1,
          max: 3,
          unit: "L",
          normal_range: [1, 2],
          warning_range: [2.5, 3]
        },
        {
          channel_type: "bar",
          id: "self-strata",
          label: "π BODY strata · path density",
          categories: cats.length ? cats : ["skin", "brain", "heart", "guts"],
          values: vals.length ? vals : [3, 4, 3, 3],
          unit: "nodes"
        }
      ],
      meta: {
        law: LAW,
        gis: "self",
        world: "https://footprint.primals.eco/",
        body: "https://nestgate.io/"
      }
    };
  }

  function badge(host, mode, note) {
    if (!host) return;
    let b = host.querySelector("#pt-hud-badge");
    if (!b) {
      b = D.createElement("div");
      b.id = "pt-hud-badge";
      host.appendChild(b);
    }
    st.mode = mode;
    b.dataset.pt = mode;
    b.textContent =
      mode === "live"
        ? "PT WASM · LIVE"
        : mode === "atomic"
          ? "PT · ATOMIC lean"
          : "PT · SELF SVG fallback";
    if (note) b.title = note;
  }

  async function paintWasm(host) {
    const Pt = await ensurePtHost();
    if (!Pt) return false;
    try {
      if (Pt.init) await Pt.init();
    } catch (_) {}
    if (!Pt.ready || !Pt.wasm) return false;
    const binding = selfBinding();
    let svg = null;
    try {
      svg = Pt.renderSvg(binding, "organism") || Pt.renderSvg(binding, "health");
    } catch (_) {
      svg = null;
    }
    if (svg && String(svg).indexOf("<svg") >= 0) {
      // keep interactive self map under, overlay PT grammar
      if (!host.querySelector("#sfp-map") && W.GaiaSelfFootPrint && W.GaiaSelfFootPrint.mountInto) {
        W.GaiaSelfFootPrint.mountInto(host, { compact: true });
      }
      if (Pt.injectSvg) Pt.injectSvg(host, svg);
      else {
        let wrap = host.querySelector(".gaia-pt-svg");
        if (!wrap) {
          wrap = D.createElement("div");
          wrap.className = "gaia-pt-svg";
          wrap.style.cssText =
            "position:absolute;inset:0;pointer-events:none;opacity:.55;z-index:3;overflow:hidden";
          host.appendChild(wrap);
        }
        wrap.innerHTML = svg;
      }
      st.lastSvg = svg;
      badge(host, "live", LAW);
      host.classList.add("pt-live");
      host.dataset.ptRender = "wasm";
      return true;
    }
    return false;
  }

  function paintFallback(host) {
    if (W.GaiaSelfFootPrint && W.GaiaSelfFootPrint.mountInto) {
      W.GaiaSelfFootPrint.mountInto(host, { compact: true });
    } else if (W.GaiaSelfFootPrint && W.GaiaSelfFootPrint.claimKlein) {
      W.GaiaSelfFootPrint.claimKlein();
    }
    badge(host, "fallback", "WASM offline · SELF FootPrint SVG = petalTongue grammar fallback");
    host.dataset.ptRender = "self-svg";
    return true;
  }

  /** Lean ATOMIC for composition hint · fail-open · never block paint */
  async function leanAtomic() {
    const ctrl = typeof AbortController !== "undefined" ? new AbortController() : null;
    const t = setTimeout(() => ctrl && ctrl.abort(), 2200);
    try {
      const layer = D.documentElement.dataset.hudView || "1";
      const affect = D.documentElement.dataset.animatAffect || "focus";
      const r = await fetch(ATOMIC.replace(/\/$/, "") + "/chat/completions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        signal: ctrl ? ctrl.signal : undefined,
        body: JSON.stringify({
          model: "hermes4:14b",
          temperature: 0.2,
          max_tokens: 80,
          messages: [
            {
              role: "system",
              content:
                "You are Gaia petalTongue compositor. Reply ONE line: L1|L2|L3 then short scene note. HUD=self GIS not Earth."
            },
            {
              role: "user",
              content: `layer=${layer} affect=${affect} organ=self-footprint π BODY. Prefer L1 content.`
            }
          ]
        })
      });
      if (!r.ok) throw new Error("atomic " + r.status);
      const j = await r.json();
      const text =
        (j.choices && j.choices[0] && j.choices[0].message && j.choices[0].message.content) || "";
      st.atomic = { ok: true, text: String(text).slice(0, 200), ts: Date.now() };
      const m = String(text).match(/\bL([123])\b/i);
      if (m && W.GaiaHudView && W.GaiaHudView.apply && Date.now() > (W.GaiaAnimatBridge?.state?.manualUntil || 0)) {
        // only nudge if animat didn't just take manual hold
        const want = Number(m[1]);
        if (want >= 1 && want <= 3) W.GaiaHudView.apply(want);
      }
      D.documentElement.dataset.ptAtomic = "1";
      return st.atomic;
    } catch (e) {
      st.atomic = { ok: false, err: String(e && e.message ? e.message : e) };
      D.documentElement.dataset.ptAtomic = "0";
      return st.atomic;
    } finally {
      clearTimeout(t);
    }
  }

  function claimStage() {
    return (
      D.getElementById("klein-fold-fp") ||
      D.getElementById("pt-hud-stage") ||
      D.getElementById("self-footprint")
    );
  }

  async function paint(host) {
    host = host || claimStage();
    if (!host) return { ok: false, err: "no-stage" };
    host.setAttribute("data-pi-role", "content");
    host.setAttribute("data-gis", "self");
    const wasmOk = await paintWasm(host);
    if (!wasmOk) paintFallback(host);
    // ATOMIC lean in background
    leanAtomic().then((a) => {
      if (a && a.ok) badge(host, st.mode === "live" ? "live" : "atomic", a.text || LAW);
      paintChip();
    });
    return { ok: true, mode: st.mode };
  }

  function knitChip() {
    let chip = D.getElementById("pt-hud-chip");
    if (!chip) {
      chip = D.createElement("button");
      chip.type = "button";
      chip.id = "pt-hud-chip";
      chip.title = LAW;
      chip.addEventListener("click", () => {
        void paint(claimStage());
      });
    }
    const bottom = D.querySelector(".sn-bottom");
    if (bottom && chip.parentElement !== bottom) {
      const dock = D.getElementById("hud-layer-dock");
      if (dock && dock.parentElement === bottom) bottom.insertBefore(chip, dock);
      else bottom.insertBefore(chip, bottom.firstChild);
    } else if (!bottom && chip.parentElement !== D.body) {
      D.body.appendChild(chip);
    }
    paintChip();
  }

  function paintChip() {
    const chip = D.getElementById("pt-hud-chip");
    if (!chip) return;
    const a = st.atomic && st.atomic.ok ? " · ATOMIC" : "";
    chip.textContent = "PT " + (st.mode || "…") + a;
  }

  async function mount() {
    ensureCss();
    D.documentElement.dataset.ptHud = "1";
    D.documentElement.dataset.gui = "petalTongue";
    D.documentElement.dataset.renderLaw = LAW;
    knitChip();
    await ensurePtHost();
    await paint(claimStage());
    // re-claim after self-fp / klein mount
    setTimeout(() => void paint(claimStage()), 400);
    setTimeout(() => void paint(claimStage()), 1200);
    if (st.timer) clearInterval(st.timer);
    st.timer = setInterval(() => void paint(claimStage()), 20000);
    W.addEventListener("gaia-hud-view", () => void paint(claimStage()));
    W.addEventListener("gaia-self-fp", () => void paint(claimStage()));
    W.addEventListener("gaia-animat", () => void paint(claimStage()));
    return { ok: true, law: LAW, atomic: ATOMIC };
  }

  const api = {
    law: LAW,
    atomic: ATOMIC,
    mount,
    paint,
    selfBinding,
    leanAtomic,
    ensurePtHost,
    state: st,
    v: 1,
    legacyGlobal: "GaiaPetalTongueHud"
  };
  register("petal-tongue-hud", api);
  W.GaiaPetalTongueHud = api;

  if (D.readyState === "loading") D.addEventListener("DOMContentLoaded", () => mount());
  else mount();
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
