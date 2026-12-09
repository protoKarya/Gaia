/* MEITOU protein · emitted from RNA petals/hud-unified-front.ts · do not hand-edit */
"use strict";
(() => {
  // shim:amalgam-shim
  function register(id, api2) {
    const w = window;
    if (!w.GaiaAmalgam || !w.GaiaAmalgam.register) {
      console.warn("[emit] GaiaAmalgam missing for", id);
      return { ok: false, err: "no-bus" };
    }
    api2.rna = true;
    api2.emit = true;
    return w.GaiaAmalgam.register(id, api2);
  }

  // ../../../../../../Development/FORGE/sporeGarden/rustscript/src/option.ts
  var NONE = Object.freeze({ some: false });

  // src/types/common.ts
  var STACK_LAW = "github>hud-skin>nest-body~primals";

  // src/petals/hud-unified-front.ts
  var SPOTS = [
    "earth",
    "membrane",
    "hire",
    "desk",
    "mirror",
    "mesh",
    "litho",
    "skunky",
    "skin",
    "rain",
    "water",
    "tissue",
    "365"
  ];
  var STRANDS = [
    { id: "gut", lab: "GUT", href: "#skunky", spot: "skunky" },
    { id: "brain", lab: "BRAIN", href: "#desks", spot: "desk" },
    { id: "body", lab: "BODY", href: "#layers", spot: "earth" }
  ];
  function q() {
    return new URLSearchParams(location.search);
  }
  function isPlaneChild() {
    const qq = q();
    const rgb = String(qq.get("rgb") || "").toUpperCase();
    if (rgb === "R" || rgb === "G" || rgb === "B") return true;
    if (qq.get("pane") === "1" || qq.get("suppressGuide") === "1" || qq.get("farther") === "1") return true;
    if (window !== window.top) {
      try {
        if (window.parent?.document?.getElementById("hud-rgb-planes")) return true;
      } catch {
      }
    }
    return false;
  }
  function stripCss() {
    if (document.getElementById("hud-plane-strip-css")) return;
    const s = document.createElement("style");
    s.id = "hud-plane-strip-css";
    s.textContent = [
      'html[data-plane-child="1"] .sn-angle,html[data-plane-child="1"] .sn-obtuse,html[data-plane-child="1"] .sn-ne,html[data-plane-child="1"] .sn-sw,',
      'html[data-plane-child="1"] .sn-left,html[data-plane-child="1"] .sn-right,html[data-plane-child="1"] .sn-bottom,',
      'html[data-plane-child="1"] header.sn-top,html[data-plane-child="1"] .sn-triptych,html[data-plane-child="1"] .sn-horizon,',
      'html[data-plane-child="1"] nav.gaia-nav,html[data-plane-child="1"] #sn-self-sort,html[data-plane-child="1"] #sn-cogen-facets,',
      'html[data-plane-child="1"] #sn-family,html[data-plane-child="1"] #hud-cogen-strip,html[data-plane-child="1"] #hud-cogen-layers,',
      'html[data-plane-child="1"] #hud-cogen-tense,html[data-plane-child="1"] #hud-cogen-meet,html[data-plane-child="1"] #hud-desk-edge-pill,',
      'html[data-plane-child="1"] #gaia-null-pill,html[data-plane-child="1"] #hud-rgb-planes,html[data-plane-child="1"] .sc-third-eye-bar,',
      'html[data-plane-child="1"] .sc-chiasm-bar,html[data-plane-child="1"] #stereo-bar,html[data-plane-child="1"] .gaia-nav,',
      'html[data-plane-child="1"] footer,html[data-plane-child="1"] #thymus-feet,html[data-plane-child="1"] .sn-pulse,',
      'html[data-plane-child="1"] #hud-tabs,html[data-plane-child="1"] .sn-tabs,html[data-plane-child="1"] .sn-links,',
      'html[data-plane-child="1"] .sn-brand,html[data-plane-child="1"] #sn-heart,html[data-plane-child="1"] #sn-utc,',
      'html[data-plane-child="1"] #sn-primals,html[data-plane-child="1"] header [data-stereo],html[data-plane-child="1"] footer[data-stereo],',
      'html[data-plane-child="1"] #sc-bar,html[data-plane-child="1"] .sc-bar,html[data-plane-child="1"] #stereo-chiasm,',
      'html[data-plane-child="1"] #sc-dock,html[data-plane-child="1"] #sc-focus-btn,html[data-plane-child="1"] #sc-pill-mid,',
      'html[data-plane-child="1"] .sc-dock,html[data-plane-child="1"] .sc-focus-core,html[data-plane-child="1"] .sc-mini-eye,',
      'html[data-plane-child="1"] nav[aria-label="thymus tube feet"],html[data-plane-child="1"] #thymus-feet,',
      'html[data-plane-child="1"] #hud-spot-rail,html[data-plane-child="1"] .hud-spot-rail,',
      'html[data-plane-child="1"] .sn-cam-spots,html[data-plane-child="1"] [data-hud-cam-spots]{display:none!important}',
      'html[data-plane-child="1"] body{padding:0!important;margin:0!important;overflow:hidden}',
      'html[data-plane-child="1"] #hud-one,html[data-plane-child="1"] main.sn-wrap{margin:0;padding:4px;max-width:none}',
      'html[data-plane-child="1"] #hud-stage,html[data-plane-child="1"] #hud-ouroboros{min-height:70vh}',
      'html[data-plane-child="1"][data-rgb-eye="R"] body{box-shadow:inset 0 2px 0 #e74c3c}',
      'html[data-plane-child="1"][data-rgb-eye="G"] body{box-shadow:inset 0 2px 0 #2ecc71}',
      'html[data-plane-child="1"][data-rgb-eye="B"] body{box-shadow:inset 0 2px 0 #3498db}'
    ].join("");
    document.head.appendChild(s);
  }
  function frontCss() {
    if (document.getElementById("hud-unified-front-css")) return;
    const s = document.createElement("style");
    s.id = "hud-unified-front-css";
    s.textContent = [
      "#hud-unified-front{position:relative;z-index:50;display:flex;flex-direction:column;gap:4px;padding:6px 8px;border-bottom:1px solid #facc1544;background:rgba(3,6,12,.96);font:10px/1.25 ui-monospace,monospace;color:#e2e8f0}",
      "#hud-unified-front .uf-row{display:flex;flex-wrap:wrap;gap:5px;align-items:center}",
      "#hud-unified-front .uf-mark{color:#fde047;letter-spacing:.08em;font-weight:700}",
      "#hud-unified-front .uf-law{color:#86efac}",
      "#hud-unified-front .uf-far{color:#7dd3fc;margin-left:auto}",
      "#hud-unified-front a,#hud-unified-front button{color:#94a3b8;background:transparent;border:1px solid #334155;border-radius:999px;padding:2px 8px;cursor:pointer;font:inherit;text-decoration:none}",
      "#hud-unified-front a:hover,#hud-unified-front button:hover,#hud-unified-front button.on,#hud-unified-front a.on{border-color:#fde047;color:#fde047}",
      '#hud-unified-front .uf-strand[data-strand="gut"]{border-color:#fb7185;color:#fb7185}',
      '#hud-unified-front .uf-strand[data-strand="brain"]{border-color:#38bdf8;color:#38bdf8}',
      '#hud-unified-front .uf-strand[data-strand="body"]{border-color:#4ade80;color:#4ade80}',
      "#hud-unified-front .uf-spot.on{border-color:#facc15;color:#fde68a;background:rgba(250,204,21,.1)}",
      'html[data-unified-front="1"] #hud-cogen-strip,html[data-unified-front="1"] #hud-cogen-layers,html[data-unified-front="1"] #hud-cogen-tense,',
      'html[data-unified-front="1"] #hud-over-chrome,html[data-unified-front="1"] #hud-desk-edge-pill,',
      'html[data-unified-front="1"] #hud-cogen-meet,html[data-unified-front="1"] #gaia-null-pill,',
      'html[data-unified-front="1"] #sn-self-sort,html[data-unified-front="1"] #sn-cogen-facets,',
      'html[data-unified-front="1"] #hud-tabs,html[data-unified-front="1"] .sn-triptych,',
      'html[data-unified-front="1"] #hud-spot-rail,html[data-unified-front="1"] #hud-layer-rail{display:none!important}',
      'html[data-unified-front="1"][data-pi-ide] .bar .law,html[data-unified-front="1"][data-pi-ide] .bar a,html[data-unified-front="1"][data-pi-ide] .bar .r,html[data-unified-front="1"][data-pi-ide] .bar .g,html[data-unified-front="1"][data-pi-ide] .bar .b{display:none!important}',
      'html[data-farther="1"] #hud-rgb-host{perspective:2000px;perspective-origin:50% 28%}',
      'html[data-farther="1"] #hud-rgb-eyes{transform:rotateX(14deg) translateZ(-40px) scale(.94);transform-origin:center top}',
      'html[data-farther="1"] #hud-rgb-eyes .plane[data-rgb="R"]{transform:rotateY(14deg) translateZ(4px)}',
      'html[data-farther="1"] #hud-rgb-eyes .plane[data-rgb="G"]{transform:rotateY(0deg) translateZ(22px)}',
      'html[data-farther="1"] #hud-rgb-eyes .plane[data-rgb="B"]{transform:rotateY(-14deg) translateZ(4px)}',
      'html[data-farther="1"] #hud-rgb-eyes .plane-bar{height:18px;font-size:8px;opacity:.85}',
      "#pi-compose.mode-rgb #hud-unified-front{flex:0 0 auto}"
    ].join("");
    document.head.appendChild(s);
  }
  function fanSpot(spot) {
    const msg = { type: "gaia-unified-spot", spot, at: Date.now() };
    try {
      window.dispatchEvent(new CustomEvent("gaia-unified-spot", { detail: { spot } }));
    } catch {
    }
    document.querySelectorAll("#hud-rgb-eyes iframe").forEach((fr) => {
      try {
        fr.contentWindow?.postMessage(msg, "*");
      } catch {
      }
    });
    try {
      const Cam = window.GaiaHudCam;
      Cam?.goto?.(spot === "365" ? "art" : spot);
    } catch {
    }
  }
  function fanOrigin() {
    const n = window.GaiaNull?.get?.();
    if (!n) return;
    const el = document.getElementById("uf-origin");
    if (el) el.textContent = `ORIGIN \xB7 ${n.lat.toFixed(6)} \xB7 ${n.lon.toFixed(6)}`;
  }
  function mountFront(host) {
    if (!host || document.getElementById("hud-unified-front")) return null;
    frontCss();
    const box = document.createElement("div");
    box.id = "hud-unified-front";
    box.setAttribute("role", "banner");
    box.setAttribute("aria-label", "UNIFIED FRONT pane \xB7 farther RGB beneath");
    const n = window.GaiaNull?.get?.() || {};
    const originTxt = typeof n.lat === "number" && typeof n.lon === "number" ? `ORIGIN \xB7 ${n.lat.toFixed(6)} \xB7 ${n.lon.toFixed(6)}` : "ORIGIN \xB7 shared";
    const fpUrl = window.GaiaBodyOrigin?.fpUrl?.() || "http://192.168.4.248:3002/";
    box.innerHTML = `<div class="uf-row"><span class="uf-mark">UNIFIED FRONT</span><span class="uf-law">gAIa \xB7 interaction surface \xB7 1 chrome</span><button type="button" class="uf-strand" data-strand="gut" data-spot="skunky">GUT</button><button type="button" class="uf-strand" data-strand="brain" data-spot="desk">BRAIN</button><button type="button" class="uf-strand" data-strand="body" data-spot="earth">BODY</button><button type="button" data-uf="desk">DESK EDGE</button><a href="https://protokarya.github.io/sporePrint/cogen/">coGen</a><a href="${fpUrl}" title="FootPrint \xB7 GAIA@HOME localhost">FootPrint</a><a href="/static/dual-ide.htm?mode=rgb&hudIntoUs=1" title="standalone dual-ide">OVER</a><a href="https://kevin.primals.eco/" title="HUD into US \xB7 kevin ME">US \xB7 kevin</a><button type="button" data-uf="into-us" title="other side \u2192 HUD \xB7 HUD \u2192 US">HUD \u2192 US</button><button type="button" data-uf="aperture" class="on" title="UNIFY ONE \xB7 Earth+FootPrint+feel in Steam Frame IMAGE \xB7 L=KEY= \xB7 f(null)=!">APERTURE</button><span class="uf-far" title="dual-ide INTO HUD \xB7 viz \u27C2 feel \xB7 RGB">\u03C0 IDE \xB7 IN HUD</span></div><div class="uf-row" id="uf-spots" aria-label="spots \xB7 one set for all eyes"></div><div class="uf-row"><span class="uf-law">was\xB7is\xB7will \xB7 NP=FUN \xB7 key= \xB7 \u03C0 \xB7 MYOPIC \u27C2 LARGE</span><span id="uf-origin">${originTxt}</span><button type="button" data-uf="rgb-toggle">RGB ON</button></div>`;
    const spots = box.querySelector("#uf-spots");
    SPOTS.forEach((sp) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "uf-spot";
      b.dataset.spot = sp;
      b.textContent = sp;
      if (sp === "desk") b.classList.add("on");
      spots?.appendChild(b);
    });
    box.addEventListener("click", (ev) => {
      const t = ev.target.closest("[data-spot],[data-uf]");
      if (!t) return;
      if (t.getAttribute("data-uf") === "desk") {
        try {
          window.GaiaDeskEdge?.gotoDesk?.("unified");
        } catch {
        }
        fanSpot("desk");
        return;
      }
      if (t.getAttribute("data-uf") === "rgb-toggle") {
        const on = document.documentElement.dataset.rgbPlanes !== "0";
        window.GaiaRgbPlanes?.setEnabled?.(!on);
        t.textContent = !on ? "RGB ON" : "RGB OFF";
        return;
      }
      if (t.getAttribute("data-uf") === "into-us") {
        try {
          const Into = window.GaiaHudIntoUs;
          if (Into?.seatSphereOnUs) Into.seatSphereOnUs();
          else location.href = "/static/dual-ide.htm?mode=rgb&hudIntoUs=1";
        } catch {
        }
        return;
      }
      if (t.getAttribute("data-uf") === "aperture") {
        try {
          const Ap = window.GaiaApertureCross;
          if (Ap?.mountIntoRgbHost) {
            Ap.mountIntoRgbHost();
            t.classList.add("on");
          } else {
            location.href = "/static/dual-ide.htm?mode=rgb&aperture=1&cross=1";
          }
        } catch {
        }
        return;
      }
      const spot = t.getAttribute("data-spot");
      if (!spot) return;
      box.querySelectorAll(".uf-spot").forEach((x) => {
        x.classList.toggle("on", x.dataset.spot === spot);
      });
      fanSpot(spot);
    });
    host.insertBefore(box, host.firstChild);
    document.documentElement.dataset.unifiedFront = "1";
    document.documentElement.dataset.farther = "1";
    window.addEventListener("gaia-null", fanOrigin);
    window.addEventListener("gaia-origin", fanOrigin);
    return box;
  }
  function stripPlaneChild() {
    stripCss();
    const r = document.documentElement;
    r.dataset.planeChild = "1";
    r.dataset.fartherEye = "1";
    r.dataset.rgbPlanes = "0";
    const rgb = String(q().get("rgb") || "").toUpperCase();
    if (rgb) r.dataset.rgbEye = rgb;
    [
      "header.sn-top",
      ".sn-left",
      ".sn-right",
      ".sn-bottom",
      ".sn-angle",
      ".sn-obtuse",
      ".sn-ne",
      ".sn-sw",
      ".sn-triptych",
      "#hud-cogen-strip",
      "#hud-cogen-layers",
      "#hud-cogen-tense",
      "#hud-cogen-meet",
      "#hud-desk-edge-pill",
      "#gaia-null-pill",
      "#sn-self-sort",
      "nav.gaia-nav",
      "#hud-spot-rail",
      "#sc-dock",
      "#hud-tabs",
      'nav[aria-label="thymus tube feet"]'
    ].forEach((sel) => {
      document.querySelectorAll(sel).forEach((el) => {
        try {
          el.remove();
        } catch {
        }
      });
    });
    let n = 0;
    const t = setInterval(() => {
      ["#sc-dock", "#hud-spot-rail", "#gaia-null-pill", "#hud-desk-edge-pill"].forEach((sel) => {
        document.querySelectorAll(sel).forEach((el) => {
          try {
            el.remove();
          } catch {
          }
        });
      });
      if (++n > 20) clearInterval(t);
    }, 250);
    window.addEventListener("message", (ev) => {
      const d = ev.data;
      if (!d || d.type !== "gaia-unified-spot") return;
      const spot = d.spot;
      try {
        const Cam = window.GaiaHudCam;
        if (Cam?.goto) Cam.goto(spot === "365" ? "art" : spot);
        else if (spot) location.hash = spot === "desk" ? "desks" : spot;
      } catch {
      }
    });
  }
  function bootParent() {
    frontCss();
    const host = document.getElementById("pi-compose") || document.getElementById("hud-rgb-planes") || document.getElementById("hud-stage") || document.getElementById("hud-one") || document.querySelector("main.sn-wrap") || document.body;
    const rgb = document.getElementById("hud-rgb-planes");
    if (rgb && rgb.parentNode) mountFront(rgb.parentNode === host ? host : rgb.parentNode);
    else mountFront(host);
    window.addEventListener("gaia-rgb-planes", () => {
      const front = document.getElementById("hud-unified-front");
      const planes = document.getElementById("hud-rgb-planes");
      if (front && planes && planes.parentNode && front.nextSibling !== planes) {
        planes.parentNode.insertBefore(front, planes);
      }
      document.documentElement.dataset.farther = "1";
    });
  }
  function boot() {
    if (isPlaneChild()) {
      stripPlaneChild();
      return;
    }
    const qq = q();
    const onSenses = !!(document.getElementById("hud-stage") || document.getElementById("hud-one"));
    const want = onSenses || qq.get("mode") === "rgb" || qq.get("rgb") === "1" || location.pathname.indexOf("dual-ide") >= 0 || !!document.getElementById("pi-compose") || document.documentElement.dataset.rgbPlanes === "1";
    if (want) bootParent();
    window.addEventListener("gaia-rgb-planes", (ev) => {
      if (ev.detail && ev.detail.on) bootParent();
    });
  }
  var api = {
    v: 6,
    rna: true,
    spots: SPOTS,
    strands: STRANDS,
    fanSpot,
    mountFront,
    stripPlaneChild,
    isPlaneChild,
    boot,
    stack: STACK_LAW,
    legacyGlobal: "GaiaUnifiedFront"
  };
  register("hud-unified-front", api);
  window.GaiaUnifiedFront = api;
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();
