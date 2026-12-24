/* MEITOU protein · emitted from RNA petals/clutch-graph.ts · do not hand-edit */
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

  // src/petals/clutch-graph.ts
  var V = 104;
  var boot = () => {
  };
  (function() {
    if (window.GaiaClutchGraph && window.GaiaClutchGraph.v >= V) return;
    const COL = {
      actor: "#e74c3c",
      judge: "#f1c40f",
      political: "#9b59b6",
      school: "#3498db",
      entity: "#1abc9c",
      enforcement: "#fb7185",
      institutional: "#94a3b8"
    };
    const FLOW = { money: "#2ecc71", power: "#e74c3c", influence: "#f39c12", position: "#3498db" };
    const SHIELD_HOSTS = /^(detroit|publicrecord|record|clutch|tuebor|gorilla|lansing|barry)\./i;
    function hostName() {
      return (location.hostname || "").toLowerCase();
    }
    function detroitSite() {
      const h = hostName();
      if (h.startsWith("detroit.") || h.startsWith("publicrecord.") || h.startsWith("record.")) return true;
      if (h === "127.0.0.1" || h === "localhost") {
        const spot = (document.documentElement.getAttribute("data-hud-spot") || "").toLowerCase();
        return spot === "detroit" || /detroit|publicrecord|public-record/.test(location.pathname + location.search);
      }
      return false;
    }
    function clutchSite() {
      return hostName().startsWith("clutch.");
    }
    function explorerHost() {
      return detroitSite() || clutchSite();
    }
    function want() {
      return explorerHost() || !!document.getElementById("investigation-graph");
    }
    function paintShield() {
      if (!SHIELD_HOSTS.test(hostName()) && !detroitSite()) return;
      if (document.getElementById("tuebor-shield")) return;
      const bar = document.createElement("div");
      bar.id = "tuebor-shield";
      bar.setAttribute("data-layer", "peptidoglycan");
      bar.style.cssText = "position:sticky;top:0;z-index:80;display:flex;flex-wrap:wrap;gap:8px;align-items:center;padding:6px 12px;border-bottom:2px solid #c4a574;background:linear-gradient(90deg,#1a1408ee,#0b1220ee);color:#fde68a;font:11px/1.35 ui-monospace,monospace";
      bar.innerHTML = "<b>TUEBOR \xB7 peptidoglycan shield</b><span style='color:#e6d7c3'>around Defend Detroit \xB7 publicRecord \xB7 gorilla \xB7 barry \xB7 lansing \xB7 clutch explorer</span><a href='https://tuebor.primals.eco/' style='color:#f6bb46;margin-left:auto'>tuebor \u2197</a><a href='https://detroit.primals.eco/#investigation-graph' style='color:#86efac'>detroit graph</a>";
      const body = document.body;
      if (body) body.insertBefore(bar, body.firstChild);
      document.documentElement.style.boxShadow = "inset 0 0 0 3px #c4a57488";
    }
    function rewritePane() {
      if (!want()) return;
      const pane = document.getElementById("sn-clutch-pane");
      if (!pane) return;
      const title = pane.querySelector("b");
      if (title) title.textContent = detroitSite() || clutchSite() ? "CLUTCH \xB7 graph explorer" : "CLUTCH \xB7 detroit graph";
      pane.setAttribute("data-food", "graph");
      pane.setAttribute("data-explorer", "clutch");
    }
    function stage() {
      let el = document.getElementById("investigation-graph");
      if (el) {
        el.style.scrollMarginTop = "96px";
        return el;
      }
      const paneGraph = document.getElementById("sn-clutch-graph");
      const corpus = document.getElementById("sn-corpus") || document.querySelector("main.sn-wrap") || document.querySelector(".zh-body") || document.querySelector("main");
      if (detroitSite() && corpus) {
        el = document.createElement("div");
        el.id = "investigation-graph";
        el.className = "sn-box";
        el.setAttribute("data-petal", "clutch-graph");
        el.style.cssText = "min-height:72vh;margin:12px 0 16px;border:1px solid #f87171;border-radius:12px;position:relative;overflow:hidden;background:#070b12;scroll-margin-top:96px";
        const anchor = corpus.querySelector("h1") || corpus.firstChild;
        if (anchor && anchor.parentNode === corpus) corpus.insertBefore(el, anchor.nextSibling);
        else corpus.insertBefore(el, corpus.firstChild);
        if (paneGraph) {
          paneGraph.style.cssText = "min-height:180px;position:relative;overflow:hidden;border:1px solid #334155;border-radius:8px;background:#070b12";
        }
        return el;
      }
      if (paneGraph) {
        paneGraph.style.cssText = "min-height:240px;position:relative;overflow:hidden;border:1px solid #334155;border-radius:8px;background:#070b12";
        return paneGraph;
      }
      const pane = document.getElementById("sn-clutch-pane");
      if (pane) {
        el = document.createElement("div");
        el.id = "sn-clutch-graph";
        pane.appendChild(el);
        el.style.cssText = "min-height:240px;position:relative;overflow:hidden;border:1px solid #334155;border-radius:8px;background:#070b12";
        return el;
      }
      if (!clutchSite() && !detroitSite()) return null;
      const host = corpus || document.body;
      el = document.createElement("div");
      el.id = "investigation-graph";
      el.className = "sn-box";
      el.style.cssText = "min-height:72vh;margin:16px 0;border:1px solid #f87171;position:relative;overflow:hidden";
      host.prepend(el);
      return el;
    }
    function btnCss(on) {
      return "pointer-events:auto;border:1px solid " + (on ? "#f472b6" : "#334155") + ";background:" + (on ? "#3b1024" : "#0b1220") + ";color:#e2e8f0;border-radius:999px;padding:2px 8px;font:10px ui-monospace,monospace;cursor:pointer";
    }
    function paint(el, g) {
      el.innerHTML = "";
      el.style.position = "relative";
      el.style.overflow = "hidden";
      el.style.display = "flex";
      el.style.flexDirection = "column";
      el.style.minHeight = "72vh";
      el.style.scrollMarginTop = "96px";
      const wide = (el.clientWidth || 320) >= 720;
      const w = Math.max(260, (el.clientWidth || 320) - (wide ? 292 : 16));
      const h = wide ? 520 : 360;
      const packed = (g.nodes || []).map((n, i) => {
        const a = i / Math.max(1, g.nodes.length) * Math.PI * 2;
        return Object.assign({ x: w / 2 + Math.cos(a) * w * 0.28, y: h / 2 + Math.sin(a) * h * 0.28, vx: 0, vy: 0 }, n);
      });
      const idOf = {};
      packed.forEach((n) => {
        idOf[n.id] = n;
      });
      (g.edges || []).forEach((e) => {
        [e.source, e.target].forEach((id) => {
          if (!id || idOf[id]) return;
          const n = {
            id,
            label: String(id).replace(/-/g, " "),
            kind: "institutional",
            namespace: "investigation",
            x: w / 2,
            y: h / 2,
            vx: 0,
            vy: 0
          };
          packed.push(n);
          idOf[id] = n;
        });
      });
      const seenEdge = {};
      const edges = (g.edges || []).map((e) => ({ a: idOf[e.source], b: idOf[e.target], flow: e.flow, source: e.source, target: e.target })).filter((e) => {
        if (!e.a || !e.b) return false;
        const k = e.source + "	" + e.target + "	" + (e.flow || "");
        if (seenEdge[k]) return false;
        seenEdge[k] = 1;
        return true;
      });
      const deg = {};
      packed.forEach((n) => {
        deg[n.id] = 0;
      });
      edges.forEach((e) => {
        deg[e.a.id] = (deg[e.a.id] || 0) + 1;
        deg[e.b.id] = (deg[e.b.id] || 0) + 1;
      });
      const tools = document.createElement("div");
      tools.style.cssText = "display:flex;flex-wrap:wrap;gap:6px;align-items:center;padding:8px 8px 4px;font:11px ui-monospace,monospace;color:#fde047;pointer-events:none";
      const claim = g.scope && g.scope.claim || "graph proximity \u2260 wrongdoing";
      const title = document.createElement("b");
      title.textContent = "CLUTCH \xB7 explore detroit graph";
      const stats = document.createElement("span");
      stats.style.color = "#94a3b8";
      tools.appendChild(title);
      tools.appendChild(stats);
      const search = document.createElement("input");
      search.type = "search";
      search.placeholder = "find a person, school, judge\u2026";
      search.setAttribute("aria-label", "Search detroit graph");
      search.style.cssText = "pointer-events:auto;margin-left:auto;min-width:180px;flex:1;max-width:280px;border:1px solid #334155;border-radius:8px;background:#0b1220;color:#e2e8f0;padding:4px 8px;font:11px ui-monospace,monospace";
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
      cv.style.cssText = "flex:1 1 280px;width:100%;max-width:100%;height:auto;cursor:grab;display:block;border:1px solid #1e293b;border-radius:8px";
      body.appendChild(cv);
      const inspect = document.createElement("div");
      inspect.id = "clutch-inspect";
      inspect.style.cssText = "flex:1 1 240px;max-width:" + (wide ? "280px" : "100%") + ";max-height:" + h + "px;overflow:auto;padding:8px;border:1px solid #334155;border-radius:8px;background:#0b1220;color:#e2e8f0;font:11px/1.4 ui-monospace,monospace";
      body.appendChild(inspect);
      const hint = document.createElement("div");
      hint.style.cssText = "padding:6px 8px 2px;color:#94a3b8;font:10px ui-monospace,monospace";
      hint.textContent = "click to walk \xB7 double-click or Open page leaves the graph \xB7 " + claim;
      el.appendChild(hint);
      const filters = document.createElement("div");
      filters.style.cssText = "display:flex;flex-wrap:wrap;gap:4px;padding:4px 8px 8px";
      el.appendChild(filters);
      const ctx = cv.getContext("2d");
      const view = { x: 0, y: 0, k: 1 };
      let hover = null;
      let selected = idOf.banks || idOf.clutch || packed[0] || null;
      let drag = null;
      let panning = false;
      let last = { x: 0, y: 0 };
      let downAt = { x: 0, y: 0 };
      let kindFilter = "";
      let mode = "walk";
      let query = "";
      let lastClick = 0;
      function neighbors(n) {
        if (!n) return [];
        const out = [];
        const seenN = {};
        edges.forEach((e) => {
          let item = null;
          if (e.a === n) item = { n: e.b, flow: e.flow, dir: "out" };
          else if (e.b === n) item = { n: e.a, flow: e.flow, dir: "in" };
          if (!item) return;
          const k = item.n.id + "	" + (item.flow || "") + "	" + item.dir;
          if (seenN[k]) return;
          seenN[k] = 1;
          out.push(item);
        });
        return out;
      }
      function matches(n) {
        if (!query) return true;
        const hay = ((n.label || "") + " " + (n.id || "") + " " + (n.kind || "")).toLowerCase();
        return hay.indexOf(query) >= 0;
      }
      function inMode(n) {
        if (mode === "walk") return (deg[n.id] || 0) > 0;
        if (mode === "investigation") return n.namespace !== "science-reference";
        if (mode === "science") return n.namespace === "science-reference";
        return true;
      }
      function visible(n) {
        if (kindFilter && n.kind !== kindFilter) return false;
        if (query) {
          if (matches(n)) return true;
          return neighbors(n).some((x) => matches(x.n));
        }
        return inMode(n);
      }
      function visNodes() {
        return packed.filter(visible);
      }
      function visEdges() {
        return edges.filter((e) => visible(e.a) && visible(e.b));
      }
      function paintViews() {
        views.innerHTML = "";
        [
          ["walk", "walk"],
          ["investigation", "investigation"],
          ["science", "science"],
          ["all", "all pages"]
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
      }
      function paintKinds() {
        filters.innerHTML = "";
        ["", "actor", "judge", "political", "entity", "institutional"].forEach((kind) => {
          const b = document.createElement("button");
          b.type = "button";
          b.textContent = kind || "all kinds";
          b.style.cssText = btnCss(kindFilter === kind);
          b.addEventListener("click", (ev) => {
            ev.stopPropagation();
            kindFilter = kind;
            paintKinds();
          });
          filters.appendChild(b);
        });
        Object.keys(FLOW).forEach((flow) => {
          const s = document.createElement("span");
          s.textContent = flow;
          s.style.cssText = "color:" + FLOW[flow] + ";font:10px ui-monospace,monospace;padding:2px 4px";
          filters.appendChild(s);
        });
      }
      function refreshStats() {
        const vn = visNodes();
        const ve = visEdges();
        stats.textContent = vn.length + " shown \xB7 " + ve.length + " edges \xB7 " + packed.length + " pages \xB7 " + edges.length + " packed \xB7 " + claim;
      }
      function showInspect(n) {
        inspect.innerHTML = "";
        if (!n) {
          inspect.textContent = "click a node to walk its neighbors";
          return;
        }
        const name = document.createElement("b");
        name.textContent = n.label || n.id;
        inspect.appendChild(name);
        const meta = document.createElement("div");
        meta.style.color = "#94a3b8";
        meta.textContent = (n.kind || "node") + (n.investigation ? " \xB7 " + n.investigation : "") + (n.namespace ? " \xB7 " + n.namespace : "") + " \xB7 degree " + (deg[n.id] || 0);
        inspect.appendChild(meta);
        if (n.href) {
          const open = document.createElement("a");
          open.href = n.href;
          open.textContent = "open detroit page \u2197";
          open.style.cssText = "display:inline-block;margin:6px 0;color:#7dd3fc";
          inspect.appendChild(open);
        } else {
          const miss = document.createElement("div");
          miss.style.color = "#94a3b8";
          miss.textContent = "no detroit page for this node yet";
          inspect.appendChild(miss);
        }
        const list = neighbors(n);
        const head = document.createElement("div");
        head.style.cssText = "margin-top:6px;color:#fde047";
        head.textContent = list.length ? "walk neighbors" : "no packed edges";
        inspect.appendChild(head);
        list.forEach((x) => {
          const b = document.createElement("button");
          b.type = "button";
          b.style.cssText = "display:block;width:100%;text-align:left;margin:3px 0;border:1px solid #334155;background:#070b12;color:#e2e8f0;border-radius:6px;padding:4px 6px;font:11px ui-monospace,monospace;cursor:pointer";
          b.textContent = (x.dir === "out" ? "\u2192 " : "\u2190 ") + (x.flow || "link") + " \xB7 " + (x.n.label || x.n.id);
          b.addEventListener("click", (ev) => {
            ev.stopPropagation();
            selected = x.n;
            showInspect(x.n);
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
        const nodes = visNodes();
        const liveEdges = visEdges();
        if (!drag) {
          for (let i = 0; i < nodes.length; i++) {
            for (let j = i + 1; j < nodes.length; j++) {
              const dx = nodes[i].x - nodes[j].x;
              const dy = nodes[i].y - nodes[j].y;
              const d = Math.max(36, Math.hypot(dx, dy));
              const f = (nodes.length > 80 ? 220 : 420) / (d * d);
              nodes[i].vx += dx / d * f;
              nodes[i].vy += dy / d * f;
              nodes[j].vx -= dx / d * f;
              nodes[j].vy -= dy / d * f;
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
          nodes.forEach((n) => {
            n.vx += (w / 2 - n.x) * 4e-3;
            n.vy += (h / 2 - n.y) * 4e-3;
            n.vx *= 0.82;
            n.vy *= 0.82;
            n.x += n.vx;
            n.y += n.vy;
          });
        }
        ctx.setTransform(1, 0, 0, 1, 0, 0);
        ctx.fillStyle = "#070b12";
        ctx.fillRect(0, 0, w, h);
        ctx.setTransform(view.k, 0, 0, view.k, view.x, view.y);
        liveEdges.forEach((e) => {
          const hot = selected && (e.a === selected || e.b === selected);
          ctx.strokeStyle = FLOW[e.flow] || "#64748b";
          ctx.lineWidth = (hot ? 2.4 : 1.4) / view.k;
          ctx.globalAlpha = selected && !hot ? 0.18 : 0.8;
          ctx.beginPath();
          ctx.moveTo(e.a.x, e.a.y);
          ctx.lineTo(e.b.x, e.b.y);
          ctx.stroke();
        });
        ctx.globalAlpha = 1;
        nodes.forEach((n) => {
          const near = selected && (n === selected || neighbors(selected).some((x) => x.n === n));
          ctx.globalAlpha = selected && !near && mode === "walk" ? 0.35 : 1;
          ctx.beginPath();
          ctx.arc(n.x, n.y, n.id === "clutch" || n.id === "banks" ? 11 : nodes.length > 80 ? 5 : 8, 0, Math.PI * 2);
          ctx.fillStyle = n === selected ? "#f472b6" : n.id === "clutch" ? "#f472b6" : COL[n.kind] || "#86efac";
          ctx.fill();
          if (n === hover || n === selected || nodes.length <= 48 || near) {
            ctx.font = "bold 10px ui-monospace, monospace";
            ctx.fillStyle = "#e2e8f0";
            ctx.fillText(n.label || n.id, n.x + 10, n.y - 6);
          }
        });
        ctx.globalAlpha = 1;
        requestAnimationFrame(tick);
      }
      paintViews();
      paintKinds();
      refreshStats();
      showInspect(selected);
      tick();
      search.addEventListener("input", () => {
        query = (search.value || "").trim().toLowerCase();
        refreshStats();
        const hit = packed.find((n) => matches(n) && query);
        if (hit) {
          selected = hit;
          showInspect(hit);
        }
      });
      search.addEventListener("keydown", (ev) => ev.stopPropagation());
      cv.addEventListener("pointerdown", (ev) => {
        const p = world(ev);
        const hit = hitAt(p);
        last = { x: p.sx, y: p.sy };
        downAt = { x: p.sx, y: p.sy };
        if (hit) {
          drag = hit;
          selected = hit;
          showInspect(hit);
          cv.style.cursor = "grabbing";
        } else {
          panning = true;
          cv.style.cursor = "grabbing";
        }
        cv.setPointerCapture(ev.pointerId);
      });
      cv.addEventListener("pointermove", (ev) => {
        const p = world(ev);
        if (drag) {
          drag.x = p.x;
          drag.y = p.y;
          drag.vx = 0;
          drag.vy = 0;
          return;
        }
        if (panning) {
          view.x += p.sx - last.x;
          view.y += p.sy - last.y;
          last = { x: p.sx, y: p.sy };
          return;
        }
        hover = hitAt(p);
        cv.style.cursor = hover ? "pointer" : "grab";
      });
      cv.addEventListener("pointerup", (ev) => {
        const p = world(ev);
        const hit = hitAt(p);
        const moved = Math.hypot(p.sx - downAt.x, p.sy - downAt.y) > 4;
        const now = Date.now();
        if (drag && hit && hit === drag && !moved) {
          selected = hit;
          showInspect(hit);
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
      document.addEventListener("keydown", (ev) => {
        if (ev.key === "/" && document.activeElement !== search) {
          ev.preventDefault();
          search.focus();
        }
      });
    }
    function graphUrl() {
      if (detroitSite() || clutchSite() || hostName().startsWith("tuebor.")) return "/api/graph.json";
      return "https://detroit.primals.eco/api/graph.json";
    }
    function __bootInner() {
      paintShield();
      rewritePane();
      if (!want()) return;
      const el = stage();
      if (!el) return;
      if (el.dataset.clutchBoot === String(V)) return;
      el.dataset.clutchBoot = String(V);
      el.textContent = "engaging clutch explorer\u2026";
      const pull = (url) => fetch(url, { cache: "no-store" }).then((r) => {
        if (!r.ok) throw new Error("graph " + r.status);
        return r.json();
      });
      pull(graphUrl()).catch(() => pull("https://detroit.primals.eco/api/graph.json")).then((g) => {
        paint(el, g);
        if (location.hash === "#investigation-graph") el.scrollIntoView({ block: "start" });
      }).catch(() => {
        el.textContent = "clutch waiting on /api/graph.json";
      });
    }
    window.GaiaClutchGraph = { boot: __bootInner, v: V };
    boot = __bootInner;
  })();
  var api = {
    v: V,
    rna: true,
    boot: () => boot(),
    stack: STACK_LAW
  };
  register("clutch-graph", api);
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", () => boot());
  else boot();
})();
