/* MEITOU protein · emitted from RNA petals/network-fold.ts · do not hand-edit */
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

  // src/petals/network-fold.ts
  var boot = () => {
  };
  (function() {
    let PI2 = Math.PI * 2;
    let BEHIND_TYPES = { ownership: 1, formation: 1, funding: 1, controlled_by: 1, parent_company: 1 };
    let FACE_TYPES = { governance: 1, board_membership: 1, appointment: 1, oversight: 1 };
    let CLASS_COLORS = {
      "non-self": "#e85d3a",
      "self": "#3fb950",
      "partial": "#d29922",
      "null": "#484f58"
    };
    let EDGE_COLORS = {
      ownership: "#e85d3a",
      formation: "#f85149",
      funding: "#d29922",
      parent_company: "#f0883e",
      controlled_by: "#ff7b72",
      governance: "#58a6ff",
      board_membership: "#bc8cff",
      oversight: "#8b949e",
      appointment: "#79c0ff",
      payment: "#e85d3a",
      money_flow: "#f0883e",
      employment: "#3fb950",
      investigation: "#f778ba",
      corruption: "#f85149",
      support: "#58a6ff",
      donation: "#d29922",
      journalism: "#79c0ff",
      smear: "#f85149",
      amplification: "#f0883e"
    };
    let TUEBOR_RING = "#f778ba";
    let _canvas, _ctx, _W, _H;
    let _nodes = [], _edges = [];
    let _nodeMap = {};
    let _focusId = null;
    let _hovered = null;
    let _offset = { x: 0, y: 0 };
    let _scale = 1;
    let _dragging = false;
    let _dragNode = null;
    let _dragStart = null;
    let _simRunning = false;
    let _animFrame = null;
    let _filterMode = "all";
    function init(container) {
      _canvas = document.createElement("canvas");
      _canvas.style.cssText = "width:100%;height:100%;background:rgba(13,17,23,.97);cursor:grab;border-radius:8px;display:block";
      container.appendChild(_canvas);
      let bar = document.createElement("div");
      bar.style.cssText = "position:absolute;bottom:10px;left:50%;transform:translateX(-50%);display:flex;gap:6px;z-index:202";
      let filters = [
        ["all", "ALL"],
        ["behind", "\u2190 BEHIND"],
        ["face", "FACE \u2192"],
        ["tuebor", "\u2696 TUEBOR"]
      ];
      filters.forEach(function(f) {
        let btn = document.createElement("button");
        btn.textContent = f[1];
        btn.dataset.mode = f[0];
        btn.style.cssText = "background:rgba(48,54,61,.8);color:#8b949e;border:1px solid #30363d;padding:3px 10px;font:10px monospace;cursor:pointer;border-radius:4px";
        btn.onclick = function() {
          _filterMode = f[0];
          updateVisibility();
          draw();
          bar.querySelectorAll("button").forEach(function(b) {
            b.style.borderColor = b.dataset.mode === _filterMode ? "#58a6ff" : "#30363d";
            b.style.color = b.dataset.mode === _filterMode ? "#58a6ff" : "#8b949e";
          });
        };
        if (f[0] === "all") {
          btn.style.borderColor = "#58a6ff";
          btn.style.color = "#58a6ff";
        }
        bar.appendChild(btn);
      });
      container.appendChild(bar);
      _canvas.addEventListener("mousedown", onDown);
      _canvas.addEventListener("mousemove", onMove);
      _canvas.addEventListener("mouseup", onUp);
      _canvas.addEventListener("mouseleave", onUp);
      _canvas.addEventListener("wheel", onWheel, { passive: false });
      _canvas.addEventListener("dblclick", onDbl);
      window.addEventListener("resize", resize);
      resize();
      load();
    }
    function resize() {
      if (!_canvas || !_canvas.parentElement) return;
      let r = _canvas.parentElement.getBoundingClientRect();
      let dpr = window.devicePixelRatio || 1;
      _W = _canvas.width = r.width * dpr;
      _H = _canvas.height = r.height * dpr;
      _canvas.style.width = r.width + "px";
      _canvas.style.height = r.height + "px";
      _ctx = _canvas.getContext("2d");
      if (_nodes.length) draw();
    }
    function load() {
      fetch("/detroit-data/fold.json").then(function(r) {
        return r.json();
      }).then(function(data) {
        buildGraph(data);
        simulate();
      }).catch(function(err) {
        console.error("network-fold: load failed", err);
      });
    }
    function buildGraph(data) {
      _nodes = [];
      _edges = [];
      _nodeMap = {};
      let nodes = data.nodes || [];
      let edges = data.edges || [];
      let cx = _W / 2, cy = _H / 2;
      nodes.forEach(function(n) {
        let cat = n.category || "interact";
        let xBias = cat === "face" ? -0.35 : cat === "behind" ? 0.35 : cat === "both" ? 0 : cat === "tuebor_only" ? 0.5 : 0;
        let tierSpread = (n.tier || 3) * 30;
        let angle = Math.random() * PI2;
        let node = {
          id: n.id,
          label: n.label,
          sort_class: n.sort_class || "null",
          tier: n.tier || 5,
          edges: n.edges || 0,
          category: cat,
          in_tuebor: n.in_tuebor,
          tuebor_type: n.tuebor_type,
          behind_entities: n.behind_entities || [],
          face_entities: n.face_entities || [],
          connections: n.connections || [],
          r: Math.max(3, Math.min(22, Math.sqrt(n.edges || 1) * 2.5)),
          color: CLASS_COLORS[n.sort_class] || "#484f58",
          x: cx + xBias * _W * 0.4 + Math.cos(angle) * tierSpread + (Math.random() - 0.5) * 80,
          y: cy + Math.sin(angle) * tierSpread + (Math.random() - 0.5) * 200,
          vx: 0,
          vy: 0,
          fx: null,
          fy: null,
          visible: true
        };
        _nodes.push(node);
        _nodeMap[n.id] = node;
      });
      let edgeSet = {};
      edges.forEach(function(e) {
        let from = _nodeMap[e.from];
        let to = _nodeMap[e.to];
        if (!from || !to) return;
        let key = [e.from, e.to].sort().join("|") + "|" + e.type;
        if (edgeSet[key]) return;
        edgeSet[key] = true;
        let etype = "interact";
        if (BEHIND_TYPES[e.type]) etype = "behind";
        else if (FACE_TYPES[e.type]) etype = "face";
        _edges.push({
          from,
          to,
          type: e.type,
          edgeType: etype,
          source: e.source,
          color: EDGE_COLORS[e.type] || "#30363d",
          visible: true
        });
      });
    }
    function updateVisibility() {
      let mode = _filterMode;
      _nodes.forEach(function(n) {
        if (mode === "all") {
          n.visible = true;
          return;
        }
        if (mode === "tuebor") {
          n.visible = n.in_tuebor;
          return;
        }
        if (mode === "behind") {
          n.visible = n.category === "behind" || n.category === "both" || n.behind_entities.length > 0;
          return;
        }
        if (mode === "face") {
          n.visible = n.category === "face" || n.category === "both" || n.face_entities.length > 0;
          return;
        }
      });
      _edges.forEach(function(e) {
        e.visible = e.from.visible && e.to.visible;
        if (mode === "behind") e.visible = e.visible && (e.edgeType === "behind" || e.edgeType === "face");
        if (mode === "face") e.visible = e.visible && (e.edgeType === "face" || e.edgeType === "behind");
        if (mode === "tuebor") e.visible = e.visible && e.source === "tuebor";
      });
    }
    function simulate() {
      _simRunning = true;
      let iter = 0;
      let maxIter = 200;
      let alpha = 1;
      function tick() {
        if (!_simRunning || iter > maxIter) {
          _simRunning = false;
          draw();
          return;
        }
        alpha = 1 - iter / maxIter;
        alpha = alpha * alpha * 0.8;
        for (let i = 0; i < _nodes.length; i++) {
          let ni = _nodes[i];
          if (!ni.visible) continue;
          for (let j = i + 1; j < _nodes.length; j++) {
            let nj = _nodes[j];
            if (!nj.visible) continue;
            let dx = ni.x - nj.x;
            let dy = ni.y - nj.y;
            let d2 = dx * dx + dy * dy;
            if (d2 < 1) d2 = 1;
            let d = Math.sqrt(d2);
            let force = 800 / d2;
            let fx = dx / d * force * alpha;
            let fy = dy / d * force * alpha;
            ni.vx += fx;
            ni.vy += fy;
            nj.vx -= fx;
            nj.vy -= fy;
          }
        }
        _edges.forEach(function(e) {
          if (!e.visible) return;
          let dx = e.to.x - e.from.x;
          let dy = e.to.y - e.from.y;
          let d = Math.sqrt(dx * dx + dy * dy);
          if (d < 1) return;
          let ideal = 60;
          let force = (d - ideal) * 3e-3 * alpha;
          let fx = dx / d * force;
          let fy = dy / d * force;
          e.from.vx += fx;
          e.from.vy += fy;
          e.to.vx -= fx;
          e.to.vy -= fy;
        });
        _nodes.forEach(function(n) {
          if (!n.visible) return;
          let cat = n.category;
          let targetX = _W / 2;
          if (cat === "face") targetX = _W * 0.25;
          else if (cat === "behind") targetX = _W * 0.75;
          else if (cat === "both") targetX = _W * 0.5;
          else if (cat === "tuebor_only") targetX = _W * 0.85;
          n.vx += (targetX - n.x) * 2e-3 * alpha;
          n.vy += (_H / 2 - n.y) * 5e-4 * alpha;
        });
        _nodes.forEach(function(n) {
          if (n.fx !== null) {
            n.x = n.fx;
            n.y = n.fy;
            n.vx = 0;
            n.vy = 0;
            return;
          }
          n.vx *= 0.7;
          n.vy *= 0.7;
          n.x += n.vx;
          n.y += n.vy;
          n.x = Math.max(n.r + 10, Math.min(_W - n.r - 10, n.x));
          n.y = Math.max(n.r + 30, Math.min(_H - n.r - 30, n.y));
        });
        iter++;
        draw();
        _animFrame = requestAnimationFrame(tick);
      }
      tick();
    }
    function draw() {
      if (!_ctx) return;
      let ctx = _ctx;
      ctx.save();
      ctx.clearRect(0, 0, _W, _H);
      ctx.translate(_W / 2 + _offset.x, _H / 2 + _offset.y);
      ctx.scale(_scale, _scale);
      ctx.translate(-_W / 2, -_H / 2);
      ctx.font = "bold 11px monospace";
      ctx.textAlign = "center";
      ctx.fillStyle = "rgba(88,166,255,0.25)";
      ctx.fillText("FACE  ENTITIES", _W * 0.25, 18);
      ctx.fillStyle = "rgba(139,148,158,0.25)";
      ctx.fillText("BOTH", _W * 0.5, 18);
      ctx.fillStyle = "rgba(232,93,58,0.25)";
      ctx.fillText("BEHIND  THE  FACE", _W * 0.75, 18);
      ctx.setLineDash([2, 6]);
      ctx.strokeStyle = "rgba(48,54,61,0.5)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(_W * 0.375, 28);
      ctx.lineTo(_W * 0.375, _H - 10);
      ctx.moveTo(_W * 0.625, 28);
      ctx.lineTo(_W * 0.625, _H - 10);
      ctx.stroke();
      ctx.setLineDash([]);
      _edges.forEach(function(e) {
        if (!e.visible) return;
        let focused = _focusId && (e.from.id === _focusId || e.to.id === _focusId);
        ctx.beginPath();
        ctx.moveTo(e.from.x, e.from.y);
        ctx.lineTo(e.to.x, e.to.y);
        if (focused) {
          ctx.strokeStyle = e.color + "aa";
          ctx.lineWidth = 2;
          if (e.edgeType === "behind") {
            ctx.setLineDash([5, 3]);
          }
        } else if (_focusId) {
          ctx.strokeStyle = "rgba(48,54,61,0.06)";
          ctx.lineWidth = 0.5;
        } else {
          let baseAlpha = e.edgeType === "behind" ? "20" : e.edgeType === "face" ? "18" : "0a";
          ctx.strokeStyle = e.color + baseAlpha;
          ctx.lineWidth = e.source === "tuebor" ? 1.2 : 0.7;
          if (e.edgeType === "behind") ctx.setLineDash([4, 4]);
        }
        ctx.stroke();
        ctx.setLineDash([]);
        if (focused) {
          let mx = (e.from.x + e.to.x) / 2;
          let my = (e.from.y + e.to.y) / 2;
          ctx.fillStyle = "rgba(201,209,217,0.5)";
          ctx.font = "8px monospace";
          ctx.textAlign = "center";
          ctx.fillText(e.type.replace(/_/g, " "), mx, my - 4);
        }
      });
      _nodes.forEach(function(n) {
        if (!n.visible) return;
        let focused = n.id === _focusId;
        let hovered = n.id === _hovered;
        let connected = false;
        if (_focusId && !focused) {
          for (let i = 0; i < _edges.length; i++) {
            let e = _edges[i];
            if (!e.visible) continue;
            if (e.from.id === _focusId && e.to.id === n.id || e.to.id === _focusId && e.from.id === n.id) {
              connected = true;
              break;
            }
          }
        }
        let alpha = _focusId ? focused || connected ? 1 : 0.12 : 0.85;
        if (n.in_tuebor) {
          ctx.beginPath();
          ctx.arc(n.x, n.y, n.r + 3, 0, PI2);
          ctx.strokeStyle = TUEBOR_RING + (alpha < 1 ? "33" : "66");
          ctx.lineWidth = 1.5;
          ctx.stroke();
        }
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r, 0, PI2);
        let hex = n.color;
        let fillAlpha = alpha < 1 ? "33" : "cc";
        ctx.fillStyle = hex + fillAlpha;
        ctx.fill();
        if (focused || hovered) {
          ctx.strokeStyle = "#e6edf3";
          ctx.lineWidth = 2;
          ctx.stroke();
        }
        if (n.category === "both") {
          ctx.beginPath();
          ctx.arc(n.x + n.r - 2, n.y - n.r + 2, 3, 0, PI2);
          ctx.fillStyle = "#bc8cff";
          ctx.fill();
        }
        let showLabel = n.r > 5 || focused || connected || hovered || n.tier <= 2;
        if (showLabel && alpha > 0.1) {
          ctx.fillStyle = "rgba(201,209,217," + alpha * 0.9 + ")";
          ctx.font = (focused ? "bold 11px" : "9px") + " monospace";
          ctx.textAlign = n.x < _W * 0.4 ? "right" : n.x > _W * 0.6 ? "left" : "center";
          let lx = n.x < _W * 0.4 ? n.x - n.r - 4 : n.x > _W * 0.6 ? n.x + n.r + 4 : n.x;
          let label = n.label.length > 28 ? n.label.slice(0, 26) + "\u2026" : n.label;
          ctx.fillText(label, lx, n.y + 3);
        }
      });
      if (_focusId && _nodeMap[_focusId]) {
        drawPanel(ctx, _nodeMap[_focusId]);
      }
      drawLegend(ctx);
      ctx.restore();
    }
    function drawPanel(ctx, n) {
      let pw = 360, ph = 170;
      let px = 14, py = _H - ph - 14;
      ctx.fillStyle = "rgba(13,17,23,0.94)";
      ctx.strokeStyle = n.color + "55";
      ctx.lineWidth = 1;
      roundRect(ctx, px, py, pw, ph, 6);
      ctx.fill();
      ctx.stroke();
      ctx.textAlign = "left";
      ctx.fillStyle = "#e6edf3";
      ctx.font = "bold 12px monospace";
      ctx.fillText(n.label.slice(0, 40), px + 10, py + 20);
      ctx.fillStyle = "#8b949e";
      ctx.font = "10px monospace";
      let meta = "tier " + n.tier + " \xB7 " + n.sort_class + " \xB7 " + n.edges + " edges";
      if (n.in_tuebor) meta += " \xB7 \u2696 tuebor";
      if (n.tuebor_type) meta += " (" + n.tuebor_type + ")";
      ctx.fillText(meta, px + 10, py + 36);
      let y = py + 54;
      if (n.behind_entities.length > 0) {
        ctx.fillStyle = "#e85d3a";
        ctx.font = "bold 9px monospace";
        ctx.fillText("BEHIND:", px + 10, y);
        y += 13;
        ctx.font = "9px monospace";
        n.behind_entities.slice(0, 3).forEach(function(b) {
          ctx.fillText("\u2192 " + b.type.replace(/_/g, " ") + ": " + (b.label || b.id).slice(0, 35), px + 18, y);
          y += 12;
        });
        if (n.behind_entities.length > 3) {
          ctx.fillText("  +" + (n.behind_entities.length - 3) + " more", px + 18, y);
          y += 12;
        }
      }
      if (n.face_entities.length > 0) {
        ctx.fillStyle = "#58a6ff";
        ctx.font = "bold 9px monospace";
        ctx.fillText("FACE OF:", px + 10, y);
        y += 13;
        ctx.font = "9px monospace";
        n.face_entities.slice(0, 3).forEach(function(f) {
          ctx.fillText("\u2192 " + f.type.replace(/_/g, " ") + ": " + (f.label || f.id).slice(0, 35), px + 18, y);
          y += 12;
        });
        if (n.face_entities.length > 3) {
          ctx.fillText("  +" + (n.face_entities.length - 3) + " more", px + 18, y);
        }
      }
    }
    function drawLegend(ctx) {
      let lx = _W - 160, ly = 30;
      ctx.fillStyle = "rgba(13,17,23,0.8)";
      roundRect(ctx, lx - 8, ly - 14, 155, 100, 4);
      ctx.fill();
      ctx.font = "9px monospace";
      ctx.textAlign = "left";
      let items = [
        ["#e85d3a", "non-self (hostile)"],
        ["#3fb950", "self (sovereign)"],
        ["#d29922", "partial (mixed)"],
        ["#484f58", "null (unknown)"],
        [TUEBOR_RING, "\u2696 tuebor investigation"]
      ];
      items.forEach(function(item, i) {
        ctx.fillStyle = item[0];
        ctx.beginPath();
        ctx.arc(lx, ly + i * 16, 4, 0, PI2);
        ctx.fill();
        ctx.fillStyle = "#8b949e";
        ctx.fillText(item[1], lx + 10, ly + i * 16 + 3);
      });
    }
    function roundRect(ctx, x, y, w, h, r) {
      ctx.beginPath();
      ctx.moveTo(x + r, y);
      ctx.lineTo(x + w - r, y);
      ctx.quadraticCurveTo(x + w, y, x + w, y + r);
      ctx.lineTo(x + w, y + h - r);
      ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
      ctx.lineTo(x + r, y + h);
      ctx.quadraticCurveTo(x, y + h, x, y + h - r);
      ctx.lineTo(x, y + r);
      ctx.quadraticCurveTo(x, y, x + r, y);
      ctx.closePath();
    }
    function screenToWorld(sx, sy) {
      return {
        x: (sx - _W / 2 - _offset.x) / _scale + _W / 2,
        y: (sy - _H / 2 - _offset.y) / _scale + _H / 2
      };
    }
    function hitTest(ex, ey) {
      let r = _canvas.getBoundingClientRect();
      let dpr = window.devicePixelRatio || 1;
      let sx = (ex - r.left) * dpr;
      let sy = (ey - r.top) * dpr;
      let w = screenToWorld(sx, sy);
      for (let i = _nodes.length - 1; i >= 0; i--) {
        let n = _nodes[i];
        if (!n.visible) continue;
        let dx = w.x - n.x, dy = w.y - n.y;
        if (dx * dx + dy * dy < (n.r + 5) * (n.r + 5)) return n;
      }
      return null;
    }
    function onDown(e) {
      let hit = hitTest(e.clientX, e.clientY);
      if (hit) {
        _focusId = hit.id === _focusId ? null : hit.id;
        _dragNode = hit;
        hit.fx = hit.x;
        hit.fy = hit.y;
        _canvas.style.cursor = "grabbing";
        draw();
        return;
      }
      _focusId = null;
      _dragging = true;
      _dragStart = { x: e.clientX - _offset.x, y: e.clientY - _offset.y };
      _canvas.style.cursor = "grabbing";
      draw();
    }
    function onMove(e) {
      if (_dragNode) {
        let r = _canvas.getBoundingClientRect();
        let dpr = window.devicePixelRatio || 1;
        let sx = (e.clientX - r.left) * dpr;
        let sy = (e.clientY - r.top) * dpr;
        let w = screenToWorld(sx, sy);
        _dragNode.x = _dragNode.fx = w.x;
        _dragNode.y = _dragNode.fy = w.y;
        draw();
        return;
      }
      if (_dragging && _dragStart) {
        _offset.x = e.clientX - _dragStart.x;
        _offset.y = e.clientY - _dragStart.y;
        draw();
        return;
      }
      let hit = hitTest(e.clientX, e.clientY);
      let newH = hit ? hit.id : null;
      if (newH !== _hovered) {
        _hovered = newH;
        _canvas.style.cursor = hit ? "pointer" : "grab";
        draw();
      }
    }
    function onUp() {
      if (_dragNode) {
        _dragNode.fx = null;
        _dragNode.fy = null;
        _dragNode = null;
      }
      _dragging = false;
      _dragStart = null;
      _canvas.style.cursor = _hovered ? "pointer" : "grab";
    }
    function onWheel(e) {
      e.preventDefault();
      let factor = e.deltaY > 0 ? 0.92 : 1.08;
      _scale = Math.max(0.15, Math.min(6, _scale * factor));
      draw();
    }
    function onDbl(e) {
      let hit = hitTest(e.clientX, e.clientY);
      if (hit) {
        _focusId = hit.id === _focusId ? null : hit.id;
        draw();
      }
    }
    function show() {
      let existing = document.getElementById("network-fold-wrap");
      if (existing) {
        existing.style.display = "block";
        resize();
        return;
      }
      let wrap = document.createElement("div");
      wrap.id = "network-fold-wrap";
      wrap.style.cssText = "position:fixed;top:3%;left:3%;width:94%;height:90%;z-index:200;border:1px solid rgba(90,184,122,0.3);border-radius:8px;backdrop-filter:blur(12px);background:rgba(13,17,23,.95)";
      let header = document.createElement("div");
      header.style.cssText = "position:absolute;top:0;left:0;right:0;height:28px;display:flex;align-items:center;justify-content:space-between;padding:0 12px;z-index:201";
      let title = document.createElement("span");
      title.style.cssText = "color:#58a6ff;font:bold 11px monospace";
      title.textContent = "\u{1F9EC} NETWORK FOLD \u2014 face entities \u2194 those behind them";
      header.appendChild(title);
      let close = document.createElement("button");
      close.textContent = "\xD7";
      close.style.cssText = "background:none;border:none;color:#8b949e;font-size:20px;cursor:pointer;padding:0 4px";
      close.onclick = hide;
      header.appendChild(close);
      wrap.appendChild(header);
      document.body.appendChild(wrap);
      init(wrap);
    }
    function hide() {
      let wrap = document.getElementById("network-fold-wrap");
      if (wrap) wrap.style.display = "none";
      if (_animFrame) cancelAnimationFrame(_animFrame);
      _simRunning = false;
    }
    window._networkFold = { show, hide };
    boot = function() {
      init();
    };
  })();
  var api = {
    v: 2,
    rna: true,
    boot: () => boot(),
    stack: STACK_LAW
  };
  register("network-fold", api);
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", () => boot());
  else boot();
})();
