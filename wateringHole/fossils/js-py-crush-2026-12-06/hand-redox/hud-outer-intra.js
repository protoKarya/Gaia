/* MEITOU protein · emitted from RNA petals/hud-outer-intra.ts · do not hand-edit */
"use strict";
(() => {
  // shim:amalgam-shim
  function register(id, api2) {
    const w2 = window;
    if (!w2.GaiaAmalgam || !w2.GaiaAmalgam.register) {
      console.warn("[emit] GaiaAmalgam missing for", id);
      return { ok: false, err: "no-bus" };
    }
    api2.rna = true;
    api2.emit = true;
    return w2.GaiaAmalgam.register(id, api2);
  }

  // ../../../../../../Development/FORGE/sporeGarden/rustscript/src/option.ts
  var NONE = Object.freeze({ some: false });

  // src/types/common.ts
  var STACK_LAW = "github>hud-skin>nest-body~primals";

  // src/petals/hud-outer-intra.ts
  var LAW = "CORE sovereign \xB7 OUTER Laravel/RustDesk/SteamOS \xB7 CF weather only";
  var OUTER = "https://outer.primals.eco";
  var state = { chiasm: null, willis: null, layers: null, ok: false, at: 0 };
  function isEyeChild() {
    try {
      const q = new URLSearchParams(location.search);
      const rgb = String(q.get("rgb") || "").toUpperCase();
      if (rgb === "R" || rgb === "G" || rgb === "B") return true;
      if (q.get("pane") === "1" || window !== window.top) return true;
    } catch {
    }
    return false;
  }
  function ensureCss() {
    if (document.getElementById("hud-outer-intra-css")) return;
    const s = document.createElement("style");
    s.id = "hud-outer-intra-css";
    s.textContent = [
      "#hud-outer-intra{position:relative;z-index:36;display:flex;flex-wrap:wrap;gap:6px;align-items:center;",
      "margin:4px 8px;padding:4px 8px;border:1px solid #2dd4bf44;border-radius:10px;",
      "background:rgba(4,12,14,.9);font:9.5px/1.25 ui-monospace,monospace;color:#99f6e4}",
      "#hud-outer-intra b{color:#5eead4}",
      "#hud-outer-intra .ok{color:#86efac}",
      "#hud-outer-intra .bad{color:#f87171}",
      "#hud-outer-intra a{color:#7dd3fc;border:1px solid #134e4a;border-radius:999px;padding:2px 8px;text-decoration:none}",
      "#hud-outer-intra a:hover{border-color:#fde047;color:#fde047}"
    ].join("");
    document.head.appendChild(s);
  }
  function paint(bar) {
    const el = bar || document.getElementById("hud-outer-intra");
    if (!el) return;
    const c = state.chiasm || {};
    const live = c.live && c.live.ok;
    const visit = c.visit && c.visit.ok;
    const dual = c.dual && c.dual.ok;
    const cls = state.ok ? "ok" : "bad";
    const L = state.layers;
    const nestOk = !!(L && L.probes && L.probes.nestgate_larva && L.probes.nestgate_larva.ok);
    const sensesOk = !!(L && L.probes && L.probes.hud_senses_wan && L.probes.hud_senses_wan.ok);
    el.innerHTML = `
    <b>OUTER INTRA</b>
    <span class="${cls}">${state.ok ? "grey membrane fresh" : "probing\u2026"}</span>
    <span>live ${live ? "\u2713" : "\xB7"} visit ${visit ? "\u2713" : "\xB7"} dual ${dual ? "\u2713" : "\xB7"}</span>
    <span>larva nest ${nestOk ? "\u2713" : "\xB7"} wan senses ${sensesOk ? "\u2713" : "\xB7"}</span>
    <a href="${OUTER}/trans" target="_blank" rel="noopener">HUMAN \xB7 TRANS</a>
    <a href="${OUTER}/live" target="_blank" rel="noopener">/live \u2192 HUD</a>
    <a href="${OUTER}/visit" target="_blank" rel="noopener">/visit \u2192 Pages</a>
    <a href="${OUTER}/api/outer/layers" target="_blank" rel="noopener" title="LAN larva \u2192 WAN intra">layers</a>
    <a href="${OUTER}/api/outer/chiasm" target="_blank" rel="noopener" title="agent JSON">chiasm</a>
    <span style="color:#64748b">${LAW} \xB7 ${STACK_LAW}</span>`;
  }
  function mountBar(host) {
    ensureCss();
    document.documentElement.dataset.stack = String(STACK_LAW);
    let h = host || document.querySelector("#hud-trefoil-sovereign .tf-bar") || document.getElementById("hud-stage") || document.getElementById("hud-one");
    if (!h) return null;
    let bar = document.getElementById("hud-outer-intra");
    if (!bar) {
      bar = document.createElement("div");
      bar.id = "hud-outer-intra";
      bar.setAttribute("data-law", LAW);
      bar.setAttribute("data-petal", "hud-outer-intra");
      if (h.id === "hud-trefoil-sovereign" || h.classList.contains("tf-bar")) {
        h.parentNode?.insertBefore(bar, h.nextSibling);
      } else {
        h.insertBefore(bar, h.firstChild);
      }
    }
    paint(bar);
    return bar;
  }
  function probe() {
    return Promise.all([
      fetch(`${OUTER}/api/outer/chiasm`, { cache: "no-store", mode: "cors" }).then((r) => r.ok ? r.json() : null).catch(() => null),
      fetch(`${OUTER}/api/outer/willis`, { cache: "no-store", mode: "cors" }).then((r) => r.ok ? r.json() : null).catch(() => null),
      fetch(`${OUTER}/api/outer/layers`, { cache: "no-store", mode: "cors" }).then((r) => r.ok ? r.json() : null).catch(() => null)
    ]).then((xs) => {
      state.chiasm = xs[0];
      state.willis = xs[1];
      state.layers = xs[2];
      state.ok = !!(xs[0] && xs[0].live && xs[0].live.ok);
      state.at = Date.now();
      paint();
      try {
        window.dispatchEvent(new CustomEvent("gaia-outer-intra", { detail: { state, law: LAW, at: state.at } }));
      } catch {
      }
      return state;
    });
  }
  function boot() {
    if (isEyeChild()) return;
    mountBar();
    void probe();
    window.setInterval(() => {
      void probe();
    }, 6e4);
  }
  var api = {
    v: 2,
    rna: true,
    law: LAW,
    OUTER,
    state,
    probe,
    mountBar,
    boot,
    paint,
    stack: STACK_LAW,
    legacyGlobal: "GaiaOuterIntra"
  };
  register("hud-outer-intra", api);
  var w = window;
  w.GaiaOuterIntra = api;
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", () => {
      window.setTimeout(boot, 600);
    });
  } else {
    window.setTimeout(boot, 600);
  }
})();
