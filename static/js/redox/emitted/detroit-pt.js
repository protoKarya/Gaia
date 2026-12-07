/* MEITOU protein · emitted from RNA petals/detroit-pt.ts · do not hand-edit */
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

  // src/petals/detroit-pt.ts
  var boot = () => {
  };
  (function() {
    let pt = PetalBridge({
      wsUrl: "wss://hud.primals.eco/ws",
      domain: "detroit",
      statusEl: "pt-status",
      maxHeight: 260,
      reconnectMs: 8e3,
      rpcTimeoutMs: 1e4,
      onConnect: function() {
        tryRender();
      }
    });
    function bind(type, id, label, props) {
      props.channel_type = type;
      props.id = id;
      props.label = label;
      pt.renderBinding(props, "pt-" + id);
    }
    function counts(arr, key) {
      let m = {};
      arr.forEach(function(v) {
        let k = typeof key === "function" ? key(v) : v[key];
        m[k] = (m[k] || 0) + 1;
      });
      return m;
    }
    function sorted(obj) {
      return Object.keys(obj).sort(function(a, b) {
        return obj[b] - obj[a];
      });
    }
    function renderStructure(data, stats) {
      let tc = counts(data.nodes, "type");
      bind(
        "donut",
        "node-types",
        "Network Actors by Type \u2014 " + stats.nodeCount + " Nodes",
        { categories: sorted(tc), values: sorted(tc).map(function(k) {
          return tc[k];
        }), unit: "nodes" }
      );
      let fc = stats.flowCounts;
      bind(
        "donut",
        "flow-types",
        "Edge Flow Types \u2014 " + stats.edgeCount + " Connections",
        { categories: sorted(fc), values: sorted(fc).map(function(k) {
          return fc[k];
        }), unit: "edges" }
      );
      let cc = counts(data.nodes, function(n) {
        return "Community " + (n.community != null ? n.community : "?");
      });
      bind(
        "donut",
        "communities",
        "Community Detection \u2014 Graph Clusters",
        { categories: sorted(cc), values: sorted(cc).map(function(k) {
          return cc[k];
        }), unit: "members" }
      );
      let nc = {};
      data.nodes.forEach(function(n) {
        (n.nexus || []).forEach(function(nx) {
          nc[nx] = (nc[nx] || 0) + 1;
        });
      });
      bind(
        "bar",
        "nexus-types",
        "Nexus Coverage \u2014 Cross-Sector Nodes",
        { categories: sorted(nc), values: sorted(nc).map(function(k) {
          return nc[k];
        }), unit: "nodes" }
      );
      let tiers = ["Tier 1", "Tier 2", "Tier 3", "Tier 4", "Tier 5"];
      let tierC = counts(data.nodes, function(n) {
        return "Tier " + n.tier;
      });
      bind(
        "bar",
        "tier-dist",
        "Network Tier Structure \u2014 Enterprise Hierarchy",
        { categories: tiers, values: tiers.map(function(t) {
          return tierC[t] || 0;
        }), unit: "nodes" }
      );
      let dc = {};
      data.nodes.forEach(function(n) {
        if (n.dynasty) dc[n.dynasty] = (dc[n.dynasty] || 0) + 1;
      });
      if (Object.keys(dc).length > 0) {
        bind(
          "bar",
          "dynasties",
          "Political Dynasties \u2014 Family/Faction Clusters",
          { categories: sorted(dc), values: sorted(dc).map(function(k) {
            return dc[k];
          }), unit: "members" }
        );
      }
    }
    function renderTopology(data, net) {
      let degrees = net.degrees();
      if (degrees) {
        let xs = [], ys = [];
        data.nodes.forEach(function(n) {
          let d = degrees[n.id];
          if (d && d.in + d.out > 1) {
            xs.push(d.in);
            ys.push(d.out);
          }
        });
        if (xs.length > 3) {
          bind("scatter", "degree-scatter", "Degree Distribution \u2014 In vs Out Connections", { x: xs, y: ys, unit: "nodes" });
        }
      }
      let gf = data.geoFlows || [];
      if (gf.length > 0) {
        let regions = [], flowTypes = ["money", "power", "influence", "position"], geoMap = {};
        gf.forEach(function(g) {
          let r = g.from || g.zone || g.label || "?";
          if (regions.indexOf(r) < 0) regions.push(r);
          if (!geoMap[r]) geoMap[r] = {};
          geoMap[r][g.flow || "influence"] = (geoMap[r][g.flow || "influence"] || 0) + (g.count || 1);
        });
        if (regions.length > 1) {
          let gv = [];
          regions.forEach(function(r) {
            flowTypes.forEach(function(f) {
              gv.push(geoMap[r] && geoMap[r][f] || 0);
            });
          });
          bind(
            "heatmap",
            "geo-flow",
            "Geographic \xD7 Flow Type \u2014 Extraction Geography",
            { x_labels: flowTypes, y_labels: regions, values: gv, unit: "edges" }
          );
        }
      }
    }
    function renderCapture(data, stats, net) {
      let benches = data.benches || [];
      if (benches.length > 0) {
        let totalJ = 0, capturedJ = 0;
        benches.forEach(function(b) {
          totalJ += b.total || 0;
          capturedJ += b.captured || 0;
        });
        bind(
          "gauge",
          "bench-capture",
          "Bench Capture Ratio \u2014 Anderson Disorder",
          { value: totalJ > 0 ? Math.round(capturedJ / totalJ * 1e3) / 10 : 0, min: 0, max: 100, unit: "%", normal_range: [0, 15], warning_range: [15, 35] }
        );
      }
      let og = data.ownershipGroups || [];
      if (og.length > 0) {
        bind(
          "bar",
          "ownership",
          "Ownership Groups \u2014 Shell Entity Clusters",
          {
            categories: og.map(function(g) {
              return g.label || g.name || "Group";
            }),
            values: og.map(function(g) {
              return (g.members || g.nodes || []).length;
            }),
            unit: "entities"
          }
        );
      }
      if (stats.totalDocumentedDollars > 0) {
        let trail = net.moneyTrail();
        if (trail && trail.length > 0) {
          bind(
            "bar",
            "money-trail",
            "Money Trail \u2014 $" + stats.totalDocumentedDollars.toLocaleString() + " Documented",
            {
              categories: trail.slice(0, 12).map(function(t) {
                return (t.from || "?") + " \u2192 " + (t.to || "?");
              }),
              values: trail.slice(0, 12).map(function(t) {
                return t.amount || 0;
              }),
              unit: "$"
            }
          );
        }
      }
      if (stats.cycleCount > 0) {
        bind(
          "gauge",
          "cycles",
          "Oversight Cycles \u2014 Closed Loops of Failure",
          { value: stats.cycleCount, min: 0, max: 20, unit: "cycles", normal_range: [0, 2], warning_range: [2, 5] }
        );
      }
    }
    function renderLattice(data) {
      let benches = data.benches || [], lp = data.latticePaths || {};
      if (benches.length === 0) return;
      if (Object.keys(lp).length > 0) {
        let active = benches.filter(function(b) {
          return !b.retired;
        });
        let courtIds = [];
        active.forEach(function(b) {
          if (courtIds.indexOf(b.court) < 0) courtIds.push(b.court);
        });
        let caseTypes = Object.keys(lp).sort(function(a, b) {
          let la = lp[a].localizationLength, lb = lp[b].localizationLength;
          return (la === Infinity ? 99 : la) - (lb === Infinity ? 99 : lb);
        });
        let courtLabels = courtIds.map(function(c) {
          return c.replace("court_", "").replace(/_/g, " ");
        });
        let lv = [];
        courtIds.forEach(function(court) {
          caseTypes.forEach(function(ct) {
            let bench = active.find(function(b) {
              return b.court === court;
            });
            let cRatio = bench ? bench.captured / bench.total * 100 : 0;
            lv.push(lp[ct] && lp[ct].courts && lp[ct].courts.indexOf(court) >= 0 ? Math.round(cRatio) : 0);
          });
        });
        bind(
          "heatmap",
          "lattice",
          "Anderson Lattice \u2014 Courts \xD7 Case Types (Capture %)",
          { x_labels: caseTypes, y_labels: courtLabels, values: lv, unit: "% captured" }
        );
        let llLabels = [], llVals = [];
        caseTypes.forEach(function(ct) {
          llLabels.push(ct);
          let ll = lp[ct].localizationLength;
          llVals.push(ll === Infinity ? 10 : Math.round(ll * 10) / 10);
        });
        bind(
          "bar",
          "localization-length",
          "Localization Length \u2014 How Far Cases Travel Before Capture",
          { categories: llLabels, values: llVals, unit: "hops" }
        );
      }
      let courtGauges = [];
      benches.filter(function(b) {
        return !b.retired;
      }).forEach(function(b) {
        courtGauges.push({
          key: b.court.replace("court_", "").replace(/_/g, " "),
          value: Math.round(b.captured / b.total * 100),
          min: 0,
          max: 100,
          normal_range: [0, 20],
          warning_range: [50, 100]
        });
      });
      if (courtGauges.length > 0) {
        bind(
          "faceted_gauge",
          "court-capture",
          "Per-Court Capture Ratio \u2014 Judges Connected to Network",
          { group_by: "court", gauges: courtGauges, unit: "% captured", columns: 3 }
        );
      }
    }
    function renderAnalytics(data) {
      let te = data.timelineEvents || [];
      if (te.length > 0) {
        let eraCounts = counts(te, function(ev) {
          return ev.era || "Unknown";
        });
        let eraK = Object.keys(eraCounts);
        bind(
          "bar",
          "timeline-eras",
          "Timeline \u2014 Events per Era (" + te.length + " total)",
          {
            categories: eraK.map(function(k) {
              return k.replace(/^\d{4}.*?:\s*/, "");
            }),
            values: eraK.map(function(k) {
              return eraCounts[k];
            }),
            unit: "events"
          }
        );
        let srcCounts = counts(te, function(ev) {
          return ev.source || "Unknown";
        });
        bind(
          "bar",
          "evidence-sources",
          "Evidence Sources \u2014 Where the Data Comes From",
          { categories: sorted(srcCounts), values: sorted(srcCounts).map(function(k) {
            return srcCounts[k];
          }), unit: "citations" }
        );
      }
      let multiNexus = data.nodes.filter(function(n) {
        return (n.nexus || []).length > 1;
      });
      if (multiNexus.length > 2) {
        let allNexus = ["education", "political", "enforcement", "weaponization", "legislative"];
        let mnVals = [];
        multiNexus.forEach(function(n) {
          allNexus.forEach(function(nx) {
            mnVals.push((n.nexus || []).indexOf(nx) >= 0 ? 100 : 0);
          });
        });
        bind(
          "heatmap",
          "multi-nexus",
          "Cross-Sector Nodes \u2014 Who Spans Multiple Nexus Types",
          { x_labels: allNexus, y_labels: multiNexus.map(function(n) {
            return n.label;
          }), values: mnVals, unit: "membership" }
        );
      }
      let fw = {};
      data.edges.forEach(function(e) {
        let f = e.flow || "unknown";
        fw[f] = (fw[f] || 0) + (e.weight || 1);
      });
      if (Object.keys(fw).length > 0) {
        bind(
          "bar",
          "flow-weights",
          "Connection Strength by Flow Type",
          { categories: sorted(fw), values: sorted(fw).map(function(k) {
            return fw[k];
          }), unit: "weight" }
        );
      }
    }
    function renderSynthesis(data, stats) {
      let fgNodes = data.nodes.slice(0, 120).map(function(n) {
        return {
          id: n.id,
          label: n.label || n.id,
          kind: n.type || "entity",
          tier: n.tier || null,
          metadata: { community: n.community, dynasty: n.dynasty || null }
        };
      });
      let nodeSet = {};
      fgNodes.forEach(function(n) {
        nodeSet[n.id] = true;
      });
      let fgEdges = data.edges.filter(function(e) {
        return nodeSet[e.source] && nodeSet[e.target];
      }).map(function(e) {
        return { source: e.source, target: e.target, relation: e.type || "link", weight: e.weight || 1, flow: e.flow || "" };
      });
      if (fgNodes.length > 2 && fgEdges.length > 1) {
        bind(
          "force_graph",
          "network-force",
          "Network Force Layout \u2014 " + fgNodes.length + " Nodes, " + fgEdges.length + " Edges",
          { nodes: fgNodes, edges: fgEdges, width: 960, height: 700 }
        );
      }
      let tierNames = ["Tier 1", "Tier 2", "Tier 3", "Tier 4", "Tier 5"];
      let chordFlows = new Array(25).fill(0);
      data.edges.forEach(function(e) {
        let s = data.nodes.find(function(n) {
          return n.id === e.source;
        });
        let t = data.nodes.find(function(n) {
          return n.id === e.target;
        });
        if (s && t && s.tier >= 1 && s.tier <= 5 && t.tier >= 1 && t.tier <= 5)
          chordFlows[(s.tier - 1) * 5 + (t.tier - 1)] += e.weight || 1;
      });
      if (chordFlows.reduce(function(a, b) {
        return a + b;
      }, 0) > 0) {
        bind(
          "chord",
          "tier-chord",
          "Inter-Tier Flow \u2014 Who Connects to Whom",
          { categories: tierNames, flows: chordFlows, unit: "weight" }
        );
      }
      let tenseIs = 0, tenseWas = 0, tenseWillBe = 0;
      data.nodes.forEach(function(n) {
        if (n.tier <= 2) tenseIs++;
        else if (n.tier <= 4) tenseWas++;
        else tenseWillBe++;
      });
      if (tenseIs + tenseWas + tenseWillBe > 0) {
        bind(
          "donut",
          "tense-donut",
          "Tense Distribution \u2014 Is / Was / Will Be (Paper 48)",
          { slices: [
            { label: "Is (present)", value: tenseIs, color: "#3fb950" },
            { label: "Was (recorded)", value: tenseWas, color: "#f0883e" },
            { label: "Will Be (predicted)", value: tenseWillBe, color: "#bc8cff" }
          ] }
        );
      }
      let alphaComp = Math.max(0, Math.log2(data.nodes.length));
      bind(
        "bar",
        "sort-compression",
        "Sort Compression \u2014 Bits Eliminated Per Sort Level",
        {
          categories: ["Alphabetic", "Epitope", "Tense"],
          values: [+alphaComp.toFixed(1), +(alphaComp - Math.log2(stats.typeCount || 8)).toFixed(1), +(alphaComp - 1.58).toFixed(1)],
          unit: "bits"
        }
      );
    }
    function tryRender() {
      if (!pt.isConnected() || !window.DETROIT_NETWORK) return;
      let net = window.DETROIT_NETWORK;
      let data = net.graphData();
      let stats = net.stats();
      renderStructure(data, stats);
      renderTopology(data, net);
      renderCapture(data, stats, net);
      renderLattice(data);
      renderAnalytics(data);
      renderSynthesis(data, stats);
    }
    function card(title, sub, id) {
      return '<div class="pt-card"><div class="pt-card-title">' + title + '</div><div class="pt-card-sub">' + sub + '</div><div id="' + id + '" class="pt-viz"></div></div>';
    }
    function mount() {
      let el = document.getElementById("pt-panels");
      if (!el) return;
      el.innerHTML = card("Node Types", "Actor classification", "pt-node-types") + card("Flow Types", "Edge classification", "pt-flow-types") + card("Communities", "Graph clusters", "pt-communities") + card("Nexus Coverage", "Cross-sector nodes", "pt-nexus-types") + card("Tier Structure", "Enterprise hierarchy", "pt-tier-dist") + card("Dynasties", "Family/faction clusters", "pt-dynasties") + card("Degree Distribution", "In vs out connections", "pt-degree-scatter") + card("Geographic Flow", "Extraction geography", "pt-geo-flow") + card("Bench Capture", "Anderson disorder", "pt-bench-capture") + card("Ownership Groups", "Shell entity clusters", "pt-ownership") + card("Money Trail", "Documented flows", "pt-money-trail") + card("Oversight Cycles", "Closed loops", "pt-cycles") + card("Anderson Lattice", "Courts \xD7 case types", "pt-lattice") + card("Localization Length", "Case travel distance", "pt-localization") + card("Court Capture", "Per-court ratios", "pt-court-capture") + card("Timeline Eras", "Events per era", "pt-timeline-eras") + card("Evidence Sources", "Data provenance", "pt-evidence-sources") + card("Cross-Sector Nodes", "Multi-nexus membership", "pt-multi-nexus") + card("Flow Weights", "Connection strength", "pt-flow-weights") + card("Network Force", "Force-directed layout", "pt-network-force") + card("Tier Chord", "Inter-tier flow", "pt-tier-chord") + card("Tense Distribution", "Is / Was / Will Be", "pt-tense-donut") + card("Sort Compression", "Bits per sort level", "pt-sort-compression") + '<div id="pt-status" style="font-size:0.8em;opacity:0.5;margin-top:1em"></div>';
    }
    mount();
    pt.connect();
    boot = function() {
    };
  })();
  var api = {
    v: 2,
    rna: true,
    boot: () => boot(),
    stack: STACK_LAW
  };
  register("detroit-pt", api);
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", () => boot());
  else boot();
})();
