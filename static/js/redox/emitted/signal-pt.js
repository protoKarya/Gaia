/* MEITOU protein · emitted from RNA petals/signal-pt.ts · do not hand-edit */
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

  // src/petals/signal-pt.ts
  var boot = () => {
  };
  (function() {
    let pt = PetalBridge({
      wsUrl: "wss://hud.primals.eco/ws",
      domain: "signal",
      statusEl: "pt-status",
      metricsEl: "pt-metrics",
      maxHeight: 300,
      onConnect: function() {
        pt.requestMetrics();
      }
    });
    function renderPanels(dash, topo) {
      if (!pt.isConnected()) return;
      let clusters = dash.epitope_clusters || [];
      let entities = topo && topo.entities || [];
      let total = dash.total_requests || 1;
      if (entities.length > 1) {
        let cats = [], vals = [];
        entities.forEach(function(e) {
          if (e.total_requests > 5) {
            cats.push(e.label.replace(/ \(.*\)/, ""));
            vals.push(e.total_requests);
          }
        });
        pt.renderBinding({
          channel_type: "bar",
          id: "entity-population",
          label: "Entity Population \u2014 Request Volume",
          categories: cats,
          values: vals,
          unit: "requests"
        }, "pt-entity-pop");
      }
      if (entities.length > 1) {
        let honestReqs = 0, totalReqs = 0;
        entities.forEach(function(e) {
          totalReqs += e.total_requests;
          if (e.is_honest) honestReqs += e.total_requests;
        });
        let pct = totalReqs > 0 ? Math.round(honestReqs / totalReqs * 1e3) / 10 : 0;
        pt.renderBinding({
          channel_type: "gauge",
          id: "honesty",
          label: "Fleet Honesty \u2014 % Honest by Volume",
          value: pct,
          min: 0,
          max: 100,
          unit: "%",
          normal_range: [80, 100],
          warning_range: [50, 80]
        }, "pt-honesty");
      }
      let cube = dash.bingo_cube_summary;
      if (cube) {
        let ck = Object.keys(cube).sort(function(a, b) {
          return cube[b] - cube[a];
        });
        pt.renderBinding({
          channel_type: "bar",
          id: "bingo",
          label: "Bingo Cube \u2014 Behavioral Type Classification",
          categories: ck,
          values: ck.map(function(k) {
            return cube[k];
          }),
          unit: "IPs"
        }, "pt-bingo");
      }
      let coll = dash.collision_level2;
      if (coll) {
        let collK = Object.keys(coll).sort(function(a, b) {
          return coll[b] - coll[a];
        });
        pt.renderBinding({
          channel_type: "bar",
          id: "collision",
          label: "Collision Layer \u2014 Coordination Detection",
          categories: collK,
          values: collK.map(function(k) {
            return coll[k];
          }),
          unit: "IPs"
        }, "pt-collision");
      }
      let asn = dash.asn_types;
      if (asn) {
        let ak = Object.keys(asn).sort(function(a, b) {
          return asn[b] - asn[a];
        });
        pt.renderBinding({
          channel_type: "bar",
          id: "asn",
          label: "ASN Infrastructure Classification",
          categories: ak,
          values: ak.map(function(k) {
            return asn[k];
          }),
          unit: "requests"
        }, "pt-asn");
      }
      let paths = dash.path_types;
      if (paths) {
        let pk = Object.keys(paths).sort(function(a, b) {
          return paths[b] - paths[a];
        });
        pt.renderBinding({
          channel_type: "bar",
          id: "paths",
          label: "Request Path Classification \u2014 What They Want",
          categories: pk,
          values: pk.map(function(k) {
            return paths[k];
          }),
          unit: "requests"
        }, "pt-paths");
      }
      if (entities.length > 1) {
        let xs = [], ys = [];
        entities.forEach(function(e) {
          if (e.total_requests > 5) {
            xs.push(e.ua_pool_size || 1);
            ys.push(e.unique_ips);
          }
        });
        if (xs.length > 2) {
          pt.renderBinding({
            channel_type: "scatter",
            id: "fp-scatter",
            label: "Behavioral Fingerprint Space \u2014 UA Pool vs IP Count",
            x: xs,
            y: ys,
            unit: "entities"
          }, "pt-fp-scatter");
        }
      }
      if (clusters.length > 1) {
        let hashes = clusters.map(function(c) {
          return c.hash.substring(0, 6);
        });
        let fvals = [];
        clusters.forEach(function(c) {
          fvals.push(c.ips);
          fvals.push(c.ua_pool_size);
          fvals.push(Math.round(c.blame_ratio * 100));
          fvals.push(c.has_lang ? 100 : 0);
        });
        pt.renderBinding({
          channel_type: "heatmap",
          id: "epitope-mx",
          label: "Epitope Feature Matrix \u2014 Conserved Behavioral Invariants",
          x_labels: ["ips", "ua_pool", "blame", "has_lang"],
          y_labels: hashes,
          values: fvals,
          unit: "value"
        }, "pt-epitope-mx");
      }
      let geo = dash.geography || [];
      if (geo.length > 0 && entities.length > 0) {
        let countries = geo.map(function(g) {
          return g.country;
        });
        let geoVals = [];
        let fleetPct = dash.fleet_pct / 100;
        countries.forEach(function(country) {
          let g = geo.find(function(x) {
            return x.country === country;
          });
          let reqs = g ? g.requests : 0;
          geoVals.push(Math.round(reqs * fleetPct));
          geoVals.push(Math.round(reqs * 0.15));
          geoVals.push(Math.round(reqs * (1 - fleetPct - 0.15)));
          geoVals.push(0);
        });
        pt.renderBinding({
          channel_type: "heatmap",
          id: "geo-mx",
          label: "Geographic \xD7 Entity Type Distribution",
          x_labels: ["Fleet", "Agentic", "Human", "Scanner"],
          y_labels: countries,
          values: geoVals,
          unit: "requests"
        }, "pt-geo-mx");
      }
      buildSelectivityPanel(pt);
      let timing = dash.timing || {};
      if (timing.cv !== void 0) {
        pt.renderBinding({
          channel_type: "gauge",
          id: "timing-cv",
          label: "Timing CV \u2014 Coefficient of Variation",
          value: Math.round(timing.cv * 1e3) / 1e3,
          min: 0,
          max: 2,
          unit: "CV",
          normal_range: [0.8, 2],
          warning_range: [0.15, 0.8]
        }, "pt-timing-cv");
      }
      if (timing.avg_interval_ms) {
        pt.renderBinding({
          channel_type: "gauge",
          id: "timing-interval",
          label: "Mean Inter-Request Interval",
          value: timing.avg_interval_ms,
          min: 0,
          max: 5e3,
          unit: "ms",
          normal_range: [1e3, 5e3],
          warning_range: [100, 1e3]
        }, "pt-timing-interval");
      }
      let offenders = dash.top_offenders || [];
      if (offenders.length > 0) {
        let oL = [], oV = [];
        offenders.slice(0, 10).forEach(function(ip) {
          let label = ip.org ? ip.org.substring(0, 18) : ip.ip;
          if (ip.country) label += " (" + ip.country + ")";
          oL.push(label);
          oV.push(ip.requests);
        });
        pt.renderBinding({
          channel_type: "bar",
          id: "offenders",
          label: "Top Offenders \u2014 Request Volume",
          categories: oL,
          values: oV,
          unit: "requests"
        }, "pt-offenders");
      }
      let targets = dash.targets || [];
      if (targets.length > 0) {
        let tL = [], tV = [];
        let fakeRepos = ["batch-processor", "queue-worker", "proxy-cache", "http-proxy", "deploy-scripts", "graph-engine", "auth-service", "load-balancer", "rate-limiter", "service-mesh"];
        targets.slice(0, 10).forEach(function(t) {
          let name = t.repo.replace(/.*\//, "");
          let isFake = fakeRepos.some(function(f) {
            return name.indexOf(f) >= 0;
          });
          let label = name.length > 16 ? name.substring(0, 16) : name;
          if (isFake) label += " *";
          tL.push(label);
          tV.push(t.requests);
        });
        pt.renderBinding({
          channel_type: "bar",
          id: "targets",
          label: "Targeted Repositories \u2014 What They Scrape",
          categories: tL,
          values: tV,
          unit: "requests"
        }, "pt-targets");
      }
      if (geo.length > 0) {
        pt.renderBinding({
          channel_type: "bar",
          id: "geo",
          label: "Geographic Distribution \u2014 Requests by Country",
          categories: geo.map(function(g) {
            return g.country;
          }),
          values: geo.map(function(g) {
            return g.requests;
          }),
          unit: "requests"
        }, "pt-geo");
      }
      let subnets = dash.subnets || [];
      if (subnets.length > 0) {
        let sL = [], sV = [];
        subnets.slice(0, 8).forEach(function(s) {
          sL.push(s.subnet + " (" + s.unique_ips + ")");
          sV.push(s.requests);
        });
        pt.renderBinding({
          channel_type: "bar",
          id: "subnets",
          label: "Network Block Concentration",
          categories: sL,
          values: sV,
          unit: "requests"
        }, "pt-subnets");
      }
      let comp = topo && topo.comparative_fingerprints || [];
      if (comp.length > 1) {
        let compE = comp.map(function(c) {
          return c.entity;
        });
        let compV = [];
        comp.forEach(function(c) {
          compV.push(c.ips);
          compV.push(parseInt(c.chrome) || 0);
          compV.push(c.sec_fetch === "present" ? 100 : 0);
          compV.push(c.honest ? 100 : 0);
        });
        pt.renderBinding({
          channel_type: "heatmap",
          id: "comparative",
          label: "Comparative Behavioral Fingerprints",
          x_labels: ["IPs", "Chrome", "Sec-Fetch%", "Honest"],
          y_labels: compE,
          values: compV,
          unit: "value"
        }, "pt-comparative");
      }
      buildSummaryKpis(pt, dash);
      buildEpitopeSummary(pt, dash.epitope_summary || {});
      buildOrganismProfile(pt, clusters);
      buildEntityGauges(pt, entities);
      buildEntityDetail(pt, entities);
      buildEntityMatrix(pt, entities);
      buildAcceptLanguageDonut(pt, clusters);
    }
    function fetchAndRender() {
      let dashP = fetch("/dashboard.json", { cache: "no-store" }).then(function(r) {
        return r.json();
      });
      let topoP = fetch("/topology.json", { cache: "no-store" }).then(function(r) {
        return r.json();
      });
      Promise.all([dashP, topoP]).then(function(res) {
        if (pt.isConnected()) {
          renderPanels(res[0], res[1]);
          pt.requestMetrics();
        }
      }).catch(function() {
      });
    }
    function card(title, sub, id) {
      return '<div class="dash-card"><div class="dash-title">' + title + '</div><div class="dash-sub">' + sub + '</div><div id="' + id + '" class="pt-viz"></div></div>';
    }
    function fullCard(title, sub, id) {
      return '<div class="dash-card" style="grid-column:1/-1"><div class="dash-title">' + title + '</div><div class="dash-sub">' + sub + '</div><div id="' + id + '" class="pt-viz"></div></div>';
    }
    function sectionHeader(text) {
      return '<div class="dash-card" style="grid-column:1/-1"><div class="dash-title" style="font-size:0.85em;color:#6e7681">\u25B8 ' + text + "</div></div>";
    }
    function mount() {
      let el = document.getElementById("pt-panels");
      if (!el) return;
      el.innerHTML = `<div class="dash-card" style="grid-column:1/-1">  <div style="display:flex;justify-content:space-between;align-items:center">    <div class="dash-title">\u{1F52C} petalTongue Deep Analysis</div>    <div><span id="pt-status" style="font-size:0.75em"></span> <span id="pt-metrics" style="margin-left:1em"></span></div>  </div>  <div class="dash-sub">Server-side rendering through petalTongue's grammar-of-graphics scene compiler. Each panel compiled to SVG by the Rust engine at hud.primals.eco.</div></div>` + fullCard("Live Signal", "Key metrics at a glance \u2014 RPS, fleet IPs, human IPs, fleet %, machine confidence, organisms.", "pt-summary-kpis") + card("Epitope Summary", "Organism detection counts.", "pt-epitope-summary") + card("Entity Population", "Request volume by classified entity.", "pt-entity-pop") + card("Fleet Honesty", "Proportion of honest traffic by volume.", "pt-honesty") + card("Bingo Cube", "Behavioral type from multi-dimensional fingerprint cube.", "pt-bingo") + card("Collision Detection", "Coordination patterns \u2014 agentic vs fleet vs genuine.", "pt-collision") + card("ASN Infrastructure", "Datacenter vs cloud vs telecom vs self.", "pt-asn") + card("Path Classification", "What the fleet targets \u2014 blame, commit, src.", "pt-paths") + card("Fingerprint Space", "UA pool size vs IP count \u2014 clusters reveal teams.", "pt-fp-scatter") + card("Epitope Matrix", "Organisms \xD7 behavioral features \u2014 conserved invariants.", "pt-epitope-mx") + card("Geographic \xD7 Entity", "Country \xD7 entity type distribution.", "pt-geo-mx") + card("Anderson Selectivity", "S = max(P) \u2212 min(P) \u2014 live from firewall.", "pt-relay-selectivity") + card("Per-Mode Permeability", "Observed P per transport mode.", "pt-relay-permeability") + '<div id="pt-relay-meta" style="grid-column:1/-1;padding:0 1em"></div>' + sectionHeader("Migrated from hand-wired JS \u2192 petalTongue grammar-of-graphics") + card("Timing \u2014 CV", "Coefficient of variation. CV < 0.15 = machine.", "pt-timing-cv") + card("Timing \u2014 Interval", "Mean milliseconds between requests.", "pt-timing-interval") + card("Top Offenders", "Highest-volume sources ranked.", "pt-offenders") + card("Target Repos", "Which repos the fleet targets.", "pt-targets") + card("Geographic Distribution", "Requests per country.", "pt-geo") + card("Network Blocks", "Subnet concentration.", "pt-subnets") + card("Comparative Fingerprints", "Entity \xD7 behavioral feature matrix.", "pt-comparative") + fullCard("Organism Profile", "Per-organism behavioral breakdown \u2014 IPs, UA pool, blame%. Each facet is one fingerprint cluster.", "pt-organism-profile") + sectionHeader("Per-entity + per-organism detail \u2014 behavioral decomposition (faceted)") + fullCard("Entity Timing Gauges", "Per-entity timing CV. Low CV = machine. Each facet is one entity.", "pt-entity-gauges") + fullCard("Entity Behavioral Profile", "Per-entity Chrome Lag, Blame%, RPS. Each facet is one entity.", "pt-entity-detail") + fullCard("Entity Behavioral Matrix", "Full comparison \u2014 IPs, chrome lag, blame%, honesty, RPS.", "pt-entity-matrix") + card("Accept-Language", "Human vs machine tell \u2014 donut chart.", "pt-organism-lang");
    }
    mount();
    pt.connect();
    setTimeout(fetchAndRender, 2e3);
    setInterval(fetchAndRender, 15e3);
    boot = function() {
    };
  })();
  var api = {
    v: 2,
    rna: true,
    boot: () => boot(),
    stack: STACK_LAW
  };
  register("signal-pt", api);
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", () => boot());
  else boot();
})();
