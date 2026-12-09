/* MEITOU protein · emitted from RNA petals/network-graph.ts · do not hand-edit */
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

  // src/petals/network-graph.ts
  var boot = () => {
  };
  (function() {
    let DN = window.DETROIT_NETWORK || {};
    let COLORS = DN.nodeColors || {};
    let LINK_COLORS = DN.edgeColors || {};
    let NEXUS_COLORS = DN.nexusColors || {};
    let FLOW_COLORS = DN.flowColors || {};
    let FLOW_ICONS = DN.flowIcons || {};
    let OWNERSHIP_GROUPS = DN.ownershipGroups || [];
    let ADDRESS_CLUSTERS = DN.addressClusters || [];
    let OVERSIGHT_CYCLES = DN.oversightCycles || [];
    let COMMUNITIES = DN.communities || [];
    let SORT_COLORS = DN.sortColors || {
      "non-self": "#e74c3c",
      "self": "#27ae60",
      "null": "#7f8c8d",
      "partial": "#f39c12",
      "other": "#3498db",
      "unknown": "rgba(128,128,128,0.3)"
    };
    let SORT_RADIUS = { "non-self": 0.2, "partial": 0.35, "null": 0.5, "self": 0.65, "other": 0.8, "unknown": 0.9 };
    let classificationData = null;
    let bodyLevel = 0;
    let showSort = false;
    let activeNexus = { education: true, political: true, enforcement: true, weaponization: true, legislative: true };
    let showOwnership = false, showAddress = false, showCycles = false;
    let activeFlows = null, activeDynasty = null;
    let collapseStrategy = null;
    let expandedGroups = {};
    let DYNASTY_COLORS = { kilpatrick: "#a855f7", stallworth: "#f59e0b", sabree: "#60a5fa", banks_flenory: "#ef4444", mayoral: "#94a3b8" };
    let DYNASTY_LABELS = { kilpatrick: "Kilpatrick", stallworth: "Stallworth", sabree: "Sabree", banks_flenory: "Banks/BMF", mayoral: "Mayors" };
    function svgEl(tag, attrs, parent) {
      let el = document.createElementNS("http://www.w3.org/2000/svg", tag);
      if (attrs) Object.keys(attrs).forEach(function(k) {
        el.setAttribute(k, attrs[k]);
      });
      if (parent) parent.appendChild(el);
      return el;
    }
    function svgText(text, attrs, parent) {
      let el = svgEl("text", attrs, parent);
      el.textContent = text;
      return el;
    }
    function convexHull(points) {
      if (points.length < 3) return points;
      points.sort(function(a, b) {
        return a[0] - b[0] || a[1] - b[1];
      });
      let lower = [], upper = [];
      for (let i = 0; i < points.length; i++) {
        while (lower.length >= 2 && cross(lower[lower.length - 2], lower[lower.length - 1], points[i]) <= 0) lower.pop();
        lower.push(points[i]);
      }
      for (let i = points.length - 1; i >= 0; i--) {
        while (upper.length >= 2 && cross(upper[upper.length - 2], upper[upper.length - 1], points[i]) <= 0) upper.pop();
        upper.push(points[i]);
      }
      upper.pop();
      lower.pop();
      return lower.concat(upper);
    }
    function cross(O, A, B) {
      return (A[0] - O[0]) * (B[1] - O[1]) - (A[1] - O[1]) * (B[0] - O[0]);
    }
    function buildControls(ctx) {
      let c = ctx.container, data = ctx.data;
      let controls = c.querySelector(".graph-controls");
      if (controls) {
        ctx.controls = controls;
        return;
      }
      controls = document.createElement("div");
      controls.className = "graph-controls";
      controls.style.cssText = "display:flex;gap:8px;flex-wrap:wrap;margin-bottom:12px;align-items:center;";
      function addLabel(text) {
        let s = document.createElement("span");
        s.textContent = text;
        s.style.cssText = "font-size:12px;font-weight:600;opacity:0.7;margin-right:4px;";
        controls.appendChild(s);
      }
      function addSep() {
        let s = document.createElement("span");
        s.style.cssText = "width:1px;height:20px;background:rgba(128,128,128,0.3);margin:0 4px;";
        controls.appendChild(s);
      }
      function addBtn(label, style, onClick) {
        let b = document.createElement("button");
        b.textContent = label;
        b.style.cssText = style;
        b.addEventListener("click", onClick);
        controls.appendChild(b);
        return b;
      }
      let btnBase = "padding:4px 12px;border-radius:14px;font-size:11px;font-weight:600;cursor:pointer;transition:all 0.2s;";
      addLabel("Nexus overlay:");
      let nexusLabels = { education: "Education", political: "Political", enforcement: "Enforcement", weaponization: "Weaponization", legislative: "Legislative" };
      ["education", "political", "enforcement", "weaponization", "legislative"].forEach(function(nx) {
        let btn = addBtn(
          nexusLabels[nx],
          btnBase + "border:2px solid " + NEXUS_COLORS[nx] + ";background:" + NEXUS_COLORS[nx] + ";color:#fff;",
          function() {
            activeNexus[nx] = !activeNexus[nx];
            btn.style.background = activeNexus[nx] ? NEXUS_COLORS[nx] : "transparent";
            btn.style.color = activeNexus[nx] ? "#fff" : NEXUS_COLORS[nx];
            renderGraph(c, data);
          }
        );
        btn.dataset.nexus = nx;
      });
      let allBtn = addBtn(
        "All",
        btnBase + "border:2px solid #7f8c8d;background:transparent;color:#7f8c8d;",
        function() {
          Object.keys(activeNexus).forEach(function(k) {
            activeNexus[k] = true;
          });
          controls.querySelectorAll("[data-nexus]").forEach(function(b) {
            b.style.background = NEXUS_COLORS[b.dataset.nexus];
            b.style.color = "#fff";
          });
          renderGraph(c, data);
        }
      );
      addSep();
      let ownerBtn = addBtn(
        "\u2B21 Ownership",
        btnBase + "border:2px solid rgba(192,57,43,0.5);background:transparent;color:#c0392b;",
        function() {
          showOwnership = !showOwnership;
          ownerBtn.style.background = showOwnership ? "rgba(192,57,43,0.15)" : "transparent";
          renderGraph(c, data);
        }
      );
      let addrBtn = addBtn(
        "\u{1F4CD} Addresses",
        btnBase + "border:2px solid rgba(211,84,0,0.5);background:transparent;color:#d35400;",
        function() {
          showAddress = !showAddress;
          addrBtn.style.background = showAddress ? "rgba(211,84,0,0.15)" : "transparent";
          renderGraph(c, data);
        }
      );
      let cycBtn = addBtn(
        "\u27F3 Cycles",
        btnBase + "border:2px solid rgba(230,126,34,0.5);background:transparent;color:#e67e22;",
        function() {
          showCycles = !showCycles;
          cycBtn.style.background = showCycles ? "rgba(230,126,34,0.15)" : "transparent";
          renderGraph(c, data);
        }
      );
      addSep();
      let dynastyKeys = Object.keys(DYNASTY_COLORS);
      if (dynastyKeys.length) {
        addLabel("Dynasty:");
        dynastyKeys.forEach(function(dk) {
          let db = addBtn(
            DYNASTY_LABELS[dk] || dk,
            btnBase + "border:2px solid " + DYNASTY_COLORS[dk] + ";background:transparent;color:" + DYNASTY_COLORS[dk] + ";",
            function() {
              activeDynasty = activeDynasty === dk ? null : dk;
              dynastyKeys.forEach(function(k) {
                let el = controls.querySelector('[data-dynasty="' + k + '"]');
                if (el) {
                  el.style.background = activeDynasty === k ? DYNASTY_COLORS[k] : "transparent";
                  el.style.color = activeDynasty === k ? "#fff" : DYNASTY_COLORS[k];
                }
              });
              renderGraph(c, data);
            }
          );
          db.dataset.dynasty = dk;
        });
      }
      addSep();
      addLabel("Flow:");
      Object.keys(FLOW_COLORS).forEach(function(ft) {
        let fb = addBtn(
          FLOW_ICONS[ft] + " " + ft.charAt(0).toUpperCase() + ft.slice(1),
          btnBase + "border:2px solid " + FLOW_COLORS[ft] + ";background:transparent;color:" + FLOW_COLORS[ft] + ";",
          function() {
            if (!activeFlows) activeFlows = {};
            activeFlows[ft] = !activeFlows[ft];
            fb.style.background = activeFlows[ft] ? FLOW_COLORS[ft] + "22" : "transparent";
            if (!Object.values(activeFlows).some(function(v) {
              return v;
            })) activeFlows = null;
            renderGraph(c, data);
          }
        );
        fb.dataset.flow = ft;
      });
      addSep();
      addLabel("Collapse:");
      let collapseWrap = document.createElement("span");
      collapseWrap.style.position = "relative";
      let collapseBtn = addBtn(
        collapseStrategy ? "\u25BE " + collapseStrategy : "\u25B8 None",
        btnBase + "border:2px solid #7f8c8d;background:transparent;color:#7f8c8d;",
        function() {
          collapseMenu.style.display = collapseMenu.style.display === "block" ? "none" : "block";
        }
      );
      collapseWrap.appendChild(collapseBtn);
      let collapseMenu = document.createElement("div");
      collapseMenu.style.cssText = "display:none;position:absolute;top:100%;left:0;background:#1a1a2e;border:1px solid #30363d;border-radius:6px;z-index:100;min-width:140px;padding:4px 0;";
      [
        { key: null, label: "None" },
        { key: "community", label: "Community" },
        { key: "ownership", label: "Ownership" },
        { key: "address", label: "Address" },
        { key: "dynasty", label: "Dynasty" }
      ].forEach(function(opt) {
        let item = document.createElement("div");
        item.textContent = (collapseStrategy === opt.key ? "\u25CF " : "\u25CB ") + opt.label;
        item.style.cssText = "padding:4px 12px;font-size:11px;cursor:pointer;color:#c9d1d9;";
        item.addEventListener("mouseenter", function() {
          item.style.background = "rgba(88,166,255,0.1)";
        });
        item.addEventListener("mouseleave", function() {
          item.style.background = "transparent";
        });
        item.addEventListener("click", function() {
          collapseStrategy = opt.key;
          expandedGroups = {};
          collapseMenu.style.display = "none";
          collapseBtn.textContent = opt.key ? "\u25BE " + opt.key : "\u25B8 None";
          renderGraph(c, data);
        });
        collapseMenu.appendChild(item);
      });
      collapseWrap.appendChild(collapseMenu);
      controls.appendChild(collapseWrap);
      addSep();
      let sortBtn = addBtn(
        "\u25C9 Sort",
        btnBase + "border:2px solid #e67e22;background:transparent;color:#e67e22;",
        function() {
          showSort = !showSort;
          sortBtn.style.background = showSort ? "#e67e2222" : "transparent";
          renderGraph(c, data);
        }
      );
      c.insertBefore(controls, c.firstChild);
      ctx.controls = controls;
    }
    function filterAndCollapse(ctx) {
      let data = ctx.data;
      let anyActive = Object.values(activeNexus).some(function(v) {
        return v;
      });
      ctx.filteredNodes = data.nodes.filter(function(n) {
        if (!anyActive) return true;
        return !n.nexus || !n.nexus.length || n.nexus.some(function(nx) {
          return activeNexus[nx];
        });
      });
      let visibleIds = {};
      ctx.filteredNodes.forEach(function(n) {
        visibleIds[n.id] = true;
      });
      ctx.filteredLinks = data.links.filter(function(l) {
        return visibleIds[l.source] && visibleIds[l.target];
      });
      if (!collapseStrategy) return;
      let groups = [];
      if (collapseStrategy === "community") {
        groups = COMMUNITIES.map(function(c) {
          return { id: "comm_" + c.id, label: c.label, members: c.members, color: c.color };
        });
      } else if (collapseStrategy === "ownership") {
        groups = OWNERSHIP_GROUPS.map(function(g) {
          return { id: "own_" + g.id, label: g.label, members: g.members, color: "#e74c3c" };
        });
      } else if (collapseStrategy === "address") {
        groups = ADDRESS_CLUSTERS.map(function(a) {
          return { id: "addr_" + a.id, label: a.label, members: a.members, color: "#d35400" };
        });
      } else if (collapseStrategy === "dynasty") {
        let dynGroups = {};
        ctx.filteredNodes.forEach(function(n) {
          let dy = n.dynasty || "_ungrouped";
          if (!dynGroups[dy]) dynGroups[dy] = [];
          dynGroups[dy].push(n.id);
        });
        Object.keys(dynGroups).forEach(function(dy) {
          if (dy === "_ungrouped" || dynGroups[dy].length < 2) return;
          groups.push({ id: "dyn_" + dy, label: (DYNASTY_LABELS[dy] || dy) + " dynasty", members: dynGroups[dy], color: DYNASTY_COLORS[dy] || "#7f8c8d" });
        });
      }
      let nodeToGroup = {}, groupedNodeIds = {};
      groups.forEach(function(g) {
        if (expandedGroups[g.id]) return;
        g.members.forEach(function(mid) {
          if (visibleIds[mid]) {
            nodeToGroup[mid] = g.id;
            groupedNodeIds[mid] = true;
          }
        });
      });
      let superNodes = [];
      groups.forEach(function(g) {
        if (expandedGroups[g.id]) return;
        let memberNodes = g.members.filter(function(m) {
          return visibleIds[m];
        });
        if (!memberNodes.length) return;
        let edgeCount = 0;
        ctx.filteredLinks.forEach(function(l) {
          if (nodeToGroup[l.source] === g.id || nodeToGroup[l.target] === g.id) edgeCount++;
        });
        superNodes.push({
          id: g.id,
          label: g.label,
          tier: 3,
          type: "super",
          detail: memberNodes.length + " nodes, " + edgeCount + " connections",
          url: null,
          nexus: [],
          dynasty: null,
          era: null,
          community: -1,
          _isSuper: true,
          _members: memberNodes,
          _color: g.color,
          _memberCount: memberNodes.length
        });
      });
      ctx.filteredNodes = ctx.filteredNodes.filter(function(n) {
        return !groupedNodeIds[n.id];
      }).concat(superNodes);
      visibleIds = {};
      ctx.filteredNodes.forEach(function(n) {
        visibleIds[n.id] = true;
      });
      ctx.filteredLinks = ctx.filteredLinks.map(function(l) {
        return {
          source: nodeToGroup[l.source] || l.source,
          target: nodeToGroup[l.target] || l.target,
          type: l.type,
          flow: l.flow,
          label: l.label,
          amount: l.amount
        };
      }).filter(function(l) {
        return l.source !== l.target && visibleIds[l.source] && visibleIds[l.target];
      });
      let edgeKey = {}, deduped = [];
      ctx.filteredLinks.forEach(function(l) {
        let k = l.source < l.target ? l.source + "|" + l.target : l.target + "|" + l.source;
        if (!edgeKey[k]) {
          edgeKey[k] = { source: l.source, target: l.target, type: l.type, flow: l.flow, label: "", amount: null, _count: 1 };
          deduped.push(edgeKey[k]);
        } else {
          edgeKey[k]._count++;
          if (l.amount && (!edgeKey[k].amount || l.amount > edgeKey[k].amount)) edgeKey[k].amount = l.amount;
        }
      });
      deduped.forEach(function(l) {
        if (l._count > 1) l.label = l._count + " connections";
      });
      ctx.filteredLinks = deduped;
    }
    function layoutForce(ctx) {
      let w = ctx.width, h = ctx.height, fn = ctx.filteredNodes, fl = ctx.filteredLinks;
      ctx.nodes = fn.map(function(n, i) {
        let angle = 2 * Math.PI * i / fn.length;
        let radius = Math.min(w, h) * 0.35;
        return Object.assign({}, n, {
          x: w / 2 + radius * Math.cos(angle) * (0.5 + n.tier * 0.12),
          y: h / 2 + radius * Math.sin(angle) * (0.5 + n.tier * 0.12),
          vx: 0,
          vy: 0
        });
      });
      let nodeMap = {};
      ctx.nodeMap = nodeMap;
      ctx.nodes.forEach(function(n) {
        nodeMap[n.id] = n;
      });
      let hasSuper = ctx.nodes.some(function(n) {
        return n._isSuper;
      });
      let repulsion = hasSuper ? 28e3 : 18e3, idealDist = hasSuper ? 240 : 180;
      ctx.gaiaCore = null;
      ctx.maxDeg = 0;
      let degMap = {};
      fl.forEach(function(l) {
        degMap[l.source] = (degMap[l.source] || 0) + 1;
        degMap[l.target] = (degMap[l.target] || 0) + 1;
      });
      ctx.nodes.forEach(function(n) {
        let d = degMap[n.id] || 0;
        if (d > ctx.maxDeg) {
          ctx.maxDeg = d;
          ctx.gaiaCore = n;
        }
      });
      for (let iter = 0; iter < 100; iter++) {
        for (let i = 0; i < ctx.nodes.length; i++) {
          for (let j = i + 1; j < ctx.nodes.length; j++) {
            let dx = ctx.nodes[j].x - ctx.nodes[i].x, dy = ctx.nodes[j].y - ctx.nodes[i].y;
            let dist = Math.sqrt(dx * dx + dy * dy) || 1;
            let force = repulsion / (dist * dist);
            let fx = dx / dist * force, fy = dy / dist * force;
            ctx.nodes[i].vx -= fx;
            ctx.nodes[i].vy -= fy;
            ctx.nodes[j].vx += fx;
            ctx.nodes[j].vy += fy;
          }
        }
        fl.forEach(function(link) {
          let s = nodeMap[link.source], t = nodeMap[link.target];
          if (!s || !t) return;
          let dx = t.x - s.x, dy = t.y - s.y, dist = Math.sqrt(dx * dx + dy * dy) || 1;
          let force = (dist - idealDist) * 0.015, fx = dx / dist * force, fy = dy / dist * force;
          s.vx += fx;
          s.vy += fy;
          t.vx -= fx;
          t.vy -= fy;
        });
        let gcx = ctx.gaiaCore ? ctx.gaiaCore.x : w / 2, gcy = ctx.gaiaCore ? ctx.gaiaCore.y : h / 2;
        let baseR = Math.min(w, h) * 0.35;
        ctx.nodes.forEach(function(n) {
          if (showSort && bodyLevel >= 1 && n !== ctx.gaiaCore) {
            let orbitR = baseR * (SORT_RADIUS[n.classification || "unknown"] || 0.9);
            let dx = n.x - gcx, dy = n.y - gcy, dist = Math.sqrt(dx * dx + dy * dy) || 1;
            n.vx += (gcx + dx / dist * orbitR - n.x) * 3e-3;
            n.vy += (gcy + dy / dist * orbitR - n.y) * 3e-3;
          }
          n.vx += (w / 2 - n.x) * 4e-3;
          n.vy += (h / 2 - n.y) * 4e-3;
          n.x += n.vx * 0.3;
          n.y += n.vy * 0.3;
          n.vx *= 0.78;
          n.vy *= 0.78;
          n.x = Math.max(90, Math.min(w - 90, n.x));
          n.y = Math.max(50, Math.min(h - 50, n.y));
        });
      }
      ctx.adjacency = {};
      ctx.nodes.forEach(function(n) {
        ctx.adjacency[n.id] = /* @__PURE__ */ new Set();
      });
      fl.forEach(function(l) {
        if (ctx.adjacency[l.source]) ctx.adjacency[l.source].add(l.target);
        if (ctx.adjacency[l.target]) ctx.adjacency[l.target].add(l.source);
      });
    }
    function drawHulls(ctx) {
      let svg = ctx.svg, nm = ctx.nodeMap;
      function drawHullGroup(items, padSize) {
        items.forEach(function(group) {
          let pts = [];
          group.members.forEach(function(mid) {
            if (nm[mid]) {
              let n = nm[mid], p = padSize;
              pts.push([n.x - p, n.y - p], [n.x + p, n.y - p], [n.x - p, n.y + p], [n.x + p, n.y + p]);
            }
          });
          if (pts.length < 6) return;
          let hull = convexHull(pts);
          let pathD = "M " + hull.map(function(p) {
            return p[0] + "," + p[1];
          }).join(" L ") + " Z";
          let hp = svgEl("path", {
            d: pathD,
            fill: group.color,
            stroke: group.stroke,
            "stroke-width": "2",
            "stroke-dasharray": "6,4"
          }, svg);
          let title = svgEl("title", {}, hp);
          title.textContent = group.label + "\n" + (group.note || group.address || "");
          let cx = 0, cy = 0;
          hull.forEach(function(p) {
            cx += p[0];
            cy += p[1];
          });
          cx /= hull.length;
          cy /= hull.length;
          let topY = Math.min.apply(null, hull.map(function(p) {
            return p[1];
          }));
          if (group.note) {
            svgText(group.label, {
              x: cx,
              y: topY - 8,
              "text-anchor": "middle",
              fill: group.stroke,
              "font-size": "10",
              "font-weight": "600",
              "font-style": "italic"
            }, svg);
          }
          if (group.address) {
            let bg = svgEl("rect", {
              x: cx - 50,
              y: topY - 14,
              width: 100,
              height: 16,
              rx: 3,
              fill: "rgba(0,0,0,0.6)",
              stroke: group.stroke,
              "stroke-width": "1"
            }, svg);
            svgText(group.label, {
              x: cx,
              y: topY - 2,
              "text-anchor": "middle",
              fill: group.stroke,
              "font-size": "9",
              "font-weight": "600"
            }, svg);
          }
        });
      }
      if (showOwnership) drawHullGroup(OWNERSHIP_GROUPS, 35);
      if (showAddress) drawHullGroup(ADDRESS_CLUSTERS, 30);
    }
    function drawCycles(ctx) {
      if (!showCycles) return;
      let svg = ctx.svg, nm = ctx.nodeMap;
      OVERSIGHT_CYCLES.forEach(function(cycle) {
        let pts = cycle.path.map(function(pid) {
          return nm[pid];
        }).filter(Boolean);
        if (pts.length < 2) return;
        pts.push(pts[0]);
        let pathD = pts.map(function(p, i) {
          return (i === 0 ? "M " : "L ") + p.x + "," + p.y;
        }).join(" ");
        let cp = svgEl("path", {
          d: pathD,
          fill: "none",
          stroke: "#e67e22",
          "stroke-width": "2",
          "stroke-dasharray": "8,4",
          "stroke-opacity": "0.4"
        }, svg);
        let anim = svgEl("animate", {
          attributeName: "stroke-dashoffset",
          from: "0",
          to: "24",
          dur: "2s",
          repeatCount: "indefinite"
        }, cp);
        let title = svgEl("title", {}, cp);
        title.textContent = cycle.label;
        let cx = pts.reduce(function(s, p) {
          return s + p.x;
        }, 0) / pts.length;
        let cy = pts.reduce(function(s, p) {
          return s + p.y;
        }, 0) / pts.length;
        svgEl("rect", {
          x: cx - 40,
          y: cy - 8,
          width: 80,
          height: 16,
          rx: 3,
          fill: "rgba(0,0,0,0.7)",
          stroke: "#e67e22",
          "stroke-width": "1"
        }, svg);
        svgText(cycle.label, {
          x: cx,
          y: cy + 4,
          "text-anchor": "middle",
          fill: "#e67e22",
          "font-size": "9",
          "font-weight": "600"
        }, svg);
      });
      let defs = svg.querySelector("defs") || svgEl("defs", {});
      if (!defs.parentNode) svg.insertBefore(defs, svg.firstChild);
      let marker = svgEl("marker", {
        id: "cycle-arrow",
        viewBox: "0 0 10 10",
        refX: "10",
        refY: "5",
        markerWidth: "6",
        markerHeight: "6",
        orient: "auto"
      }, defs);
      let ap = svgEl("path", { d: "M 0 0 L 10 5 L 0 10 z", fill: "#e67e22", opacity: "0.6" }, marker);
    }
    function drawArrows(ctx) {
      let svg = ctx.svg;
      let defs = svg.querySelector("defs") || svgEl("defs", {});
      if (!defs.parentNode) svg.insertBefore(defs, svg.firstChild);
      let blur = svgEl("filter", { id: "sigma-blur", x: "-50%", y: "-50%", width: "200%", height: "200%" }, defs);
      svgEl("feGaussianBlur", { in: "SourceGraphic", stdDeviation: "4" }, blur);
      Object.keys(FLOW_COLORS).forEach(function(ft) {
        let m = svgEl("marker", {
          id: "arrow-" + ft,
          viewBox: "0 0 10 10",
          refX: "28",
          refY: "5",
          markerWidth: "5",
          markerHeight: "5",
          orient: "auto"
        }, defs);
        svgEl("path", { d: "M 0 0 L 10 5 L 0 10 z", fill: FLOW_COLORS[ft], opacity: "0.8" }, m);
      });
      let dm = svgEl("marker", {
        id: "arrow-default",
        viewBox: "0 0 10 10",
        refX: "28",
        refY: "5",
        markerWidth: "4",
        markerHeight: "4",
        orient: "auto"
      }, defs);
      svgEl("path", { d: "M 0 0 L 10 5 L 0 10 z", fill: "#95a5a6", opacity: "0.5" }, dm);
    }
    function drawEdges(ctx) {
      ctx.linkElements = [];
      let svg = ctx.svg, nm = ctx.nodeMap;
      let EVIDENCE_DASH = { documented: "none", observed: "none", inferred: "6,4", contextual: "3,3" };
      let EVIDENCE_OPACITY = { documented: "0.7", observed: "0.5", inferred: "0.3", contextual: "0.15" };
      ctx.filteredLinks.forEach(function(link) {
        let s = nm[link.source], t = nm[link.target];
        if (!s || !t) return;
        let flowActive = activeFlows && link.flow;
        let isFlowMatch = !activeFlows || activeFlows && activeFlows[link.flow];
        let useFlowColor = activeFlows && link.flow;
        let ev = link.evidence || "contextual";
        let sigma = link.sigma || 0.5;
        let attrs = { x1: s.x, y1: s.y, x2: t.x, y2: t.y };
        if (useFlowColor && isFlowMatch) {
          Object.assign(attrs, { stroke: FLOW_COLORS[link.flow], "stroke-width": "3", "stroke-opacity": "0.8", "marker-end": "url(#arrow-" + link.flow + ")" });
        } else if (activeFlows && !isFlowMatch) {
          Object.assign(attrs, { stroke: "#555", "stroke-width": "1", "stroke-opacity": "0.1" });
        } else {
          let baseOpacity = showSort ? EVIDENCE_OPACITY[ev] : "0.5";
          let dash = showSort ? EVIDENCE_DASH[ev] : "none";
          Object.assign(attrs, {
            stroke: LINK_COLORS[link.type] || "#95a5a6",
            "stroke-width": Math.max(0.5, (link.weight || 0.5) * 3).toFixed(1),
            "stroke-opacity": baseOpacity
          });
          if (dash !== "none") attrs["stroke-dasharray"] = dash;
          if (activeFlows) attrs["marker-end"] = "url(#arrow-default)";
        }
        let line = svgEl("line", attrs, svg);
        if (link._count && link._count > 1) {
          let cw = parseFloat(line.getAttribute("stroke-width")) || 1.5;
          line.setAttribute("stroke-width", Math.min(6, cw + Math.log2(link._count)));
        }
        line.dataset.source = link.source;
        line.dataset.target = link.target;
        line.dataset.flow = link.flow || "";
        line.dataset.count = link._count || 1;
        line.dataset.evidence = ev;
        line.dataset.sigma = sigma;
        ctx.linkElements.push(line);
        if (link._count && link._count > 2) {
          let mx = (s.x + t.x) / 2, my = (s.y + t.y) / 2;
          svgEl("circle", { cx: mx, cy: my, r: 8, fill: "rgba(0,0,0,0.7)" }, svg);
          svgText(link._count, {
            x: mx,
            y: my + 3,
            "text-anchor": "middle",
            fill: "#fff",
            "font-size": "8",
            "font-weight": "700",
            "pointer-events": "none"
          }, svg);
        }
      });
    }
    function drawNodes(ctx) {
      let svg = ctx.svg, nm = ctx.nodeMap, c = ctx.container, data = ctx.data;
      let nodeDegree = {};
      ctx.nodes.forEach(function(n) {
        nodeDegree[n.id] = 0;
      });
      ctx.filteredLinks.forEach(function(l) {
        if (nodeDegree[l.source] !== void 0) nodeDegree[l.source]++;
        if (nodeDegree[l.target] !== void 0) nodeDegree[l.target]++;
      });
      ctx.nodeElements = {};
      ctx.nodes.forEach(function(n) {
        let g = svgEl("g", { transform: "translate(" + n.x + "," + n.y + ")" }, svg);
        g.style.transition = "opacity 0.2s";
        let deg = nodeDegree[n.id] || 0;
        if (n._isSuper) {
          let mc = n._memberCount || 1;
          let r = Math.max(24, Math.min(50, 18 + Math.sqrt(mc) * 8));
          let circle = svgEl("circle", {
            r,
            fill: n._color || "#1abc9c",
            stroke: "#fff",
            "stroke-width": "3",
            "stroke-dasharray": "6,3"
          }, g);
          circle.style.transition = "r 0.2s";
          circle.style.cursor = "pointer";
          svgText(mc, {
            "text-anchor": "middle",
            dy: "5",
            fill: "#fff",
            "font-size": r > 30 ? "14" : "11",
            "font-weight": "700",
            "pointer-events": "none"
          }, g);
          svgText(n.label, {
            dy: -(r + 8),
            "text-anchor": "middle",
            fill: "currentColor",
            "font-size": "11",
            "font-weight": "700"
          }, g);
          let title = svgEl("title", {}, g);
          title.textContent = n.label + " (" + mc + " nodes)\nClick to expand";
          g.style.cursor = "pointer";
          g.addEventListener("click", function(e) {
            e.stopPropagation();
            expandedGroups[n.id] = true;
            renderGraph(c, data);
          });
          g.addEventListener("mouseenter", function() {
            highlightNode(ctx, n.id);
            showSuperInfo(ctx, n);
          });
          g.addEventListener("mouseleave", function() {
            clearHighlight(ctx);
            hideInfo(ctx);
          });
          ctx.nodeElements[n.id] = { group: g, circle, radius: r };
        } else {
          if (n.url) {
            g.style.cursor = "pointer";
            g.addEventListener("click", function(e) {
              e.stopPropagation();
              window.location.href = n.url;
            });
          }
          let r = Math.max(10, Math.min(32, 10 + Math.sqrt(deg) * 4));
          if (showSort && n.classification && n.classification !== "unknown") {
            let sr = svgEl("circle", {
              r: r + 4,
              fill: "none",
              stroke: SORT_COLORS[n.classification] || "#7f8c8d",
              "stroke-width": "3",
              "stroke-dasharray": n.classification === "partial" ? "4,2" : "none"
            }, g);
            sr.style.opacity = String(n.confidence || 0.5);
          }
          if (showSort) g.style.opacity = String(n.opacity || 0.25);
          let nodeSigma = n.sigma || 0.3;
          if (showSort && nodeSigma > 0.2) {
            let blur = svgEl("circle", {
              r: r + nodeSigma * 12,
              fill: COLORS[n.type] || "#95a5a6",
              opacity: String(nodeSigma * 0.3),
              filter: "url(#sigma-blur)"
            }, g);
          }
          let circle = svgEl("circle", {
            r,
            fill: COLORS[n.type] || "#95a5a6",
            stroke: "#fff",
            "stroke-width": r > 20 ? "2.5" : "1.5"
          }, g);
          circle.style.transition = "r 0.2s, stroke-width 0.2s";
          if (deg >= 3) svgText(deg, {
            "text-anchor": "middle",
            dy: "4",
            fill: "#fff",
            "font-size": r > 20 ? "11" : "9",
            "font-weight": "700",
            "pointer-events": "none"
          }, g);
          svgText(n.label, {
            dy: deg >= 5 ? -(r + 6) : r + 14,
            "text-anchor": "middle",
            fill: "currentColor",
            "font-size": deg >= 8 ? "12" : deg >= 3 ? "10" : "9",
            "font-weight": deg >= 8 ? "700" : "500"
          }, g);
          let titleParts = [n.label + " (" + deg + " connections)", n.detail];
          if (n.classification && n.classification !== "unknown") {
            titleParts.push("Sort: " + n.classification.toUpperCase() + " (" + Math.round((n.confidence || 0) * 100) + "%)");
            if (n.sort_note) titleParts.push(n.sort_note);
          } else if (showSort) titleParts.push("Sort: UNKNOWN \u2014 not yet classified");
          let title = svgEl("title", {}, g);
          title.textContent = titleParts.join("\n");
          g.addEventListener("mouseenter", function() {
            highlightNode(ctx, n.id);
            showInfo(ctx, n);
          });
          g.addEventListener("mouseleave", function() {
            clearHighlight(ctx);
            hideInfo(ctx);
          });
          ctx.nodeElements[n.id] = { group: g, circle, radius: r };
        }
      });
    }
    function applyDynasty(ctx) {
      if (!activeDynasty) return;
      Object.keys(ctx.nodeElements).forEach(function(nid) {
        let n = ctx.nodeMap[nid], el = ctx.nodeElements[nid];
        if (!n) return;
        if (n.dynasty === activeDynasty) {
          el.group.style.opacity = "1";
          el.circle.setAttribute("stroke", DYNASTY_COLORS[activeDynasty]);
          el.circle.setAttribute("stroke-width", "3");
        } else el.group.style.opacity = "0.2";
      });
      ctx.linkElements.forEach(function(line) {
        let sn = ctx.nodeMap[line.dataset.source], tn = ctx.nodeMap[line.dataset.target];
        if (sn && sn.dynasty === activeDynasty || tn && tn.dynasty === activeDynasty) {
          line.setAttribute("stroke-opacity", "0.7");
          line.setAttribute("stroke", DYNASTY_COLORS[activeDynasty]);
          line.setAttribute("stroke-width", "2.5");
        } else line.setAttribute("stroke-opacity", "0.06");
      });
    }
    function highlightNode(ctx, id) {
      let neighbors = ctx.adjacency[id] || /* @__PURE__ */ new Set();
      Object.keys(ctx.nodeElements).forEach(function(nid) {
        let el = ctx.nodeElements[nid];
        if (nid === id) {
          el.group.style.opacity = "1";
          el.circle.setAttribute("stroke-width", "4");
          el.circle.setAttribute("r", el.radius + 4);
        } else if (neighbors.has(nid)) {
          el.group.style.opacity = "1";
          el.circle.setAttribute("stroke-width", "3");
        } else el.group.style.opacity = "0.15";
      });
      ctx.linkElements.forEach(function(line) {
        if (line.dataset.source === id || line.dataset.target === id) {
          line.setAttribute("stroke-opacity", "0.9");
          line.setAttribute("stroke-width", line.getAttribute("stroke-width") === "3" ? "4" : "3");
        } else line.setAttribute("stroke-opacity", "0.08");
      });
    }
    function clearHighlight(ctx) {
      Object.keys(ctx.nodeElements).forEach(function(nid) {
        let el = ctx.nodeElements[nid];
        el.group.style.opacity = "1";
        el.circle.setAttribute("stroke-width", el.radius > 20 ? "2.5" : "1.5");
        el.circle.setAttribute("r", el.radius);
      });
      ctx.linkElements.forEach(function(line) {
        line.setAttribute("stroke-opacity", "0.5");
        line.setAttribute("stroke-width", line.getAttribute("stroke") === LINK_COLORS.money ? "3" : "1.5");
      });
    }
    function ensureInfoPanel(ctx) {
      let ip = ctx.container.querySelector(".graph-info");
      if (!ip) {
        ip = document.createElement("div");
        ip.className = "graph-info";
        ip.style.cssText = "position:absolute;top:12px;right:12px;background:rgba(0,0,0,0.85);color:#fff;padding:12px 16px;border-radius:8px;font-size:12px;max-width:280px;pointer-events:none;opacity:0;transition:opacity 0.2s;z-index:10;line-height:1.5;";
        ctx.container.style.position = "relative";
        ctx.container.appendChild(ip);
      }
      ctx.infoPanel = ip;
    }
    function showInfo(ctx, n) {
      let connCount = (ctx.adjacency[n.id] || /* @__PURE__ */ new Set()).size;
      let nexusStr = n.nexus && n.nexus.length ? n.nexus.map(function(x) {
        return '<span style="color:' + NEXUS_COLORS[x] + '">' + x + "</span>";
      }).join(" \xB7 ") : "none";
      let extras = "";
      OWNERSHIP_GROUPS.forEach(function(g) {
        if (g.members.indexOf(n.id) !== -1) extras += '<br><span style="color:#e74c3c;font-size:10px;">\u2B21 ' + g.note + "</span>";
      });
      ADDRESS_CLUSTERS.forEach(function(a) {
        if (a.members.indexOf(n.id) !== -1) extras += '<br><span style="color:#d35400;font-size:10px;">\u{1F4CD} ' + a.address + " (" + a.members.length + " entities)</span>";
      });
      OVERSIGHT_CYCLES.forEach(function(c) {
        if (c.path.indexOf(n.id) !== -1) extras += '<br><span style="color:#e67e22;font-size:10px;">\u27F3 ' + c.label + "</span>";
      });
      let flowIn = { money: 0, power: 0, influence: 0, position: 0 }, flowOut = { money: 0, power: 0, influence: 0, position: 0 };
      ctx.filteredLinks.forEach(function(l) {
        if (l.flow) {
          if (l.target === n.id && flowIn[l.flow] !== void 0) flowIn[l.flow]++;
          if (l.source === n.id && flowOut[l.flow] !== void 0) flowOut[l.flow]++;
        }
      });
      let flowParts = [];
      Object.keys(FLOW_COLORS).forEach(function(ft) {
        if (flowIn[ft] || flowOut[ft]) {
          let parts = [];
          if (flowIn[ft]) parts.push(flowIn[ft] + " in");
          if (flowOut[ft]) parts.push(flowOut[ft] + " out");
          flowParts.push('<span style="color:' + FLOW_COLORS[ft] + '">' + FLOW_ICONS[ft] + " " + ft + ": " + parts.join(", ") + "</span>");
        }
      });
      let flowStr = flowParts.length ? "<br>" + flowParts.join(" \xB7 ") : "";
      let sortStr = "";
      if (n.classification && n.classification !== "unknown") {
        let sigma = n.sigma || 0.3;
        let sigmaBar = sigma < 0.15 ? "\u2591" : sigma < 0.3 ? "\u2592" : "\u2593";
        sortStr = '<br><span style="color:' + (SORT_COLORS[n.classification] || "#7f8c8d") + ';font-size:10px;font-weight:600">\u25C9 ' + n.classification.toUpperCase() + " (" + Math.round((n.confidence || 0) * 100) + "% \xB1" + Math.round(sigma * 100) + ")</span>";
        sortStr += '<br><span style="font-size:9px;opacity:0.4">\u03C3=' + sigma.toFixed(2) + " " + sigmaBar + "</span>";
        if (n.sort_note) sortStr += '<br><span style="font-size:10px;opacity:0.6">' + n.sort_note + "</span>";
      }
      ctx.infoPanel.innerHTML = "<strong>" + n.label + "</strong> (" + connCount + ')<br><span style="font-size:10px;opacity:0.6">' + n.detail + '</span><br><span style="font-size:10px">Nexus: ' + nexusStr + "</span>" + extras + flowStr + sortStr;
      ctx.infoPanel.style.opacity = "1";
    }
    function showSuperInfo(ctx, n) {
      ctx.infoPanel.innerHTML = "<strong>" + n.label + '</strong><br><span style="font-size:10px;">' + (n._memberCount || "?") + ' members</span><br><span style="font-size:10px;opacity:0.6">' + (n.detail || "") + '</span><br><span style="font-size:10px;color:#58a6ff">Click to expand</span>';
      ctx.infoPanel.style.opacity = "1";
    }
    function hideInfo(ctx) {
      ctx.infoPanel.style.opacity = "0";
    }
    function drawLegend(ctx) {
      let svg = ctx.svg, w = ctx.width, h = ctx.height, y = 20;
      let legend = [
        { color: COLORS.actor, label: "Enterprise principals" },
        { color: COLORS.judge, label: "Judicial cover" },
        { color: COLORS.political, label: "Political enablers" },
        { color: COLORS.school, label: "Schools" },
        { color: COLORS.entity, label: "Shell entities" },
        { color: COLORS.bmf, label: "BMF connection" },
        { color: COLORS.institutional, label: "Institutional (FOIA)" }
      ];
      legend.forEach(function(item) {
        svgEl("circle", { cx: 20, cy: y, r: 6, fill: item.color }, svg);
        svgText(item.label, { x: 32, y: y + 4, fill: "currentColor", "font-size": "10", "font-weight": "500" }, svg);
        y += 20;
      });
      if (activeFlows) {
        y += 8;
        Object.keys(FLOW_COLORS).forEach(function(ft) {
          if (!activeFlows[ft]) return;
          svgEl("line", { x1: 14, y1: y, x2: 26, y2: y, stroke: FLOW_COLORS[ft], "stroke-width": "3", "marker-end": "url(#arrow-" + ft + ")" }, svg);
          svgText(
            FLOW_ICONS[ft] + " " + ft.charAt(0).toUpperCase() + ft.slice(1),
            { x: 32, y: y + 4, fill: FLOW_COLORS[ft], "font-size": "10", "font-weight": "600" },
            svg
          );
          y += 20;
        });
      }
      if (showAddress || showOwnership || showCycles) {
        y += 8;
        if (showAddress) {
          svgEl("rect", { x: 14, y: y - 5, width: 12, height: 10, rx: 2, fill: "rgba(211,84,0,0.15)", stroke: "rgba(211,84,0,0.6)", "stroke-width": "1.5", "stroke-dasharray": "3,3" }, svg);
          svgText("Shared address (" + ADDRESS_CLUSTERS.length + " clusters)", { x: 32, y: y + 4, fill: "currentColor", "font-size": "10", "font-weight": "500" }, svg);
          y += 20;
        }
        if (showOwnership) {
          svgEl("rect", { x: 14, y: y - 5, width: 12, height: 10, rx: 2, fill: "rgba(192,57,43,0.15)", stroke: "rgba(192,57,43,0.5)", "stroke-width": "1.5", "stroke-dasharray": "3,2" }, svg);
          svgText("Ownership hull", { x: 32, y: y + 4, fill: "currentColor", "font-size": "10", "font-weight": "500" }, svg);
          y += 20;
        }
        if (showCycles) {
          svgEl("line", { x1: 14, y1: y, x2: 26, y2: y, stroke: "#e67e22", "stroke-width": "2", "stroke-dasharray": "4,2" }, svg);
          svgText('Cyclic "oversight"', { x: 32, y: y + 4, fill: "currentColor", "font-size": "10", "font-weight": "500" }, svg);
          y += 20;
        }
      }
      if (showSort) {
        y += 8;
        svgText("Epitope Sort:", { x: 20, y: y + 4, fill: "#e67e22", "font-size": "10", "font-weight": "700" }, svg);
        y += 18;
        let sortLegend = [
          { cls: "non-self", label: "Non-self (capture)" },
          { cls: "self", label: "Self (functioning)" },
          { cls: "null", label: "Null (routing)" },
          { cls: "partial", label: "Partial capture" },
          { cls: "other", label: "Other (insufficient data)" },
          { cls: "unknown", label: "Unknown \u2014 not yet sorted" }
        ];
        sortLegend.forEach(function(item) {
          let sc = svgEl("circle", { cx: 20, cy: y, r: 5, fill: "none", stroke: SORT_COLORS[item.cls], "stroke-width": "2" }, svg);
          if (item.cls === "partial") sc.setAttribute("stroke-dasharray", "3,1");
          if (item.cls === "unknown") sc.style.opacity = "0.25";
          let st2 = svgText(item.label, { x: 32, y: y + 4, fill: "currentColor", "font-size": "10", "font-weight": "500" }, svg);
          if (item.cls === "unknown") st2.style.opacity = "0.5";
          y += 18;
        });
        let sortedCount = ctx.filteredNodes.filter(function(n) {
          return n.classification && n.classification !== "unknown";
        }).length;
        let st = svgText(sortedCount + "/" + ctx.filteredNodes.length + " sorted", { x: 20, y: y + 4, fill: "currentColor", "font-size": "9" }, svg);
        st.style.opacity = "0.5";
        y += 24;
        svgText("Evidence quality:", { x: 20, y: y + 4, fill: "#8b949e", "font-size": "9", "font-weight": "600" }, svg);
        y += 16;
        let evLegend = [
          { dash: "none", opacity: "0.7", label: "Documented (FEC/court)", tense: "WAS" },
          { dash: "none", opacity: "0.5", label: "Observed (public record)", tense: "IS" },
          { dash: "6,4", opacity: "0.3", label: "Inferred (structural)", tense: "NEARBY" },
          { dash: "3,3", opacity: "0.15", label: "Contextual (analysis)", tense: "WILLBE" }
        ];
        evLegend.forEach(function(item) {
          let el = svgEl("line", {
            x1: 14,
            y1: y,
            x2: 26,
            y2: y,
            stroke: "#8b949e",
            "stroke-width": "2",
            "stroke-opacity": item.opacity
          }, svg);
          if (item.dash !== "none") el.setAttribute("stroke-dasharray", item.dash);
          svgText(item.label, { x: 32, y: y + 3, fill: "currentColor", "font-size": "8", "font-weight": "400" }, svg).style.opacity = "0.5";
          y += 14;
        });
        y += 6;
        svgText("\u03C3 = uncertainty band (blur radius)", { x: 20, y: y + 4, fill: "currentColor", "font-size": "8" }, svg).style.opacity = "0.3";
        y += 20;
      }
    }
    function drawObservation(ctx) {
      let svg = ctx.svg, w = ctx.width, h = ctx.height;
      if (showSort && ctx.gaiaCore) {
        let gcx = ctx.gaiaCore.x, gcy = ctx.gaiaCore.y, baseR = Math.min(w, h) * 0.35;
        ["non-self", "partial", "null", "self", "other"].forEach(function(cls) {
          let ring = svgEl("circle", {
            cx: gcx,
            cy: gcy,
            r: baseR * (SORT_RADIUS[cls] || 0.9),
            fill: "none",
            stroke: SORT_COLORS[cls] || "#7f8c8d",
            "stroke-width": "0.5",
            "stroke-opacity": "0.15",
            "stroke-dasharray": "4,4"
          });
          svg.insertBefore(ring, svg.firstChild);
        });
        svgEl("circle", { cx: gcx, cy: gcy, r: 3, fill: "#e74c3c", opacity: "0.4" }, svg);
      }
      if (showSort) {
        let piSorted = ctx.filteredNodes.filter(function(n) {
          return n.classification && n.classification !== "unknown";
        }).length;
        let piTotal = ctx.filteredNodes.length, piRatio = piTotal > 0 ? piSorted / piTotal : 0, piTarget = 1 / Math.PI;
        let piY = h - 80, piG = svgEl("g", {}, svg);
        let bl = bodyLevel === 0 ? "0-body: raw" : bodyLevel === 1 ? "1-body: sorted" : "2-body: observed";
        svgText(bl, { x: w - 10, y: piY, "text-anchor": "end", fill: "currentColor", "font-size": "9", opacity: "0.5" }, piG);
        svgText(
          piSorted + "/" + piTotal + " sorted \xB7 \u03C0=" + piRatio.toFixed(3) + (piRatio > piTarget ? " \u2713" : " \u2192 1/\u03C0=" + piTarget.toFixed(3)),
          { x: w - 10, y: piY + 14, "text-anchor": "end", fill: piRatio > piTarget ? "#27ae60" : "#f39c12", "font-size": "10", "font-weight": "600" },
          piG
        );
        let counts = { "non-self": 0, "null": 0, "self": 0, "partial": 0, "other": 0 };
        ctx.filteredNodes.forEach(function(n) {
          let c = n.classification || "unknown";
          if (counts[c] !== void 0) counts[c]++;
        });
        svgText(
          "non-self:" + counts["non-self"] + " null:" + counts["null"] + " self:" + counts["self"] + " partial:" + counts["partial"] + " other:" + counts["other"],
          { x: w - 10, y: piY + 28, "text-anchor": "end", fill: "currentColor", "font-size": "9", opacity: "0.4" },
          piG
        );
        if (ctx.gaiaCore) {
          svgText(
            "gaia core: " + (ctx.gaiaCore.label || ctx.gaiaCore.id) + " (" + ctx.maxDeg + " edges)",
            { x: w - 10, y: piY + 42, "text-anchor": "end", fill: "#e74c3c", "font-size": "9", opacity: "0.5" },
            piG
          );
        }
      }
    }
    function drawSummary(ctx) {
      let w = ctx.width, h = ctx.height;
      let layerInfo = [];
      if (showOwnership) layerInfo.push(OWNERSHIP_GROUPS.length + " ownership groups");
      if (showAddress) layerInfo.push(ADDRESS_CLUSTERS.length + " address clusters");
      if (showCycles) layerInfo.push(OVERSIGHT_CYCLES.length + " cycles");
      if (activeFlows) {
        let fc = {};
        ctx.filteredLinks.forEach(function(l) {
          if (l.flow && activeFlows[l.flow]) fc[l.flow] = (fc[l.flow] || 0) + 1;
        });
        let fcs = Object.keys(fc).map(function(f) {
          return fc[f] + " " + f;
        });
        if (fcs.length) layerInfo.push(fcs.join(", "));
      }
      if (collapseStrategy) {
        let superCount = ctx.filteredNodes.filter(function(n) {
          return n._isSuper;
        }).length;
        layerInfo.push("collapsed: " + superCount + " groups from " + ctx.data.nodes.length + " nodes");
      }
      if (showSort) {
        let sc = ctx.filteredNodes.filter(function(n) {
          return n.classification && n.classification !== "unknown";
        }).length;
        layerInfo.push(sc + " sorted / " + (ctx.filteredNodes.length - sc) + " proximate");
      }
      svgText(
        ctx.filteredNodes.length + " nodes \xB7 " + ctx.filteredLinks.length + " edges" + (layerInfo.length ? " \xB7 " + layerInfo.join(" \xB7 ") : ""),
        { x: w - 10, y: h - 10, "text-anchor": "end", fill: "currentColor", "font-size": "10", opacity: "0.4" },
        ctx.svg
      );
    }
    function renderGraph(container, data) {
      let ctx = {
        container,
        data,
        width: container.clientWidth || 800,
        height: Math.max(700, (container.clientWidth || 800) * 0.75)
      };
      buildControls(ctx);
      filterAndCollapse(ctx);
      let existingSvg = container.querySelector("svg");
      if (existingSvg) existingSvg.remove();
      ctx.svg = svgEl("svg", {
        viewBox: "0 0 " + ctx.width + " " + ctx.height,
        width: "100%",
        height: ctx.height,
        role: "img",
        "aria-label": "Institutional capture network \u2014 " + ctx.filteredNodes.length + " nodes, " + ctx.filteredLinks.length + " edges"
      });
      ctx.svg.style.cssText = "background:rgba(0,0,0,0.02);border-radius:8px;";
      container.appendChild(ctx.svg);
      layoutForce(ctx);
      drawHulls(ctx);
      drawCycles(ctx);
      drawArrows(ctx);
      drawEdges(ctx);
      drawNodes(ctx);
      applyDynasty(ctx);
      ensureInfoPanel(ctx);
      drawLegend(ctx);
      drawObservation(ctx);
      drawSummary(ctx);
    }
    function applyClassification(data) {
      if (!classificationData || !classificationData.entities) return data;
      data.nodes.forEach(function(n) {
        let entry = classificationData.entities[n.id];
        if (entry) {
          n.classification = entry.classification;
          n.confidence = entry.confidence;
          n.opacity = Math.max(0.25, entry.confidence || 0);
          n.sort_pass = entry.sort_pass;
          n.sort_method = entry.method;
          if (entry.note) n.sort_note = entry.note;
        }
      });
      bodyLevel = 1;
      let sorted = data.nodes.filter(function(n) {
        return n.classification && n.classification !== "unknown";
      }).length;
      if (sorted > data.nodes.length * 0.3) bodyLevel = 2;
      return data;
    }
    function init() {
      let container = document.getElementById("network-graph");
      if (!container) return;
      fetch("/classification.json").then(function(r) {
        return r.ok ? r.json() : null;
      }).then(function(cls) {
        classificationData = cls;
      }).catch(function() {
        classificationData = null;
      }).finally(function() {
        if (DN.nodes && DN.edges) {
          renderGraph(container, applyClassification(DN.graphData()));
          return;
        }
        fetch("/api/public-record/network").then(function(r) {
          return r.ok ? r.json() : Promise.reject("no API");
        }).then(function(data) {
          renderGraph(container, applyClassification(data));
        }).catch(function() {
          container.innerHTML = '<p style="color:#e74c3c;">Network data not loaded. Ensure network-data.js is included before network-graph.js.</p>';
        });
      });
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
  register("network-graph", api);
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", () => boot());
  else boot();
})();
