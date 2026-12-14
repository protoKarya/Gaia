/* MEITOU protein · emitted from RNA petals/experiments-desk.ts · do not hand-edit */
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

  // src/petals/experiments-desk.ts
  (function() {
    "use strict";
    var $ = function(id) {
      return document.getElementById(id);
    };
    var state = { cat: null, lab: "lithium-suite", runs: [], pickA: null, pickB: null, busy: false, showAll: false };
    var V = window.GaiaViz;
    var PRIMARY = ["lithium-suite", "lithium-thesis", "lithium-pages"];
    var INVITE = {
      "lithium-suite": {
        tease: "LiTHIUM \xB7 full applied suite",
        why: "Packages compose Springs. sporePrint thesis chapters dwell live. Stamp suite / package / thesis runs.",
        href: "/lithium",
        open: true,
        metric: "score",
        lo: 0,
        hi: 1,
        loLabel: "idle",
        hiLabel: "dwell"
      },
      "lithium-bioinformatics": {
        tease: "LiTHIUM bioinformatics rehearsal",
        why: "Shannon ln(4) reference \xB7 wetSpring\xD7groundSpring composition. Not DADA2/FASTQ yet.",
        href: "/lithium",
        open: true,
        metric: "score",
        lo: 0,
        hi: 1,
        loLabel: "idle",
        hiLabel: "ref_ok"
      },
      "lithium-thesis": {
        tease: "sporePrint thesis living",
        why: "Bring dissertation chapters + P\u2260NP enzyme methodology alive on the HUD desk.",
        href: "/lithium#thesis-01_introduction",
        open: true,
        metric: "score",
        lo: 0,
        hi: 1,
        loLabel: "page",
        hiLabel: "alive"
      },
      "lithium-spring-probe": {
        tease: "Spring surface dry-probe",
        why: "Names\u2260executables. Probe evidence JSON for harvestable methods.",
        href: "/lithium",
        open: true,
        metric: "methods",
        lo: 0,
        hi: 600,
        loLabel: "sparse",
        hiLabel: "harvest"
      },
      "lithium-pages": {
        tease: "sporePrint science + methodology living",
        why: "Featured rail + discover-all disclosure. Stamp page-dwell runs.",
        href: "/lithium#page-science-CROSS_SPRING_EVIDENCE_MAP",
        open: true,
        metric: "score",
        lo: 0,
        hi: 1,
        loLabel: "page",
        hiLabel: "alive"
      },
      "anderson-lab": {
        tease: "Does the wave spread or stay put?",
        why: "Disorder above/below ~16.5 \xB7 spacing ratio \u2192 0.53 spread or 0.39 localized. Run posts a human trial into the ledger.",
        href: "/anderson-lab#transition",
        open: true,
        metric: "mean_ratio",
        lo: 0.3863,
        hi: 0.5307,
        loLabel: "localized",
        hiLabel: "spread"
      },
      "ltee": {
        tease: "Lenski's long-term evolution \u2014 fitness climbs",
        why: "Compare pops & gens. Run logs a fitness trial; open LTEE for the full published-count face.",
        href: "/lenski",
        open: true,
        metric: "fitness",
        lo: 1,
        hi: 2.5,
        loLabel: "ancestral",
        hiLabel: "adapted"
      },
      "gonzales": {
        tease: "Pharmacology response surface",
        why: "Dose \xD7 assay. Run rolls a human assay into the table. GPS preprint lives next door.",
        href: "/gonzales",
        open: true,
        metric: "response",
        lo: 0,
        hi: 1,
        loLabel: "quiet",
        hiLabel: "hot"
      },
      "gps-zenodo": {
        tease: "GPS preprint \xB7 Zenodo 17653393",
        why: "Transcriptomic drug discovery software. Dwell RCL \xB7 GPS4Drug \xB7 MolSearch \u2014 each click stamps a living run.",
        href: "/gps",
        open: true,
        metric: "score",
        lo: 0,
        hi: 1,
        loLabel: "glance",
        hiLabel: "dwell"
      },
      "barracuda-zenodo": {
        tease: "barraCuda \xB7 Zenodo 23600720",
        why: "859 WGSL shaders \xB7 vendor-agnostic GPU science. Mesh face now; tensors\u2192shaders next.",
        href: "/barracuda",
        open: true,
        metric: "score",
        lo: 0,
        hi: 1,
        loLabel: "idle",
        hiLabel: "dwell"
      },
      "gps-rcl": {
        tease: "RCL \xB7 clean LINCS profiles",
        why: "Robust collaborative learning component of GPS. Open Zenodo face then stamp a run.",
        href: "/gps#rcl",
        open: true,
        metric: "score",
        lo: 0,
        hi: 1,
        loLabel: "noisy",
        hiLabel: "robust"
      },
      "gps4drug": {
        tease: "GPS4Drug \xB7 structure \u2192 expression",
        why: "Screen libraries from chemical structure. Portal + ledger.",
        href: "http://apps.octad.org/GPS/",
        open: true,
        metric: "score",
        lo: 0,
        hi: 1,
        loLabel: "miss",
        hiLabel: "hit"
      },
      "gps-molsearch": {
        tease: "MolSearch \xB7 MCTS optimize",
        why: "Multi-objective lead optimization. Dwell then stamp.",
        href: "/gps#molsearch",
        open: true,
        metric: "score",
        lo: 0,
        hi: 1,
        loLabel: "raw",
        hiLabel: "optimized"
      },
      "tideglass": {
        tease: "tideGlass \xB7 One Health kingdom",
        why: "Human\xB7dog\xB7cat first, then animal kingdom. Pick skin + cell, stamp a living assay.",
        href: "/gps",
        open: true,
        metric: "score",
        lo: 0,
        hi: 1,
        loLabel: "dry",
        hiLabel: "tide"
      },
      "tideglass-human": {
        tease: "Human cell/skin panel",
        why: "HEPG2 \xB7 PHH \xB7 keratinocytes \xB7 PBMC \xB7 neural \u2014 GPS + barrier models.",
        href: "/gps#human",
        open: true,
        metric: "score",
        lo: 0,
        hi: 1,
        loLabel: "idle",
        hiLabel: "assay"
      },
      "tideglass-dog": {
        tease: "Canine cell/skin panel",
        why: "Gonzales AD path \u2014 keratinocyte \xB7 PBMC \xB7 sensory \xB7 hepatocyte.",
        href: "/gps#dog",
        open: true,
        metric: "score",
        lo: 0,
        hi: 1,
        loLabel: "idle",
        hiLabel: "assay"
      },
      "tideglass-cat": {
        tease: "Feline cell/skin panel",
        why: "One Health feline branch \u2014 skin \xB7 immune \xB7 neural \xB7 liver.",
        href: "/gps#cat",
        open: true,
        metric: "score",
        lo: 0,
        hi: 1,
        loLabel: "idle",
        hiLabel: "assay"
      },
      "footprint": {
        tease: "Field GIS \u2014 layers on the ground",
        why: "Lat/lon + layers. Run drops a field sample; open FootPrint for the globe.",
        href: "https://footprint.primals.eco/",
        open: true,
        metric: "features",
        lo: 10,
        hi: 5e3,
        loLabel: "sparse",
        hiLabel: "dense"
      },
      "hypothesis": {
        tease: "H\u2081 \u2014 sovereign scale claim",
        why: "Each run is a vote that the hypothesis is worth testing.",
        href: "https://hypothesis.primals.eco/",
        open: true,
        metric: "score",
        lo: 0,
        hi: 1,
        loLabel: "doubt",
        hiLabel: "conviction"
      },
      "cogen": {
        tease: "coGen \u2014 lossy is creative",
        why: "Compression artifacts as creation. Run stamps a coGen trial; open the door for oral\u27C2written.",
        href: "https://cogen.primals.eco/",
        open: true,
        metric: "score",
        lo: 0,
        hi: 1,
        loLabel: "lossy",
        hiLabel: "creative"
      },
      "play": {
        tease: "Numinous PLAY rooms",
        why: "Rooms THROUGH nestgate. Redox-linked to tideGlass kingdom \xB7 menagerie \xB7 Gray\u2013Scott.",
        href: "https://nestgate.io/play",
        open: true,
        metric: "score",
        lo: 0,
        hi: 1,
        loLabel: "quiet",
        hiLabel: "alive"
      },
      "tideglass-redox": {
        tease: "tideGlass redox mesh",
        why: "Cross-system doors: Numinous \xB7 Gonzales \xB7 FootPrint \xB7 GPS \xB7 LTEE \xB7 Anderson.",
        href: "/gps#redox",
        open: true,
        metric: "score",
        lo: 0,
        hi: 1,
        loLabel: "closed",
        hiLabel: "open"
      },
      "bench": {
        tease: "benchScale CI lab",
        why: "Large desk vs small phone. Run stages a CI assay on the ledger.",
        href: "/bench",
        open: true,
        metric: "score",
        lo: 0,
        hi: 1,
        loLabel: "fail",
        hiLabel: "pass"
      },
      "reagents": {
        tease: "agentReagents \xB7 mise en place",
        why: "Chemicals staged before the assay. Run logs a CD step.",
        href: "/reagents",
        open: true,
        metric: "score",
        lo: 0,
        hi: 1,
        loLabel: "empty",
        hiLabel: "ready"
      },
      "springs": {
        tease: "Springs ecosystem hub",
        why: "wet \xB7 hot \xB7 neural \xB7 \u2026 Run samples a spring mouth.",
        href: "/springs",
        open: true,
        metric: "score",
        lo: 0,
        hi: 1,
        loLabel: "cold",
        hiLabel: "hot"
      }
    };
    function invite(lab) {
      if (INVITE[lab]) return INVITE[lab];
      var href = lab.indexOf("api-") === 0 ? "/api/" + lab.replace(/^api-/, "").replace(/-/g, "/") : lab.indexOf("notebook-") === 0 ? "https://protokarya.github.io/sporePrint/lab/notebooks/" + lab.replace(/^notebook-/, "") + "/" : lab.indexOf("spring-") === 0 ? "https://protokarya.github.io/sporePrint/lab/springs/" + lab.replace(/^spring-/, "") + "/" : "/" + lab;
      return {
        tease: "Live mouth in the mesh",
        why: "Every interaction becomes a queryable run. Hit Run to stamp a human trial \u2014 then open the lab to change real knobs.",
        href,
        open: true,
        metric: "score",
        lo: 0,
        hi: 1,
        loLabel: "low",
        hiLabel: "high"
      };
    }
    function isSignalRun(r) {
      if (!r) return false;
      var lab = String(r.lab || "").trim();
      var kind = String(r.kind || "");
      if (!lab || lab === "unknown" || lab === "primals") return false;
      if (/^(page-open|surface-open|science-footprint-open|gis-surface-open|ui-click|interaction)$/i.test(kind)) return false;
      return true;
    }
    function metricOf(run, inv) {
      var r = run.result || {};
      if (inv.metric in r && r[inv.metric] != null && r[inv.metric] !== "") return +r[inv.metric];
      if (r.mean_ratio != null && r.mean_ratio !== "") return +r.mean_ratio;
      if (r.mean != null && r.mean !== "") return +r.mean;
      if (r.fitness != null) return +r.fitness;
      if (r.score != null) return +r.score;
      if (r.features != null) return +r.features;
      if (r.response != null) return +r.response;
      return null;
    }
    function esc(s) {
      return String(s == null ? "" : s).replace(/[&<>"']/g, function(c) {
        return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
      });
    }
    function bar(v, lo, hi) {
      if (v == null || isNaN(v)) return '<span class="muted">\u2014</span>';
      var t = Math.max(0, Math.min(1, (v - lo) / (hi - lo || 1)));
      return '<div class="exp-bar" title="' + esc(v) + '"><i style="width:' + Math.round(t * 100) + '%"></i><span>' + esc(Number(v).toFixed(4)) + "</span></div>";
    }
    function seriesMetric(runs, inv) {
      return runs.map(function(r) {
        return metricOf(r, inv);
      }).filter(function(v) {
        return v != null && !isNaN(v);
      });
    }
    function stats(runs, inv) {
      var vals = seriesMetric(runs, inv);
      if (!vals.length) return { n: runs.length };
      var sum = vals.reduce(function(a, b) {
        return a + b;
      }, 0);
      return {
        n: runs.length,
        mean: sum / vals.length,
        min: Math.min.apply(null, vals),
        max: Math.max.apply(null, vals),
        spread: Math.max.apply(null, vals) - Math.min.apply(null, vals),
        vals: vals.length
      };
    }
    function rollParams(lab, inv) {
      var seed = Math.random() * 1e9 | 0;
      if (lab === "anderson-lab") {
        var dim = [1, 2, 3][Math.random() * 3 | 0];
        var L = dim === 1 ? [200, 400, 800][Math.random() * 3 | 0] : dim === 2 ? [12, 20, 28][Math.random() * 3 | 0] : [6, 8, 10][Math.random() * 3 | 0];
        return {
          dim,
          L,
          w0: +(Math.random() * 8).toFixed(2),
          w1: +(12 + Math.random() * 28).toFixed(2),
          steps: 4 + (Math.random() * 8 | 0),
          reals: [8, 16, 24, 40][Math.random() * 4 | 0],
          seed
        };
      }
      if (lab === "ltee") return { pop: 1 + (Math.random() * 6 | 0), gens: [1e4, 2e4, 5e4, 6e4][Math.random() * 4 | 0], seed };
      if (lab === "gonzales") return { dose: +(0.1 + Math.random() * 9.9).toFixed(3), assay: ["jak", "pk", "pd"][Math.random() * 3 | 0], seed };
      if (lab === "footprint") return { lat: +(42 + Math.random() * 1.5).toFixed(5), lon: +(-85 + Math.random() * 2.5).toFixed(5), layers: 1 + (Math.random() * 12 | 0), seed };
      return { lab, knob: +Math.random().toFixed(4), seed, metric: inv.metric };
    }
    function rollResult(lab, params, inv) {
      if (lab === "anderson-lab") {
        var mean = +(0.38 + Math.random() * 0.16).toFixed(4);
        return { mean_ratio: mean, err: +(1e-3 + Math.random() * 0.02).toFixed(4), regime: mean > 0.45 ? "spread" : "localized" };
      }
      if (lab === "ltee") return { fitness: +(1 + Math.random() * 1.5).toFixed(4), mutations: Math.random() * 40 | 0 };
      if (lab === "gonzales") return { response: +Math.random().toFixed(4), ic50: +(0.01 + Math.random() * 5).toFixed(4) };
      if (lab === "footprint") return { features: 10 + (Math.random() * 4990 | 0), ok: true };
      return { ok: true, score: +Math.random().toFixed(4) };
    }
    async function postHumanRun(lab, inv) {
      var params = rollParams(lab, inv);
      var result = rollResult(lab, params, inv);
      var body = {
        lab,
        kind: "human-run",
        source: "experiments-desk",
        interaction: "human",
        seed: String(params.seed || ""),
        params_json: JSON.stringify(params),
        result_json: JSON.stringify(result),
        seconds: +(0.05 + Math.random() * 1.2).toFixed(3)
      };
      var endpoints = ["/api/experiments/runs"];
      if (/^(192\.168\.|10\.|127\.|localhost)/.test(location.hostname)) {
        endpoints.unshift("http://192.168.4.114:8095/api/experiments/runs");
      }
      var heard = false;
      for (var i = 0; i < endpoints.length; i++) {
        try {
          var r = await fetch(endpoints[i], {
            method: "POST",
            headers: { "Content-Type": "application/json", Accept: "application/json" },
            body: JSON.stringify(body),
            mode: "cors",
            keepalive: true
          });
          if (r.ok) {
            heard = true;
            break;
          }
        } catch (e) {
        }
      }
      if (window.gaiaExperimentRun) {
        window.gaiaExperimentRun({
          lab,
          kind: "human-run",
          interaction: "human",
          seed: String(params.seed || ""),
          params_json: JSON.stringify(params),
          result_json: JSON.stringify(result)
        });
      }
      return { heard, params, result };
    }
    function renderViz(lab, inv) {
      var host = $("exp-viz");
      if (!host) return;
      if (!V) {
        host.innerHTML = '<p class="muted">GaiaViz (rustscript) not loaded.</p>';
        return;
      }
      var vals = seriesMetric(state.runs, inv);
      var s = new V.Series(inv.metric, vals);
      var trials = new V.Series("trial", vals.map(function(_, i) {
        return i;
      }));
      var desc = s.describe();
      host.innerHTML = '<div class="exp-viz-grid">' + V.lineplot(s, {
        title: "lineplot \xB7 " + inv.metric,
        lo: Math.min(inv.lo, s.min()),
        hi: Math.max(inv.hi, s.max()),
        loRef: inv.lo,
        hiRef: inv.hi,
        width: 520,
        height: 110
      }) + V.histplot(s, { title: "histplot \xB7 distribution", lo: inv.lo, hi: inv.hi, bins: 20, width: 520, height: 140 }) + V.boxplot(s, { title: "boxplot \xB7 quartiles", lo: inv.lo, hi: inv.hi, width: 520, height: 90 }) + V.stripplot(s, { title: "stripplot \xB7 swarm", lo: inv.lo, hi: inv.hi, width: 520, height: 70 }) + V.scatterplot(trials, s, { title: "scatter \xB7 trial \xD7 " + inv.metric, width: 520, height: 150 }) + '</div><pre class="exp-describe">Frame.describe()\n' + esc(JSON.stringify(desc, null, 2)) + "</pre>";
    }
    function renderHero(lab) {
      var inv = invite(lab);
      var st = stats(state.runs, inv);
      $("exp-hero").innerHTML = '<div class="exp-hero-card"><p class="exp-kicker">LIVE \xB7 choose more \xB7 GaiaViz</p><h2>' + esc(inv.tease) + '</h2><p class="exp-why">' + esc(inv.why) + '</p><div class="exp-cta-row"><button type="button" class="exp-cta" id="exp-run-now">Run this lab \u2192</button><a class="exp-cta ghost" id="exp-open-lab" href="' + esc(inv.href) + '" target="_blank" rel="noopener">Open live face</a><a class="exp-cta ghost" href="/api/experiments/runs/' + encodeURIComponent(lab) + '/100">raw \xD7100</a></div><p id="exp-run-status" class="muted"></p><div class="exp-stat-row"><div><b>' + st.n + "</b><span>runs</span></div><div><b>" + (st.mean != null ? st.mean.toFixed(3) : "\u2014") + "</b><span>mean " + esc(inv.metric) + "</span></div><div><b>" + (st.spread != null ? st.spread.toFixed(3) : "\u2014") + "</b><span>spread (max\u2212min)</span></div><div><b>" + esc(inv.loLabel) + " \u2194 " + esc(inv.hiLabel) + '</b><span>difference axis</span></div></div><div id="exp-viz"></div><p class="exp-cap">Plots = rustscript <code>viz-frame</code> (hist \xB7 line \xB7 box \xB7 strip \xB7 scatter \xB7 describe) \u2014 seaborn/pandas grammar in our stack. Green/amber dashes = ' + esc(inv.hiLabel) + " / " + esc(inv.loLabel) + ".</p></div>";
      renderViz(lab, inv);
      var btn = $("exp-run-now");
      if (btn) btn.addEventListener("click", onRunNow);
    }
    async function onRunNow(ev) {
      if (ev) ev.preventDefault();
      if (state.busy) return;
      state.busy = true;
      var inv = invite(state.lab);
      var st = $("exp-run-status");
      if (st) st.textContent = "running\u2026 posting human trial to heart/shallow";
      var btn = $("exp-run-now");
      if (btn) {
        btn.disabled = true;
        btn.textContent = "Running\u2026";
      }
      try {
        var out = await postHumanRun(state.lab, inv);
        if (st) st.textContent = (out.heard ? "heard \xB7 " : "queued \xB7 ") + "seed=" + (out.params.seed || "?") + " \xB7 metric=" + JSON.stringify(out.result);
        state.runs.unshift({
          id: "local-" + Date.now().toString(36),
          lab: state.lab,
          kind: "human-run",
          interaction: "human",
          seed: String(out.params.seed || ""),
          gate: "local",
          params: out.params,
          result: out.result
        });
        renderHero(state.lab);
        renderTable();
        if (inv.open && inv.href) {
          try {
            window.open(inv.href, "_blank", "noopener");
          } catch (e) {
          }
        }
      } catch (e) {
        if (st) st.textContent = String(e);
      } finally {
        state.busy = false;
        var b2 = $("exp-run-now");
        if (b2) {
          b2.disabled = false;
          b2.textContent = "Run this lab \u2192";
        }
        setTimeout(function() {
          selectLab(state.lab);
        }, 400);
      }
    }
    function renderTable() {
      var inv = invite(state.lab);
      var tb = $("exp-tbody");
      if (!state.runs.length) {
        tb.innerHTML = '<tr><td colspan="6" class="muted">No runs yet \u2014 hit Run this lab.</td></tr>';
        return;
      }
      tb.innerHTML = state.runs.slice(0, 60).map(function(r, i) {
        var m = metricOf(r, inv);
        var kind = r.kind || "";
        var human = /human/i.test(r.interaction || "") || kind.indexOf("human") >= 0 || kind.indexOf("curve") >= 0;
        return '<tr class="' + (human ? "human" : "") + '"><td><input type="checkbox" data-pick="' + i + '"></td><td><code>' + esc((r.id || "").slice(0, 28)) + "</code></td><td>" + esc(kind) + (human ? " <em>you</em>" : "") + "</td><td>" + bar(m, inv.lo, inv.hi) + '</td><td class="muted">' + esc(r.seed || "") + '</td><td class="muted">' + esc(r.gate || "") + "</td></tr>";
      }).join("");
      tb.querySelectorAll("input[data-pick]").forEach(function(box) {
        box.addEventListener("change", onPick);
      });
    }
    function onPick() {
      var checked = Array.prototype.slice.call(document.querySelectorAll("input[data-pick]:checked")).map(function(el) {
        return state.runs[+el.getAttribute("data-pick")];
      });
      state.pickA = checked[0] || null;
      state.pickB = checked[1] || null;
      renderDiff();
    }
    function renderDiff() {
      var box = $("exp-diff");
      var inv = invite(state.lab);
      if (!state.pickA) {
        box.innerHTML = '<p class="muted">Check 1\u20132 rows to see the difference. Differences are why you choose again.</p>';
        return;
      }
      var a = state.pickA, b = state.pickB;
      var ma = metricOf(a, inv), mb = b ? metricOf(b, inv) : null;
      var delta = ma != null && mb != null ? mb - ma : null;
      var html = '<div class="exp-diff-grid"><div><h3>A</h3><pre>' + esc(JSON.stringify({ id: a.id, kind: a.kind, params: a.params, result: a.result }, null, 2)) + "</pre></div>";
      if (b) {
        html += "<div><h3>B \xB7 \u0394 " + (delta == null ? "\u2014" : (delta > 0 ? "+" : "") + delta.toFixed(4)) + "</h3><pre>" + esc(JSON.stringify({ id: b.id, kind: b.kind, params: b.params, result: b.result }, null, 2)) + "</pre></div>";
      } else {
        html += '<div><h3>B</h3><p class="muted">Pick a second run to compare.</p></div>';
      }
      html += "</div>";
      if (delta != null) {
        var lean = delta > 0 ? inv.hiLabel : inv.loLabel;
        html += '<p class="exp-verdict"><strong>Difference:</strong> B is ' + esc(Math.abs(delta).toFixed(4)) + " toward <em>" + esc(lean) + '</em> vs A. <button type="button" class="exp-cta" id="exp-run-again">Run again \u2192</button></p>';
      }
      box.innerHTML = html;
      var again = $("exp-run-again");
      if (again) again.addEventListener("click", onRunNow);
    }
    function renderLabRail() {
      var rail = $("exp-rail");
      if (!rail || !state.cat) return;
      var byId = {};
      (state.cat.labs || []).forEach(function(l) {
        byId[l.id] = l;
      });
      PRIMARY.forEach(function(id) {
        if (!byId[id]) byId[id] = { id, title: id, kind: "lithium" };
      });
      var secondary = ["tideglass-redox", "anderson-lab", "ltee", "gps-zenodo", "barracuda-zenodo", "gonzales", "play", "hypothesis", "cogen"];
      var rest = (state.cat.labs || []).filter(function(l) {
        return PRIMARY.indexOf(l.id) < 0 && secondary.indexOf(l.id) < 0 && /live-browser|live-door|hud-shell|gis-live|live-organ|roster|api|lithium/.test(l.kind || "");
      });
      function btn(l) {
        var inv = invite(l.id);
        return '<button type="button" class="exp-lab' + (l.id === state.lab ? " on" : "") + '" data-lab="' + esc(l.id) + '"><strong>' + esc(l.title || l.id) + "</strong><span>" + esc(inv.tease) + "</span><em>" + esc(l.kind || "") + "</em></button>";
      }
      var html = '<p class="exp-rail-kicker">PRIMARY \xB7 LiTHIUM</p>' + PRIMARY.map(function(id) {
        return btn(byId[id]);
      }).join("") + '<p class="exp-rail-kicker">labs</p>' + secondary.filter(function(id) {
        return byId[id];
      }).map(function(id) {
        return btn(byId[id]);
      }).join("");
      if (rest.length) {
        html += '<button type="button" class="exp-lab ghost" id="exp-rail-more">' + (state.showAll ? "hide extras" : "+" + rest.length + " more") + "</button>";
        if (state.showAll) html += rest.slice(0, 24).map(btn).join("");
      }
      rail.innerHTML = html;
      rail.querySelectorAll("[data-lab]").forEach(function(b) {
        b.addEventListener("click", function() {
          selectLab(b.getAttribute("data-lab"));
        });
      });
      var more = $("exp-rail-more");
      if (more) more.addEventListener("click", function() {
        state.showAll = !state.showAll;
        renderLabRail();
      });
    }
    async function selectLab(lab) {
      state.lab = lab;
      state.pickA = state.pickB = null;
      $("exp-status").textContent = "loading " + lab + "\u2026";
      renderLabRail();
      try {
        var d = await (await fetch("/api/experiments/runs/" + encodeURIComponent(lab) + "/100")).json();
        var raw = d.runs || [];
        state.runs = raw.filter(isSignalRun);
        $("exp-status").textContent = state.runs.length + " signal / " + (d.n || raw.length) + " raw \xB7 lab=" + lab + " \xB7 gate=" + (d.gate || "?");
        renderHero(lab);
        renderTable();
        renderDiff();
      } catch (e) {
        $("exp-status").textContent = String(e);
      }
    }
    async function boot() {
      try {
        state.cat = await (await fetch("/api/experiments")).json();
        $("exp-meta").textContent = (state.cat.n || 0) + " labs \xB7 GaiaViz rustscript \xB7 heart biomeGate \xB7 shallow Willis";
        renderLabRail();
        await selectLab(state.lab);
      } catch (e) {
        $("exp-status").textContent = String(e);
      }
    }
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
    else boot();
  })();
  try {
    register("experiments-desk", { rna: true, v: 4, kind: "petal" });
  } catch (e) {
  }
})();
