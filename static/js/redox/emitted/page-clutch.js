/* MEITOU protein · emitted from RNA petals/page-clutch.ts · do not hand-edit */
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

  // src/petals/page-clutch.ts
  var V = 1;
  var boot = () => {
  };
  (function() {
    if (window.GaiaPageClutch && window.GaiaPageClutch.v >= V) return;
    const BAND = {
      SPORE: "#34d399",
      CROWN: "#a78bfa",
      COGEN: "#22d3ee",
      THESIS: "#f472b6",
      LAB: "#fbbf24",
      LAND: "#fb7185",
      HEAD: "#60a5fa",
      BODY: "#38bdf8",
      PAGES: "#94a3b8",
      REPO: "#c4b5fd",
      ATLAS: "#67e8f9",
      OTHER: "#cbd5e1"
    };
    function hostName() {
      return (location.hostname || "").toLowerCase();
    }
    function investigationHost() {
      const h = hostName();
      return h.startsWith("detroit.") || h.startsWith("publicrecord.") || h.startsWith("record.") || h.startsWith("clutch.") || h.startsWith("tuebor.");
    }
    function pageHost() {
      if (investigationHost()) return false;
      const h = hostName();
      if (h === "protokarya.github.io") return /sporeprint/i.test(location.pathname);
      if (h.endsWith(".primals.eco") || h === "primals.eco" || h === "primal.eco" || h === "nestgate.io" || h.endsWith(".nestgate.io")) return true;
      if (h === "127.0.0.1" || h === "localhost") return true;
      if (h.endsWith(".github.io")) return true;
      return !!document.getElementById("spore-graph") || !!document.getElementById("sn-clutch-graph");
    }
    function want() {
      return pageHost() || !!document.getElementById("spore-graph");
    }
    function norm(url) {
      try {
        const u = new URL(url, location.href);
        let path = u.pathname || "/";
        if (path !== "/" && path.endsWith("/")) path = path.slice(0, -1);
        return (u.protocol + "//" + u.host.toLowerCase() + path).replace(/\/$/, path === "/" ? "/" : "");
      } catch {
        return String(url || "");
      }
    }
    function hereHrefs() {
      const raw = norm(location.href.split("#")[0].split("?")[0]);
      const out = [raw];
      try {
        const u = new URL(raw);
        if (u.hostname === "protokarya.github.io" && u.pathname.toLowerCase().startsWith("/sporeprint")) {
          const rest = u.pathname.replace(/^\/sporePrint/i, "") || "/";
          out.push(norm("https://sporeprint.primals.eco" + rest));
        }
        if (u.hostname === "sporeprint.primals.eco") {
          out.push(norm("https://protokarya.github.io/sporePrint" + (u.pathname === "/" ? "/" : u.pathname)));
        }
      } catch {
      }
      return out;
    }
    function rewritePane() {
      const pane = document.getElementById("sn-clutch-pane");
      if (!pane) return;
      const title = pane.querySelector("b");
      if (title) title.textContent = "CLUTCH \xB7 page graph";
      pane.setAttribute("data-food", "graph");
      pane.setAttribute("data-explorer", "page-clutch");
      const note = pane.querySelector("p");
      if (note) note.textContent = "sporePrint hub \xB7 rest of pages \xB7 separate from detroit investigation \xB7 proximity \u2260 wrongdoing";
    }
    function stage() {
      let el = document.getElementById("spore-graph");
      if (el) {
        el.style.scrollMarginTop = "96px";
        return el;
      }
      const paneGraph = document.getElementById("sn-clutch-graph");
      const corpus = document.getElementById("sn-corpus") || document.querySelector("main") || document.querySelector(".zh-body") || document.body;
      el = document.createElement("div");
      el.id = "spore-graph";
      el.setAttribute("data-petal", "page-clutch");
      el.style.cssText = "min-height:72vh;margin:16px 0;border:1px solid #34d399;border-radius:12px;position:relative;overflow:hidden;background:#070b12;scroll-margin-top:96px;color:#e2e8f0";
      if (paneGraph) {
        paneGraph.style.cssText = "min-height:180px;position:relative;overflow:hidden;border:1px solid #334155;border-radius:8px;background:#070b12";
      }
      const home = /sporeprint/i.test(hostName() + location.pathname) && (location.pathname === "/" || /\/sporeprint\/?$/i.test(location.pathname));
      if (home && corpus) {
        const anchor = corpus.querySelector("h1") || corpus.firstChild;
        if (anchor && anchor.parentNode === corpus) corpus.insertBefore(el, anchor.nextSibling);
        else corpus.insertBefore(el, corpus.firstChild);
      } else if (corpus) {
        corpus.appendChild(el);
      } else {
        document.body.appendChild(el);
      }
      return el;
    }
    function btnCss(on) {
      return "pointer-events:auto;border:1px solid " + (on ? "#34d399" : "#334155") + ";background:" + (on ? "#064e3b" : "#0b1220") + ";color:#e2e8f0;border-radius:999px;padding:2px 8px;font:10px ui-monospace,monospace;cursor:pointer";
    }
    function graphUrls() {
      const urls = [];
      urls.push("/api/pages.json");
      urls.push("/static/js/redox/spore-page-graph.json");
      urls.push("https://detroit.primals.eco/api/pages.json");
      urls.push("https://detroit.primals.eco/static/js/redox/spore-page-graph.json");
      return urls;
    }
    function paint(el, g) {
      el.innerHTML = "";
      el.style.display = "flex";
      el.style.flexDirection = "column";
      el.style.minHeight = "72vh";
      const wide = (el.clientWidth || 320) >= 720;
      const w = Math.max(260, (el.clientWidth || 320) - (wide ? 292 : 16));
      const h = wide ? 520 : 360;
      const nodes = (g.nodes || []).map((n, i) => {
        const a = i / Math.max(1, g.nodes.length) * Math.PI * 2;
        return Object.assign({ i, x: w / 2 + Math.cos(a) * w * 0.28, y: h / 2 + Math.sin(a) * h * 0.28, vx: 0, vy: 0 }, n);
      });
      const byHref = {};
      nodes.forEach((n) => {
        byHref[norm(n.href)] = n;
      });
      const edges = (g.edges || []).map((e) => {
        const a = nodes[e[0]];
        const b = nodes[e[1]];
        return a && b ? { a, b } : null;
      }).filter(Boolean);
      const adj = nodes.map(() => []);
      edges.forEach((e) => {
        adj[e.a.i].push(e.b);
        adj[e.b.i].push(e.a);
      });
      const deg = adj.map((xs) => xs.length);
      const mesh = new Set(g.mesh || []);
      const sections = new Set(g.sections || []);
      let current = null;
      hereHrefs().some((href) => {
        if (byHref[href]) {
          current = byHref[href];
          return true;
        }
        return false;
      });
      const hub = nodes[g.hub_i] || nodes[g.crown_i] || current || nodes[0];
      const tools = document.createElement("div");
      tools.style.cssText = "display:flex;flex-wrap:wrap;gap:6px;align-items:center;padding:8px 8px 4px;font:11px ui-monospace,monospace;color:#6ee7b7";
      const title = document.createElement("b");
      title.textContent = "CLUTCH \xB7 sporePrint page graph";
      const stats = document.createElement("span");
      stats.style.color = "#94a3b8";
      const search = document.createElement("input");
      search.type = "search";
      search.placeholder = "find a page, site, section\u2026";
      search.setAttribute("aria-label", "Search page graph");
      search.style.cssText = "pointer-events:auto;margin-left:auto;min-width:180px;flex:1;max-width:280px;border:1px solid #334155;border-radius:8px;background:#0b1220;color:#e2e8f0;padding:4px 8px;font:11px ui-monospace,monospace";
      tools.appendChild(title);
      tools.appendChild(stats);
      tools.appendChild(search);
      el.appendChild(tools);
      const views = document.createElement("div");
      views.style.cssText = "display:flex;flex-wrap:wrap;gap:4px;padding:0 8px 6px";
      el.appendChild(views);
      const body = document.createElement("div");
      body.style.cssText = "display:flex;flex-wrap:wrap;gap:8px;padding:0 8px;align-items:stretch";
      el.appendChild(body);
      const cv = document.createElement("canvas");
      cv.width = w;
      cv.height = h;
      cv.style.cssText = "flex:1 1 280px;width:100%;max-width:100%;height:auto;cursor:grab;display:block;border:1px solid #1e293b;border-radius:8px;background:#070b12";
      body.appendChild(cv);
      const inspect = document.createElement("div");
      inspect.id = "page-clutch-inspect";
      inspect.style.cssText = "flex:1 1 240px;max-width:" + (wide ? "280px" : "100%") + ";max-height:" + h + "px;overflow:auto;padding:8px;border:1px solid #334155;border-radius:8px;background:#0b1220;color:#e2e8f0;font:11px/1.4 ui-monospace,monospace";
      body.appendChild(inspect);
      const hint = document.createElement("div");
      hint.style.cssText = "padding:6px 8px 2px;color:#94a3b8;font:10px ui-monospace,monospace";
      hint.textContent = "click to walk \xB7 double-click or Open page leaves the graph \xB7 detroit investigation clutch stays on detroit \xB7 proximity \u2260 wrongdoing";
      el.appendChild(hint);
      const filters = document.createElement("div");
      filters.style.cssText = "display:flex;flex-wrap:wrap;gap:4px;padding:4px 8px 8px";
      el.appendChild(filters);
      const ctx = cv.getContext("2d");
      const view = { x: 0, y: 0, k: 1 };
      let selected = current || hub;
      let drag = null;
      let panning = false;
      let last = { x: 0, y: 0 };
      let downAt = { x: 0, y: 0 };
      let bandFilter = "";
      let mode = current && current !== hub ? "walk" : "hub";
      let query = "";
      let lastClick = 0;
      const CAP = 72;
      function neighbors(n) {
        if (!n) return [];
        const seen = {};
        const out = [];
        (adj[n.i] || []).forEach((nb) => {
          if (seen[nb.i]) return;
          seen[nb.i] = 1;
          out.push(nb);
        });
        out.sort((a, b) => (deg[b.i] || 0) - (deg[a.i] || 0));
        return out;
      }
      function matches(n) {
        if (!query) return true;
        const hay = ((n.label || "") + " " + (n.href || "") + " " + (n.band || "") + " " + (n.host || "")).toLowerCase();
        return hay.indexOf(query) >= 0;
      }
      function inMode(n) {
        if (mode === "hub") return n === hub || n === current || mesh.has(n.i) || sections.has(n.i);
        if (mode === "walk") {
          const seed = selected || current || hub;
          if (n === seed) return true;
          return neighbors(seed).slice(0, CAP).indexOf(n) >= 0;
        }
        if (mode === "host") {
          const host = (current || hub).host;
          return n.host === host;
        }
        if (mode === "spore") return n.band === "SPORE" || n.band === "CROWN" || n.band === "COGEN" || n.band === "THESIS" || n.band === "LAB";
        return true;
      }
      function visible(n) {
        if (bandFilter && n.band !== bandFilter) return false;
        if (query) return matches(n);
        return inMode(n);
      }
      function visNodes() {
        let ns = nodes.filter(visible);
        if (!query && mode === "host" && ns.length > CAP) {
          ns = ns.slice().sort((a, b) => (deg[b.i] || 0) - (deg[a.i] || 0)).slice(0, CAP);
          if (selected && ns.indexOf(selected) < 0) ns.unshift(selected);
        }
        if (query && ns.length > CAP) ns = ns.slice(0, CAP);
        return ns;
      }
      function visEdges() {
        const set = {};
        visNodes().forEach((n) => {
          set[n.i] = 1;
        });
        return edges.filter((e) => set[e.a.i] && set[e.b.i]);
      }
      function paintViews() {
        views.innerHTML = "";
        [
          ["hub", "hub"],
          ["walk", "walk"],
          ["spore", "sporePrint"],
          ["host", "this site"],
          ["all", "search all"]
        ].forEach(([id, lab]) => {
          const b = document.createElement("button");
          b.type = "button";
          b.textContent = lab;
          b.style.cssText = btnCss(mode === id);
          b.addEventListener("click", (ev) => {
            ev.stopPropagation();
            mode = id;
            paintViews();
            refreshStats();
          });
          views.appendChild(b);
        });
        const det = document.createElement("a");
        det.href = "https://detroit.primals.eco/#investigation-graph";
        det.textContent = "detroit investigation clutch \u2197";
        det.style.cssText = "color:#fda4af;font:10px ui-monospace,monospace;margin-left:8px";
        views.appendChild(det);
      }
      function paintKinds() {
        filters.innerHTML = "";
        ["", "SPORE", "CROWN", "COGEN", "THESIS", "LAB", "HEAD", "BODY", "LAND", "PAGES"].forEach((band) => {
          const b = document.createElement("button");
          b.type = "button";
          b.textContent = band || "all bands";
          b.style.cssText = btnCss(bandFilter === band);
          b.addEventListener("click", (ev) => {
            ev.stopPropagation();
            bandFilter = band;
            paintKinds();
          });
          filters.appendChild(b);
        });
      }
      function refreshStats() {
        stats.textContent = visNodes().length + " shown \xB7 " + visEdges().length + " edges \xB7 " + nodes.length + " pages \xB7 " + edges.length + " links \xB7 " + (g.stats && g.stats.hosts || "") + " hosts";
      }
      function showInspect(n) {
        inspect.innerHTML = "";
        if (!n) {
          inspect.textContent = "click a page to walk its neighbors";
          return;
        }
        const name = document.createElement("b");
        name.textContent = n.label || n.href;
        inspect.appendChild(name);
        const meta = document.createElement("div");
        meta.style.color = "#94a3b8";
        meta.textContent = (n.band || "page") + " \xB7 " + (n.host || "") + " \xB7 degree " + (deg[n.i] || 0);
        inspect.appendChild(meta);
        if (n.href) {
          const open = document.createElement("a");
          open.href = n.href;
          open.textContent = "open page \u2197";
          open.style.cssText = "display:inline-block;margin:6px 0;color:#7dd3fc";
          inspect.appendChild(open);
        }
        const list = neighbors(n);
        const head = document.createElement("div");
        head.style.cssText = "margin-top:6px;color:#6ee7b7";
        head.textContent = list.length ? "walk neighbors \xB7 " + list.length : "no walk links";
        inspect.appendChild(head);
        list.slice(0, 36).forEach((nb) => {
          const b = document.createElement("button");
          b.type = "button";
          b.style.cssText = "display:block;width:100%;text-align:left;margin:3px 0;border:1px solid #334155;background:#070b12;color:#e2e8f0;border-radius:6px;padding:4px 6px;font:11px ui-monospace,monospace;cursor:pointer";
          b.textContent = (nb.label || nb.href) + " \xB7 " + (nb.band || "");
          b.addEventListener("click", (ev) => {
            ev.stopPropagation();
            selected = nb;
            mode = "walk";
            paintViews();
            showInspect(nb);
            refreshStats();
          });
          inspect.appendChild(b);
        });
      }
      function world(ev) {
        const r = cv.getBoundingClientRect();
        const x = (ev.clientX - r.left) * cv.width / r.width;
        const y = (ev.clientY - r.top) * cv.height / r.height;
        return { x: (x - view.x) / view.k, y: (y - view.y) / view.k, sx: x, sy: y };
      }
      function hitAt(p) {
        let best = null;
        let bestD = 16 / view.k;
        visNodes().forEach((n) => {
          const d = Math.hypot(n.x - p.x, n.y - p.y);
          if (d < bestD) {
            best = n;
            bestD = d;
          }
        });
        return best;
      }
      function tick() {
        const ns = visNodes();
        const liveEdges = visEdges();
        if (!drag) {
          for (let i = 0; i < ns.length; i++) {
            for (let j = i + 1; j < ns.length; j++) {
              const dx = ns[i].x - ns[j].x;
              const dy = ns[i].y - ns[j].y;
              const d = Math.max(36, Math.hypot(dx, dy));
              const f = 420 / (d * d);
              ns[i].vx += dx / d * f;
              ns[i].vy += dy / d * f;
              ns[j].vx -= dx / d * f;
              ns[j].vy -= dy / d * f;
            }
          }
          liveEdges.forEach((e) => {
            const dx = e.b.x - e.a.x;
            const dy = e.b.y - e.a.y;
            const d = Math.max(1, Math.hypot(dx, dy));
            const f = (d - 120) * 0.012;
            e.a.vx += dx / d * f;
            e.a.vy += dy / d * f;
            e.b.vx -= dx / d * f;
            e.b.vy -= dy / d * f;
          });
          ns.forEach((n) => {
            n.vx += (w / 2 - n.x) * 4e-3;
            n.vy += (h / 2 - n.y) * 4e-3;
            n.x += n.vx;
            n.y += n.vy;
            n.vx *= 0.82;
            n.vy *= 0.82;
          });
        }
        ctx.setTransform(1, 0, 0, 1, 0, 0);
        ctx.clearRect(0, 0, w, h);
        ctx.setTransform(view.k, 0, 0, view.k, view.x, view.y);
        liveEdges.forEach((e) => {
          ctx.beginPath();
          ctx.moveTo(e.a.x, e.a.y);
          ctx.lineTo(e.b.x, e.b.y);
          ctx.strokeStyle = "#334155";
          ctx.lineWidth = 1 / view.k;
          ctx.stroke();
        });
        ns.forEach((n) => {
          ctx.beginPath();
          ctx.arc(n.x, n.y, n === selected ? 8 : n === hub ? 7 : 5, 0, Math.PI * 2);
          ctx.fillStyle = BAND[n.band] || "#94a3b8";
          ctx.fill();
          if (n === selected || n === hub || n === current) {
            ctx.fillStyle = "#e2e8f0";
            ctx.font = 10 / view.k + "px ui-monospace,monospace";
            ctx.fillText(String(n.label || "").slice(0, 28), n.x + 8, n.y + 3);
          }
        });
        requestAnimationFrame(tick);
      }
      cv.addEventListener("mousedown", (ev) => {
        const p = world(ev);
        downAt = { x: p.sx, y: p.sy };
        const hit = hitAt(p);
        if (hit) drag = hit;
        else {
          panning = true;
          last = { x: p.sx, y: p.sy };
        }
        cv.style.cursor = "grabbing";
      });
      cv.addEventListener("mousemove", (ev) => {
        const p = world(ev);
        if (drag) {
          drag.x = p.x;
          drag.y = p.y;
          drag.vx = 0;
          drag.vy = 0;
        } else if (panning) {
          view.x += p.sx - last.x;
          view.y += p.sy - last.y;
          last = { x: p.sx, y: p.sy };
        }
      });
      cv.addEventListener("mouseup", (ev) => {
        const p = world(ev);
        const hit = hitAt(p);
        const moved = Math.hypot(p.sx - downAt.x, p.sy - downAt.y) > 4;
        const now = Date.now();
        if (drag && hit && hit === drag && !moved) {
          selected = hit;
          mode = "walk";
          paintViews();
          showInspect(hit);
          refreshStats();
          if (now - lastClick < 320 && hit.href) location.href = hit.href;
          lastClick = now;
        }
        drag = null;
        panning = false;
        cv.style.cursor = "grab";
      });
      cv.addEventListener(
        "wheel",
        (ev) => {
          ev.preventDefault();
          const p = world(ev);
          const next = Math.max(0.35, Math.min(3.2, view.k * (ev.deltaY < 0 ? 1.08 : 0.92)));
          view.x = p.sx - (p.sx - view.x) * next / view.k;
          view.y = p.sy - (p.sy - view.y) * next / view.k;
          view.k = next;
        },
        { passive: false }
      );
      search.addEventListener("input", () => {
        query = (search.value || "").trim().toLowerCase();
        if (query) mode = "all";
        paintViews();
        refreshStats();
      });
      document.addEventListener("keydown", (ev) => {
        if (ev.key === "/" && document.activeElement !== search) {
          ev.preventDefault();
          search.focus();
        }
      });
      paintViews();
      paintKinds();
      showInspect(selected);
      refreshStats();
      tick();
    }
    function pull(urls) {
      const next = (i) => {
        if (i >= urls.length) return Promise.reject(new Error("page graph missing"));
        return fetch(urls[i], { cache: "no-store" }).then((r) => {
          if (!r.ok) throw new Error("pages " + r.status);
          return r.json();
        }).then((g) => {
          if (!g || !g.nodes || !g.nodes.length) throw new Error("empty page graph");
          return g;
        }).catch(() => next(i + 1));
      };
      return next(0);
    }
    function __bootInner() {
      if (!want()) return;
      rewritePane();
      const el = stage();
      if (!el) return;
      if (el.dataset.pageClutchBoot === String(V)) return;
      el.dataset.pageClutchBoot = String(V);
      el.textContent = "engaging page clutch\u2026";
      pull(graphUrls()).then((g) => {
        paint(el, g);
        if (location.hash === "#spore-graph") el.scrollIntoView({ block: "start" });
      }).catch(() => {
        el.textContent = "page clutch waiting on /api/pages.json";
      });
    }
    window.GaiaPageClutch = { boot: __bootInner, v: V };
    boot = __bootInner;
  })();
  var api = {
    v: V,
    rna: true,
    boot: () => boot(),
    stack: STACK_LAW
  };
  register("page-clutch", api);
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", () => boot());
  else boot();
})();
