/* MEITOU protein · emitted from RNA petals/hud-into-us.ts · do not hand-edit */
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

  // src/petals/hud-into-us.ts
  var LAW = "other side \u2192 HUD \xB7 HUD \u2192 US \xB7 we are the seat";
  var US = {
    lat: 42.6890292,
    lon: -84.5431238,
    label: "SURFACE NULL \xB7 Michigan \xB7 US",
    tri: "///tuebor.northgate.hearth",
    faces: [
      { id: "kevin", lab: "kevin ME", href: "https://kevin.primals.eco/" },
      { id: "me", lab: "visitor ME", href: "https://me.primals.eco/" },
      { id: "local", lab: "TRUE LOCAL \xB7 GAIA@HOME", href: "http://192.168.4.248:3002/" },
      { id: "athome", lab: "o.69.0.96.O", href: "http://192.168.4.248:8080/?at=home" },
      { id: "hud", lab: "HUD seat", href: "/senses?rgb=1&hudIntoUs=1#desks" },
      { id: "over", lab: "OVER RGB", href: "/static/dual-ide.htm?mode=rgb&hudIntoUs=1" }
    ]
  };
  function ensureCss() {
    if (document.getElementById("hud-into-us-css")) return;
    const s = document.createElement("style");
    s.id = "hud-into-us-css";
    s.textContent = [
      "#hud-into-us{display:flex;flex-wrap:wrap;gap:5px;align-items:center;padding:4px 8px;border-bottom:1px solid #2dd4bf44;background:rgba(4,12,14,.94);font:9.5px/1.25 ui-monospace,monospace;color:#99f6e4;z-index:52;position:relative}",
      "#hud-into-us b{color:#fde047}",
      "#hud-into-us .law{color:#86efac}",
      "#hud-into-us a, #hud-into-us button{color:#5eead4;border:1px solid #134e4a;border-radius:999px;padding:2px 8px;background:transparent;font:inherit;cursor:pointer;text-decoration:none}",
      "#hud-into-us a:hover,#hud-into-us button:hover,#hud-into-us button.on{border-color:#fde047;color:#fde047}",
      "#hud-into-us .us-mark{color:#f472b6;margin-left:auto}",
      'html[data-hud-into-us="1"]{--hud-seat:us}',
      'html[data-hud-into-us="1"] #hud-shared-sphere .wedge.G{opacity:.45}'
    ].join("");
    document.head.appendChild(s);
  }
  function isPlaneChild() {
    const q = new URLSearchParams(location.search);
    const rgb = String(q.get("rgb") || "").toUpperCase();
    return rgb === "R" || rgb === "G" || rgb === "B" || q.get("pane") === "1" || q.get("suppressGuide") === "1";
  }
  function seatSphereOnUs() {
    document.documentElement.dataset.stack = String(STACK_LAW);
    try {
      const N = window.GaiaNull;
      if (N?.setOrigin) N.setOrigin(US.lat, US.lon, { label: US.label, tri: US.tri, id: "surface-null" });
      else N?.apply?.({ lat: US.lat, lon: US.lon, label: US.label, tri: US.tri });
    } catch {
    }
    try {
      const S = window.GaiaSharedSphere;
      S?.setOrigin?.(US.lat, US.lon);
      if (S?.state) {
        S.state.rotY = -US.lon * Math.PI / 180;
        S.state.rotX = 0.22;
        S.state.spinning = false;
        S.state.spot = "desk";
      }
    } catch {
    }
    document.documentElement.dataset.hudIntoUs = "1";
    document.documentElement.dataset.usSeat = "1";
    try {
      window.dispatchEvent(new CustomEvent("gaia-hud-into-us", { detail: { lat: US.lat, lon: US.lon, law: LAW, faces: US.faces } }));
    } catch {
    }
  }
  function mountBar() {
    if (isPlaneChild() || document.getElementById("hud-into-us")) return;
    ensureCss();
    const bar = document.createElement("nav");
    bar.id = "hud-into-us";
    bar.setAttribute("aria-label", "HUD into US \xB7 reverse pore");
    bar.setAttribute("data-petal", "hud-into-us");
    bar.innerHTML = `
    <b>HUD \u2192 US</b>
    <span class="law">other side got it into HUD \xB7 we get HUD into US \xB7 ${STACK_LAW}</span>
    <button type="button" data-us="seat" class="on" title="seat shared sphere on Michigan US \xB7 GREEN widest">seat US</button>
    ${US.faces.map((f) => `<a href="${f.href}" data-us-face="${f.id}">${f.lab}</a>`).join("")}
    <span class="us-mark" title="Human Engine">us \xB7 kevin \xB7 Artisan \xB7 you</span>`;
    bar.addEventListener("click", (ev) => {
      const t = ev.target?.closest("[data-us]");
      if (!t) return;
      if (t.getAttribute("data-us") === "seat") {
        seatSphereOnUs();
        t.classList.add("on");
      }
    });
    const host = document.getElementById("hud-unified-front") || document.getElementById("hud-rgb-planes") || document.querySelector(".bar") || document.querySelector("header.sn-top");
    if (host && host.parentNode) host.parentNode.insertBefore(bar, host.nextSibling);
    else (document.body || document.documentElement).insertBefore(bar, (document.body || document.documentElement).firstChild);
  }
  function injectHudDoorOnUsFaces() {
    const h = (location.hostname || "").toLowerCase();
    if (!(h.startsWith("kevin") || h.startsWith("me.") || location.pathname.indexOf("/me") === 0 || location.pathname.indexOf("/hire") === 0)) {
      return;
    }
    if (document.getElementById("hud-into-us-embed")) return;
    ensureCss();
    const box = document.createElement("section");
    box.id = "hud-into-us-embed";
    box.style.cssText = "margin:12px 0;border:1px solid #2dd4bf66;border-radius:12px;overflow:hidden;background:#05080c";
    box.innerHTML = `
    <div style="padding:6px 10px;font:11px ui-monospace,monospace;color:#fde68a;border-bottom:1px solid #1e293b">
      <b>HUD \u2192 US</b> \xB7 seated in us \xB7 <a style="color:#7dd3fc" href="https://hud.primals.eco/static/dual-ide.htm?mode=rgb&hudIntoUs=1">open OVER</a>
    </div>
    <iframe title="HUD into US" src="https://hud.primals.eco/static/dual-ide.htm?mode=rgb&hudIntoUs=1&pane=embed" style="width:100%;height:62vh;border:0;background:#000"></iframe>`;
    const main = document.querySelector("main.sn-wrap") || document.querySelector("article") || document.body;
    if (main) main.insertBefore(box, main.firstChild);
  }
  function boot() {
    if (isPlaneChild()) return;
    const q = new URLSearchParams(location.search);
    const want = q.get("hudIntoUs") === "1" || q.get("us") === "1" || !!document.getElementById("hud-unified-front") || !!document.getElementById("pi-compose") || document.documentElement.dataset.sharedSphere === "1";
    if (want) {
      mountBar();
      seatSphereOnUs();
    }
    injectHudDoorOnUsFaces();
    window.addEventListener("gaia-rgb-planes", () => {
      mountBar();
      if (q.get("hudIntoUs") === "1" || q.get("us") === "1") seatSphereOnUs();
    });
  }
  var api = {
    v: 2,
    rna: true,
    law: LAW,
    us: US,
    seatSphereOnUs,
    mountBar,
    boot,
    stack: STACK_LAW,
    legacyGlobal: "GaiaHudIntoUs"
  };
  register("hud-into-us", api);
  window.GaiaHudIntoUs = api;
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();
