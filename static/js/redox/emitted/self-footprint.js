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
    const LAYERS = [
      { id: "skin", y: 8, color: "#5aad72", say: "membrane \xB7 armor \xB7 DISSOLVE" },
      { id: "head", y: 7, color: "#ff8c6b", say: "sensors \xB7 compound eye" },
      { id: "brain", y: 6, color: "#9b7ed4", say: "flyBrain \xB7 NPU \xB7 desk" },
      { id: "heart", y: 5, color: "#fb923c", say: "pulse \xB7 Polaris \xB7 ME" },
      { id: "guts", y: 4, color: "#ffd93d", say: "bingoCube \xB7 land \xB7 water" },
      { id: "metabolism", y: 3, color: "#f0883e", say: "PLAY \xB7 time \xB7 rooms" },
      { id: "muscle", y: 2, color: "#d45b5b", say: "detroit \xB7 models" },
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
      { id: "tuebor", label: "tuebor", layer: "muscle", x: 0.88, path: "https://tuebor.primals.eco/", hemi: "R", external: true },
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
      if (list.length >= 2600) return;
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
    function nullRing(places) {
      const nulls = places.filter((p) => p.band === "NULL");
      const hub = nulls.find((p) => p.id === "null-wateringhole") || nulls[0];
      const rest = nulls.filter((p) => p !== hub);
      const esc = (s) => String(s || "").replace(/[<>&"]/g, "");
      let ring = "";
      rest.forEach((p, i) => {
        const a = i / Math.max(rest.length, 1) * Math.PI * 2 - Math.PI / 2;
        const x = 320 + Math.cos(a) * 58;
        const y = 300 + Math.sin(a) * 58;
        ring += `<g class="sfp-node" data-href="${esc(p.href)}" data-id="${esc(p.id)}"><circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="3.4" fill="#0b0f16" stroke="#fde68a" stroke-width="1.4"/><title>${esc(p.label)} \xB7 wateringHole \xB7 ${esc(p.href)}</title></g>`;
      });
      if (!hub) return ring;
      return ring + `<g class="sfp-node" data-href="${esc(hub.href)}" data-id="${esc(hub.id)}"><circle cx="320" cy="300" r="18" fill="#0b0f16" stroke="#fde68a" stroke-width="2"/><text x="320" y="296" text-anchor="middle" fill="#fde68a" font-size="8" font-family="ui-monospace,monospace">null</text><text x="320" y="308" text-anchor="middle" fill="#fde68a" font-size="7" font-family="ui-monospace,monospace">wateringHole</text><title>${esc(hub.label)} \xB7 null center \xB7 ${esc(hub.href)}</title></g>`;
    }
    function normHref(url) {
      try {
        const u = new URL(url, location.href);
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
        if (key === walk.null) return { x: 320, y: 300, visible: true };
        const p = byKey[key];
        if (!p || p.band === "NULL") return { x: 320, y: 300, visible: true };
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
          out += `<line x1="${a.x.toFixed(1)}" y1="${a.y.toFixed(1)}" x2="${b.x.toFixed(1)}" y2="${b.y.toFixed(1)}" stroke="${stroke}" stroke-opacity="${opacity}" stroke-width="0.7"/>`;
          n += 1;
        });
        return out;
      };
      return draw(walk.links, "#5aad72", "0.22", 420) + draw(walk.cross_links, "#fde68a", "0.45", 280);
    }
    function mapPaths(places, walk) {
      if (!walk) return "";
      const byKey = {};
      places.forEach((p) => {
        byKey[normHref(p.href)] = p;
      });
      const point = (key) => {
        if (key === walk.null) return { x: 320, y: 300 };
        const p = byKey[key];
        if (!p || p.band === "NULL") return { x: 320, y: 300 };
        return { x: 40 + (p.lon + 180) / 360 * 560, y: 70 + (82 - p.lat) / 164 * 500 };
      };
      const draw = (pairs, stroke, opacity, cap) => {
        let out = "";
        let n = 0;
        (pairs || []).forEach((e) => {
          if (n >= cap) return;
          const a = point(e.from);
          const b = point(e.to);
          out += `<line x1="${a.x.toFixed(1)}" y1="${a.y.toFixed(1)}" x2="${b.x.toFixed(1)}" y2="${b.y.toFixed(1)}" stroke="${stroke}" stroke-opacity="${opacity}" stroke-width="0.7"/>`;
          n += 1;
        });
        return out;
      };
      return draw(walk.links, "#5aad72", "0.22", 420) + draw(walk.cross_links, "#fde68a", "0.45", 280);
    }
    function topoMarks(places, topo, mode) {
      if (!topo) return "";
      const byKey = {};
      places.forEach((p) => {
        byKey[normHref(p.href)] = p;
      });
      const at = (key) => {
        const p = byKey[key];
        if (!p || p.band === "NULL") return null;
        if (mode === "map") {
          return { x: 40 + (p.lon + 180) / 360 * 560, y: 70 + (82 - p.lat) / 164 * 500, p, visible: true };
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
        relief += `<circle cx="${q.x.toFixed(1)}" cy="${q.y.toFixed(1)}" r="${r.toFixed(1)}" fill="#5aad72" fill-opacity="0.08" stroke="#5aad72" stroke-opacity="0.18" stroke-width="0.6"/>`;
      });
      let beacons = "";
      (topo.beacons || []).forEach((b) => {
        const q = at(b.href);
        if (!q || !q.visible) return;
        const x = q.x;
        const y = q.y;
        beacons += `<g class="sfp-node" data-href="${q.p.href}" data-id="${q.p.id}"><polygon points="${x.toFixed(1)},${(y - 5).toFixed(1)} ${(x + 4).toFixed(1)},${y.toFixed(1)} ${x.toFixed(1)},${(y + 5).toFixed(1)} ${(x - 4).toFixed(1)},${y.toFixed(1)}" fill="#fde68a" fill-opacity="0.9"/><title>beacon \xB7 ${q.p.label} \xB7 ${q.p.href}</title></g>`;
      });
      let cities = "";
      (topo.cities || []).forEach((c) => {
        const q = at(c.href);
        if (!q || !q.visible) return;
        const name = String(c.label || q.p.label || "").replace(/[<>&"]/g, "").slice(0, 18);
        const r = 7 + Math.min(8, Math.log(c.degree || 24));
        cities += `<g class="sfp-node" data-href="${q.p.href}" data-id="${q.p.id}"><circle cx="${q.x.toFixed(1)}" cy="${q.y.toFixed(1)}" r="${r.toFixed(1)}" fill="#0b0f16" stroke="#f8fafc" stroke-width="2"/><circle cx="${q.x.toFixed(1)}" cy="${q.y.toFixed(1)}" r="${(r + 3).toFixed(1)}" fill="none" stroke="#fde68a" stroke-width="1"/><text x="${(q.x + r + 4).toFixed(1)}" y="${(q.y - 4).toFixed(1)}" fill="#f8fafc" font-size="9" font-family="ui-monospace,monospace">${name}</text><title>city \xB7 ${c.degree} links \xB7 ${q.p.label} \xB7 ${q.p.href}</title></g>`;
      });
      return relief + beacons + cities;
    }
    function routeFoot(places, myth) {
      if (!myth || !myth.pins || !myth.pins.length) return;
      const pins = myth.pins;
      const byId = {};
      pins.forEach((pin) => {
        byId[pin.id] = pin;
      });
      places.forEach((place) => {
        if (!place || place.band === "NULL" || place.myth) return;
        const href = String(place.href || "").toLowerCase();
        let pin = null;
        for (let i = 0; i < pins.length && !pin; i++) {
          const bits = pins[i].match || [];
          if (bits.some((bit) => href.indexOf(String(bit).toLowerCase()) >= 0)) pin = pins[i];
        }
        if (!pin) pin = pins[Math.floor(hashUnit(place.id + ":seat") * pins.length) % pins.length];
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
        seated.myth = true;
        seated.color = "#f8fafc";
        seated.say = pin.say;
        seated.meta = pin.meta;
        seated.kind = pin.kind;
        seated.pop = 0;
      });
      places.forEach((place) => {
        if (!place || !place.pin || !byId[place.pin]) return;
        const seat = places.find((p) => p.id === place.pin);
        if (seat) seat.pop = (seat.pop || 0) + 1;
      });
    }
    function mythMarks(places, mode) {
      const pins = places.filter((p) => p.myth);
      return pins.map((p) => {
        const q = mode === "map" ? { x: 40 + (p.lon + 180) / 360 * 560, y: 70 + (82 - p.lat) / 164 * 500, visible: true } : projectPlace(p.lat, p.lon, 320, 300, 228);
        if (!q.visible) return "";
        const name = String(p.label || p.id).replace(/[<>&"]/g, "");
        const say = String(p.say || "").replace(/[<>&"]/g, "");
        const pop = p.pop || 0;
        if (p.kind === "country") {
          return `<g class="sfp-node" data-href="${p.href}" data-id="${p.id}"><circle cx="${q.x.toFixed(1)}" cy="${q.y.toFixed(1)}" r="3.2" fill="#0b0f16" stroke="#f8fafc" stroke-width="1.1"/><title>${name} \xB7 ${pop} places \xB7 country \xB7 real globe \xB7 ${p.lat.toFixed(4)}, ${p.lon.toFixed(4)}</title></g>`;
        }
        return `<g class="sfp-node" data-href="${p.href}" data-id="${p.id}"><line x1="${q.x.toFixed(1)}" y1="${q.y.toFixed(1)}" x2="${q.x.toFixed(1)}" y2="${(q.y - 16).toFixed(1)}" stroke="#f8fafc" stroke-width="1.4"/><circle cx="${q.x.toFixed(1)}" cy="${(q.y - 18).toFixed(1)}" r="5.5" fill="#0b0f16" stroke="#f8fafc" stroke-width="1.8"/><text x="${(q.x + 8).toFixed(1)}" y="${(q.y - 20).toFixed(1)}" fill="#f8fafc" font-size="10" font-family="ui-monospace,monospace">${name} ${pop}</text><title>${name} \xB7 ${pop} places \xB7 ${say} \xB7 real globe \xB7 ${p.lat.toFixed(4)}, ${p.lon.toFixed(4)}</title></g>`;
      }).join("");
    }
    function mythRoutes(places, walk, mode) {
      const pins = places.filter((p) => p.myth);
      const seats = {};
      pins.forEach((p) => {
        seats[p.id] = p;
      });
      const byKey = {};
      places.forEach((p) => {
        byKey[normHref(p.href)] = p;
      });
      const counts = {};
      (walk && walk.links || []).forEach((e) => {
        const a = byKey[e.from];
        const b = byKey[e.to];
        if (!a || !b || !a.pin || !b.pin || a.pin === b.pin) return;
        const key = a.pin < b.pin ? a.pin + "|" + b.pin : b.pin + "|" + a.pin;
        counts[key] = (counts[key] || 0) + 1;
      });
      const at = (p) => mode === "map" ? { x: 40 + (p.lon + 180) / 360 * 560, y: 70 + (82 - p.lat) / 164 * 500, visible: true } : projectPlace(p.lat, p.lon, 320, 300, 228);
      const ranked = Object.keys(counts).map((k) => ({ k, n: counts[k] })).sort((a, b) => b.n - a.n).slice(0, 90);
      let out = "";
      ranked.forEach((row) => {
        const ids = row.k.split("|");
        const a = seats[ids[0]] && at(seats[ids[0]]);
        const b = seats[ids[1]] && at(seats[ids[1]]);
        if (!a || !b || !a.visible || !b.visible) return;
        const w = Math.min(3.2, 0.6 + Math.log(row.n + 1) * 0.45);
        out += `<line x1="${a.x.toFixed(1)}" y1="${a.y.toFixed(1)}" x2="${b.x.toFixed(1)}" y2="${b.y.toFixed(1)}" stroke="#f8fafc" stroke-opacity="0.42" stroke-width="${w.toFixed(2)}"><title>${row.n} walked links</title></line>`;
      });
      return out;
    }
    function paintGlobe(host) {
      const g = st.globe;
      if (!g || !host) return;
      const svg = host.querySelector("#vl-left-map");
      if (!svg) return;
      const places = g.places || [];
      if (g.mode === "map") {
        const dots = places.filter((p) => p.band !== "NULL").map((p) => {
          const x = 40 + (p.lon + 180) / 360 * 560;
          const y = 70 + (82 - p.lat) / 164 * 500;
          return `<g class="sfp-node" data-href="${p.href}" data-id="${p.id}"><circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="4.5" fill="#0b0f16" stroke="${p.color}" stroke-width="1.6"/><title>${p.label} \xB7 ${p.band} \xB7 ${p.href}</title></g>`;
        }).join("") + nullRing(places);
        svg.innerHTML = `<rect x="28" y="58" width="584" height="524" rx="18" fill="#071018" stroke="#5aad7255"/><text x="320" y="48" text-anchor="middle" fill="#fde68a" font-size="13" font-family="ui-monospace,monospace">MAP OF SELF \xB7 REAL GLOBE</text><text x="40" y="78" fill="#f8fafc" font-size="10" font-family="ui-monospace,monospace">universities \xB7 cities \xB7 myth</text>` + mapPaths(places, g.walk) + dots + topoMarks(places, g.topo, "map") + mythRoutes(places, g.walk, "map") + mythMarks(places, "map");
      } else {
        let grid = "";
        [-60, -30, 0, 30, 60].forEach((lat) => {
          const row = [];
          for (let lon = -180; lon <= 180; lon += 6) row.push({ lat, lon });
          grid += `<path d="${limbPath(row)}" fill="none" stroke="#5aad72" stroke-opacity="0.28" stroke-width="1"/>`;
        });
        for (let lon = -180; lon < 180; lon += 30) {
          const col = [];
          for (let lat = -80; lat <= 80; lat += 6) col.push({ lat, lon });
          grid += `<path d="${limbPath(col)}" fill="none" stroke="#38bdf8" stroke-opacity="0.18" stroke-width="1"/>`;
        }
        const drawn = places.filter((p) => p.band !== "NULL").map((p) => ({ p, q: projectPlace(p.lat, p.lon, 320, 300, 228) })).filter((d) => d.q.visible).sort((a, b) => a.q.z - b.q.z);
        const dots = drawn.map((d, i) => {
          const show = d.q.z > 0.45 && i % 7 === 0;
          const name = String(d.p.label || d.p.id).replace(/[<>&"]/g, "").slice(0, 16);
          return `<g class="sfp-node" data-href="${d.p.href}" data-id="${d.p.id}"><circle cx="${d.q.x.toFixed(1)}" cy="${d.q.y.toFixed(1)}" r="${d.q.z > 0.2 ? 4.2 : 2.4}" fill="#0b0f16" stroke="${d.p.color}" stroke-width="1.5"/>${show ? `<text x="${(d.q.x + 6).toFixed(1)}" y="${(d.q.y - 6).toFixed(1)}" fill="${d.p.color}" font-size="8" font-family="ui-monospace,monospace">${name}</text>` : ""}<title>${d.p.label} \xB7 ${d.p.band} \xB7 ${d.p.href}</title></g>`;
        }).join("");
        svg.innerHTML = `<defs><radialGradient id="gaia-limb" cx="42%" cy="38%" r="68%"><stop offset="0%" stop-color="#1a3a4a"/><stop offset="55%" stop-color="#0c1822"/><stop offset="100%" stop-color="#05080c"/></radialGradient></defs><circle cx="320" cy="300" r="248" fill="url(#gaia-limb)" stroke="#fde68a" stroke-opacity="0.45" stroke-width="1.4"/>` + grid + pathLines(places, g.walk) + dots + topoMarks(places, g.topo, "globe") + mythRoutes(places, g.walk, "globe") + mythMarks(places, "globe") + nullRing(places);
      }
      const status = host.querySelector("#sfp-status");
      if (status) {
        const counts = {};
        places.forEach((p) => {
          counts[p.band] = (counts[p.band] || 0) + 1;
        });
        const bits = Object.keys(counts).map((k) => `${k} ${counts[k]}`).join(" \xB7 ");
        const walk = g.walk;
        const path = walk ? ` \xB7 walked ${walk.edges} links \xB7 ${walk.cross} cross-links \xB7 hop ${walk.hop_max} \xB7 diameter ${walk.diameter} \xB7 ${walk.within_3 ? "within 3 degrees" : "past 3 degrees"}` : "";
        const topo = g.topo ? ` \xB7 ${g.topo.city_count} cities \xB7 ${g.topo.beacon_count} beacons` : "";
        const myth = g.myth ? ` \xB7 ${(g.myth.pins || []).length} seats \xB7 entire world \xB7 walked routes between seats \xB7 reality and meta reality` : "";
        status.textContent = `${places.length} places \xB7 ${g.mode === "map" ? "map" : "globe"} \xB7 null center wateringHole \xB7 ${bits || "SELF"}${path}${topo}${myth} \xB7 drag to turn \xB7 the Earth globe stays the right foot`;
      }
      host.querySelectorAll(".sfp-mode button").forEach((btn) => {
        btn.classList.toggle("on", btn.getAttribute("data-mode") === g.mode);
      });
      host.querySelectorAll("#vl-left-map .sfp-node").forEach((node) => {
        node.onclick = (ev) => {
          if (g.dragged) return;
          const href = node.getAttribute("data-href");
          if (!href) return;
          ev.preventDefault();
          try {
            location.assign(href);
          } catch (_) {
          }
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
        if (!g || g.mode === "map") return;
        drag = { x: ev.clientX, y: ev.clientY, rotX: g.rotX, rotY: g.rotY, moved: false };
        svg.setPointerCapture(ev.pointerId);
      });
      svg.addEventListener("pointermove", (ev) => {
        if (!drag || !st.globe) return;
        const dx = ev.clientX - drag.x;
        const dy = ev.clientY - drag.y;
        if (Math.hypot(dx, dy) > 4) drag.moved = true;
        st.globe.rotY = drag.rotY + dx * 8e-3;
        st.globe.rotX = Math.max(-1.15, Math.min(1.15, drag.rotX - dy * 6e-3));
        st.globe.dragged = drag.moved;
        paintGlobe(host);
      });
      const end = () => {
        drag = null;
        window.setTimeout(() => {
          if (st.globe) st.globe.dragged = false;
        }, 40);
      };
      svg.addEventListener("pointerup", end);
      svg.addEventListener("pointercancel", end);
      host.querySelectorAll(".sfp-mode button").forEach((btn) => {
        btn.onclick = () => {
          if (!st.globe) return;
          st.globe.mode = btn.getAttribute("data-mode") === "map" ? "map" : "globe";
          paintGlobe(host);
        };
      });
    }
    async function loadMesh(host) {
      const g = st.globe;
      if (!g || g.loading) return;
      g.loading = true;
      const take = async (url, read) => {
        try {
          const r = await fetch(url, { cache: /left-foot-walk|left-foot-topo|left-foot-myth/.test(url) ? "no-store" : "force-cache" });
          if (!r.ok) return;
          read(await r.json());
        } catch (_) {
        }
      };
      await Promise.all([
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
        take("/data/gut/left-foot-walk.json?v=walk", (data) => {
          g.walk = data || null;
        }),
        take("/data/gut/left-foot-topo.json?v=topo", (data) => {
          g.topo = data || null;
        }),
        take("/data/gut/left-foot-myth.json?v=myth3", (data) => {
          g.myth = data || null;
        }),
        take("/api/self-walk", (data) => {
          (data && data.nodes || []).forEach((n) => {
            addPlace(g.places, { id: "walk-" + n.id, label: n.label || n.id, href: n.href, band: bandOf(n.href, n.kind) });
          });
        })
      ]);
      routeFoot(g.places, g.myth);
      g.loading = false;
      g.ready = true;
      paintGlobe(host);
    }
    function fillGlobe(host) {
      if (host.dataset.gaiaGlobe === "1" && host.querySelector("#vl-left-map") && st.globe) return host;
      host.dataset.gaiaGlobe = "1";
      host.innerHTML = `<p class="sfp-law"><b>GLOBE OF GAIA</b> \xB7 left foot \xB7 inner root. wateringHole is the null center. The entire world seats the left foot. Walked links route between those seats. The Earth globe is the right foot.</p><div class="sfp-mode" role="group" aria-label="Globe of Gaia"><button type="button" data-mode="globe" class="on">globe</button><button type="button" data-mode="map">map</button></div><svg id="vl-left-map" viewBox="0 0 640 640" preserveAspectRatio="xMidYMid meet" role="img" aria-label="Globe of Gaia \xB7 left foot \xB7 map of SELF"></svg><div id="sfp-status">opening the mesh\u2026</div>`;
      st.globe = { rotX: 0.42, rotY: 0.65, mode: "globe", places: seedPlaces(), dragged: false, ready: false, loading: false };
      st.host = host;
      paintGlobe(host);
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
      v: 2,
      legacyGlobal: "GaiaSelfFootPrint"
    };
    register("self-footprint", api);
    window.GaiaSelfFootPrint = api;
    function boot() {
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
      const status = host.querySelector("#sfp-status");
      if (status && /SPORE|ATLAS|coGen|thesis/.test(status.textContent || "") && host.querySelector("#vl-left-map")) return;
      host.dataset.gaiaGlobe = "";
      fillGlobe(host);
    }
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
    else boot();
    window.setTimeout(holdGlobe, 600);
    window.setTimeout(holdGlobe, 1700);
  })();
})();
