/* MEITOU protein · emitted from RNA petals/network-graph-layout.ts · do not hand-edit */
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

  // src/petals/network-graph-layout.ts
  var boot = () => {
  };
  (function() {
    let PI = Math.PI;
    function slingshotLayout(filteredNodes, filteredLinks, width, height) {
      let originX = width * 0.5;
      let originY = height * 0.48;
      let maxRadius = Math.min(width, height) * 0.42;
      let tierBuckets = {};
      filteredNodes.forEach(function(n) {
        let t = n.tier || 3;
        if (!tierBuckets[t]) tierBuckets[t] = [];
        tierBuckets[t].push(n);
      });
      let nodes = [];
      let maxTier = Math.max.apply(null, Object.keys(tierBuckets).map(Number));
      Object.keys(tierBuckets).sort(function(a, b) {
        return +a - +b;
      }).forEach(function(tierStr) {
        let tier = +tierStr;
        let bucket = tierBuckets[tierStr];
        let r = maxRadius * (1 - 1 / Math.pow(PI, tier / 2));
        r = Math.max(r, 20 + tier * 8);
        bucket.forEach(function(n, i) {
          let angle = 2 * PI * i / bucket.length + tier * PI / 7;
          nodes.push(Object.assign({}, n, {
            x: originX + r * Math.cos(angle),
            y: originY + r * Math.sin(angle),
            _ringR: r,
            _tier: tier,
            vx: 0,
            vy: 0
          }));
        });
      });
      let nodeMap = {};
      nodes.forEach(function(n) {
        nodeMap[n.id] = n;
      });
      for (let iter = 0; iter < 80; iter++) {
        for (let i = 0; i < nodes.length; i++) {
          for (let j = i + 1; j < nodes.length; j++) {
            let dx = nodes[j].x - nodes[i].x;
            let dy = nodes[j].y - nodes[i].y;
            let dist = Math.sqrt(dx * dx + dy * dy) || 1;
            if (dist < 55) {
              let push = (55 - dist) * 0.25;
              let px = dx / dist * push;
              let py = dy / dist * push;
              nodes[i].x -= px;
              nodes[i].y -= py;
              nodes[j].x += px;
              nodes[j].y += py;
            }
          }
        }
        filteredLinks.forEach(function(link) {
          let s = nodeMap[link.source];
          let t = nodeMap[link.target];
          if (!s || !t) return;
          let dx = t.x - s.x;
          let dy = t.y - s.y;
          let dist = Math.sqrt(dx * dx + dy * dy) || 1;
          if (dist > 90) {
            let pull = (dist - 90) * 4e-3;
            let fx = dx / dist * pull;
            let fy = dy / dist * pull;
            s.x += fx;
            s.y += fy;
            t.x -= fx;
            t.y -= fy;
          }
        });
        nodes.forEach(function(n) {
          n.x = Math.max(50, Math.min(width - 50, n.x));
          n.y = Math.max(40, Math.min(height - 40, n.y));
        });
      }
      return {
        nodes,
        maxTier,
        originX,
        originY,
        maxRadius
      };
    }
    function slingshotRings(maxTier, maxRadius) {
      let rings = [];
      for (let t = 1; t <= maxTier; t++) {
        let r = maxRadius * (1 - 1 / Math.pow(PI, t / 2));
        r = Math.max(r, 20 + t * 8);
        rings.push({
          tier: t,
          radius: r,
          label: "tier " + t + " \u2014 \u03C0^" + (t <= 2 ? t === 1 ? "\xBD" : "1" : t + "/2"),
          opacity: 0.08 + t * 0.03,
          labelOpacity: 0.2 + t * 0.06
        });
      }
      return rings;
    }
    function forceDirectedLayout(filteredNodes, filteredLinks, width, height) {
      let nodes = filteredNodes.map(function(n, i) {
        let angle = 2 * PI * i / filteredNodes.length;
        let radius = Math.min(width, height) * 0.35;
        return Object.assign({}, n, {
          x: width / 2 + radius * Math.cos(angle) * (0.5 + n.tier * 0.12),
          y: height / 2 + radius * Math.sin(angle) * (0.5 + n.tier * 0.12),
          vx: 0,
          vy: 0
        });
      });
      let nodeMap = {};
      nodes.forEach(function(n) {
        nodeMap[n.id] = n;
      });
      let hasSuper = nodes.some(function(n) {
        return n._isSuper;
      });
      let repulsion = hasSuper ? 28e3 : 18e3;
      let idealDist = hasSuper ? 240 : 180;
      for (let iter = 0; iter < 100; iter++) {
        for (let i = 0; i < nodes.length; i++) {
          for (let j = i + 1; j < nodes.length; j++) {
            let dx = nodes[j].x - nodes[i].x;
            let dy = nodes[j].y - nodes[i].y;
            let dist = Math.sqrt(dx * dx + dy * dy) || 1;
            let force = repulsion / (dist * dist);
            let fx = dx / dist * force;
            let fy = dy / dist * force;
            nodes[i].vx -= fx;
            nodes[i].vy -= fy;
            nodes[j].vx += fx;
            nodes[j].vy += fy;
          }
        }
        filteredLinks.forEach(function(link) {
          let s = nodeMap[link.source];
          let t = nodeMap[link.target];
          if (!s || !t) return;
          let dx = t.x - s.x;
          let dy = t.y - s.y;
          let dist = Math.sqrt(dx * dx + dy * dy) || 1;
          let force = (dist - idealDist) * 0.015;
          let fx = dx / dist * force;
          let fy = dy / dist * force;
          s.vx += fx;
          s.vy += fy;
          t.vx -= fx;
          t.vy -= fy;
        });
        nodes.forEach(function(n) {
          n.vx += (width / 2 - n.x) * 4e-3;
          n.vy += (height / 2 - n.y) * 4e-3;
          n.x += n.vx * 0.3;
          n.y += n.vy * 0.3;
          n.vx *= 0.78;
          n.vy *= 0.78;
          n.x = Math.max(90, Math.min(width - 90, n.x));
          n.y = Math.max(50, Math.min(height - 50, n.y));
        });
      }
      return nodes;
    }
    function convexHull(points) {
      if (points.length < 3) return points;
      points.sort(function(a, b) {
        return a[0] - b[0] || a[1] - b[1];
      });
      let lower = [];
      for (let i = 0; i < points.length; i++) {
        while (lower.length >= 2 && cross(lower[lower.length - 2], lower[lower.length - 1], points[i]) <= 0)
          lower.pop();
        lower.push(points[i]);
      }
      let upper = [];
      for (let i = points.length - 1; i >= 0; i--) {
        while (upper.length >= 2 && cross(upper[upper.length - 2], upper[upper.length - 1], points[i]) <= 0)
          upper.pop();
        upper.push(points[i]);
      }
      upper.pop();
      lower.pop();
      return lower.concat(upper);
    }
    function cross(O, A, B) {
      return (A[0] - O[0]) * (B[1] - O[1]) - (A[1] - O[1]) * (B[0] - O[0]);
    }
    function computeDegrees(nodes, links) {
      let degree = {};
      nodes.forEach(function(n) {
        degree[n.id] = 0;
      });
      links.forEach(function(l) {
        if (degree[l.source] !== void 0) degree[l.source]++;
        if (degree[l.target] !== void 0) degree[l.target]++;
      });
      return degree;
    }
    function buildAdjacency(nodes, links) {
      let adjacency = {};
      nodes.forEach(function(n) {
        adjacency[n.id] = /* @__PURE__ */ new Set();
      });
      links.forEach(function(l) {
        if (adjacency[l.source]) adjacency[l.source].add(l.target);
        if (adjacency[l.target]) adjacency[l.target].add(l.source);
      });
      return adjacency;
    }
    window.NetworkGraphLayout = {
      slingshot: slingshotLayout,
      slingshotRings,
      forceDirected: forceDirectedLayout,
      convexHull,
      computeDegrees,
      buildAdjacency
    };
    boot = function() {
    };
  })();
  var api = {
    v: 2,
    rna: true,
    boot: () => boot(),
    stack: STACK_LAW
  };
  register("network-graph-layout", api);
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", () => boot());
  else boot();
})();
