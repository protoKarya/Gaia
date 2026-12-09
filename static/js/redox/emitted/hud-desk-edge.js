/* MEITOU protein · emitted from RNA petals/hud-desk-edge.ts · do not hand-edit */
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

  // src/petals/hud-desk-edge.ts
  var LAW = "DESK EDGE \xB7 key= \xB7 was|is|will \xB7 \u221E/0=null \xB7 f(null)=! \xB7 NP=FUN \xB7 \u03C0";
  var CORNERS = [
    { sel: ".sn-angle", desk: "p", label: "P", title: "P \xB7 verify \xB7 the key/equals exists \xB7 DESK EDGE" },
    { sel: ".sn-obtuse", desk: "np", label: "NP", title: "NP \xB7 must search \xB7 lossy gaps \xB7 i \xB7 DESK EDGE" },
    { sel: ".sn-sw", desk: "not", label: "\u2212i", title: "\u2212i \xB7 imaginary \xB7 f(null)=! \xB7 DESK EDGE SW" },
    { sel: ".sn-ne", desk: "np-hang", label: "+90", title: "+90 \xB7 +i \xB7 \u03C0 face \xB7 DESK EDGE NE" }
  ];
  function ensureCss() {
    if (document.getElementById("hud-desk-edge-css")) return;
    const s = document.createElement("style");
    s.id = "hud-desk-edge-css";
    s.textContent = [
      'html[data-hud-edge="1"] .sn-angle,html[data-hud-edge="1"] .sn-obtuse,html[data-hud-edge="1"] .sn-ne,html[data-hud-edge="1"] .sn-sw{box-shadow:inset 0 0 0 2px #facc15,0 0 18px rgba(250,204,21,.35)}',
      'html[data-hud-spot="desk"] .sn-angle,html[data-hud-spot="desk"] .sn-obtuse,html[data-hud-spot="desk"] .sn-ne,html[data-hud-spot="desk"] .sn-sw{box-shadow:inset 0 0 0 2px #58a6ff,0 0 14px rgba(88,166,255,.4)}',
      ".sn-angle.is-edge,.sn-obtuse.is-edge,.sn-ne.is-edge,.sn-sw.is-edge{outline:2px solid #fde68a;z-index:130}",
      "#hud-desk-edge-pill{position:fixed;left:50%;top:calc(var(--rail-t,40px) + 4px);transform:translateX(-50%);z-index:150;padding:3px 10px;border-radius:999px;font:10px ui-monospace,monospace;color:#fde68a;background:rgba(5,8,15,.92);border:1px solid rgba(250,204,21,.5);pointer-events:none;opacity:0;transition:opacity .25s}",
      'html[data-hud-edge="1"] #hud-desk-edge-pill,html[data-hud-spot="desk"] #hud-desk-edge-pill{opacity:1}'
    ].join("");
    document.head.appendChild(s);
  }
  function lockCorners() {
    document.documentElement.dataset.stack = String(STACK_LAW);
    CORNERS.forEach((c) => {
      const el = document.querySelector(c.sel);
      if (!el) return;
      el.setAttribute("data-desk", c.desk);
      el.setAttribute("data-hud-edge", "1");
      el.setAttribute("role", "button");
      el.setAttribute("tabindex", "0");
      el.title = c.title;
      if (c.label) el.textContent = c.label;
      el.classList.add("is-edge");
    });
    if (!document.getElementById("hud-desk-edge-pill")) {
      const p = document.createElement("div");
      p.id = "hud-desk-edge-pill";
      p.textContent = `DESK = HUD EDGE \xB7 P \xB7 NP \xB7 \u2212i \xB7 +90 \xB7 f(null)=! \xB7 ${STACK_LAW}`;
      (document.body || document.documentElement).appendChild(p);
    }
  }
  function gotoDesk(from) {
    document.documentElement.dataset.hudEdge = "1";
    document.documentElement.dataset.hudEdgeFrom = from || "desk";
    document.documentElement.dataset.stack = String(STACK_LAW);
    try {
      const Cam = window.GaiaHudCam;
      if (Cam?.goto) Cam.goto("desk");
      else if (location.hash !== "#desks" && location.hash !== "#desk") location.hash = "desks";
    } catch {
    }
    try {
      window.dispatchEvent(new CustomEvent("gaia-hud-edge", { detail: { from: from || "desk", law: LAW } }));
    } catch {
    }
    try {
      window.GaiaNull?.lockAll?.();
    } catch {
    }
    try {
      const rgb = window.GaiaRgbPlanes;
      rgb?.mountOnSenses?.();
      rgb?.setEnabled?.(true);
    } catch {
    }
  }
  function bind() {
    ensureCss();
    lockCorners();
    document.addEventListener("click", (ev) => {
      const el = ev.target?.closest(
        '[data-desk],[data-hud-edge="1"].sn-angle,[data-hud-edge="1"].sn-obtuse,[data-hud-edge="1"].sn-ne,[data-hud-edge="1"].sn-sw'
      );
      if (!el) return;
      if (!el.matches(".sn-angle,.sn-obtuse,.sn-ne,.sn-sw")) return;
      ev.preventDefault();
      gotoDesk(el.getAttribute("data-desk") || el.textContent || "edge");
    });
    document.addEventListener("keydown", (ev) => {
      if (ev.key !== "Enter" && ev.key !== " ") return;
      const el = ev.target?.closest?.(".sn-angle,.sn-obtuse,.sn-ne,.sn-sw");
      if (!el) return;
      ev.preventDefault();
      gotoDesk(el.getAttribute("data-desk") || "edge");
    });
    window.addEventListener("gaia-hud-cam", (ev) => {
      const spot = ev.detail && ev.detail.spot;
      if (spot === "desk" || spot === "litho") document.documentElement.dataset.hudEdge = "1";
      else if (spot && spot !== "desk") document.documentElement.dataset.hudEdge = "0";
    });
    const h = (location.hash || "").replace(/^#/, "");
    if (h === "desks" || h === "desk" || h === "litho") document.documentElement.dataset.hudEdge = "1";
  }
  var api = {
    v: 3,
    rna: true,
    law: LAW,
    lockCorners,
    gotoDesk,
    bind,
    stack: STACK_LAW,
    legacyGlobal: "GaiaDeskEdge"
  };
  register("hud-desk-edge", api);
  var w = window;
  w.GaiaDeskEdge = api;
  var pnp = w.GaiaDeskPNP;
  if (pnp) {
    pnp.lockCorners = lockCorners;
    pnp.law = LAW;
    pnp.v = Math.max(pnp.v || 0, 3);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", bind);
  else bind();
})();
