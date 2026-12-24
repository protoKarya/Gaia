/* MEITOU protein · emitted from RNA petals/self-footprint.ts · do not hand-edit */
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

  // src/petals/self-footprint.ts
  (function() {
    "use strict";
    const LAW = "SELF FootPrint \xB7 GIS of GAIA \xB7 nestgate.io \u03C0 BODY \xB7 HUD \xB7 NOT World Earth globe";
    const BODY = "https://nestgate.io";
    const WORLD_FP = "https://footprint.primals.eco/";
    const EARTH_GIS = "https://footprint.primals.eco/footprint/";
    const LAYERS = [
      { id: "skin", y: 8, color: "#5aad72", say: "membrane \xB7 armor \xB7 DISSOLVE" },
      { id: "head", y: 7, color: "#ff8c6b", say: "sensors \xB7 compound eye" },
      { id: "brain", y: 6, color: "#9b7ed4", say: "flyBrain \xB7 NPU \xB7 desk" },
      { id: "heart", y: 5, color: "#fb923c", say: "pulse \xB7 Polaris \xB7 ME" },
      { id: "guts", y: 4, color: "#ffd93d", say: "bingoCube \xB7 land \xB7 water" },
      { id: "metabolism", y: 3, color: "#f0883e", say: "PLAY \xB7 time \xB7 rooms" },
      { id: "muscle", y: 2, color: "#d45b5b", say: "detroit \xB7 clutch graph \xB7 tuebor shield" },
      { id: "ground", y: 1, color: "#fde047", say: "atlas \xB7 terra \xB7 spine" }
    ];
    const PATHS = [
      { id: "dissolve", label: "DISSOLVE", layer: "skin", x: 0.88, path: "https://hud.primals.eco/", hemi: "R", external: true },
      { id: "chipmunk", label: "chipmunk", layer: "skin", x: 0.22, path: "/chipmunk", hemi: "L" },
      { id: "ghost", label: "ghost", layer: "skin", x: 0.72, path: "/ghost", hemi: "R" },
      { id: "membrane", label: "membrane", layer: "skin", x: 0.5, path: "/senses#membrane", hemi: "3", local: true },
      { id: "senses", label: "EYE", layer: "head", x: 0.5, path: "/senses#eye", hemi: "3", local: true },
      { id: "deck", label: "deck", layer: "head", x: 0.78, path: "/static/deck.html", hemi: "R" },
      { id: "sensors", label: "sensors", layer: "head", x: 0.22, path: "/senses", hemi: "L", local: true },
      { id: "flybrain", label: "flyBrain", layer: "brain", x: 0.5, path: "/flybrain", hemi: "3", local: true },
      { id: "neurons", label: "neurons", layer: "brain", x: 0.22, path: "/neural", hemi: "L" },
      { id: "desk", label: "desk \u2191", layer: "brain", x: 0.78, path: "https://primals.eco/", hemi: "R", external: true },
      { id: "bingo", label: "bingoCube", layer: "brain", x: 0.35, path: "/bingo", hemi: "L", local: true },
      { id: "animat", label: "SNN", layer: "brain", x: 0.65, path: "/flybrain#animat", hemi: "R", local: true },
      { id: "kevin", label: "kevin", layer: "heart", x: 0.28, path: "https://kevin.primals.eco/", hemi: "L", external: true },
      { id: "polaris", label: "Polaris", layer: "heart", x: 0.55, path: "/polaris", hemi: "3" },
      { id: "eastgate", label: "eastGate", layer: "heart", x: 0.78, path: "https://hud.primals.eco/", hemi: "R", external: true },
      { id: "nest", label: "nestgate", layer: "guts", x: 0.5, path: "/", hemi: "3" },
      { id: "land", label: "primals", layer: "guts", x: 0.28, path: "https://primals.eco/", hemi: "L", external: true },
      { id: "water", label: "water", layer: "guts", x: 0.78, path: "https://water.primals.eco/", hemi: "R", external: true },
      { id: "play", label: "PLAY", layer: "metabolism", x: 0.55, path: "/play", hemi: "R" },
      { id: "rooms", label: "rooms", layer: "metabolism", x: 0.32, path: "/play", hemi: "L" },
      { id: "rss", label: "rss", layer: "metabolism", x: 0.78, path: "/rss", hemi: "R" },
      { id: "detroit", label: "detroit", layer: "muscle", x: 0.72, path: "https://detroit.primals.eco/", hemi: "R", external: true },
      { id: "clutch", label: "clutch", layer: "muscle", x: 0.62, path: "https://detroit.primals.eco/#investigation-graph", hemi: "R", external: true },
      { id: "tuebor", label: "tuebor", layer: "skin", x: 0.88, path: "https://tuebor.primals.eco/", hemi: "R", external: true },
      { id: "dock", label: "models", layer: "muscle", x: 0.35, path: "/spacedock", hemi: "L" },
      { id: "atlas", label: "atlas", layer: "ground", x: 0.55, path: "/atlas", hemi: "R" },
      { id: "terra", label: "terra", layer: "ground", x: 0.28, path: "/atlas", hemi: "L" },
      { id: "pi", label: "\u03C0 BODY", layer: "ground", x: 0.78, path: "/?from=self-fp&pi=1", hemi: "R" }
    ];
    const st = { focus: null, layer: "heart", host: null };
    const CSS = `
#self-footprint,#klein-fold-fp.sfp-host,#klein-self-fp{
  margin:0;border:1px solid #5aad7288;border-radius:0;background:rgba(4,10,8,.96);
  padding:var(--hud-pad,8px);position:relative;z-index:24;isolation:isolate;
  width:100%;height:100%;min-height:calc(var(--rail,32px)*8);box-sizing:border-box;
  display:flex;flex-direction:column;gap:var(--hud-gap,6px);overflow:auto;
}
#self-footprint.sfp-pane,#klein-fold-fp.sfp-host{
  border:0;border-left:1px solid #1e293b;background:#02060e;
}
.sfp-law{font:var(--hud-fs-chrome,10px)/1.35 ui-monospace,monospace;color:#86efac;margin:0}
.sfp-law b{color:#fde68a}
.sfp-warn{font:var(--hud-fs-atom,9px)/1.3 ui-monospace,monospace;color:#64748b;margin:0}
.sfp-warn a{color:#38bdf8}
#sfp-map{width:100%;flex:1 1 auto;min-height:220px;display:block;aspect-ratio:1/1;max-height:min(72vh,640px);
  background:radial-gradient(circle at 50% 42%,#0b1620 0%,#05080c 62%,#02040a 100%);border-radius:8px}
#sfp-map .sfp-node{cursor:pointer}
#sfp-map .sfp-node:hover circle{stroke-width:3;filter:drop-shadow(0 0 6px currentColor)}
#sfp-map .sfp-node.active circle,#sfp-map .sfp-pi.active circle{stroke:#fde68a;stroke-width:3}
#sfp-status{font:var(--hud-fs-kv,11px) ui-monospace,monospace;color:#94a3b8;text-align:center;margin:0}
#sfp-actions{display:flex;flex-wrap:wrap;gap:var(--hud-gap,6px);justify-content:center;margin:0}
body[data-self-fp="1"] #sn-footprint-live{outline:1px dashed #334155;opacity:.45}
body[data-self-fp="1"] #sn-footprint-live::before{
  content:"World Earth GIS \xB7 footprint.primals.eco (OTHER organ)";display:block;
  font:var(--hud-fs-atom,9px) ui-monospace,monospace;color:#64748b;padding:4px 8px}
html[data-hud-view="1"] #klein-fold-fp.sfp-host,#klein-fold-fp.sfp-host{
  min-height:calc((100dvh - var(--rail-t,32px) - var(--rail-b,32px)) * var(--pi-content-min,.68));
}
.sfp-flat{position:fixed!important;z-index:44;width:min(34vh,280px)!important;height:min(34vh,280px)!important;min-height:0!important;margin:0!important;padding:6px 6px 16px!important;border:1px solid #5aad72!important;border-radius:14px!important;overflow:hidden!important;box-shadow:0 12px 32px #000c}
.sfp-flat .sfp-law,.sfp-flat .sfp-warn,.sfp-flat #sfp-status,.sfp-flat #sfp-actions{display:none!important}
.sfp-flat #sfp-map{min-height:0!important;max-height:none!important;height:100%!important;aspect-ratio:auto!important}
.sfp-flat::after{content:'FLAT MAP';position:absolute;left:10px;bottom:6px;z-index:2;color:#86efac;font:700 10px/1 ui-monospace,monospace;letter-spacing:.14em;pointer-events:none}
.sfp-flat::before{content:'SHE';position:absolute;right:10px;bottom:6px;z-index:2;color:#fde68a;font:700 10px/1 ui-monospace,monospace;letter-spacing:.14em;pointer-events:none}
#vl-left-foot{container-type:inline-size;min-width:0}
#vl-left-foot .sfp-head{display:flex;flex-wrap:wrap;justify-content:space-between;gap:12px;align-items:end;margin:0 0 10px}
#vl-left-foot .sfp-head small{display:block;color:#c4a574;letter-spacing:.08em;font:11px/1.2 ui-monospace,monospace}
#vl-left-foot .sfp-head b{display:block;color:#f8fafc;font:28px/1.1 Georgia,serif}
#vl-left-foot .sfp-mode{display:flex;flex-wrap:wrap;gap:8px}
#vl-left-foot .sfp-mode button,#vl-left-foot .sfp-filters button{border:1px solid #345;background:#0b1218;color:#d7e4ea;border-radius:999px;padding:4px 10px;font:12px/1.2 ui-monospace,monospace;cursor:pointer}
#vl-left-foot .sfp-mode button.on,#vl-left-foot .sfp-filters button.on{border-color:#1f6f68;background:#1f6f68;color:#f8fafc}
#vl-left-foot .sfp-shell{display:grid;grid-template-columns:minmax(0,1fr) 240px;gap:12px}
#vl-left-foot .sfp-index{border:1px solid #203547;background:#071018;padding:10px;display:flex;flex-direction:column;gap:8px}
#vl-left-foot #sfp-find{width:100%;box-sizing:border-box;border:1px solid #345;background:#0b1218;color:#d7e4ea;border-radius:8px;padding:6px 8px}
#vl-left-foot #sfp-index-list{overflow:auto;max-height:420px;display:flex;flex-direction:column}
#vl-left-foot .sfp-row{display:grid;grid-template-columns:1fr auto;gap:2px 8px;text-align:left;border:0;border-bottom:1px solid #203547;background:transparent;color:#d7e4ea;padding:8px 2px;cursor:pointer}
#vl-left-foot .sfp-row span{grid-column:1;color:#94a3b8;font:11px/1.2 ui-monospace,monospace}
#vl-left-foot .sfp-row i{grid-row:1 / span 2;align-self:center;color:#f5c16c;font-style:normal}
#vl-left-foot .sfp-hole{margin-top:auto;border:1px solid #345;background:#0b1218;color:#f5c16c;border-radius:8px;padding:8px;cursor:pointer}
#vl-left-foot svg{display:block;max-height:min(72dvh,var(--sfp-pane,72dvh));width:100%;height:auto;aspect-ratio:1;background:#071820}
#vl-left-foot svg[viewBox='0 0 960 520']{aspect-ratio:960/520}
#vl-left-foot .sfp-node{cursor:pointer}
#vl-left-foot .sfp-hit{pointer-events:all}
#vl-left-foot .sfp-node.on circle,#vl-left-foot .sfp-node.on polygon{stroke:#fde68a;stroke-width:2}
#vl-left-foot #sfp-hover-links{pointer-events:none}
#vl-left-foot #sfp-inspect{margin-top:8px;border:1px solid #203547;background:#071018;padding:8px 10px;color:#d7e4ea;font:12px/1.4 ui-monospace,monospace}
#vl-left-foot #sfp-inspect b{display:block;color:#f8fafc}
#vl-left-foot #sfp-inspect .sfp-meta{color:#94a3b8;margin:2px 0 6px}
#vl-left-foot #sfp-inspect a,#vl-left-foot #sfp-inspect button{display:inline-block;margin:3px 8px 3px 0;border:1px solid #345;background:#0b1218;color:#7dd3fc;border-radius:8px;padding:4px 8px;font:12px ui-monospace,monospace;cursor:pointer;text-decoration:none}
#vl-left-foot #sfp-inspect .sfp-nb{display:block;width:100%;text-align:left;margin:3px 0;color:#e2e8f0}
#vl-left-foot .sfp-law,#vl-left-foot .sfp-hint,#vl-left-foot #sfp-status{color:#94a3b8;font:12px/1.4 ui-monospace,monospace}
#vl-left-foot .sfp-law a{color:#f5c16c}
#vl-left-foot .sfp-mode button,#vl-left-foot .sfp-filters button,#vl-left-foot .sfp-row,#vl-left-foot .sfp-hole{min-height:42px;flex-shrink:0}
#vl-left-foot .sfp-filters{display:flex;flex-wrap:wrap;gap:4px}
#vl-left-foot .sfp-index,#vl-left-foot .sfp-stage{min-width:0;overflow-wrap:anywhere}
#vl-left-foot .sfp-row b{grid-column:1;grid-row:1}
#vl-left-foot .sfp-row span{grid-row:2}
#vl-left-foot .sfp-index-top,#vl-left-foot #sfp-status{display:flex;flex-wrap:wrap;gap:8px 14px;align-items:center;justify-content:space-between}
#vl-left-foot .sfp-index-top{font:12px ui-monospace,monospace;letter-spacing:1px;color:#99b5bd}
#vl-left-foot #sfp-index-count{color:#f5c16c;font-style:normal}
#vl-left-foot #sfp-status{margin:14px 0;justify-content:start}
#vl-left-foot .sfp-review{background:none;border:1px solid #345;border-radius:8px;color:#f5c16c;cursor:pointer;min-height:42px;padding:4px 10px}
#vl-left-foot .sfp-leg i{display:inline-block;height:7px;width:7px;border-radius:50%;border:1px solid #83cecb;margin-right:6px}
#vl-left-foot .sfp-leg .null{border-color:#f5c16c}
#vl-left-foot .sfp-leg .seat{background:#f8fafc}
#vl-left-foot .sfp-leg .beacon{border-radius:0;border-color:#fde68a;transform:rotate(45deg)}
#vl-left-foot .sfp-row i{grid-column:2;display:grid;place-items:center;min-width:36px;min-height:36px}
#vl-left-foot #sfp-find{min-height:42px;font-size:16px}
@container (max-width:680px){
  #vl-left-foot .sfp-shell{grid-template-columns:minmax(0,1fr)}
  #vl-left-foot .sfp-mode,#vl-left-foot .sfp-filters{width:100%;gap:4px}
  #vl-left-foot .sfp-mode button,#vl-left-foot .sfp-filters button{padding:5px 6px;flex:1 1 auto;white-space:nowrap;font-size:12px}
  #vl-left-foot #sfp-index-list{max-height:240px}
}
`;
    function ensureCss() {
      if (document.getElementById("self-footprint-css")) return;
      const s = document.createElement("style");
      s.id = "self-footprint-css";
      s.textContent = CSS;
      document.head.appendChild(s);
    }
    function hrefFor(p) {
      if (p.local) return p.path;
      if (p.external || /^https?:/i.test(p.path)) return p.path;
      return BODY.replace(/\/$/, "") + p.path;
    }
    function layerY(id) {
      const L = LAYERS.find((l) => l.id === id);
      const n = L ? L.y : 4;
      return 56 + (8 - n) * (500 / 7);
    }
    function renderSvg() {
      const W = 640, H = 640;
      let g = "";
      LAYERS.forEach((L) => {
        const yy = layerY(L.id);
        g += `<line x1="36" y1="${yy}" x2="604" y2="${yy}" stroke="${L.color}" stroke-opacity="0.22" stroke-width="1"/>`;
        g += `<text x="42" y="${yy - 6}" fill="${L.color}" font-size="10" font-family="ui-monospace,monospace">${L.id}</text>`;
      });
      g += `<line x1="320" y1="36" x2="320" y2="600" stroke="#5aad72" stroke-opacity="0.4" stroke-width="2"/>`;
      g += `<ellipse cx="320" cy="260" rx="78" ry="110" fill="none" stroke="#a78bfa" stroke-opacity="0.35" stroke-width="1.5"/>`;
      g += `<ellipse cx="320" cy="420" rx="78" ry="110" fill="none" stroke="#38bdf8" stroke-opacity="0.3" stroke-width="1.5"/>`;
      g += `<g id="sfp-pi" class="sfp-node sfp-pi" data-layer="guts" data-home="GAIA@HOME">`;
      g += `<circle cx="320" cy="340" r="40" fill="#0b0f16" stroke="#fde68a" stroke-opacity="0.7" stroke-width="1.5"/>`;
      g += `<text x="320" y="336" text-anchor="middle" fill="#fde68a" font-size="11" font-family="ui-monospace,monospace">GAIA@HOME</text>`;
      g += `<text x="320" y="352" text-anchor="middle" fill="#86efac" font-size="8" font-family="ui-monospace,monospace">full \u03C0 body</text>`;
      g += `<title>GAIA@HOME \xB7 full \u03C0 body</title></g>`;
      g += `<g data-cant="left" transform="translate(108,188) rotate(90)">`;
      g += `<rect x="-72" y="-40.5" width="144" height="81" fill="none" stroke="#a78bfa" stroke-width="1.3"/>`;
      g += `<text x="0" y="3" text-anchor="middle" fill="#a78bfa" font-size="8" font-family="ui-monospace,monospace" transform="rotate(-90)">16:9</text>`;
      g += `</g>`;
      g += `<text x="108" y="276" text-anchor="middle" fill="#a78bfa" font-size="8" font-family="ui-monospace,monospace">90\xB0 \u2192 9:16</text>`;
      g += `<rect x="456" y="148" width="144" height="81" fill="none" stroke="#38bdf8" stroke-width="1.2"/>`;
      g += `<text x="528" y="194" text-anchor="middle" fill="#38bdf8" font-size="8" font-family="ui-monospace,monospace">16:9</text>`;
      g += `<text x="320" y="628" text-anchor="middle" fill="#64748b" font-size="9" font-family="ui-monospace,monospace">NOT Earth \xB7 Gaia self map</text>`;
      PATHS.forEach((p) => {
        if (p.id === "nest") return;
        const cx = 56 + p.x * 528;
        const cy = layerY(p.layer);
        const L = LAYERS.find((l) => l.id === p.layer);
        const col = L && L.color || "#5aad72";
        const on = st.focus && st.focus.id === p.id ? " active" : "";
        g += `<g class="sfp-node${on}" data-path="${p.id}" data-layer="${p.layer}" transform="translate(${cx},${cy})" style="color:${col}"><circle r="${on ? 15 : 11}" fill="#0b0f16" stroke="${col}" stroke-width="2"/><text y="3" text-anchor="middle" fill="${col}" font-size="7" font-family="ui-monospace,monospace">${p.label.slice(0, 9)}</text><title>${p.label} \xB7 ${p.layer} \xB7 ${hrefFor(p)}</title></g>`;
      });
      return `<svg id="sfp-map" viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid meet" role="img" aria-label="${LAW}">${g}</svg>`;
    }
    function pull(p) {
      st.focus = p;
      st.layer = p.layer;
      const url = hrefFor(p);
      if (p.local && /^\/(flybrain|senses|bingo)/.test(p.path)) {
        try {
          location.assign(p.path);
        } catch (_) {
        }
        return;
      }
      const frame = document.getElementById("fly-body-frame") || document.getElementById("fb-body") || document.getElementById("sfp-body-frame");
      if (frame && !p.external) {
        frame.dataset.locked = "1";
        frame.src = url.includes("?") || url.includes("#") ? url : url + "?embed=1&from=self-fp";
        window.setTimeout(() => {
          try {
            delete frame.dataset.locked;
          } catch (_) {
          }
        }, 2e3);
      } else if (window.GaiaFlyNerve && window.GaiaFlyNerve.pullUp) {
        try {
          window.GaiaFlyNerve.pullUp({
            id: p.id,
            label: p.label,
            layer: p.layer,
            hemi: p.hemi || "3",
            url: p.path,
            path: p.path,
            local: !!p.local
          });
        } catch (_) {
        }
      } else if (p.external) {
        try {
          window.open(url, "_blank", "noopener");
        } catch (_) {
        }
      }
      paintFocus();
      const status = document.getElementById("sfp-status");
      if (status) status.textContent = `SELF pin \xB7 ${p.label} \xB7 ${p.layer} \xB7 ${url}`;
      window.dispatchEvent(new CustomEvent("gaia-self-fp", { detail: { path: p, url, law: LAW } }));
      window.dispatchEvent(
        new CustomEvent("gaia-gaze", {
          detail: {
            ax: p.x * 2 - 1,
            ay: (LAYERS.find((l) => l.id === p.layer)?.y || 4) / 8 - 0.5,
            depth: 0.6,
            seed: "self-fp",
            at: p.label,
            source: "self-footprint",
            cells: [{ r: 2, c: 2, glow: "#86efac88" }]
          }
        })
      );
      try {
        sessionStorage.setItem("gaiaSelfFp", JSON.stringify({ id: p.id, layer: p.layer, ts: Date.now() }));
      } catch (_) {
      }
    }
    function paintFocus() {
      const host = st.host || document.getElementById("self-footprint") || document.getElementById("klein-fold-fp");
      if (!host) return;
      const map = host.querySelector("#sfp-map") || host.querySelector("svg");
      if (!map) return;
      const div = document.createElement("div");
      div.innerHTML = renderSvg();
      map.replaceWith(div.firstChild);
      wireMap(host);
    }
    function highlight(layer) {
      const host = st.host;
      const map = host && (host.querySelector("#sfp-map") || host.querySelector("svg")) || document.getElementById("sfp-map");
      if (!map || !layer) return;
      map.querySelectorAll("[data-layer]").forEach((g) => {
        g.classList.toggle("active", g.getAttribute("data-layer") === layer);
      });
    }
    function wireMap(host) {
      host.querySelectorAll(".sfp-node").forEach((g) => {
        g.onclick = () => {
          if (g.getAttribute("data-home") === "GAIA@HOME") {
            window.dispatchEvent(new CustomEvent("gaia-home", { detail: { home: "GAIA@HOME" } }));
            return;
          }
          const p = PATHS.find((x) => x.id === g.getAttribute("data-path"));
          if (p) pull(p);
        };
      });
      if (st.focus) highlight(st.layer);
    }
    window.addEventListener("gaia-tube", (ev) => {
      const layer = ev.detail && ev.detail.layer;
      if (!layer || ev.detail && ev.detail.source === "tube") return;
      st.layer = layer;
      highlight(layer);
      const status = document.getElementById("sfp-status");
      if (status) status.textContent = `tube \xB7 ${layer} \xB7 the man and nestgate share this stratum`;
    });
    const BANDS = {
      LAND: { lat: 62, color: "#86efac" },
      ATLAS: { lat: 44, color: "#d8b4fe" },
      HEAD: { lat: 28, color: "#c4b5fd" },
      COGEN: { lat: 14, color: "#f9a8d4" },
      NULL: { lat: 0, color: "#fde68a" },
      BODY: { lat: 8, color: "#38bdf8" },
      THESIS: { lat: -16, color: "#f59e0b" },
      CROWN: { lat: -30, color: "#fde68a" },
      SPORE: { lat: -44, color: "#34d399" },
      LAB: { lat: -62, color: "#fb923c" },
      OTHER: { lat: 78, color: "#94a3b8" },
      REPO: { lat: 86, color: "#93c5fd" },
      PAGES: { lat: -78, color: "#6ee7b7" }
    };
    function hashUnit(id) {
      let h = 2166136261;
      const s = String(id || "");
      for (let i = 0; i < s.length; i++) {
        h ^= s.charCodeAt(i);
        h = Math.imul(h, 16777619);
      }
      return (h >>> 0) / 4294967295;
    }
    function bandOf(href, kind) {
      const u = String(href || "");
      const k = String(kind || "");
      if (/footprint\.primals\.eco/i.test(u) || k === "head" && /footprint/i.test(u)) return "OTHER";
      if (/github\.io|sporeprint|hypothesis\.|cogen\.|thesis\./i.test(u) || k === "crown" || k === "paper" || k === "science") return "CROWN";
      if (/nestgate\.io/i.test(u) || k === "organ" && /play|rooms/i.test(u)) return "BODY";
      if (/^lab|experiment|lithium/i.test(k)) return "LAB";
      if (/hud\.primals\.eco/i.test(u) || k === "skin" || k === "walker" || k === "lab") return /experiment|gps|tide/i.test(u) ? "LAB" : "HEAD";
      if (/primals\.eco|primal\.eco|kevin\./i.test(u)) return "LAND";
      return "HEAD";
    }
    function addPlace(list, place) {
      if (!place || !place.id || !place.href) return;
      if (list.some((p) => p.id === place.id)) return;
      if (list.length >= 5e3) return;
      const band = BANDS[place.band] ? place.band : "HEAD";
      const u = hashUnit(place.id);
      const jitter = (hashUnit(place.id + ":j") - 0.5) * 14;
      place.band = band;
      place.lat = Math.max(-82, Math.min(82, BANDS[band].lat + jitter));
      place.lon = u * 360 - 180;
      place.color = BANDS[band].color;
      list.push(place);
    }
    function seedPlaces() {
      const list = [];
      PATHS.forEach((p) => {
        addPlace(list, {
          id: p.id,
          label: p.label,
          href: hrefFor(p),
          band: bandOf(hrefFor(p), p.layer)
        });
      });
      return list;
    }
    function projectPlace(lat, lon, cx, cy, R) {
      const g = st.globe || { rotX: 0.4, rotY: 0.6 };
      const phi = lat * Math.PI / 180;
      const lam = lon * Math.PI / 180;
      const cp = Math.cos(phi);
      const sp = Math.sin(phi);
      const cl = Math.cos(lam + g.rotY);
      const sl = Math.sin(lam + g.rotY);
      const x = cp * sl;
      const y = sp * Math.cos(g.rotX) - cp * cl * Math.sin(g.rotX);
      const z = sp * Math.sin(g.rotX) + cp * cl * Math.cos(g.rotX);
      const scale = 2.6 / (2.6 - z * 0.75);
      return { x: cx + x * R * scale, y: cy - y * R * scale, z, visible: z > -0.08 };
    }
    function limbPath(samples) {
      let d = "";
      let pen = false;
      samples.forEach((s) => {
        const p = projectPlace(s.lat, s.lon, 320, 300, 228);
        if (!p.visible) {
          pen = false;
          return;
        }
        d += (pen ? "L" : "M") + p.x.toFixed(1) + " " + p.y.toFixed(1) + " ";
        pen = true;
      });
      return d;
    }
    const OCEAN_NULL = { lat: 18.4, lon: -38.2, href: "https://github.com/ecoPrimals/wateringHole", label: "wateringHole" };
    const LEFT_FOOT = "https://hud.primals.eco/left-foot/";
    function earthHref(place) {
      if (!place || !Number.isFinite(place.lat) || !Number.isFinite(place.lon)) return WORLD_FP;
      if (place.anchor) return earthHref(place.anchor);
      const zoom = place.myth && place.kind === "country" ? 6 : 11;
      const id = encodeURIComponent(place.id || "seat");
      return EARTH_GIS + "?lat=" + Number(place.lat).toFixed(4) + "&lon=" + Number(place.lon).toFixed(4) + "&zoom=" + zoom + "&anchor=" + id;
    }
    function leftHref(place) {
      if (!place || !Number.isFinite(place.lat) || !Number.isFinite(place.lon)) return LEFT_FOOT;
      return LEFT_FOOT + "?lat=" + Number(place.lat).toFixed(4) + "&lon=" + Number(place.lon).toFixed(4) + "&id=" + encodeURIComponent(place.id || "");
    }
    function tellMirror(kind, id) {
      try {
        window.dispatchEvent(new CustomEvent("gaia-foot-" + kind, { detail: { id: id || "", organ: "left" } }));
      } catch (_) {
      }
    }
    function faceToward(lat, lon) {
      const g = st.globe;
      if (!g || !Number.isFinite(lat) || !Number.isFinite(lon)) return;
      g.rotY = -lon * Math.PI / 180;
      g.rotX = Math.max(-1.15, Math.min(1.15, lat * Math.PI / 180));
    }
    function readMirrorQuery() {
      try {
        const q = new URLSearchParams(location.search);
        return {
          lat: parseFloat(q.get("lat")),
          lon: parseFloat(q.get("lon")),
          id: q.get("id") || q.get("seat") || q.get("anchor") || ""
        };
      } catch (_) {
        return { lat: NaN, lon: NaN, id: "" };
      }
    }
    function applyMirrorQuery(host) {
      const g = st.globe;
      if (!g) return;
      const q = readMirrorQuery();
      const hit = (g.places || []).find((p) => p.id === q.id || p.href === q.id);
      if (hit) {
        g.selected = hit.id;
        faceToward(hit.lat, hit.lon);
      } else if (Number.isFinite(q.lat) && Number.isFinite(q.lon)) {
        faceToward(q.lat, q.lon);
      }
      if (host) paintGlobe(host);
    }
    function mapPoint(lat, lon) {
      return { x: 36 + (lon + 180) / 360 * 888, y: 28 + (90 - lat) / 180 * 464, visible: true };
    }
    const WATER = [
      [36.76, -37.985],
      [-103.512, -43.871],
      [-172.651, 61.748],
      [85.253, 18.243],
      [-152.34, 1.082],
      [-96.952, 13.26],
      [-32.371, -31.162],
      [136.759, 27.25],
      [-165.934, -41.839],
      [87.839, -26.053],
      [-80.268, 55.941],
      [48.281, 0.7],
      [-9.684, -67.214],
      [-131.875, 33.404],
      [171.255, 9.679],
      [-120.507, -12.442],
      [-21.641, -2.424],
      [2.164, -27.309],
      [-167.954, 32.364],
      [34.639, 26.987],
      [-139.529, -67.462],
      [-66.991, 11.71],
      [120.626, -37.106],
      [-61.415, -50.283],
      [-176.222, -15.157],
      [71.356, -50.545],
      [155.914, -47.778],
      [135.68, 54.914],
      [-29.98, 58.453],
      [-134.754, -34.916],
      [60.378, -22.703],
      [-95.709, -12.315],
      [163.04, 39.195],
      [76.169, -4.155],
      [111.433, 20.735],
      [146.62, 4.802],
      [-121.323, 11.291],
      [-80.042, 32.065],
      [-46.175, 0.365],
      [60.292, 23.149],
      [-53.334, 42.341],
      [-153.069, -20.424],
      [-11.555, -45.565],
      [37.249, -59.565],
      [167.824, -29.519],
      [96.068, 0.523],
      [-89.241, -64.142],
      [-149.374, 21.267],
      [-168.419, 12.609],
      [167.948, -67.425],
      [118.18, 39.084],
      [-79.995, -36.629]
    ];
    function seatOcean(places) {
      const doors = places.filter((p) => p.band === "NULL");
      doors.sort((a, b) => a.id < b.id ? -1 : a.id > b.id ? 1 : 0);
      let n = 0;
      for (const p of doors) {
        const xy = p.id === "null-wateringhole" ? [OCEAN_NULL.lon, OCEAN_NULL.lat] : WATER[n++];
        p.lon = xy?.[0];
        p.lat = xy?.[1];
      }
    }
    function oceanMarks(places, mode) {
      const esc = (s) => String(s || "").replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
      return places.filter((p) => p.band === "NULL").map((p) => {
        const q = markAt(p, mode);
        if (!q || !q.visible) return "";
        const door = p.id === "null-wateringhole";
        const x = q.x.toFixed(1), y = q.y.toFixed(1);
        const label = door ? `<text x="${(q.x + 14).toFixed(1)}" y="${(q.y + 4).toFixed(1)}" fill="#f5c16c" font-size="11" font-family="ui-monospace,monospace">wateringHole</text>` : "";
        return `<g class="sfp-node sfp-ocean" data-href="${esc(p.href)}" data-earth="${esc(earthHref(p))}" data-id="${esc(p.id)}"><circle class="sfp-hit" cx="${x}" cy="${y}" r="${door ? 14 : 7}" fill="transparent"/><circle cx="${x}" cy="${y}" r="${door ? 10 : 3.5}" fill="#092835" stroke="#f5c16c" stroke-width="1.4"/><circle cx="${x}" cy="${y}" r="${door ? 3 : 1.2}" fill="#f5c16c"/>${label}<title>${esc(p.label)} \xB7 ocean \xB7 ${esc(p.href)}</title></g>`;
      }).join("");
    }
    function coastPaths(wiki, mode) {
      if (!wiki || !wiki.coasts) return "";
      return wiki.coasts.map((coast) => {
        const ring = coast.ring || [];
        if (ring.length < 3) return "";
        if (mode === "map") {
          const d2 = ring.map((pt, i) => {
            const q = mapPoint(pt[1], pt[0]);
            return (i ? "L" : "M") + q.x.toFixed(1) + " " + q.y.toFixed(1);
          }).join(" ") + " Z";
          return `<path d="${d2}" fill="#1f6f68" fill-opacity="0.88" stroke="#7dcdc0" stroke-opacity="0.55" stroke-width="0.6"/>`;
        }
        const samples = ring.map((pt) => ({ lon: pt[0], lat: pt[1] }));
        const d = limbPath(samples);
        if (!d) return "";
        return `<path d="${d} Z" fill="#1f6f68" fill-opacity="0.9" stroke="#8fd4c8" stroke-opacity="0.45" stroke-width="0.7"/>`;
      }).join("");
    }
    function layoutLand(g) {
      const a = g.land;
      if (!g.myth?.pins?.length || a?.v !== 2 || !a.slots || !Array.isArray(a.tiles) || !a.tiles.length) return;
      const next = /* @__PURE__ */ new Map();
      g.display = [];
      for (const p of g.places) {
        if (p.band === "NULL") {
          if (Number.isFinite(p.lon)) g.display.push(p);
          continue;
        }
        const key = p.myth ? p.id : p.pin;
        const start = key?.startsWith("wiki-") ? 0 : 1;
        const i = p.myth ? 0 : next.get(key) ?? start;
        if (!p.myth) next.set(key, i + 1);
        const pos = a.slots[key]?.[i];
        if (pos && Number.isFinite(pos[0]) && Number.isFinite(pos[1])) {
          g.display.push({ ...p, anchor: p, lon: pos[0] / 1e4, lat: pos[1] / 1e4 });
        }
      }
    }
    function landPaths(g, mode) {
      if (!g.display) return coastPaths(g.wiki, mode);
      if (mode === "map" && g.flatLand) return g.flatLand;
      const flat = mode === "map";
      const paths = [];
      for (const ring of g.land.tiles) {
        if (ring.length < 6) continue;
        let d = "", prev;
        for (let i = -2; i < ring.length; i += 2) {
          const j = i < 0 ? ring.length - 2 : i;
          const lon = ring[j] / 100, lat = ring[j + 1] / 100;
          const q = flat ? mapPoint(lat, lon) : projectPlace(lat, lon, 320, 300, 228);
          if (i >= 0) {
            if (!flat && prev.visible !== q.visible) {
              const t = (prev.z + 0.08) / (prev.z - q.z);
              const x = prev.x + (q.x - prev.x) * t, y = prev.y + (q.y - prev.y) * t;
              d += (d ? "L" : "M") + x.toFixed(2) + " " + y.toFixed(2);
            }
            if (q.visible) d += (d ? "L" : "M") + q.x.toFixed(2) + " " + q.y.toFixed(2);
          }
          prev = q;
        }
        if (d) paths.push(d + "Z");
      }
      const svg = `<path class="sfp-land" fill="#196861" fill-rule="nonzero" pointer-events="none" d="${paths.join("")}"/>`;
      if (flat) g.flatLand = svg;
      return svg;
    }
    function continentMarks(wiki, mode) {
      return "";
    }
    function shieldMarks(places, mode) {
      const host = /(?:detroit|tuebor|publicrecord|record|gorilla|lansing|barry|clutch)\.primals\.eco|defenddetroit/i;
      const pts = places.filter((p) => host.test(String(p.href || "")) && p.band !== "NULL" && !p.myth).map((p) => mode === "map" ? mapPoint(p.lat, p.lon) : projectPlace(p.lat, p.lon, 320, 300, 228)).filter((q) => q && (mode === "map" || q.visible));
      if (pts.length < 2) return "";
      const cx = pts.reduce((s, q) => s + q.x, 0) / pts.length;
      const cy = pts.reduce((s, q) => s + q.y, 0) / pts.length;
      const r = Math.max(18, ...pts.map((q) => Math.hypot(q.x - cx, q.y - cy))) + 14;
      return `<g pointer-events="none" data-layer="peptidoglycan"><circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="${r.toFixed(1)}" fill="none" stroke="#c4a574" stroke-opacity="0.82" stroke-width="2.2" stroke-dasharray="5 3"/><text pointer-events="none" x="${(cx - r).toFixed(1)}" y="${(cy - r - 6).toFixed(1)}" fill="#fde68a" font-size="10" font-family="ui-monospace,monospace">TUEBOR shield</text></g>`;
    }
    function organMarks(places, mode) {
      const marks = [
        { test: /primals\.eco\/?$/i, say: "LAND \xB7 primals.eco" },
        { test: /nestgate\.io\/?$/i, say: "THROUGH \xB7 nestgate BODY" },
        { test: /detroit\.primals\.eco\/?$/i, say: "DETROIT \xB7 clutch graph" },
        { test: /tuebor\.primals\.eco\/?$/i, say: "TUEBOR \xB7 peptidoglycan shield" }
      ];
      return marks.map((mark) => {
        const p = places.find((row) => mark.test.test(String(row.href || "")));
        if (!p || p.band === "NULL") return "";
        const q = mode === "map" ? mapPoint(p.lat, p.lon) : projectPlace(p.lat, p.lon, 320, 300, 228);
        if (!q.visible) return "";
        return `<text pointer-events="none" x="${(q.x + 8).toFixed(1)}" y="${(q.y - 10).toFixed(1)}" fill="#d7e4ea" font-size="10" font-family="ui-monospace,monospace">${mark.say}</text>`;
      }).join("");
    }
    function normHref(url) {
      try {
        const u = new URL(url, location.protocol === "file:" ? "https://hud.primals.eco/" : location.href);
        let path = u.pathname || "/";
        if (path !== "/" && path.endsWith("/")) path = path.slice(0, -1);
        return "https://" + u.hostname.toLowerCase() + path;
      } catch (_) {
        return "";
      }
    }
    function pathLines(places, walk) {
      if (!walk) return "";
      const byKey = {};
      places.forEach((p) => {
        byKey[normHref(p.href)] = p;
      });
      const point = (key) => {
        if (key === walk.null) {
          const q = projectPlace(OCEAN_NULL.lat, OCEAN_NULL.lon, 320, 300, 228);
          return q;
        }
        const p = byKey[key];
        if (!p || p.band === "NULL") return projectPlace(OCEAN_NULL.lat, OCEAN_NULL.lon, 320, 300, 228);
        return projectPlace(p.lat, p.lon, 320, 300, 228);
      };
      const draw = (pairs, stroke, opacity, cap) => {
        let out = "";
        let n = 0;
        (pairs || []).forEach((e) => {
          if (n >= cap) return;
          const a = point(e.from);
          const b = point(e.to);
          if (!a.visible || !b.visible) return;
          out += `<line pointer-events="none" x1="${a.x.toFixed(1)}" y1="${a.y.toFixed(1)}" x2="${b.x.toFixed(1)}" y2="${b.y.toFixed(1)}" stroke="${stroke}" stroke-opacity="${opacity}" stroke-width="0.7"/>`;
          n += 1;
        });
        return out;
      };
      return draw(walk.links, "#5aad72", "0.22", 420) + draw(walk.cross_links, "#fde68a", "0.45", 280);
    }
    function walkAdj(walk, hiit, wire) {
      const adj = {};
      const add = (a, b, cross) => {
        if (!a || !b || a === b) return;
        if (!adj[a]) adj[a] = [];
        if (adj[a].some((row) => row.href === b)) return;
        adj[a].push({ href: b, cross: !!cross });
      };
      (walk && walk.links || []).forEach((e) => {
        const a = normHref(e.from);
        const b = normHref(e.to);
        add(a, b, false);
        add(b, a, false);
      });
      (walk && walk.cross_links || []).forEach((e) => {
        const a = normHref(e.from);
        const b = normHref(e.to);
        add(a, b, true);
        add(b, a, true);
      });
      (hiit && hiit.edges || []).forEach((e) => {
        const a = normHref(e.from);
        const b = normHref(e.to);
        add(a, b, e.zone === "SPRINT" || e.kind === "mesh");
        add(b, a, e.zone === "SPRINT" || e.kind === "mesh");
      });
      (wire && wire.wires || []).forEach((e) => {
        const a = normHref(e.from);
        const b = normHref(e.to);
        add(a, b, true);
        add(b, a, true);
      });
      return adj;
    }
    const HIIT_COLOR = { RECOVERY: "#67e8f9", TEMPO: "#fde047", SPRINT: "#f87171" };
    function hiitRoutes(places, hiit, mode) {
      if (!hiit) return "";
      const byKey = {};
      places.forEach((p) => {
        byKey[normHref(p.href)] = p;
      });
      const at = (p) => mode === "map" ? mapPoint(p.lat, p.lon) : projectPlace(p.lat, p.lon, 320, 300, 228);
      let out = "";
      (hiit && (hiit.draw || hiit.edges) || []).forEach((e) => {
        const a = byKey[normHref(e.from)];
        const b = byKey[normHref(e.to)];
        if (!a || !b) return;
        const pa = at(a);
        const pb = at(b);
        if (!pa || !pb) return;
        if (mode !== "map" && (!pa.visible || !pb.visible)) return;
        const stroke = HIIT_COLOR[e.zone] || "#fde047";
        const width = e.kind === "mesh" ? 1.4 : 1.1;
        out += `<line pointer-events="none" x1="${pa.x.toFixed(1)}" y1="${pa.y.toFixed(1)}" x2="${pb.x.toFixed(1)}" y2="${pb.y.toFixed(1)}" stroke="${stroke}" stroke-opacity="0.72" stroke-width="${width}"><title>${e.zone || "HIIT"} \xB7 ${e.flow || e.kind || "edge"}</title></line>`;
      });
      return out;
    }
    function wireRoutes(places, wire, mode, filter) {
      if (!wire) return "";
      const byKey = {};
      places.forEach((p) => {
        byKey[normHref(p.href)] = p;
      });
      const at = (p) => mode === "map" ? mapPoint(p.lat, p.lon) : projectPlace(p.lat, p.lon, 320, 300, 228);
      let out = "";
      (wire && wire.wires || []).forEach((e) => {
        const executed = e.kind === "executed";
        if (!executed && filter !== "loose") return;
        const a = byKey[normHref(e.from)];
        const b = byKey[normHref(e.to)];
        if (!a || !b) return;
        const pa = at(a);
        const pb = at(b);
        if (!pa || !pb) return;
        if (mode !== "map" && (!pa.visible || !pb.visible)) return;
        const dash = executed ? "" : ` stroke-dasharray="4 3"`;
        out += `<line pointer-events="none" x1="${pa.x.toFixed(1)}" y1="${pa.y.toFixed(1)}" x2="${pb.x.toFixed(1)}" y2="${pb.y.toFixed(1)}" stroke="#c4b5fd" stroke-opacity="${executed ? "0.88" : "0.78"}" stroke-width="${executed ? "1.5" : "1.2"}"${dash}><title>wire \xB7 ${e.why || (executed ? "executed" : "proposed")}</title></line>`;
      });
      return out;
    }
    function markAt(place, mode) {
      if (!place) return null;
      if (!Number.isFinite(place.lat) || !Number.isFinite(place.lon)) return null;
      return mode === "map" ? mapPoint(place.lat, place.lon) : projectPlace(place.lat, place.lon, 320, 300, 228);
    }
    function hoverMarkup(places, walk, adj, mode, hoverId) {
      if (!hoverId) return "";
      const byId = {};
      const byKey = {};
      places.forEach((p) => {
        byId[p.id] = p;
        byKey[normHref(p.href)] = p;
      });
      const originPlace = hoverId === "null-wateringhole" ? { id: "null-wateringhole", href: walk && walk.null || OCEAN_NULL.href, band: "NULL", lat: OCEAN_NULL.lat, lon: OCEAN_NULL.lon } : byId[hoverId];
      if (!originPlace) return "";
      const origin = markAt(originPlace, mode);
      if (!origin || mode !== "map" && !origin.visible) return "";
      const key = hoverId === "null-wateringhole" ? normHref(walk && walk.null || OCEAN_NULL.href) : normHref(originPlace.href);
      const neigh = (adj && adj[key] || []).slice().sort((a, b) => Number(b.cross) - Number(a.cross));
      const seen = {};
      let lines = "";
      let n = 0;
      const cap = 36;
      const drawTo = (other, cross) => {
        if (!other || seen[other.id] || n >= cap) return;
        const q = markAt(other, mode);
        if (!q || mode !== "map" && !q.visible) return;
        seen[other.id] = 1;
        lines += `<line x1="${origin.x.toFixed(1)}" y1="${origin.y.toFixed(1)}" x2="${q.x.toFixed(1)}" y2="${q.y.toFixed(1)}" stroke="${cross ? "#fde68a" : "#7dcdc0"}" stroke-opacity="0.85" stroke-width="${cross ? 1.4 : 1.1}"/>`;
        lines += `<circle cx="${q.x.toFixed(1)}" cy="${q.y.toFixed(1)}" r="3.4" fill="none" stroke="#fde68a" stroke-width="1.1"/>`;
        n += 1;
      };
      neigh.forEach((row) => drawTo(byKey[row.href], row.cross));
      if (originPlace.myth) {
        places.filter((p) => p.seat === originPlace.id).forEach((p) => drawTo(p, false));
      }
      const label = String(originPlace.label || originPlace.id || "").replace(/[<>&"]/g, "");
      const target = originPlace.anchor || originPlace;
      const earth = Number.isFinite(target.lat) && Number.isFinite(originPlace.lon) ? " \xB7 Earth " + Number(target.lat).toFixed(2) + ", " + Number(target.lon).toFixed(2) : "";
      const say = (n ? label + " \xB7 " + n + " links" : label) + earth;
      lines += `<circle cx="${origin.x.toFixed(1)}" cy="${origin.y.toFixed(1)}" r="7" fill="none" stroke="#fde68a" stroke-width="1.6"/>`;
      lines += `<text x="${(origin.x + 10).toFixed(1)}" y="${(origin.y - 10).toFixed(1)}" fill="#fde68a" font-size="11" font-family="ui-monospace,monospace">${say}</text>`;
      return lines;
    }
    function paintHover(host) {
      const g = st.globe;
      const svg = host && host.querySelector("#vl-left-map");
      if (!g || !svg) return;
      let layer = svg.querySelector("#sfp-hover-links");
      if (!layer) {
        layer = document.createElementNS("http://www.w3.org/2000/svg", "g");
        layer.setAttribute("id", "sfp-hover-links");
        layer.setAttribute("pointer-events", "none");
        svg.appendChild(layer);
      }
      layer.innerHTML = hoverMarkup(posedPlaces(g), g.walk, g.adj, g.mode === "map" ? "map" : "globe", g.hover);
      if (!g.mirrorQuiet) tellMirror("hover", g.hover);
    }
    function liveHref(place) {
      if (!place) return "";
      return place.live || place.href || "";
    }
    function openHref(href) {
      if (!href) return;
      try {
        const url = new URL(href, location.protocol === "file:" ? "https://hud.primals.eco/" : location.href);
        if (/^https?:$/.test(url.protocol) && !url.username && !url.password) location.assign(url.href);
      } catch (_) {
      }
    }
    function mapPaths(places, walk) {
      if (!walk) return "";
      const byKey = {};
      places.forEach((p) => {
        byKey[normHref(p.href)] = p;
      });
      const point = (key) => {
        if (key === walk.null) return mapPoint(OCEAN_NULL.lat, OCEAN_NULL.lon);
        const p = byKey[key];
        if (!p || p.band === "NULL") return mapPoint(OCEAN_NULL.lat, OCEAN_NULL.lon);
        return mapPoint(p.lat, p.lon);
      };
      const draw = (pairs, stroke, opacity, cap) => {
        let out = "";
        let n = 0;
        (pairs || []).forEach((e) => {
          if (n >= cap) return;
          const a = point(e.from);
          const b = point(e.to);
          out += `<line pointer-events="none" x1="${a.x.toFixed(1)}" y1="${a.y.toFixed(1)}" x2="${b.x.toFixed(1)}" y2="${b.y.toFixed(1)}" stroke="${stroke}" stroke-opacity="${opacity}" stroke-width="0.7"/>`;
          n += 1;
        });
        return out;
      };
      return draw(walk.links, "#5aad72", "0.22", 420) + draw(walk.cross_links, "#fde68a", "0.45", 280);
    }
    function topoMarks(places, topo, mode, filter) {
      if (!topo) return "";
      const byKey = {};
      places.forEach((p) => {
        byKey[normHref(p.href)] = p;
      });
      const at = (key) => {
        const p = byKey[key];
        if (!p || p.band === "NULL") return null;
        if (mode === "map") {
          const q2 = mapPoint(p.lat, p.lon);
          return { x: q2.x, y: q2.y, p, visible: true };
        }
        const q = projectPlace(p.lat, p.lon, 320, 300, 228);
        return { x: q.x, y: q.y, p, visible: q.visible, z: q.z };
      };
      const elev = topo.elevation || {};
      let relief = "";
      Object.keys(elev).forEach((key) => {
        const n = elev[key] || 0;
        if (n < 12) return;
        const q = at(key);
        if (!q || !q.visible) return;
        const r = 5 + Math.min(16, Math.log(n) * 2.2);
        relief += `<circle pointer-events="none" cx="${q.x.toFixed(1)}" cy="${q.y.toFixed(1)}" r="${r.toFixed(1)}" fill="#5aad72" fill-opacity="0.08" stroke="#5aad72" stroke-opacity="0.18" stroke-width="0.6"/>`;
      });
      let beacons = "";
      if (filter !== "beacons") return relief;
      (topo.beacons || []).forEach((b) => {
        const q = at(b.href);
        if (!q || !q.visible) return;
        const x = q.x;
        const y = q.y;
        beacons += `<g class="sfp-node" data-href="${q.p.href}" data-earth="${earthHref(q.p)}" data-id="${q.p.id}"><circle class="sfp-hit" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="8" fill="transparent"/><polygon points="${x.toFixed(1)},${(y - 3.2).toFixed(1)} ${(x + 2.4).toFixed(1)},${y.toFixed(1)} ${x.toFixed(1)},${(y + 3.2).toFixed(1)} ${(x - 2.4).toFixed(1)},${y.toFixed(1)}" fill="#fde68a" fill-opacity="0.72"/><title>beacon \xB7 ${q.p.label} \xB7 ${q.p.href}</title></g>`;
      });
      return relief + beacons;
    }
    function hitBit(href, bit) {
      const b = String(bit || "").toLowerCase();
      if (!b) return false;
      if (b.indexOf(".") >= 0) return href.indexOf(b) >= 0;
      const esc = b.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      return new RegExp("(^|[^a-z0-9])" + esc + "([^a-z0-9]|$)").test(href);
    }
    function hostOf(url) {
      try {
        return new URL(url, "https://hud.primals.eco/").hostname.toLowerCase();
      } catch (_) {
        return "";
      }
    }
    function spreadPlaces(places, spread) {
      const overHosts = {};
      (spread && spread.over_hosts || []).forEach((row) => {
        if (row && row.host) overHosts[row.host] = row;
      });
      const overPages = {};
      (spread && spread.over_pages || []).forEach((row) => {
        if (row && row.href) overPages[normHref(row.href)] = row;
      });
      places.forEach((place) => {
        if (!place || place.myth || place.band === "NULL") return;
        const hit = overPages[normHref(place.href)];
        const host = overHosts[hostOf(place.href)];
        if (hit) {
          place.over = true;
          place.degree = hit.degree;
          place.cross = hit.cross;
        }
        if (host) place.overHost = true;
      });
      const buckets = {};
      places.forEach((place) => {
        if (!place || place.myth || place.band === "NULL") return;
        if (!Number.isFinite(place.lat) || !Number.isFinite(place.lon)) return;
        const key = place.lat.toFixed(3) + "," + place.lon.toFixed(3);
        if (!buckets[key]) buckets[key] = [];
        buckets[key].push(place);
      });
      Object.keys(buckets).forEach((key) => {
        const group = buckets[key];
        if (group.length < 2) return;
        group.forEach((place, i) => {
          const ang = i / group.length * Math.PI * 2 + hashUnit(place.id + ":spread") * 0.4;
          const radius = 0.42 + Math.min(5.2, Math.sqrt(group.length) * 0.28) + (place.over ? 0.9 : 0);
          place.lat = Math.max(-82, Math.min(82, place.lat + Math.cos(ang) * radius));
          place.lon = (place.lon + Math.sin(ang) * radius + 540) % 360 - 180;
          place.spread = true;
        });
      });
      const byHost = {};
      places.forEach((place) => {
        if (!place || !place.overHost || place.myth) return;
        const host = hostOf(place.href);
        if (!host) return;
        if (!byHost[host]) byHost[host] = [];
        byHost[host].push(place);
      });
      Object.keys(byHost).forEach((host) => {
        const group = byHost[host];
        if (group.length < 8) return;
        group.forEach((place, i) => {
          const ang = hashUnit(place.id + ":host") * Math.PI * 2;
          const radius = 0.55 + i % 7 * 0.18;
          place.lat = Math.max(-82, Math.min(82, place.lat + Math.cos(ang) * radius));
          place.lon = (place.lon + Math.sin(ang) * radius + 540) % 360 - 180;
          place.spread = true;
        });
      });
    }
    function routeFoot(places, myth, wiki) {
      if (!myth || !myth.pins || !myth.pins.length) return;
      const pins = myth.pins;
      const byId = {};
      pins.forEach((pin) => {
        byId[pin.id] = pin;
      });
      const wikiSeats = (wiki && wiki.seats || []).filter((s) => s && s.kind !== "continent" && s.continent !== "Antarctica");
      const byCont = {};
      wikiSeats.forEach((seat) => {
        const cont = seat.continent || "Africa";
        if (!byCont[cont]) byCont[cont] = [];
        byCont[cont].push(seat);
      });
      const conts = Object.keys(byCont).sort();
      const cursor = {};
      conts.forEach((cont) => {
        cursor[cont] = Math.floor(hashUnit(cont + ":wiki") * byCont[cont].length);
      });
      const hold = {};
      let turn = 0;
      places.forEach((place) => {
        if (!place || place.band === "NULL" || place.myth) return;
        const href = String(place.href || "").toLowerCase();
        let pin = null;
        for (let i = 0; i < pins.length && !pin; i++) {
          const bits = pins[i].match || [];
          if (bits.some((bit) => hitBit(href, bit))) pin = pins[i];
        }
        if (pin) {
          hold[pin.id] = (hold[pin.id] || 0) + 1;
          if (hold[pin.id] <= 8) {
            const ang2 = hashUnit(place.id + ":earth") * Math.PI * 2;
            const spread2 = 0.18 + hashUnit(place.id + ":mix") * 0.7;
            place.lat = Math.max(-82, Math.min(82, pin.lat + Math.cos(ang2) * spread2));
            place.lon = (pin.lon + Math.sin(ang2) * spread2 + 540) % 360 - 180;
            place.pin = pin.id;
            place.earth = pin.href;
            place.continent = pin.continent || "";
            return;
          }
        }
        if (conts.length) {
          const cont = conts[turn % conts.length];
          turn += 1;
          const list = byCont[cont];
          const seat = list[cursor[cont] % list.length];
          cursor[cont] += 1;
          place.lat = seat.lat;
          place.lon = seat.lon;
          place.pin = seat.id;
          place.earth = seat.href;
          place.wiki = seat.wiki || seat.href;
          place.continent = cont;
          place.seatLabel = seat.label;
          return;
        }
        pin = pins[Math.floor(hashUnit(place.id + ":seat") * pins.length) % pins.length];
        const ang = hashUnit(place.id + ":earth") * Math.PI * 2;
        const spread = 0.35 + hashUnit(place.id + ":mix") * 2.4;
        place.lat = Math.max(-82, Math.min(82, pin.lat + Math.cos(ang) * spread));
        place.lon = (pin.lon + Math.sin(ang) * spread + 540) % 360 - 180;
        place.pin = pin.id;
        place.earth = pin.href;
      });
      pins.forEach((pin) => {
        addPlace(places, { id: pin.id, label: pin.label, href: pin.href, band: "OTHER" });
        const seated = places.find((p) => p.id === pin.id);
        if (!seated) return;
        seated.lat = pin.lat;
        seated.lon = pin.lon;
        seated.href = earthHref(seated);
        seated.myth = true;
        seated.color = "#f8fafc";
        seated.say = pin.say;
        seated.meta = pin.meta;
        seated.kind = pin.kind;
        seated.pop = 0;
      });
      places.forEach((place) => {
        if (!place || place.myth) return;
        place.pop = 0;
      });
      const named = places.filter((p) => p.myth);
      named.forEach((seat) => {
        seat.pop = 0;
      });
      places.forEach((place) => {
        if (!place || place.band === "NULL" || place.myth) return;
        let seat = place.pin && byId[place.pin] ? named.find((p) => p.id === place.pin) : null;
        if (!seat) {
          const countries = named.filter((pin) => pin.kind === "country");
          const pool = countries.length ? countries : named;
          let bestD = 1e9;
          pool.forEach((pin) => {
            const dlat = place.lat - pin.lat;
            const dlon = (place.lon - pin.lon + 540) % 360 - 180;
            const d = dlat * dlat + dlon * dlon;
            if (d < bestD) {
              bestD = d;
              seat = pin;
            }
          });
        }
        if (!seat) return;
        place.seat = seat.id;
        seat.pop = (seat.pop || 0) + 1;
      });
    }
    function continentOf(place, wiki) {
      if (place?.band === "NULL") return "";
      if (place && place.continent) return place.continent;
      if (!place || !wiki || !wiki.continents) return "";
      let best = "";
      let bestD = 1e9;
      (wiki.continents || []).forEach((c) => {
        if (!c || c.label === "Americas" || c.label === "Australian continent") return;
        const dlat = place.lat - c.lat;
        const dlon = (place.lon - c.lon + 540) % 360 - 180;
        const d = dlat * dlat + dlon * dlon;
        if (d < bestD) {
          bestD = d;
          best = c.label;
        }
      });
      return best;
    }
    function selectedPlace(g) {
      if (!g || !g.selected) return null;
      return (g.places || []).find((p) => p.id === g.selected || p.href === g.selected) || null;
    }
    function selectedSeat(g) {
      const hit = selectedPlace(g);
      if (!hit) return null;
      if (hit.myth) return hit;
      return (g.places || []).find((p) => p.myth && p.id === hit.seat) || null;
    }
    function posedPlaces(g) {
      const src = g.display || g.places || [];
      const places = src.map((p) => Object.assign({}, p));
      const seat = selectedSeat(g);
      if (!seat) return places;
      const origin = places.find((p) => p.id === seat.id) || seat;
      const shown = new Set(shownPages(g, places).map((p) => p.id));
      const kids = places.filter((p) => shown.has(p.id));
      kids.forEach((p, i) => {
        const ang = i * 2.399963229728653;
        const ring = Math.floor(Math.sqrt(i));
        const radius = 2.4 + ring * 1.15;
        p.lat = Math.max(-82, Math.min(82, origin.lat + Math.cos(ang) * radius));
        p.lon = (origin.lon + Math.sin(ang) * radius + 540) % 360 - 180;
      });
      return places;
    }
    function shownPages(g, places) {
      const filter = g.filter || "seats";
      if (filter === "ocean" || filter === "cities" || filter === "beacons" || filter === "unplaced") return [];
      let pages = places.filter((p) => p.band !== "NULL" && !p.myth);
      if (filter === "hiit") pages = pages.filter((p) => p.hiit);
      else if (filter === "over") pages = pages.filter((p) => p.over);
      else if (filter === "loose") pages = pages.filter((p) => p.loose);
      const seat = selectedSeat(g);
      if (seat) pages = pages.filter((p) => p.seat === seat.id);
      else if (filter === "seats" || filter === "all") return [];
      else if (pages.length > 64) return [];
      if (pages.length > 48) {
        const selected = selectedPlace(g);
        pages = pages.slice().sort((a, b) => (b.degree || 0) - (a.degree || 0) || String(a.label).localeCompare(String(b.label))).slice(0, 48);
        if (selected && !selected.myth && !pages.some((p) => p.id === selected.id)) pages.unshift(selected);
      }
      return pages;
    }
    function mythMarks(places, mode) {
      const g = st.globe || {};
      const pins = places.filter((p) => p.myth);
      return pins.map((p) => {
        const q = mode === "map" ? mapPoint(p.lat, p.lon) : projectPlace(p.lat, p.lon, 320, 300, 228);
        if (!q.visible) return "";
        const name = String(p.label || p.id).replace(/[<>&"]/g, "");
        const say = String(p.say || "").replace(/[<>&"]/g, "");
        const pop = p.pop || 0;
        const on = p.id === g.selected || p.id === g.hover ? " on" : "";
        const labeled = p.id === g.selected || p.id === g.hover || pop >= 80;
        if (p.kind === "country") {
          const tag2 = labeled && pop ? `<text x="${(q.x + 8).toFixed(1)}" y="${(q.y - 8).toFixed(1)}" fill="#f8fafc" font-size="10" font-family="ui-monospace,monospace">${name} ${pop}</text>` : "";
          return `<g class="sfp-node${on}" data-href="${p.href}" data-earth="${earthHref(p)}" data-id="${p.id}"><circle class="sfp-hit" cx="${q.x.toFixed(1)}" cy="${q.y.toFixed(1)}" r="13" fill="transparent"/><circle cx="${q.x.toFixed(1)}" cy="${q.y.toFixed(1)}" r="${p.id === g.selected ? 5.2 : 3.4}" fill="#f5c16c" fill-opacity="0.92"/>${tag2}<title>${name} \xB7 ${pop} places \xB7 country \xB7 click to spread \xB7 ${(p.anchor || p).lat.toFixed(4)}, ${(p.anchor || p).lon.toFixed(4)}</title></g>`;
        }
        const tag = name + " " + pop;
        const tw = Math.max(36, tag.length * 6.1 + 10);
        const tx = q.x + 8;
        const ty = q.y - 16;
        const pill = labeled && pop > 0 ? `<rect x="${tx.toFixed(1)}" y="${ty.toFixed(1)}" width="${tw.toFixed(1)}" height="14" rx="3" fill="#071018" fill-opacity="0.88" stroke="#345" stroke-width="0.6"/><text x="${(tx + 5).toFixed(1)}" y="${(ty + 10.5).toFixed(1)}" fill="#f8fafc" font-size="10" font-family="ui-monospace,monospace">${tag}</text>` : "";
        return `<g class="sfp-node${on}" data-href="${p.href}" data-earth="${earthHref(p)}" data-id="${p.id}"><circle class="sfp-hit" cx="${q.x.toFixed(1)}" cy="${q.y.toFixed(1)}" r="13" fill="transparent"/><circle cx="${q.x.toFixed(1)}" cy="${q.y.toFixed(1)}" r="${p.id === g.selected ? 5.4 : 4.1}" fill="#f8fafc"/>${pill}<title>${name} \xB7 ${pop} places \xB7 ${say} \xB7 click to spread \xB7 real globe \xB7 ${(p.anchor || p).lat.toFixed(4)}, ${(p.anchor || p).lon.toFixed(4)}</title></g>`;
      }).join("");
    }
    function mythRoutes(places, walk, mode, wiki) {
      const pins = places.filter((p) => p.myth);
      const seats = {};
      pins.forEach((p) => {
        seats[p.id] = p;
      });
      const contSeat = {};
      (wiki && wiki.continents || []).forEach((c) => {
        if (!c || c.label === "Americas" || c.label === "Australian continent") return;
        contSeat[c.label] = { id: c.id || c.label, lat: c.lat, lon: c.lon, myth: true };
      });
      const byKey = {};
      places.forEach((p) => {
        byKey[normHref(p.href)] = p;
      });
      const counts = {};
      (walk && walk.links || []).forEach((e) => {
        const a = byKey[e.from];
        const b = byKey[e.to];
        if (!a || !b) return;
        const ca = continentOf(a, wiki);
        const cb = continentOf(b, wiki);
        if (ca && cb && ca !== cb && contSeat[ca] && contSeat[cb]) {
          const key2 = ca < cb ? "c:" + ca + "|" + cb : "c:" + cb + "|" + ca;
          counts[key2] = (counts[key2] || 0) + 1;
          seats[ca] = contSeat[ca];
          seats[cb] = contSeat[cb];
          return;
        }
        if (!a.pin || !b.pin || a.pin === b.pin) return;
        if (!seats[a.pin]) seats[a.pin] = a;
        if (!seats[b.pin]) seats[b.pin] = b;
        const key = a.pin < b.pin ? a.pin + "|" + b.pin : b.pin + "|" + a.pin;
        counts[key] = (counts[key] || 0) + 1;
      });
      const at = (p) => mode === "map" ? mapPoint(p.lat, p.lon) : projectPlace(p.lat, p.lon, 320, 300, 228);
      const ranked = Object.keys(counts).map((k) => ({ k, n: counts[k] })).sort((a, b) => b.n - a.n).slice(0, 90);
      let out = "";
      ranked.forEach((row) => {
        const ids = row.k.replace(/^c:/, "").split("|");
        const a = seats[ids[0]] && at(seats[ids[0]]);
        const b = seats[ids[1]] && at(seats[ids[1]]);
        if (!a || !b || !a.visible || !b.visible) return;
        const w = Math.min(3.2, 0.6 + Math.log(row.n + 1) * 0.45);
        out += `<line pointer-events="none" x1="${a.x.toFixed(1)}" y1="${a.y.toFixed(1)}" x2="${b.x.toFixed(1)}" y2="${b.y.toFixed(1)}" stroke="#9ad7cf" stroke-opacity="0.28" stroke-width="${w.toFixed(2)}"><title>${row.n} walked links</title></line>`;
      });
      return out;
    }
    function paintGlobe(host) {
      const g = st.globe;
      if (!g || !host) return;
      const svg = host.querySelector("#vl-left-map");
      if (!svg) return;
      const places = posedPlaces(g);
      const pages = shownPages(g, places);
      const routes = g.routes !== false;
      const hiitOn = g.hiitOn !== false;
      const seat = selectedSeat(g);
      const picked = selectedPlace(g);
      const pageRoutes = !!(picked && !picked.myth);
      if (g.mode === "map") {
        svg.setAttribute("viewBox", "0 0 960 520");
        const dots = pages.map((p) => {
          const q = mapPoint(p.lat, p.lon);
          const on = p.id === g.selected ? " on" : "";
          return `<g class="sfp-node${on}" data-href="${liveHref(p)}" data-earth="${earthHref(p)}" data-id="${p.id}"><circle class="sfp-hit" cx="${q.x.toFixed(1)}" cy="${q.y.toFixed(1)}" r="11" fill="transparent"/><circle cx="${q.x.toFixed(1)}" cy="${q.y.toFixed(1)}" r="${p.id === g.selected ? 5.2 : p.over ? 4.1 : 3.3}" fill="${p.over ? "#67e8f9" : "#f5c16c"}" fill-opacity="0.92"/><title>${p.label} \xB7 ${p.band}${p.over ? " \xB7 overlinked " + (p.degree || "") : ""} \xB7 ${liveHref(p)}</title></g>`;
        }).join("");
        svg.innerHTML = `<rect x="0" y="0" width="960" height="520" fill="#071820"/>` + landPaths(g, "map") + dots + topoMarks(places, g.topo, "map", g.filter) + (routes ? mythRoutes(places, g.walk, "map", g.wiki) : "") + (hiitOn && pageRoutes ? hiitRoutes(pages.concat(places.filter((p) => p.myth)), g.hiit, "map") : "") + (pageRoutes ? wireRoutes(places, g.wire, "map", g.filter) : "") + mythMarks(places, "map") + shieldMarks(places, "map") + organMarks(places, "map") + oceanMarks(places, "map") + `<g id="sfp-hover-links" pointer-events="none"></g>`;
      } else {
        svg.setAttribute("viewBox", "0 0 640 640");
        let grid = "";
        [-60, -30, 0, 30, 60].forEach((lat) => {
          const row = [];
          for (let lon = -180; lon <= 180; lon += 6) row.push({ lat, lon });
          grid += `<path d="${limbPath(row)}" fill="none" stroke="#7dcdc0" stroke-opacity="0.18" stroke-width="1"/>`;
        });
        for (let lon = -180; lon < 180; lon += 30) {
          const col = [];
          for (let lat = -80; lat <= 80; lat += 6) col.push({ lat, lon });
          grid += `<path d="${limbPath(col)}" fill="none" stroke="#7dcdc0" stroke-opacity="0.12" stroke-width="1"/>`;
        }
        const drawn = pages.map((p) => ({ p, q: projectPlace(p.lat, p.lon, 320, 300, 228) })).filter((d) => d.q.visible).sort((a, b) => a.q.z - b.q.z);
        const dots = drawn.map((d) => {
          const on = d.p.id === g.selected ? " on" : "";
          return `<g class="sfp-node${on}" data-href="${liveHref(d.p)}" data-earth="${earthHref(d.p)}" data-id="${d.p.id}"><circle class="sfp-hit" cx="${d.q.x.toFixed(1)}" cy="${d.q.y.toFixed(1)}" r="11" fill="transparent"/><circle cx="${d.q.x.toFixed(1)}" cy="${d.q.y.toFixed(1)}" r="${d.p.id === g.selected ? 5.2 : d.p.over ? 4.2 : 3.4}" fill="${d.p.over ? "#67e8f9" : "#f5c16c"}" fill-opacity="0.92"/><title>${d.p.label} \xB7 ${d.p.band}${d.p.over ? " \xB7 overlinked " + (d.p.degree || "") : ""} \xB7 ${liveHref(d.p)}</title></g>`;
        }).join("");
        svg.innerHTML = `<defs><radialGradient id="gaia-limb" cx="42%" cy="38%" r="68%"><stop offset="0%" stop-color="#0d3340"/><stop offset="55%" stop-color="#08202c"/><stop offset="100%" stop-color="#041018"/></radialGradient></defs><circle cx="320" cy="300" r="248" fill="url(#gaia-limb)" stroke="#c4a574" stroke-opacity="0.55" stroke-width="1.4"/>` + grid + landPaths(g, "globe") + dots + topoMarks(places, g.topo, "globe", g.filter) + (routes ? mythRoutes(places, g.walk, "globe", g.wiki) : "") + (hiitOn && pageRoutes ? hiitRoutes(pages.concat(places.filter((p) => p.myth)), g.hiit, "globe") : "") + (pageRoutes ? wireRoutes(places, g.wire, "globe", g.filter) : "") + mythMarks(places, "globe") + shieldMarks(places, "globe") + organMarks(places, "globe") + oceanMarks(places, "globe") + `<g id="sfp-hover-links" pointer-events="none"></g>`;
      }
      const status = host.querySelector("#sfp-status");
      if (status) {
        const seatPop = seat ? seat.pop || pages.length : 0;
        const shownNote = seat && seatPop > pages.length ? pages.length + " spread of " + seatPop : pages.length + " shown";
        status.innerHTML = `<span class="sfp-leg"><i class="null"></i>Ocean \xB7 null</span><span class="sfp-leg"><i class="place"></i>Place</span><span class="sfp-leg"><i class="beacon"></i>Beacon</span><span class="sfp-leg"><i class="seat"></i>Land seat</span><span>${shownNote} \xB7 ${g.places.length.toLocaleString()} places \xB7 ${g.places.filter((p) => p.myth).length} seats</span>`;
      }
      if (status && g.ready) {
        const missing = g.places.length - places.length;
        const note = !g.display ? "Coarse view \xB7 detailed land unavailable" : missing ? missing + " index only \xB7 no verified land position" : "";
        if (note) {
          const item = document.createElement(g.display ? "button" : "span");
          item.textContent = note;
          if (g.display) {
            item.className = "sfp-review";
            item.type = "button";
            item.onclick = () => {
              g.filter = "unplaced";
              g.selected = "";
              const find = host.querySelector("#sfp-find");
              find.value = "";
              host.querySelectorAll(".sfp-filters button").forEach((b) => b.classList.remove("on"));
              paintIndex(host);
              host.querySelector(".sfp-row")?.focus();
            };
          }
          status.append(item);
        }
      }
      const hint = host.querySelector(".sfp-hint");
      if (hint) hint.textContent = g.mode === "map" ? "Click a seat to spread its pages \xB7 click a page to inspect \xB7 Open page leaves the map \xB7 Mirror opens Earth" : "Drag to turn \xB7 click a seat to spread its pages \xB7 click a page to inspect \xB7 Open page or Earth from the inspect pane";
      paintInspect(host);
      host.querySelectorAll(".sfp-mode button").forEach((btn) => {
        const mode = btn.getAttribute("data-mode");
        const act = btn.getAttribute("data-act");
        btn.classList.toggle("on", mode === g.mode || act === "routes" && routes || act === "hiit" && g.hiitOn !== false);
      });
      paintHover(host);
      if (!g.dragged) paintIndex(host);
    }
    function selectMark(host, id) {
      const g = st.globe;
      if (!g || !id) return;
      const hit = (g.places || []).find((p) => p.id === id || p.href === id);
      g.selected = hit ? hit.id : id;
      tellMirror("select", g.selected);
      if (hit) faceToward((hit.anchor || hit).lat, (hit.anchor || hit).lon);
      paintGlobe(host);
    }
    function paintInspect(host) {
      const box = host.querySelector("#sfp-inspect");
      const g = st.globe;
      if (!box || !g) return;
      const hit = selectedPlace(g);
      if (!hit) {
        box.textContent = "Click a seat to spread its pages. Click a page to inspect its walk links.";
        return;
      }
      const href = liveHref(hit);
      const earth = earthHref(hit.anchor || hit);
      const key = normHref(hit.href);
      const neigh = (g.adj && g.adj[key] || []).slice(0, 18);
      box.innerHTML = "";
      const name = document.createElement("b");
      name.textContent = hit.label || hit.id;
      box.appendChild(name);
      const meta = document.createElement("div");
      meta.className = "sfp-meta";
      meta.textContent = (hit.myth ? (hit.kind || "seat") + " \xB7 " + (hit.pop || 0) + " pages" : (hit.band || "page") + (hit.seat ? " \xB7 " + hit.seat : "")) + (hit.over ? " \xB7 overlinked " + (hit.degree || "") : "");
      box.appendChild(meta);
      if (href) {
        const open = document.createElement("a");
        open.href = href;
        open.textContent = "Open page \u2197";
        box.appendChild(open);
      }
      if (earth) {
        const stand = document.createElement("a");
        stand.href = earth;
        stand.textContent = "Open Earth \u2197";
        box.appendChild(stand);
      }
      neigh.forEach((row) => {
        const other = (g.places || []).find((p) => normHref(p.href) === row.href);
        if (!other) return;
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "sfp-nb";
        btn.textContent = (other.label || other.href) + " \xB7 " + (other.band || other.kind || "");
        btn.onclick = () => selectMark(host, other.id);
        box.appendChild(btn);
      });
    }
    function paintIndex(host) {
      const g = st.globe;
      const list = host.querySelector("#sfp-index-list");
      const count = host.querySelector("#sfp-index-count");
      if (!g || !list) return;
      const q = String((host.querySelector("#sfp-find") || {}).value || "").toLowerCase().trim();
      const filter = g.filter || "seats";
      const places = g.places || [];
      const rows = [];
      const visible = new Set((g.display || places).map((p) => p.id));
      const band = (p) => p.band + (visible.has(p.id) ? "" : " \xB7 index only");
      if (filter === "unplaced") {
        places.filter((p) => !visible.has(p.id)).forEach((p) => {
          rows.push({ id: p.id, label: p.label, kind: p.seatLabel || "Index only", href: liveHref(p) });
        });
      } else if (filter === "ocean") {
        places.filter((p) => p.band === "NULL").forEach((p) => {
          rows.push({ id: p.id, label: p.label, kind: "ocean \xB7 null", href: p.href });
        });
      } else if (filter === "cities") {
        (g.topo && g.topo.cities || []).forEach((c) => rows.push({ id: c.href, label: c.label, kind: "city \xB7 " + c.degree + " links", href: c.href }));
      } else if (filter === "beacons") {
        (g.topo && g.topo.beacons || []).forEach((b) => rows.push({ id: b.href, label: b.label || b.href, kind: "beacon", href: b.href }));
      } else if (filter === "hiit") {
        places.filter((p) => p.hiit).forEach((p) => {
          const live = p.status && p.status !== 200 ? " \xB7 " + p.status : "";
          rows.push({ id: p.id, label: p.label, kind: "HIIT \xB7 " + (p.organ || p.kind || p.band) + live, href: liveHref(p) });
        });
      } else if (filter === "over") {
        const seenOver = /* @__PURE__ */ new Set();
        places.filter((p) => p.over).sort((a, b) => (b.degree || 0) - (a.degree || 0)).forEach((p) => {
          const key2 = String(p.href || p.id || "").replace(/\/$/, "").toLowerCase();
          if (!key2 || seenOver.has(key2)) return;
          seenOver.add(key2);
          rows.push({ id: p.id, label: p.label, kind: "overlinked \xB7 degree " + (p.degree || 0) + " \xB7 cross " + (p.cross || 0), href: liveHref(p) });
        });
      } else if (filter === "loose") {
        const seenLoose = /* @__PURE__ */ new Set();
        places.filter((p) => p.loose).forEach((p) => {
          const key2 = String(p.href || p.id || "").replace(/\/$/, "").toLowerCase();
          if (!key2 || seenLoose.has(key2)) return;
          seenLoose.add(key2);
          rows.push({ id: p.id, label: p.label, kind: (p.looseKind || "loose") + " \xB7 " + (p.why || p.band), href: liveHref(p) });
        });
      } else if (filter === "all") {
        places.forEach((p) => rows.push({ id: p.id, label: p.label, kind: band(p), href: liveHref(p), pop: p.pop }));
      } else {
        places.filter((p) => p.myth).sort((a, b) => String(a.label).localeCompare(String(b.label))).forEach((p) => {
          rows.push({ id: p.id, label: p.label, kind: (p.kind || "seat") + " \xB7 " + (p.pop || 0) + " places", href: p.href, pop: p.pop });
        });
      }
      const selectedSeat2 = places.find((p) => p.myth && (p.id === g.selected || p.href === g.selected));
      if (selectedSeat2 && filter === "seats") {
        rows.length = 0;
        places.filter((p) => p.seat === selectedSeat2.id).forEach((p) => {
          rows.push({ id: p.id, label: p.label, kind: band(p) + " \xB7 " + selectedSeat2.label, href: liveHref(p) });
        });
      }
      const shown = rows.filter((r) => !q || String(r.label).toLowerCase().indexOf(q) >= 0 || String(r.kind).toLowerCase().includes(q) || String(r.href).toLowerCase().includes(q) || String(r.id).toLowerCase().includes(q));
      const key = JSON.stringify([filter, q, selectedSeat2?.id, shown.length]);
      if (g.pageKey !== key) {
        g.pageKey = key;
        g.limit = 80;
        list.scrollTop = 0;
      }
      if (count) count.textContent = String(shown.length);
      const frag = document.createDocumentFragment();
      for (const r of shown.slice(0, g.limit)) {
        const row = document.createElement("button");
        row.type = "button";
        row.className = "sfp-row" + (g.selected === r.id || g.selected === r.href ? " on" : "");
        row.dataset.id = r.id;
        row.dataset.href = r.href || "";
        for (const [tag, value] of [["b", r.label], ["span", r.kind], ["i", "\u2197"]]) {
          const el = document.createElement(tag);
          el.textContent = value || "";
          row.append(el);
        }
        frag.append(row);
      }
      if (shown.length > g.limit) {
        const more = document.createElement("button");
        more.type = "button";
        more.className = "sfp-hole sfp-more";
        more.textContent = "Show more \xB7 " + (shown.length - g.limit) + " remaining";
        more.onclick = () => {
          const old = g.limit;
          g.limit += 80;
          paintIndex(host);
          list.querySelectorAll(".sfp-row")[old]?.focus();
        };
        frag.append(more);
      }
      list.replaceChildren(frag);
      list.querySelectorAll(".sfp-row").forEach((btn) => {
        btn.onclick = (ev) => {
          const id = btn.getAttribute("data-id");
          const href = btn.getAttribute("data-href");
          if (ev.target && ev.target.tagName === "I") {
            openHref(href);
            return;
          }
          const seat = places.find((p) => p.myth && (p.id === id || p.href === id));
          if (seat) host.querySelector("#sfp-find").value = "";
          selectMark(host, id);
        };
      });
    }
    function wireGlobe(host) {
      const svg = host.querySelector("#vl-left-map");
      if (!svg || svg.dataset.wired === "1") return;
      svg.dataset.wired = "1";
      svg.style.touchAction = "none";
      svg.style.cursor = "grab";
      let drag = null;
      svg.addEventListener("pointerdown", (ev) => {
        const g = st.globe;
        if (!g || !ev.isPrimary || ev.button !== 0) return;
        g.dragged = false;
        if (g.mode === "map") return;
        drag = { pointer: ev.pointerId, x: ev.clientX, y: ev.clientY, rotX: g.rotX, rotY: g.rotY, moved: false };
      });
      svg.addEventListener("pointermove", (ev) => {
        if (!drag || drag.pointer !== ev.pointerId || !st.globe) return;
        const dx = ev.clientX - drag.x;
        const dy = ev.clientY - drag.y;
        if (!drag.moved) {
          if (Math.hypot(dx, dy) <= 10) return;
          drag.moved = true;
          if (svg.hasPointerCapture(ev.pointerId) || ev.buttons) svg.setPointerCapture(ev.pointerId);
        }
        st.globe.rotY = drag.rotY + dx * 8e-3;
        st.globe.rotX = Math.max(-1.15, Math.min(1.15, drag.rotX - dy * 6e-3));
        st.globe.dragged = drag.moved;
        if (st.globe) st.globe.hover = "";
        if (!st.globe.frame) {
          const g = st.globe;
          g.frame = requestAnimationFrame(() => {
            g.frame = 0;
            if (g === st.globe && host.isConnected) paintGlobe(host);
          });
        }
      });
      const end = (ev) => {
        if (!drag || drag.pointer !== ev.pointerId) return;
        const moved = !!(drag && drag.moved);
        drag = null;
        const g = st.globe;
        if (g && !moved) g.dragged = false;
        else if (g?.dragged) window.setTimeout(() => {
          if (!drag) g.dragged = false;
        }, 80);
      };
      svg.addEventListener("lostpointercapture", (ev) => {
        if (ev.target === svg) end(ev);
      });
      svg.addEventListener("pointerup", end);
      svg.addEventListener("pointercancel", end);
      svg.addEventListener("click", (ev) => {
        const g = st.globe;
        if (!g || g.dragged) return;
        const node = ev.target && ev.target.closest ? ev.target.closest(".sfp-node") : null;
        if (!node) return;
        ev.preventDefault();
        selectMark(host, node.getAttribute("data-id") || node.getAttribute("data-href"));
      });
      svg.addEventListener("pointerover", (ev) => {
        const g = st.globe;
        if (!g || g.dragged) return;
        const node = ev.target && ev.target.closest ? ev.target.closest(".sfp-node") : null;
        if (!node) return;
        const id = node.getAttribute("data-id");
        if (g.hover === id) return;
        g.hover = id;
        svg.style.cursor = "pointer";
        paintHover(host);
      });
      svg.addEventListener("pointerout", (ev) => {
        const g = st.globe;
        if (!g) return;
        const node = ev.target && ev.target.closest ? ev.target.closest(".sfp-node") : null;
        if (!node) return;
        const next = ev.relatedTarget && ev.relatedTarget.closest ? ev.relatedTarget.closest(".sfp-node") : null;
        if (next === node) return;
        if (g.hover === node.getAttribute("data-id")) {
          g.hover = "";
          svg.style.cursor = g.mode === "map" ? "pointer" : "grab";
          paintHover(host);
        }
      });
      host.querySelectorAll(".sfp-mode button").forEach((btn) => {
        btn.onclick = () => {
          if (!st.globe) return;
          const act = btn.getAttribute("data-act");
          if (act === "routes") st.globe.routes = st.globe.routes === false;
          else if (act === "hiit") st.globe.hiitOn = st.globe.hiitOn === false;
          else if (act === "reset") {
            st.globe.rotX = 0.42;
            st.globe.rotY = 0.65;
            st.globe.mode = "globe";
            st.globe.selected = "";
            st.globe.hover = "";
          } else if (act === "mirror") {
            const places = st.globe.places || [];
            const hit = places.find((p) => p.id === st.globe.selected || p.id === st.globe.hover || p.href === st.globe.selected);
            openHref(hit ? earthHref(hit) : WORLD_FP);
            return;
          } else st.globe.mode = btn.getAttribute("data-mode") === "map" ? "map" : "globe";
          paintGlobe(host);
        };
      });
      const find = host.querySelector("#sfp-find");
      if (find) find.oninput = () => paintIndex(host);
      host.querySelectorAll(".sfp-filters button").forEach((btn) => {
        btn.onclick = () => {
          if (!st.globe) return;
          st.globe.filter = btn.getAttribute("data-filter") || "seats";
          if (find) find.value = "";
          st.globe.selected = "";
          host.querySelectorAll(".sfp-filters button").forEach((b) => b.classList.toggle("on", b === btn));
          paintGlobe(host);
          paintIndex(host);
        };
      });
      const hole = host.querySelector(".sfp-index > .sfp-hole");
      if (hole) hole.onclick = () => {
        location.assign(OCEAN_NULL.href);
      };
    }
    async function loadMesh(host) {
      const g = st.globe;
      if (!g || g.loading) return;
      g.loading = true;
      const take = async (url, read) => {
        try {
          const r = await fetch(url, { cache: /left-foot-walk|left-foot-topo|left-foot-myth|left-foot-wiki|left-foot-ocean|left-foot-hiit|left-foot-wire|left-foot-spread/.test(url) ? "no-store" : "force-cache" });
          if (!r.ok) return;
          const data = await r.json();
          return () => read(data);
        } catch (_) {
        }
      };
      const inputs = await Promise.all([
        take("/data/gut/left-foot-ocean.json?v=sea2", (data) => {
          g.land = data;
        }),
        take("/data/gut/site-tree-inventory.json", (data) => {
          const organs = data && data.organs || {};
          Object.keys(organs).forEach((name) => {
            const faces = organs[name] && organs[name].faces || [];
            faces.forEach((face) => {
              addPlace(g.places, {
                id: face.id || face.slug,
                label: face.note || face.slug || face.id,
                href: face.url,
                band: name
              });
            });
          });
        }),
        take("/data/gut/live-labs.json", (data) => {
          (data && data.labs || []).forEach((lab) => {
            const href = lab.href ? /^https?:/i.test(lab.href) ? lab.href : "https://hud.primals.eco" + (lab.href.charAt(0) === "/" ? lab.href : "/" + lab.href) : "https://hud.primals.eco/experiments";
            addPlace(g.places, { id: lab.id || lab.slug, label: lab.title || lab.slug || lab.id, href, band: "LAB" });
          });
        }),
        take("/data/gut/left-foot-knit.json?v=crown", (data) => {
          (data && data.places || []).forEach((p) => {
            addPlace(g.places, { id: p.id, label: p.label, href: p.href, band: p.band });
          });
        }),
        take("/data/gut/left-foot-walk.json?v=walk3", (data) => {
          g.walk = data || null;
        }),
        take("/data/gut/left-foot-topo.json?v=topo", (data) => {
          g.topo = data || null;
        }),
        take("/data/gut/left-foot-myth.json?v=myth4", (data) => {
          g.myth = data || null;
        }),
        take("/data/gut/left-foot-wiki.json?v=wiki2", (data) => {
          g.wiki = data || null;
        }),
        take("/data/gut/left-foot-walk.json?v=walk3", (data) => {
          Object.keys(data && data.hops || {}).forEach((href) => {
            addPlace(g.places, {
              id: "walk-" + String(href).replace(/^https?:\/\//, "").replace(/\/$/, "").replace(/\//g, "-"),
              label: href,
              href,
              band: bandOf(href),
              kind: "walk"
            });
          });
        }),
        take("/data/gut/left-foot-spread.json?v=spread1", (data) => {
          g.spread = data || null;
        }),
        take("/data/gut/left-foot-wire.json?v=wire4", (data) => {
          g.wire = data || null;
          const mark = (row, kind, loose) => {
            if (!row || !row.href) return;
            addPlace(g.places, {
              id: row.id,
              label: row.label,
              href: row.href,
              live: row.live || "",
              band: row.band || "OTHER",
              kind,
              hiit: true,
              loose: !!loose,
              looseKind: kind,
              why: row.why,
              status: row.status
            });
            const key = String(row.href || "").replace(/\/$/, "").toLowerCase();
            g.places.forEach((place) => {
              if (place.id === row.id || String(place.href || "").replace(/\/$/, "").toLowerCase() === key) {
                if (loose) {
                  place.loose = true;
                  place.looseKind = kind;
                }
                place.why = row.why || place.why;
                place.status = row.status || place.status;
                if (row.live) place.live = row.live;
              }
            });
          };
          (data && data.loose || []).forEach((row) => mark(row, "loose", true));
          (data && data.dead || []).forEach((row) => mark(row, row.kind || "dead", true));
          (data && data.missing || []).forEach((row) => mark(row, "missing", true));
          (data && data.wired || []).forEach((row) => mark(row, "wired", false));
          Object.keys(data && data.live || {}).forEach((href) => {
            const live = data.live[href];
            const key = String(href || "").replace(/\/$/, "").toLowerCase();
            g.places.forEach((place) => {
              if (String(place.href || "").replace(/\/$/, "").toLowerCase() === key) place.live = live;
            });
          });
        }),
        take("/data/gut/left-foot-hiit.json?v=self2", (data) => {
          g.hiit = data || null;
          (data && data.places || []).forEach((p) => {
            addPlace(g.places, {
              id: p.id,
              label: p.label,
              href: p.href,
              band: p.band || "HEAD",
              kind: p.kind,
              hiit: true,
              status: p.status
            });
            const key = String(p.href || "").replace(/\/$/, "").toLowerCase();
            g.places.forEach((row) => {
              if (row.id === p.id || String(row.href || "").replace(/\/$/, "").toLowerCase() === key) {
                row.hiit = true;
                row.status = p.status || row.status;
                row.kind = p.kind || row.kind;
              }
            });
          });
          if (data && data.organ === "self") {
            g.places.forEach((row) => {
              row.hiit = true;
            });
          }
        }),
        take("/api/self-walk", (data) => {
          (data && data.nodes || []).forEach((n) => {
            addPlace(g.places, { id: "walk-" + n.id, label: n.label || n.id, href: n.href, band: bandOf(n.href, n.kind) });
          });
        })
      ]);
      if (g !== st.globe) return;
      for (const apply of inputs) {
        try {
          apply?.();
        } catch (_) {
        }
      }
      routeFoot(g.places, g.myth, g.wiki);
      spreadPlaces(g.places, g.spread);
      seatOcean(g.places);
      g.places.forEach((place) => {
        if (place && Number.isFinite(place.lat) && Number.isFinite(place.lon)) place.earth = earthHref(place);
      });
      layoutLand(g);
      g.adj = walkAdj(g.walk, g.hiit, g.wire);
      g.loading = false;
      g.ready = true;
      applyMirrorQuery(host);
      try {
        window.dispatchEvent(new CustomEvent("gaia-foot-ready", { detail: { organ: "left", places: g.places.length } }));
      } catch (_) {
      }
    }
    function fillGlobe(host) {
      ensureCss();
      if (host.dataset.gaiaGlobe === "1" && host.querySelector("#vl-left-map") && st.globe) return host;
      host.dataset.gaiaGlobe = "1";
      host.innerHTML = `<div class="sfp-head"><div><small>LEFT FOOT / INNER ROOT</small><b>Globe of Gaia</b></div><div class="sfp-mode" role="group" aria-label="Globe of Gaia"><button type="button" data-mode="globe" class="on">Globe</button><button type="button" data-mode="map">Map</button><button type="button" data-act="routes" class="on">Routes</button><button type="button" data-act="hiit" class="on">HIIT</button><button type="button" data-act="mirror">Mirror</button><button type="button" data-act="reset">Reset</button></div></div><div class="sfp-shell"><div class="sfp-stage"><svg id="vl-left-map" viewBox="0 0 640 640" preserveAspectRatio="xMidYMid meet" role="img" aria-label="Globe of Gaia \xB7 left foot \xB7 map of SELF"></svg><p class="sfp-hint">Drag to turn \xB7 click a seat to spread its pages</p><div id="sfp-inspect">Click a seat to spread its pages. Click a page to inspect its walk links.</div></div><aside class="sfp-index"><div class="sfp-index-top"><span>INDEX</span><em id="sfp-index-count">239</em></div><input id="sfp-find" type="search" placeholder="Find a place or seat"/><div class="sfp-filters"><button type="button" data-filter="all">All</button><button type="button" data-filter="seats" class="on">Seats</button><button type="button" data-filter="hiit">HIIT</button><button type="button" data-filter="over">Over</button><button type="button" data-filter="loose">Loose</button><button type="button" data-filter="ocean">Ocean</button><button type="button" data-filter="cities">Cities</button><button type="button" data-filter="beacons">Beacons</button></div><div id="sfp-index-list"></div><button type="button" class="sfp-hole">wateringHole \u2197</button></aside></div><div id="sfp-status">opening the mesh\u2026</div><details class="sfp-walk"><summary>Walk & sources</summary><p>Walked mesh links stay in the catalog. Wikipedia seats spread unmatched places across the continents. Display positions use Natural Earth 1:50m coastlines. Earth links retain their original anchors. Index-only entries have no verified land position. The ocean holds the null. wateringHole is the door in the water.</p></details><p class="sfp-law">SELF HIIT \xB7 sporePrint is the hub. Tuebor is the peptidoglycan shield around Defend Detroit and the sibling organs. Clutch is the interactive graph explorer on the Detroit site. Over lists overlinked pages. Cyan marks are overlinked. Stacked seats spread on the globe. Solid violet is an executed wire. Dashed violet is still proposed. Loose shows dead names and faces that still need a living page. Click a seat to spread its pages. Click a page to inspect. Open page leaves the globe. Hover a mark for its links. <a href="https://detroit.primals.eco/#investigation-graph">detroit graph \u2197</a> \xB7 <a href="https://tuebor.primals.eco/">tuebor shield \u2197</a> \xB7 <a href="https://sporeprint.primals.eco/">sporePrint \u2197</a> \xB7 <a href="https://footprint.primals.eco/">Right foot \xB7 Earth \u2197</a></p>`;
      st.globe = { rotX: 0.42, rotY: 0.65, mode: "globe", routes: true, hiitOn: true, filter: "seats", places: seedPlaces(), dragged: false, ready: false, loading: false };
      st.host = host;
      paintGlobe(host);
      const pane = host.closest("#vl-phi-main");
      if (pane) {
        const fit = () => host.style.setProperty(
          "--sfp-pane",
          Math.max(144, pane.clientHeight - host.querySelector(".sfp-head").offsetHeight - 64) + "px"
        );
        fit();
        const sizing = new ResizeObserver(() => {
          if (!host.isConnected || st.host !== host || !host.querySelector(".sfp-head")) sizing.disconnect();
          else fit();
        });
        sizing.observe(pane);
        sizing.observe(host.querySelector(".sfp-head"));
      }
      wireGlobe(host);
      loadMesh(host);
      return host;
    }
    function fillHost(host, opts) {
      if (host && host.id === "vl-left-foot") return fillGlobe(host);
      const compact = !!(opts && opts.compact);
      host.classList.add("sfp-host");
      host.setAttribute("data-petal", "self-footprint");
      host.setAttribute("data-law", LAW);
      host.setAttribute("data-pi-role", "content");
      host.setAttribute("data-pi-view", "1");
      host.setAttribute("data-hud-bury", "1");
      host.setAttribute("aria-label", LAW);
      host.innerHTML = `<p class="sfp-law"><b>SELF FootPrint</b> \xB7 GAIA \xB7 nestgate \u03C0 BODY \xB7 HUD GIS</p>` + (compact ? "" : `<p class="sfp-warn">NOT World Earth \u2014 globe stays at <a href="${WORLD_FP}" rel="noopener">footprint.primals.eco</a></p>`) + renderSvg() + `<div id="sfp-status">tap a node \xB7 nestgate / HUD path \xB7 not lat/lon Earth</div><div id="sfp-actions"><a class="grx-vbtn" href="${BODY}/?from=self-fp">nestgate BODY \u2197</a><a class="grx-vbtn" href="/senses#self-fp">SELF FP desk \u2197</a><a class="grx-vbtn" href="${WORLD_FP}" rel="noopener" title="OTHER organ \xB7 Earth globe">World Earth GIS \u2197</a></div>`;
      wireMap(host);
      st.host = host;
      if (wantCorner(host)) seatFlat(host);
      try {
        const raw = sessionStorage.getItem("gaiaSelfFp");
        if (raw) {
          const j = JSON.parse(raw);
          const p = PATHS.find((x) => x.id === j.id);
          if (p) {
            st.focus = p;
            st.layer = p.layer;
            paintFocus();
          }
        }
      } catch (_) {
      }
      return host;
    }
    function wantCorner(host) {
      if (!host) return false;
      if (host.id === "vl-left-foot") return false;
      if (host.id === "self-footprint" && !document.querySelector(".sn-dissolve-fold")) return false;
      return !!(document.querySelector(".sn-dissolve-fold") || document.getElementById("hud-vitruvian-live") || /^hud\./.test(location.hostname || ""));
    }
    function seatFlat(host) {
      host.classList.add("sfp-flat");
      host.setAttribute("data-map", "flat");
      if (host.parentElement !== document.body) document.body.appendChild(host);
      window.dispatchEvent(new CustomEvent("gaia-tube-flat", { detail: { id: host.id || "self-footprint" } }));
    }
    function mountInto(el, opts) {
      ensureCss();
      document.body.setAttribute("data-self-fp", "1");
      document.documentElement.dataset.selfFp = "1";
      document.documentElement.dataset.gisOrgan = "self";
      let host = el;
      if (!host) return null;
      if (host.tagName === "IFRAME") {
        const div = document.createElement("div");
        div.id = host.id || "klein-fold-fp";
        div.className = (host.className || "") + " sfp-host";
        host.replaceWith(div);
        host = div;
      }
      return fillHost(host, opts || { compact: true });
    }
    function mount(into) {
      ensureCss();
      document.body.setAttribute("data-self-fp", "1");
      document.documentElement.dataset.selfFp = "1";
      document.documentElement.dataset.gisOrgan = "self";
      let host = document.getElementById("self-footprint");
      if (!host) {
        host = document.createElement("section");
        host.id = "self-footprint";
        const slot = into || document.querySelector('.fly-eye-pane[data-eye="R"] .fly-eye-body') || document.getElementById("fly-compound") || document.getElementById("hud-one") || document.querySelector("main.sn-wrap") || document.body;
        slot.appendChild(host);
      }
      return fillHost(host, { compact: false });
    }
    function claimKlein() {
      const fp = document.getElementById("klein-fold-fp");
      if (fp) return mountInto(fp, { compact: true });
      const body = document.getElementById("klein-fold-body");
      if (!body) return null;
      let host = document.getElementById("klein-self-fp");
      if (!host) {
        host = document.createElement("div");
        host.id = "klein-self-fp";
        host.className = "sn-fold-fp sfp-host";
        const split = body.querySelector(".sn-fold-split");
        if (split) {
          const old = split.querySelector("iframe#klein-fold-fp, iframe.sn-fold-fp");
          if (old) old.replaceWith(host);
          else split.appendChild(host);
        } else body.appendChild(host);
      }
      return mountInto(host, { compact: true });
    }
    const api = {
      mount,
      mountInto,
      claimKlein,
      pull,
      PATHS,
      LAYERS,
      law: LAW,
      world: WORLD_FP,
      body: BODY,
      left: LEFT_FOOT,
      earthHref,
      leftHref,
      catalog() {
        const g = st.globe;
        return g ? { places: g.places || [], walk: g.walk || null, adj: g.adj || null, wiki: g.wiki || null, selected: g.selected || "", hover: g.hover || "" } : null;
      },
      hoverFromMirror(id) {
        const g = st.globe;
        const host = st.host;
        if (!g || !host) return;
        g.mirrorQuiet = true;
        g.hover = id || "";
        paintHover(host);
        g.mirrorQuiet = false;
      },
      faceFromMirror(id) {
        const g = st.globe;
        const host = st.host;
        if (!g) return;
        const hit = (g.places || []).find((p) => p.id === id);
        if (!hit) return;
        g.selected = hit.id;
        faceToward(hit.lat, hit.lon);
        if (host) paintGlobe(host);
      },
      v: 3,
      legacyGlobal: "GaiaSelfFootPrint"
    };
    register("self-footprint", api);
    window.GaiaSelfFootPrint = api;
    function boot() {
      if (/\/(left-foot|right-foot)\/?$/.test(location.pathname || "")) {
        const host = document.getElementById("vl-left-foot");
        if (host) fillGlobe(host);
        return;
      }
      const dissolve = !!document.querySelector(".sn-dissolve-fold, main[data-pane='dissolve']");
      const onSenses = !!(document.getElementById("hud-one") || document.getElementById("fly-compound"));
      const want = /self-?fp|self-foot|vitruvian-gis|#self/i.test(location.hash + location.search);
      if (dissolve) {
        setTimeout(() => claimKlein(), 180);
        setTimeout(() => claimKlein(), 900);
        return;
      }
      if (onSenses || want) setTimeout(() => mount(), 220);
      setTimeout(() => {
        if (!document.getElementById("self-footprint")) {
          const r = document.querySelector('.fly-eye-pane[data-eye="R"] .fly-eye-body');
          if (r) mount(r);
        }
      }, 800);
    }
    function holdGlobe() {
      window.GaiaSelfFootPrint = api;
      const host = document.getElementById("vl-left-foot");
      if (!host) return;
      if (host.querySelector("#vl-left-map") && st.globe && (st.globe.ready || st.globe.loading)) return;
      host.dataset.gaiaGlobe = "";
      fillGlobe(host);
    }
    window.addEventListener("gaia-foot-hover", (ev) => {
      const detail = ev && ev.detail;
      if (!detail || detail.organ === "left") return;
      api.hoverFromMirror(detail.id);
    });
    window.addEventListener("gaia-foot-select", (ev) => {
      const detail = ev && ev.detail;
      if (!detail || detail.organ === "left") return;
      api.faceFromMirror(detail.id);
    });
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
    else boot();
    window.setTimeout(holdGlobe, 600);
    window.setTimeout(holdGlobe, 1700);
  })();
})();
