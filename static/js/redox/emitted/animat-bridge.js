/* MEITOU protein · emitted from RNA petals/animat-bridge.ts · do not hand-edit */
"use strict";
(() => {
  // shim:amalgam-shim
  function register(id, api) {
    const w = window;
    if (!w.GaiaAmalgam || !w.GaiaAmalgam.register) {
      console.warn("[emit] GaiaAmalgam missing for", id);
      return { ok: false, err: "no-bus" };
    }
    api.rna = true;
    api.emit = true;
    return w.GaiaAmalgam.register(id, api);
  }

  // src/petals/animat-bridge.ts
  (function() {
    "use strict";
    const LAW = "Animat Steve neuromods \u2192 HUD \xB7 Fear/NE focus L1 \xB7 ACh explore L2/L3 \xB7 DA+OU steer gaze";
    const SRC = "https://gitlab.com/singularityedge/animat-steve";
    const GUT = "/data/gut/animat-neuromod.json";
    const LIVE = "/data/gut/animat-neuromod-live.json";
    const D = document;
    const W = window;
    const CSS = `
#animat-bridge-chip{
  position:static;order:-1;flex:0 0 auto;align-self:stretch;
  display:inline-flex;align-items:center;gap:calc(var(--hud-gap,6px)*.6);
  border:1px solid #7dd3fc66;border-radius:6px;background:var(--card,#0c0a08);
  color:#bae6fd;font:700 var(--hud-fs-chrome,10px)/1 ui-monospace,monospace;
  padding:calc(var(--hud-pad,8px)*.5) calc(var(--hud-pad,8px)*.9);cursor:pointer;
}
#animat-bridge-chip b{color:#fde68a}
#animat-bridge-chip[data-affect="fear"]{border-color:#f87171;color:#fecaca}
#animat-bridge-chip[data-affect="curious"]{border-color:#a78bfa;color:#e9d5ff}
#animat-bridge-chip[data-affect="focus"]{border-color:#38bdf8;color:#bae6fd}
#animat-bridge-chip[data-affect="reward"]{border-color:#4ade80;color:#bbf7d0}
body>#animat-bridge-chip{
  position:fixed;left:calc(var(--rail-l,32px) + 6.5rem);bottom:0;z-index:126;
  height:var(--rail-b,32px);border-radius:0;border-bottom:0;border-left:0;
}
`;
    const st = {
      card: null,
      neuromod: null,
      layer: 1,
      affect: "idle",
      manualUntil: 0,
      timer: null
    };
    function ensureCss() {
      if (D.getElementById("animat-bridge-css")) return;
      const s = D.createElement("style");
      s.id = "animat-bridge-css";
      s.textContent = CSS;
      D.head.appendChild(s);
    }
    function clamp01(x) {
      const n = Number(x);
      if (!Number.isFinite(n)) return 0;
      return Math.max(0, Math.min(1, n));
    }
    function pickLayer(nm) {
      const fear = clamp01(nm.Fear);
      const ne = clamp01(nm.NE);
      const ach = clamp01(nm.ACh);
      const da = clamp01(nm.DA);
      if (fear >= 0.65 || ne >= 0.7) return { layer: 1, affect: "fear" };
      if (ach >= 0.7 && fear < 0.4) return { layer: 3, affect: "curious" };
      if (ach >= 0.45) return { layer: 2, affect: "curious" };
      if (da >= 0.7 && fear < 0.35) return { layer: 1, affect: "reward" };
      return { layer: 1, affect: "focus" };
    }
    function cellsFromNeuromod(nm) {
      const cells = [];
      const da = clamp01(nm.DA);
      const ach = clamp01(nm.ACh);
      const fear = clamp01(nm.Fear);
      const ne = clamp01(nm.NE);
      for (let r = 0; r < 5; r++) {
        for (let c = 0; c < 5; c++) {
          const dist = Math.hypot(r - 2, c - 2);
          let glow = "#12141a";
          let on = dist < 0.5;
          if (dist < 0.5) glow = `rgba(125,211,252,${0.35 + da * 0.5})`;
          else if (dist < 1.6 && ach > 0.4) {
            on = true;
            glow = `rgba(167,139,250,${0.25 + ach * 0.45})`;
          } else if (dist < 2.2 && (fear > 0.5 || ne > 0.55)) {
            on = true;
            glow = `rgba(248,113,113,${0.2 + Math.max(fear, ne) * 0.4})`;
          } else if (dist < 1.2 && da > 0.55) {
            on = true;
            glow = `rgba(74,222,128,${0.25 + da * 0.4})`;
          }
          if (on) cells.push({ r, c, glow });
        }
      }
      return cells;
    }
    function emitGaze(nm, meta) {
      const ouX = Number(nm.OU_x) || 0;
      const ouY = Number(nm.OU_y) || 0;
      const gaze = {
        ax: Math.max(-1, Math.min(1, ouX)),
        ay: Math.max(-1, Math.min(1, ouY)),
        depth: 0.35 + clamp01(nm.DA) * 0.5,
        seed: "animat-steve",
        at: "flyBrain\u2190SNN",
        source: "animat-bridge",
        affect: meta.affect,
        neuromod: {
          ACh: clamp01(nm.ACh),
          NE: clamp01(nm.NE),
          DA: clamp01(nm.DA),
          Fear: clamp01(nm.Fear)
        },
        cells: cellsFromNeuromod(nm),
        ts: Date.now()
      };
      W.dispatchEvent(new CustomEvent("gaia-gaze", { detail: gaze }));
      try {
        W.GaiaAmalgam && W.GaiaAmalgam.emit && W.GaiaAmalgam.emit("gaia-gaze", gaze);
      } catch (_) {
      }
      return gaze;
    }
    function applyLayer(layer, affect) {
      st.layer = layer;
      st.affect = affect;
      if (Date.now() < st.manualUntil) return;
      if (W.GaiaHudView && typeof W.GaiaHudView.apply === "function") {
        W.GaiaHudView.apply(layer);
      } else {
        D.documentElement.dataset.hudView = String(layer);
      }
      D.documentElement.dataset.animatAffect = affect;
      D.documentElement.dataset.animatLayer = String(layer);
    }
    function paintChip() {
      const chip = D.getElementById("animat-bridge-chip");
      if (!chip) return;
      const nm = st.neuromod || {};
      chip.dataset.affect = st.affect || "idle";
      chip.title = LAW + " \xB7 " + SRC;
      chip.innerHTML = "SNN <b>L" + st.layer + "</b> \xB7 ACh " + clamp01(nm.ACh).toFixed(2) + " \xB7 Fear " + clamp01(nm.Fear).toFixed(2);
    }
    function knitChip() {
      let chip = D.getElementById("animat-bridge-chip");
      if (!chip) {
        chip = D.createElement("button");
        chip.type = "button";
        chip.id = "animat-bridge-chip";
        chip.setAttribute("data-hud-size", "chrome");
        chip.setAttribute("data-pi-role", "chrome");
        chip.addEventListener("click", () => {
          const next = st.layer % 3 + 1;
          st.manualUntil = Date.now() + 45e3;
          applyLayer(next, "manual");
          paintChip();
        });
      }
      const bottom = D.querySelector(".sn-bottom");
      if (bottom) {
        if (chip.parentElement !== bottom) {
          const dock = D.getElementById("hud-layer-dock");
          const om = D.getElementById("object-membrane-chip");
          if (dock && dock.parentElement === bottom) bottom.insertBefore(chip, dock.nextSibling);
          else if (om && om.parentElement === bottom) bottom.insertBefore(chip, om);
          else bottom.insertBefore(chip, bottom.firstChild);
        }
      } else if (chip.parentElement !== D.body) {
        D.body.appendChild(chip);
      }
      paintChip();
    }
    async function pull() {
      let card = null;
      try {
        card = await fetch(LIVE + "?t=" + Date.now(), { cache: "no-store" }).then(
          (r) => r.ok ? r.json() : null
        );
      } catch (_) {
        card = null;
      }
      if (!card || !card.neuromod) {
        try {
          card = await fetch(GUT + "?t=" + Date.now(), { cache: "no-store" }).then((r) => r.json());
        } catch (_) {
          card = null;
        }
      }
      if (!card || !card.neuromod) return null;
      st.card = card;
      st.neuromod = card.neuromod;
      const pick = pickLayer(card.neuromod);
      applyLayer(pick.layer, pick.affect);
      emitGaze(card.neuromod, pick);
      paintChip();
      W.dispatchEvent(
        new CustomEvent("gaia-animat", {
          detail: { neuromod: card.neuromod, layer: pick.layer, affect: pick.affect, law: LAW }
        })
      );
      return card;
    }
    function mount() {
      ensureCss();
      knitChip();
      W.addEventListener("gaia-hud-view", (ev) => {
        const L = ev && ev.detail && ev.detail.layer;
        if (L) {
          st.manualUntil = Date.now() + 45e3;
          st.layer = L;
          paintChip();
        }
      });
      void pull();
      if (st.timer) clearInterval(st.timer);
      st.timer = setInterval(() => void pull(), 8e3);
      return { ok: true, law: LAW, src: SRC };
    }
    const api = {
      law: LAW,
      src: SRC,
      mount,
      pull,
      pickLayer,
      emitGaze,
      state: st,
      v: 1,
      legacyGlobal: "GaiaAnimatBridge"
    };
    register("animat-bridge", api);
    W.GaiaAnimatBridge = api;
    if (D.readyState === "loading") D.addEventListener("DOMContentLoaded", () => mount());
    else mount();
    const hostName = (location.hostname || "").toLowerCase();
    const path = location.pathname || "";
    if (hostName === "hud.primals.eco" && (path === "/" || /^\/senses\/?$/.test(path)) && !document.querySelector('script[src*="hud-vitruvian-live.js?v=foot12"]')) {
      const cross = document.createElement("script");
      cross.src = "/static/js/redox/emitted/hud-vitruvian-live.js?v=foot12";
      cross.onload = () => {
        try {
          W.GaiaVitruvianLive?.mount?.();
        } catch {
        }
      };
      (document.head || document.documentElement).appendChild(cross);
    }
  })();
})();
