/* MEITOU protein · emitted from RNA petals/hud-dual-ide-inject.ts · do not hand-edit */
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

  // src/types/common.ts
  var STACK_LAW = "crown:github.io>HEAD:hud+footprint+numinous>BODY:nestgate~primals";

  // src/petals/hud-dual-ide-inject.ts
  var LAW = "dual-ide INTO HUD \xB7 viz \u27C2 feel \xB7 RGB OVER";
  var MODES = ["rgb", "compose", "split", "viz", "feel"];
  function isEyeChild() {
    try {
      const w = window;
      if (w.GaiaRgbPlanes?.isPlaneChild?.()) return true;
      const q = new URLSearchParams(location.search);
      const rgb = String(q.get("rgb") || "").toUpperCase();
      if (rgb === "R" || rgb === "G" || rgb === "B") return true;
      if (q.get("pane") === "1" || q.get("suppressGuide") === "1" || q.get("farther") === "1") return true;
      if (window !== window.top) return true;
    } catch {
    }
    return false;
  }
  function ensureCss() {
    if (document.getElementById("hud-dual-ide-inject-css")) return;
    const s = document.createElement("style");
    s.id = "hud-dual-ide-inject-css";
    s.textContent = [
      "#hud-stage{position:relative;min-height:58vh}",
      "#hud-stage > #pi-compose{position:absolute;inset:0;z-index:6;isolation:isolate;display:flex;flex-direction:column;background:#03050a;border:1px solid #1e293b;border-radius:10px;overflow:hidden}",
      "#hud-stage #pi-null-sphere{position:absolute;inset:0;z-index:1;display:flex;align-items:center;justify-content:center;pointer-events:none}",
      "#hud-stage #pi-null-sphere canvas{width:min(88vmin,820px);height:min(88vmin,820px);border-radius:50%;opacity:.5}",
      "#hud-stage .pi-layer{position:absolute;inset:0;z-index:2;border:0;background:transparent}",
      "#hud-stage .pi-layer iframe{position:absolute;inset:0;width:100%;height:100%;border:0;background:#000}",
      "#hud-stage #pi-viz{z-index:3;clip-path:polygon(0 0,58% 0,42% 100%,0 100%);opacity:.92;mix-blend-mode:screen}",
      "#hud-stage #pi-feel{z-index:4;clip-path:polygon(42% 0,100% 0,100% 100%,58% 100%);opacity:.78;mix-blend-mode:lighten}",
      "#hud-stage .pi-lab{position:absolute;z-index:6;top:8px;padding:2px 8px;border-radius:999px;font:9px ui-monospace,monospace;letter-spacing:.06em;text-transform:uppercase;pointer-events:none;background:rgba(5,8,15,.75);border:1px solid #334155}",
      "#hud-stage #pi-viz .pi-lab{left:10px;color:#7dd3fc}",
      "#hud-stage #pi-feel .pi-lab{right:10px;color:#86efac}",
      "#hud-stage .pi-seam{position:absolute;z-index:5;top:0;bottom:0;left:50%;width:2px;transform:translateX(-50%);background:linear-gradient(180deg,transparent,#fde047aa,transparent);pointer-events:none;opacity:.5}",
      "#hud-stage #pi-compose.mode-split #pi-viz{clip-path:none;width:50%;right:auto;mix-blend-mode:normal;opacity:1}",
      "#hud-stage #pi-compose.mode-split #pi-feel{clip-path:none;width:50%;left:50%;mix-blend-mode:normal;opacity:1}",
      "#hud-stage #pi-compose.mode-viz #pi-feel{opacity:0;pointer-events:none}",
      "#hud-stage #pi-compose.mode-viz #pi-viz{clip-path:none;opacity:1;mix-blend-mode:normal}",
      "#hud-stage #pi-compose.mode-feel #pi-viz{opacity:0;pointer-events:none}",
      "#hud-stage #pi-compose.mode-feel #pi-feel{clip-path:none;opacity:1;mix-blend-mode:normal}",
      "#hud-stage #pi-compose.mode-rgb #pi-viz,#hud-stage #pi-compose.mode-rgb #pi-feel,#hud-stage #pi-compose.mode-rgb .pi-seam,#hud-stage #pi-compose.mode-rgb #pi-null-sphere{display:none!important}",
      "#hud-stage #pi-compose.mode-rgb #hud-rgb-planes{position:absolute;inset:0;z-index:8;margin:0;border:0;border-radius:0;display:flex;flex-direction:column}",
      'html[data-dual-ide="1"] #hud-ouroboros{display:none!important}',
      'html[data-dual-ide="1"] #hud-unified-front [data-pi-mode].on{border-color:#facc15;color:#fde68a;background:rgba(250,204,21,.1)}',
      "@media(max-width:820px){#hud-stage #pi-compose:not(.mode-rgb) #pi-viz,#hud-stage #pi-compose:not(.mode-rgb) #pi-feel{clip-path:none;mix-blend-mode:normal;opacity:1}#hud-stage #pi-compose:not(.mode-rgb) #pi-viz{height:52%;bottom:auto}#hud-stage #pi-compose:not(.mode-rgb) #pi-feel{top:48%;height:52%}}"
    ].join("");
    document.head.appendChild(s);
  }
  function eyeSrc(hash) {
    return `/senses?pane=1&suppressGuide=1&trueLocal=1&farther=1&_v=dual1#${hash || "ouroboros"}`;
  }
  function mountCompose(stage) {
    if (!stage || document.getElementById("pi-compose")) return document.getElementById("pi-compose");
    ensureCss();
    const box = document.createElement("div");
    box.id = "pi-compose";
    box.className = "mode-rgb";
    box.setAttribute("data-law", LAW);
    box.setAttribute("data-petal", "hud-dual-ide-inject");
    box.innerHTML = `
    <div id="pi-null-sphere" aria-hidden="true"></div>
    <div class="pi-seam" aria-hidden="true"></div>
    <section id="pi-viz" class="pi-layer" aria-label="visualization layer \xB7 ouroboros">
      <div class="pi-lab">LEFT \xB7 VIZ \xB7 EARTH</div>
      <iframe title="\u03C0 visualization \xB7 ouroboros" loading="lazy" allow="autoplay"></iframe>
    </section>
    <section id="pi-feel" class="pi-layer" aria-label="human feel layer">
      <div class="pi-lab">RIGHT \xB7 FEEL \xB7 MEMBRANE</div>
      <iframe title="\u03C0 feel \xB7 chipmunk" loading="lazy" allow="autoplay; microphone"></iframe>
    </section>`;
    stage.appendChild(box);
    window.setTimeout(() => {
      const viz = box.querySelector("#pi-viz iframe");
      const feel = box.querySelector("#pi-feel iframe");
      if (viz && !viz.src) viz.src = eyeSrc("ouroboros");
      if (feel && !feel.src) feel.src = "/static/chipmunk-face.htm?in=pi-ide";
    }, 120);
    document.documentElement.dataset.dualIde = "1";
    document.documentElement.dataset.piIde = "rgb";
    document.documentElement.dataset.stack = String(STACK_LAW);
    return box;
  }
  function ensurePiIdeScript(cb) {
    if (window.GaiaPiIde) {
      cb?.();
      return;
    }
    if (document.querySelector('script[src*="pi-ide-compose"]')) {
      let n = 0;
      const t = window.setInterval(() => {
        if (window.GaiaPiIde || ++n > 40) {
          window.clearInterval(t);
          cb?.();
        }
      }, 50);
      return;
    }
    const s = document.createElement("script");
    s.src = "/static/js/redox/emitted/pi-ide-compose.js?v=47";
    s.onload = () => cb?.();
    document.head.appendChild(s);
  }
  function wireFrontModes() {
    const front = document.getElementById("hud-unified-front");
    if (!front || front.querySelector("[data-pi-mode]")) return;
    const row = front.querySelector(".uf-row");
    if (!row) return;
    const wrap = document.createElement("span");
    wrap.style.cssText = "display:inline-flex;gap:4px;flex-wrap:wrap;align-items:center";
    wrap.setAttribute("aria-label", "\u03C0 IDE modes");
    MODES.forEach((m) => {
      const b = document.createElement("button");
      b.type = "button";
      b.setAttribute("data-pi-mode", m);
      b.textContent = m === "rgb" ? "RGB planes" : m;
      if (m === "rgb") b.classList.add("on", "hot");
      wrap.appendChild(b);
    });
    row.appendChild(wrap);
  }
  var injected = false;
  function inject() {
    if (injected) return document.getElementById("pi-compose");
    if (isEyeChild()) return null;
    if (location.pathname.indexOf("dual-ide") >= 0) return null;
    const stage = document.getElementById("hud-stage");
    if (!stage) return null;
    injected = true;
    ensureCss();
    const box = mountCompose(stage);
    wireFrontModes();
    ensurePiIdeScript(() => {
      try {
        window.GaiaPiIde?.setMode?.("rgb");
      } catch {
      }
      try {
        const rgb = window.GaiaRgbPlanes;
        rgb?.mountOnPiIde?.();
        rgb?.setEnabled?.(true);
      } catch {
      }
    });
    document.documentElement.dataset.dualIde = "1";
    return box;
  }
  function boot() {
    if (isEyeChild()) return;
    if (!(document.getElementById("hud-stage") || document.getElementById("hud-one"))) return;
    inject();
    window.addEventListener("gaia-unified-spot", () => wireFrontModes());
    window.addEventListener("gaia-rgb-planes", () => {
      inject();
    });
  }
  var api = {
    v: 2,
    rna: true,
    law: LAW,
    inject,
    mountCompose,
    boot,
    stack: STACK_LAW,
    legacyGlobal: "GaiaDualIdeInject"
  };
  register("hud-dual-ide-inject", api);
  window.GaiaDualIdeInject = api;
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();
