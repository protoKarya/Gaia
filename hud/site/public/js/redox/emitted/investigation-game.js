/* MEITOU protein · emitted from RNA petals/investigation-game.ts · do not hand-edit */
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

  // src/petals/investigation-game.ts
  var boot = () => {
  };
  (function() {
    let STORAGE_KEY = "detroit_investigation";
    let GRAPH_URL = "/graph.json";
    let PROGRESS_URL = "/investigation.json";
    let canvas, ctx, nodes, edges, width, height, dpr;
    let simulation = { nodes: [], edges: [] };
    let communityData = null;
    let personalState = loadPersonal();
    let hoveredNode = null;
    let animFrame = null;
    let COLORS = {
      actor: { fill: "#e74c3c", dim: "#3d1a1a" },
      entity: { fill: "#f1c40f", dim: "#3d3510" },
      institution: { fill: "#58a6ff", dim: "#1a2d42" },
      edge: { normal: "#21262d", hot: "#58a6ff", traversed: "#30363d" }
    };
    let TIER_SIZE = { 1: 14, 2: 10, 3: 8, 4: 7, 5: 6, "none": 5 };
    function loadPersonal() {
      try {
        let d = JSON.parse(localStorage.getItem(STORAGE_KEY));
        if (d && d.visited) return d;
      } catch (e) {
      }
      return { visited: [], journal: [], started: (/* @__PURE__ */ new Date()).toISOString() };
    }
    function savePersonal() {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(personalState));
      } catch (e) {
      }
    }
    function recordVisit(pageUrl) {
      if (!pageUrl) return;
      let clean = pageUrl.replace(/\/$/, "").toLowerCase();
      if (personalState.visited.indexOf(clean) === -1) {
        personalState.visited.push(clean);
        personalState.journal.push({
          page: clean,
          time: (/* @__PURE__ */ new Date()).toISOString()
        });
        savePersonal();
      }
    }
    recordVisit(window.location.pathname);
    function isDiscovered(node) {
      if (!node.page) return false;
      let clean = node.page.replace(/\/$/, "").toLowerCase();
      return personalState.visited.indexOf(clean) !== -1;
    }
    function communityHeat(node) {
      if (!communityData || !communityData.node_visits) return 0;
      return communityData.node_visits[node.id] || 0;
    }
    function edgeHeat(edge) {
      if (!communityData || !communityData.hot_paths) return 0;
      for (let i = 0; i < communityData.hot_paths.length; i++) {
        let hp = communityData.hot_paths[i];
        if (hp.from === edge.source && hp.to === edge.target || hp.from === edge.target && hp.to === edge.source) {
          return hp.visits || 0;
        }
      }
      return 0;
    }
    function initSimulation(graphData) {
      let nodeMap = {};
      simulation.nodes = graphData.nodes.map(function(n, i) {
        let angle = i / graphData.nodes.length * Math.PI * 2;
        let r = Math.min(width, height) * 0.35;
        let sn = {
          id: n.id,
          label: n.label,
          type: n.type,
          tier: n.tier || "none",
          page: n.page || null,
          x: width / 2 + Math.cos(angle) * r * (0.5 + Math.random() * 0.5),
          y: height / 2 + Math.sin(angle) * r * (0.5 + Math.random() * 0.5),
          vx: 0,
          vy: 0,
          _orig: n
        };
        nodeMap[n.id] = sn;
        return sn;
      });
      simulation.edges = [];
      graphData.edges.forEach(function(e) {
        if (nodeMap[e.source] && nodeMap[e.target]) {
          simulation.edges.push({
            source: nodeMap[e.source],
            target: nodeMap[e.target],
            type: e.type,
            weight: e.weight || 1,
            _orig: e
          });
        }
      });
      for (let tick = 0; tick < 200; tick++) {
        stepForce(0.3 * Math.max(0.01, 1 - tick / 200));
      }
    }
    function stepForce(alpha) {
      let ns = simulation.nodes;
      let es = simulation.edges;
      let k = Math.sqrt(width * height / ns.length) * 0.8;
      let i, j, dx, dy, dist, force, n1, n2;
      for (i = 0; i < ns.length; i++) {
        for (j = i + 1; j < ns.length; j++) {
          dx = ns[j].x - ns[i].x;
          dy = ns[j].y - ns[i].y;
          dist = Math.sqrt(dx * dx + dy * dy) || 1;
          force = k * k / dist * alpha;
          ns[i].vx -= dx / dist * force;
          ns[i].vy -= dy / dist * force;
          ns[j].vx += dx / dist * force;
          ns[j].vy += dy / dist * force;
        }
      }
      for (i = 0; i < es.length; i++) {
        n1 = es[i].source;
        n2 = es[i].target;
        dx = n2.x - n1.x;
        dy = n2.y - n1.y;
        dist = Math.sqrt(dx * dx + dy * dy) || 1;
        force = dist / k * alpha * 0.3;
        n1.vx += dx / dist * force;
        n1.vy += dy / dist * force;
        n2.vx -= dx / dist * force;
        n2.vy -= dy / dist * force;
      }
      for (i = 0; i < ns.length; i++) {
        ns[i].vx += (width / 2 - ns[i].x) * alpha * 0.01;
        ns[i].vy += (height / 2 - ns[i].y) * alpha * 0.01;
      }
      let pad = 30;
      for (i = 0; i < ns.length; i++) {
        ns[i].x += ns[i].vx;
        ns[i].y += ns[i].vy;
        ns[i].vx *= 0.6;
        ns[i].vy *= 0.6;
        ns[i].x = Math.max(pad, Math.min(width - pad, ns[i].x));
        ns[i].y = Math.max(pad, Math.min(height - pad, ns[i].y));
      }
    }
    function draw() {
      ctx.clearRect(0, 0, width * dpr, height * dpr);
      ctx.save();
      ctx.scale(dpr, dpr);
      let maxHeat = 1;
      if (communityData && communityData.hot_paths) {
        communityData.hot_paths.forEach(function(hp) {
          if (hp.visits > maxHeat) maxHeat = hp.visits;
        });
      }
      simulation.edges.forEach(function(e) {
        let heat = edgeHeat(e._orig);
        let srcDisc = isDiscovered(e.source);
        let tgtDisc = isDiscovered(e.target);
        if (heat > 0) {
          let intensity = Math.min(1, heat / maxHeat);
          ctx.strokeStyle = "rgba(88,166,255," + (0.15 + intensity * 0.6) + ")";
          ctx.lineWidth = 0.5 + intensity * 2;
        } else if (srcDisc && tgtDisc) {
          ctx.strokeStyle = "rgba(88,166,255,0.3)";
          ctx.lineWidth = 1;
        } else {
          ctx.strokeStyle = "rgba(48,54,61,0.4)";
          ctx.lineWidth = 0.5;
        }
        ctx.beginPath();
        ctx.moveTo(e.source.x, e.source.y);
        ctx.lineTo(e.target.x, e.target.y);
        ctx.stroke();
      });
      simulation.nodes.forEach(function(n) {
        let discovered = isDiscovered(n);
        let heat = communityHeat(n);
        let c = COLORS[n.type] || COLORS.institution;
        let r = TIER_SIZE[n.tier] || 5;
        if (n === hoveredNode) {
          ctx.shadowColor = c.fill;
          ctx.shadowBlur = 12;
          ctx.fillStyle = c.fill;
          r *= 1.4;
        } else if (discovered) {
          ctx.shadowColor = c.fill;
          ctx.shadowBlur = 6;
          ctx.fillStyle = c.fill;
        } else if (heat > 0) {
          ctx.shadowBlur = 0;
          let a = Math.min(0.8, 0.3 + heat * 0.05);
          ctx.fillStyle = c.fill.replace(")", "," + a + ")").replace("rgb", "rgba");
          if (c.fill.charAt(0) === "#") {
            let rgb = hexToRgb(c.fill);
            ctx.fillStyle = "rgba(" + rgb.r + "," + rgb.g + "," + rgb.b + "," + a + ")";
          }
        } else {
          ctx.shadowBlur = 0;
          ctx.fillStyle = c.dim;
        }
        ctx.beginPath();
        ctx.arc(n.x, n.y, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.shadowBlur = 0;
        if (discovered || n === hoveredNode) {
          ctx.font = (n === hoveredNode ? "bold " : "") + "10px system-ui, sans-serif";
          ctx.fillStyle = "#e8e8e8";
          ctx.textAlign = "center";
          ctx.fillText(n.label, n.x, n.y - r - 4);
        }
      });
      ctx.restore();
    }
    function hexToRgb(hex) {
      let result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
      return result ? {
        r: parseInt(result[1], 16),
        g: parseInt(result[2], 16),
        b: parseInt(result[3], 16)
      } : { r: 200, g: 200, b: 200 };
    }
    function getNodeAt(mx, my) {
      for (let i = simulation.nodes.length - 1; i >= 0; i--) {
        let n = simulation.nodes[i];
        let r = (TIER_SIZE[n.tier] || 5) + 4;
        let dx = mx - n.x, dy = my - n.y;
        if (dx * dx + dy * dy < r * r) return n;
      }
      return null;
    }
    function updateUI() {
      let personalCount = 0;
      let totalNodes = simulation.nodes.length;
      simulation.nodes.forEach(function(n) {
        if (isDiscovered(n)) personalCount++;
      });
      let el = document.getElementById("game-personal");
      if (el) el.textContent = personalCount + " / " + totalNodes;
      if (communityData) {
        let cp = communityData.nodes_discovered || 0;
        let ct = communityData.nodes_total || totalNodes;
        let pct = Math.round(cp / ct * 100);
        let gel = document.getElementById("game-explored");
        if (gel) gel.textContent = cp + " / " + ct + " (" + pct + "%)";
        let bar = document.getElementById("game-progress-fill");
        if (bar) bar.style.width = pct + "%";
        let se = document.getElementById("stat-explored");
        let sp = document.getElementById("stat-explored-pct");
        if (se && sp) {
          se.style.display = "";
          sp.textContent = pct + "%";
        }
        let te = document.getElementById("game-targets");
        if (te && communityData.targets_404) {
          te.textContent = communityData.targets_404.length + " clues";
        }
      }
      let journal = document.getElementById("game-journal");
      let entries = document.getElementById("journal-entries");
      if (journal && entries && personalState.journal.length > 0) {
        journal.style.display = "";
        entries.innerHTML = "";
        personalState.journal.slice(-10).reverse().forEach(function(j) {
          let d = document.createElement("div");
          d.style.padding = "0.2em 0";
          d.style.borderBottom = "1px solid let(--border, #21262d)";
          let t = new Date(j.time);
          let ts = t.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
          d.textContent = ts + " \u2014 " + j.page;
          entries.appendChild(d);
        });
      }
    }
    function loadGraph() {
      fetch(GRAPH_URL).then(function(r) {
        return r.json();
      }).then(function(data) {
        nodes = data.nodes;
        edges = data.edges;
        initSimulation(data);
        draw();
        updateUI();
      }).catch(function(e) {
        console.warn("investigation-game: could not load graph.json", e);
      });
    }
    function loadProgress() {
      fetch(PROGRESS_URL, { cache: "no-store" }).then(function(r) {
        return r.json();
      }).then(function(data) {
        communityData = data;
        updateUI();
        draw();
      }).catch(function() {
      });
    }
    function init() {
      let container = document.getElementById("investigation-canvas");
      canvas = document.getElementById("game-canvas");
      if (!container || !canvas) return;
      dpr = window.devicePixelRatio || 1;
      let rect = container.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = width + "px";
      canvas.style.height = height + "px";
      ctx = canvas.getContext("2d");
      canvas.addEventListener("mousemove", function(e) {
        let rect2 = canvas.getBoundingClientRect();
        let mx = e.clientX - rect2.left;
        let my = e.clientY - rect2.top;
        let node = getNodeAt(mx, my);
        if (node !== hoveredNode) {
          hoveredNode = node;
          canvas.style.cursor = node && node.page ? "pointer" : "default";
          draw();
        }
      });
      canvas.addEventListener("click", function(e) {
        let rect2 = canvas.getBoundingClientRect();
        let mx = e.clientX - rect2.left;
        let my = e.clientY - rect2.top;
        let node = getNodeAt(mx, my);
        if (node && node.page) {
          window.location.href = node.page;
        }
      });
      canvas.addEventListener("mouseleave", function() {
        if (hoveredNode) {
          hoveredNode = null;
          draw();
        }
      });
      window.addEventListener("resize", function() {
        let rect2 = container.getBoundingClientRect();
        width = rect2.width;
        height = rect2.height;
        canvas.width = width * dpr;
        canvas.height = height * dpr;
        canvas.style.width = width + "px";
        canvas.style.height = height + "px";
        if (simulation.nodes.length) {
          let scaleX = width / (canvas._lastW || width);
          let scaleY = height / (canvas._lastH || height);
          simulation.nodes.forEach(function(n) {
            n.x *= scaleX;
            n.y *= scaleY;
          });
          draw();
        }
        canvas._lastW = width;
        canvas._lastH = height;
      });
      canvas._lastW = width;
      canvas._lastH = height;
      loadGraph();
      loadProgress();
      setInterval(loadProgress, 3e4);
    }
    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", init);
    } else {
      init();
    }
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
  register("investigation-game", api);
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", () => boot());
  else boot();
})();
