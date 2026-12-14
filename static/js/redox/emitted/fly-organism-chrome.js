/* MEITOU protein · emitted from RNA petals/fly-organism-chrome.ts · do not hand-edit */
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

  // src/petals/fly-organism-chrome.ts
  (function() {
    "use strict";
    const LAW = "Gaia=flyBrain \xB7 HUD=compound eye \xB7 nestgate=\u03C0 BODY \xB7 bingoCube steers gaze \xB7 GAIA@HOME atomic o.69.0.96.O";
    const ATOMIC = "o.69.0.96.O";
    const HOME = "GAIA@HOME";
    const PI_BODY = "\u03C0.43.38.32";
    function stampRoot() {
      const r = document.documentElement;
      r.dataset.fly = "1";
      r.dataset.organism = r.dataset.organism || ATOMIC;
      r.dataset.gaiaHome = r.dataset.gaiaHome || HOME;
      r.dataset.flyLaw = LAW;
      if (document.body) {
        document.body.dataset.fly = "1";
        document.body.dataset.organism = document.body.dataset.organism || ATOMIC;
        document.body.dataset.gaiaHome = document.body.dataset.gaiaHome || HOME;
      }
    }
    function ensureCss() {
      if (document.getElementById("fly-organism-chrome-css")) return;
      const st = document.createElement("style");
      st.id = "fly-organism-chrome-css";
      st.textContent = [
        "#fly-organism-ribbon{position:sticky;top:0;z-index:10020;display:flex;flex-wrap:wrap;gap:6px;align-items:center;justify-content:center;",
        "padding:6px 10px;background:rgba(5,8,14,.92);border-bottom:1px solid #f5c54244;font:11px ui-monospace,monospace;backdrop-filter:blur(8px)}",
        "#fly-organism-ribbon a,#fly-organism-ribbon span.fly-pill{",
        "border:1px solid #334155;border-radius:999px;padding:3px 9px;color:#cbd5e1;text-decoration:none;background:#0b1220}",
        "#fly-organism-ribbon a[data-fly-part=brain]{border-color:#f5c54288;color:#fde68a}",
        "#fly-organism-ribbon a[data-fly-part=eye]{border-color:#a78bfa88;color:#e9d5ff}",
        "#fly-organism-ribbon a[data-fly-part=body]{border-color:#38bdf888;color:#bae6fd}",
        "#fly-organism-ribbon a[data-fly-part=bingo]{border-color:#34d39988;color:#a7f3d0}",
        "#fly-organism-ribbon .fly-atomic{border-color:#f472b688;color:#fbcfe8}",
        "#fly-organism-ribbon .fly-law{color:#64748b;font-size:10px;max-width:42vw;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}",
        "@media(max-width:720px){#fly-organism-ribbon .fly-law{display:none}}"
      ].join("");
      document.head.appendChild(st);
    }
    function mountRibbon() {
      if (document.getElementById("fly-organism-ribbon")) return;
      const root = document.documentElement;
      if (root.dataset.embed === "1" || root.dataset.organ === "play" || root.dataset.experimentRail === "1" || document.body?.dataset.experimentLab || document.body?.classList.contains("sn-embed") || document.body?.classList.contains("sn-play")) {
        return;
      }
      ensureCss();
      const bar = document.createElement("nav");
      bar.id = "fly-organism-ribbon";
      bar.setAttribute("aria-label", "fly organism \xB7 brain eye body bingo atomic");
      bar.innerHTML = `<a href="/flybrain" data-fly-part="brain" title="Gaia IS flyBrain">BRAIN</a><a href="/senses#eye" data-fly-part="eye" title="HUD compound eye">EYE</a><a href="https://nestgate.io/?from=fly-chrome" data-fly-part="body" title="nestgate \xB7 fly BODY \xB7 \u03C0 body">BODY</a><a href="/senses#tube" data-fly-part="pi" title="\u03C0 BODY gate \xB7 ${PI_BODY}">\u03C0 BODY</a><a href="/bingo" data-fly-part="bingo" title="bingoCube gaze \xB7 bag of holding">bingoCube</a><a class="fly-atomic" href="/senses#membrane" title="${HOME} \xB7 ${ATOMIC}">${HOME}</a><span class="fly-pill fly-atomic" title="atomic identity">${ATOMIC}</span><span class="fly-law" title="${LAW}">${LAW}</span>`;
      const host = document.body;
      if (!host) return;
      const top = document.querySelector(".sn-top, .gaia-nav, #hud-display");
      if (top && top.parentNode) top.parentNode.insertBefore(bar, top.nextSibling);
      else host.insertBefore(bar, host.firstChild);
    }
    function absorbMain() {
      const main = document.querySelector("main.sn-wrap, main.gaia-shell, main.grx-shell, #hud-one, main") || document.body;
      if (!main || main.getAttribute("data-fly-absorbed") === "1") return;
      main.setAttribute("data-fly-absorbed", "1");
      if (!main.getAttribute("data-fly")) main.setAttribute("data-fly", "1");
      const p = (location.pathname || "/").toLowerCase();
      let part = "eye";
      if (/flybrain|npu/.test(p)) part = "brain";
      else if (/bingo|trust/.test(p)) part = "bingo";
      else if (/anchor|pair|left-eye|pixel/.test(p)) part = "eye-l";
      else if (/nestgate|atlas|play|pi-body|pibody/.test(p + location.hostname)) part = "body";
      if (!main.getAttribute("data-fly-part")) main.setAttribute("data-fly-part", part);
      main.setAttribute("data-fly-brain", "/flybrain");
      main.setAttribute("data-fly-body", "https://nestgate.io/");
      main.setAttribute("data-pi-body", PI_BODY);
      main.setAttribute("data-bingo", "1");
      main.setAttribute("data-atomic", ATOMIC);
    }
    function boot() {
      stampRoot();
      mountRibbon();
      absorbMain();
      window.dispatchEvent(
        new CustomEvent("gaia-fly-organism", {
          detail: { action: "chrome", law: LAW, atomic: ATOMIC }
        })
      );
    }
    const api = {
      law: LAW,
      atomic: ATOMIC,
      home: HOME,
      mount: boot,
      v: 1,
      legacyGlobal: "GaiaFlyOrganismChrome"
    };
    register("fly-organism-chrome", api);
    window.GaiaFlyOrganismChrome = api;
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
    else boot();
  })();
})();
