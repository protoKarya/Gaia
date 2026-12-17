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
    var wideLabs = {};
    var bandLayer = null;
    var V = window.GaiaViz;
    var PRIMARY = ["lithium-suite", "lithium-thesis", "lithium-pages"];
    var INVITE = {
      "lithium-suite": {
        tease: "LiTHIUM \xB7 full applied suite",
        why: "Run counts the package files in /api/lithium. The axis is that catalog, not a dwell score.",
        href: "/lithium",
        open: false,
        metric: "packages",
        lo: 0,
        hi: 8,
        loLabel: "none",
        hiLabel: "catalog"
      },
      "lithium-bioinformatics": {
        tease: "LiTHIUM bioinformatics rehearsal",
        why: "Twenty fixture FASTQ files plus the first 48 reads of SRR5452557_1. Run trims a quality window and collapses exact variants. Fixture motifs stay unassigned. The public head carries the NCBI 16S top hits computed on biomeGate.",
        href: "/static/fastq/pack.json",
        open: true,
        metric: "files",
        lo: 0,
        hi: 21,
        loLabel: "unread",
        hiLabel: "parsed"
      },
      "lithium-thesis": {
        tease: "sporePrint thesis living",
        why: "Run counts thesis chapters present on /api/lithium/thesis.",
        href: "/lithium#thesis-01_introduction",
        open: false,
        metric: "chapters",
        lo: 0,
        hi: 18,
        loLabel: "closed",
        hiLabel: "present"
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
        why: "Run counts science and methodology pages on /api/lithium/pages.",
        href: "/lithium#page-science-CROSS_SPRING_EVIDENCE_MAP",
        open: false,
        metric: "pages",
        lo: 0,
        hi: 200,
        loLabel: "none",
        hiLabel: "catalog"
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
        href: "/ltee",
        open: true,
        metric: "fitness",
        lo: 1,
        hi: 2.5,
        loLabel: "ancestral",
        hiLabel: "adapted"
      },
      "gonzales": {
        tease: "Gonzales \xB7 fixed-disorder lattice",
        why: "The living assay on the Gonzales page is the Anderson lattice. Run measures one 6\xD76\xD76 block at disorder 16.",
        href: "/gonzales",
        open: true,
        metric: "mean_ratio",
        lo: 0.3863,
        hi: 0.5307,
        loLabel: "localized",
        hiLabel: "spread"
      },
      "gps-zenodo": {
        tease: "GPS preprint \xB7 Zenodo 17653393",
        why: "Bin Chen GPS fixtures: weighted KS, cell-line signal-to-noise, and a structure-to-expression line. Run executes them in this browser.",
        href: "/gps",
        open: true,
        metric: "ks_top",
        lo: -1,
        hi: 1,
        loLabel: "bottom",
        hiLabel: "top"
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
        why: "Robust collaborative learning component of GPS. Open the Zenodo face for details.",
        href: "/gps#rcl",
        open: true,
        metric: "snr_consistent",
        lo: 0,
        hi: 50,
        loLabel: "swinging",
        hiLabel: "steady"
      },
      "gps4drug": {
        tease: "GPS4Drug \xB7 structure \u2192 expression",
        why: "Screen libraries from chemical structure. Portal + ledger.",
        href: "http://apps.octad.org/GPS/",
        open: true,
        metric: "log2fc",
        lo: 0,
        hi: 8,
        loLabel: "down",
        hiLabel: "up"
      },
      "gps-molsearch": {
        tease: "MolSearch \xB7 MCTS optimize",
        why: "MCTS on the LEAD descriptors from tideglass-molsearch. Run searches 100 steps from seed 2026. It does not screen a catalog.",
        href: "/gps#molsearch",
        open: true,
        metric: "score",
        lo: 0.4,
        hi: 1,
        loLabel: "start",
        hiLabel: "best"
      },
      "tideglass": {
        tease: "tideGlass \xB7 One Health kingdom",
        why: "Names the kingdom and runs the GPS fixture battery. No cell panel is loaded, so the number is checks passed, not an assay.",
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
        why: "Compression artifacts as creation. For coGen, open the door for oral\u27C2written.",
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
        why: "Run requires a connected instrument. Open the live face for more controls.",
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
    var roster = "anderson-lab gonzales ltee gps-molsearch gps-zenodo gps-rcl gps4drug lithium-bioinformatics lithium-suite lithium-thesis lithium-pages tideglass tideglass-human tideglass-dog tideglass-cat".split(" ");
    var auditReport = null;
    var referenceState = "loading";
    var historyIndex = null;
    var archiveState = "Loading archived measurements\u2026";
    var recovered = /* @__PURE__ */ new Map();
    async function loadOriginals() {
      try {
        var res = await fetch("/static/experiments/recovery/index.json");
        if (!res.ok) throw Error();
        var bytes = await res.arrayBuffer();
        var digest = await crypto.subtle.digest("SHA-256", bytes);
        var hash = Array.from(new Uint8Array(digest), (x) => x.toString(16).padStart(2, "0")).join("");
        if (hash !== "97df273f5595cb7c1a68c122a540963b6d493fb4cd96eb56788572f769ab058b") throw Error();
        historyIndex = JSON.parse(new TextDecoder().decode(bytes));
        archiveState = "Baseline unavailable or mismatched";
      } catch (_) {
        archiveState = "Archive unavailable \xB7 reference view only";
      }
      reconcile();
    }
    var paintQueued = false;
    function schedulePaint() {
      if (paintQueued) return;
      paintQueued = true;
      requestAnimationFrame(function() {
        paintQueued = false;
        renderHero(state.lab);
        renderTable();
        renderDiff();
      });
    }
    function reconcile() {
      recovered.clear();
      if (historyIndex && referenceState === "loaded") {
        for (var id of roster) {
          var b = wideBlock(id), a = historyIndex.labs?.[id];
          if (!b || !a || a.metric !== b.metric || a.referenceHash !== fingerprints.get(id) || !Array.isArray(a.original) || a.original.length !== 100 || !a.original.every(Number.isFinite)) continue;
          var mu = a.original.reduce((sum, v) => sum + v, 0) / 100;
          var sd = Math.sqrt(a.original.reduce((sum, v) => sum + (v - mu) ** 2, 0) / 99);
          var tol = b.sd === 0 ? 5001e-13 : 5001e-10;
          if (Math.abs(mu - b.mu) > tol || Math.abs(sd - b.sd) > tol) continue;
          recovered.set(id, a);
        }
      }
      auditReport = audit();
      paintAudit();
      schedulePaint();
    }
    function labChooser(lab) {
      var options = roster.map((id) => '<option value="' + id + '"' + (lab === id ? " selected" : "") + ">" + esc(bandLayer?.labs?.[id]?.title || id) + "</option>").join("");
      return '<select id="exp-lab-choice" aria-label="View a reference lab">' + (roster.includes(lab) ? "" : '<option value="">Reference labs</option>') + options + "</select>";
    }
    function provenance(lab) {
      var a = recovered.get(lab);
      if (!a) return "";
      var source = a.recordedVersion || (a.currentVersion ? a.currentVersion + " \xB7 current file, run version unrecorded" : a.source + " \xB7 unversioned catalog");
      var selection = lab === "lithium-bioinformatics" ? "The wide generator hard-coded the file count. These copies do not measure repeatability." : a.tested === null ? "A fixed result was repeated within each pass. No selection loop." : a.tested + " evaluated \xB7 1,000 retained \xB7 " + a.excluded + " excluded \xB7 " + a.selection + (a.unused ? " \xB7 " + a.unused + " unused draws" : "") + (a.probes ? " \xB7 " + a.probes + " separate probes" : "");
      return '<details class="exp-origin"><summary>Original runs, seeds and exclusions</summary><p>' + esc(source) + "</p><p>" + esc(selection) + "</p><p>" + (a.seedKind === "none" ? "The ledger seed column contains row numbers. No random seed was supplied." : "Shuffle seed " + a.shuffleSeed + " \xB7 " + (a.seedKind === "batch" ? "one seed per batch. Draw positions are reconstructed." : "individual trial seeds. Missing seed positions are inferred. Excluded values were not saved.")) + '</p><a download href="/static/experiments/recovery/' + lab + '.json">Download lab trace \xB7 JSON</a><p>Trace SHA-256</p><code>' + esc(a.traceHash) + "</code></details>";
    }
    function orderPlot(a, b, latest) {
      if (!a) return "";
      var min = Math.min(b.lo, ...a.original, latest ?? Infinity), max = Math.max(b.hi, ...a.original, latest ?? -Infinity);
      if (min === max) return '<p class="exp-note">Original 100 and retained 1,000 \xB7 one distinct value. These are copies.</p>';
      var y = (v) => 96 - 86 * (v - min) / (max - min);
      function trace(vals, left2, width, color) {
        var points = vals.map((v, i) => (left2 + width * i / (vals.length - 1)).toFixed(2) + "," + y(v).toFixed(2));
        return '<polyline fill="none" stroke="' + color + '" stroke-opacity=".8" stroke-width="1" points="' + points.join(" ") + '"/>';
      }
      var svg = '<svg class="exp-order" viewBox="0 0 520 108" role="img" aria-label="Original 100 and retained 1,000 in recorded order, on the same vertical scale">';
      for (var left of [14, 270]) {
        svg += '<rect x="' + left + '" y="' + y(b.hi) + '" width="236" height="' + Math.max(1, y(b.lo) - y(b.hi)) + '" fill="#1c3446"/>';
        svg += '<path stroke="#95afc4" stroke-dasharray="3 4" d="M' + left + " " + y(b.mu) + 'h236"/>';
      }
      svg += trace(a.original, 14, 236, "#79e2c5") + trace(b.values, 270, 236, "#83b7e6");
      if (latest != null) svg += '<path stroke="#ffca74" stroke-width="2" d="M14 ' + y(latest) + 'h236m20 0h236"/>';
      return '<div class="exp-pair"><span>Original 100</span><span>Retained 1,000</span></div>' + svg + '</svg><p class="exp-note">Recorded order \xB7 shared range ' + fmt(min) + " to " + fmt(max) + " \xB7 shaded band \xB7 " + a.outside + " original readings outside</p>";
    }
    function checkBlock(lab) {
      var b = wideLabs[lab];
      if (!b) return "Missing";
      if (b.metric !== invite(lab).metric) return "Wrong metric";
      if (!Array.isArray(b.values) || b.values.length !== 1e3) return "Expected 1,000 values";
      if (![b.lo, b.hi, b.sd, b.mu].every(Number.isFinite) || b.sd < 0) return "Invalid summary";
      if (Math.abs(b.lo - (b.mu - 2 * b.sd)) > 3e-9 || Math.abs(b.hi - (b.mu + 2 * b.sd)) > 3e-9)
        return "Bounds disagree with mean \xB1 2 SD";
      if (!validBlock(lab)) return "Invalid values or range";
      return "";
    }
    function wideBlock(lab) {
      return checkBlock(lab) ? null : validBlock(lab);
    }
    function audit() {
      var rows = roster.map((lab) => {
        var issue = checkBlock(lab);
        var b = issue ? null : validBlock(lab);
        return {
          lab,
          baseline: recovered.get(lab) || null,
          metric: invite(lab).metric,
          issue,
          sha256: fingerprints.get(lab) || null,
          n: b?.values.length || 0,
          shape: b ? b.sd === 0 ? "fixed" : "band" : null,
          distinct: b ? new Set(b.values).size : null
        };
      });
      return {
        scope: "Reference structure and arithmetic only",
        checkedAt: (/* @__PURE__ */ new Date()).toISOString(),
        source: "/static/experiments/suite-wide.json",
        state: referenceState,
        passed: rows.filter((r) => !r.issue).length,
        expected: roster.length,
        rows
      };
    }
    function downloadEvidence(filename, data) {
      var url = URL.createObjectURL(new Blob([JSON.stringify(data, null, 2)], { type: "application/json" }));
      var link = document.createElement("a");
      link.href = url;
      link.download = filename + ".json";
      document.body.appendChild(link);
      link.click();
      link.remove();
      setTimeout(() => URL.revokeObjectURL(url), 3e4);
    }
    function paintAudit() {
      var host = $("exp-audit");
      if (!host) return;
      var report = auditReport;
      if (!report) {
        host.innerHTML = "<summary>Checking reference data\u2026</summary>";
        return;
      }
      host.innerHTML = "<summary>Reference checks \xB7 " + (referenceState === "unavailable" ? "Unavailable" : report.passed + " / " + report.expected + " passed") + "</summary><p>Checks each metric, 1,000 finite values, mean \xB1 2 SD bounds and sample membership. Fixed references must repeat a single value. Original mean and sample SD reproduced for " + recovered.size + " / " + roster.length + ' labs at published precision.</p><p>Each row counts distinct values. Repeated values do not establish independent replication.</p><button type="button" id="exp-recheck">Check loaded data again</button><button type="button" id="exp-report">Save checks as JSON</button><div class="audit-list">' + report.rows.map((r) => "<div><b>" + esc(r.lab) + "</b><span>" + esc(r.issue || r.shape + " \xB7 " + r.distinct + " distinct") + "</span></div>").join("") + '</div><p role="status">Checked ' + esc(report.checkedAt) + " \xB7 " + report.rows.filter((r) => r.sha256).length + " block hashes</p>";
      $("exp-recheck").onclick = () => {
        auditReport = audit();
        paintAudit();
        $("exp-recheck").focus();
      };
      $("exp-report").onclick = () => downloadEvidence("reference-checks", report);
    }
    function evidenceText(r) {
      var x = r.result;
      if (!comparable(r, r.metric)) return "No numeric reading for this metric";
      if (["lithium-suite", "lithium-pages", "lithium-thesis"].includes(r.lab))
        return x.ok === false ? "Catalog check failed" : "Catalog count only";
      var checks = typeof x.checks === "string" && x.checks.match(/^(\d+)\/(\d+)$/);
      if (x.ok === false) return "Instrument reported a failed check";
      if (checks) {
        var done = Number(checks[1]), total = Number(checks[2]);
        if (total === 0 || done > total) return "Invalid check totals";
        return x.checks + " instrument checks passed" + (done < total ? " \xB7 Review failures" : "");
      }
      return x.ok === true ? "Instrument reports OK \xB7 no check totals" : "Measurement only \xB7 no check verdict";
    }
    function evidencePanel(lab) {
      var r = fresh(lab)[0];
      if (!r) return "";
      var ref = r.reference;
      var atRun = ref ? ref.position || "unknown" : "unavailable";
      var hash = ref?.sha256;
      var match = hash && fingerprints.has(lab) ? referenceChanged(r, lab) ? "changed" : "matches loaded data" : "unverified";
      return '<section class="exp-proof" aria-label="Latest evidence"><strong>' + esc(evidenceText(r)) + "</strong><div>Reference at run \xB7 " + esc(atRun) + " \xB7 hash " + match + "</div><div>Ledger \xB7 " + esc(r.delivery) + '</div><button type="button" id="exp-save">Save latest receipt</button></section>';
    }
    function validBlock(lab) {
      var block = wideLabs[lab];
      if (!block || block.metric !== invite(lab).metric || !Array.isArray(block.values) || !block.values.length) return null;
      if (![block.lo, block.hi, block.sd, block.mu].every(Number.isFinite) || block.sd < 0 || (block.sd === 0 ? block.lo !== block.hi : block.lo >= block.hi)) return null;
      if (block.sd === 0) {
        var point = block.values[0];
        if (!Number.isFinite(point) || !block.values.every((v) => v === point) || Math.abs(point - block.lo) > 5001e-13 || Math.abs(point - block.mu) > 5001e-13) return null;
        return { ...block, lo: point, hi: point, mu: point };
      }
      return block.values.every((v) => Number.isFinite(v) && v >= block.lo && v <= block.hi) ? block : null;
    }
    function plotRuns(lab, inv) {
      var block = wideBlock(lab);
      if (!block) return ledgerRows;
      var key = block.metric || inv.metric;
      return block.values.map(function(v) {
        var result = {};
        result[key] = v;
        return { result, kind: "suite-wide", lab };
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
    function loadScript(src) {
      return new Promise(function(resolve, reject) {
        if (document.querySelector('script[src="' + src + '"]')) {
          resolve();
          return;
        }
        var s = document.createElement("script");
        s.src = src;
        s.onload = function() {
          resolve();
        };
        s.onerror = function() {
          reject(new Error("could not load " + src));
        };
        document.head.appendChild(s);
      });
    }
    async function solveLab(lab) {
      var t0 = Date.now();
      if (lab === "anderson-lab" || lab === "gonzales") {
        await loadScript("/static/anderson-core.js");
        var m = window.AndersonCore.measure({ dim: 3, L: 6, W: 16, reals: 8, seed: 2026 });
        return {
          params: { dim: 3, L: 6, W: 16, reals: 8, seed: 2026, source: "anderson-core" },
          result: { mean_ratio: m.r, err: m.err, ms: m.ms },
          seconds: (Date.now() - t0) / 1e3
        };
      }
      if (lab === "ltee") {
        await loadScript("/static/ltee-core.js");
        var res = await fetch("/static/ltee-data/Concatenated.LTEE.data.all.csv");
        if (!res.ok) throw new Error("LTEE file HTTP " + res.status);
        var buf = new Uint8Array(await res.arrayBuffer());
        var chk = window.LteeCore.selfCheck(buf);
        var passed = chk.results.filter(function(row2) {
          return row2.pass;
        }).length;
        var text = new TextDecoder().decode(buf);
        var fit = window.LteeCore.compare(window.LteeCore.popPoints(window.LteeCore.parse(text), "all"));
        return {
          params: { file: "Concatenated.LTEE.data.all.csv", md5: window.LteeCore.DATA_MD5, source: "ltee-core" },
          result: {
            fitness: window.LteeCore.MODELS.power.f(5e4, [fit.power.a, fit.power.b]),
            dBIC: fit.dBIC,
            better: fit.better,
            checks: passed + "/" + chk.results.length,
            ok: passed === chk.results.length
          },
          seconds: (Date.now() - t0) / 1e3
        };
      }
      if (lab === "gps-zenodo" || lab === "gps-rcl" || lab === "gps4drug") {
        await loadScript("/static/gps-core.js");
        var g = window.GpsCore.selfCheck();
        var metric = { checks: g.passed + "/" + g.total, ok: g.ok, r2: g.r2 };
        if (lab === "gps-rcl") {
          metric.snr_consistent = g.snr_consistent;
          metric.snr_variable = g.snr_variable;
        } else if (lab === "gps4drug") metric.log2fc = g.log2fc;
        else {
          metric.ks_top = g.ks_top;
          metric.ks_bottom = g.ks_bottom;
        }
        return { params: { source: "gps-core", version: g.version }, result: metric, seconds: (Date.now() - t0) / 1e3 };
      }
      if (lab === "gps-molsearch") {
        await loadScript("/static/molsearch-core.js");
        var ms = window.MolSearchCore.selfCheck();
        return {
          params: { source: "molsearch-core", version: ms.version, iterations: 100, seed: 2026 },
          result: {
            score: ms.best_reward,
            initial_score: ms.initial_score,
            mw: ms.mw,
            logP: ms.logP,
            checks: ms.passed + "/" + ms.total,
            ok: ms.ok
          },
          seconds: (Date.now() - t0) / 1e3
        };
      }
      if (lab === "lithium-bioinformatics") {
        await loadScript("/static/fastq-core.js");
        var fqCheck = window.FastqCore.selfCheck();
        var packRes = await fetch("/static/fastq/pack.json");
        if (!packRes.ok) throw new Error("FASTQ pack HTTP " + packRes.status);
        var pack = await packRes.json();
        var rows = [];
        var seqs = {};
        var fi, item, got, text, inflated, parsed, row;
        for (fi = 0; fi < pack.files.length; fi++) {
          item = pack.files[fi];
          got = await fetch(item.url);
          if (!got.ok) {
            rows.push({ name: item.name, ok: false, error: "HTTP " + got.status });
            continue;
          }
          if (/\.gz$/i.test(item.name)) {
            inflated = await window.FastqCore.inflate(await got.arrayBuffer());
            if (inflated.error) {
              rows.push({ name: item.name, ok: false, error: inflated.error });
              continue;
            }
            text = inflated.text;
          } else {
            text = await got.text();
          }
          parsed = window.FastqCore.parse(text);
          if (parsed.error) {
            rows.push({ name: item.name, ok: false, error: parsed.error });
            continue;
          }
          var kept = window.FastqCore.qualityFilter(parsed.records);
          var variants = window.FastqCore.dereplicate(kept);
          row = {
            name: item.name,
            reads: parsed.reads,
            kept: kept.length,
            variants: variants.length,
            top: variants.length ? variants[0].n : 0,
            shannon_variants: +window.FastqCore.shannonCounts(variants.map(function(v) {
              return v.n;
            })).toFixed(4),
            taxon: "unassigned",
            mean_len: +parsed.mean_len.toFixed(2),
            mean_phred: +parsed.mean_phred.toFixed(2),
            ok: parsed.ok
          };
          if (item.kind === "public-head") {
            row.first_id = parsed.first_id;
            row.first_seq = parsed.first_seq.slice(0, 60);
          }
          seqs[item.name] = parsed.records;
          rows.push(row);
        }
        var parsedN = rows.filter(function(r) {
          return r.ok;
        }).length;
        var readSum = rows.reduce(function(sum, r) {
          return sum + (r.reads || 0);
        }, 0);
        var variantSum = rows.reduce(function(sum, r) {
          return sum + (r.variants || 0);
        }, 0);
        var parentRec = seqs["uc17_parents.fastq"] || [];
        var chimRec = seqs["uc17_chimeras.fastq"] || [];
        var parentSeqs = parentRec.map(function(r) {
          return r.seq;
        });
        var flagged = chimRec.filter(function(r) {
          return window.FastqCore.chimeraLike(r.seq, parentSeqs);
        }).length;
        var parentFlags = parentRec.filter(function(r) {
          return window.FastqCore.chimeraLike(r.seq, parentSeqs);
        }).length;
        var plain = rows.filter(function(r) {
          return r.name === "uc01_plain_se.fastq";
        })[0];
        var low = rows.filter(function(r) {
          return r.name === "uc05_qc_low.fastq";
        })[0];
        var ncbiRes = await fetch("/static/fastq/ncbi-head.json");
        if (!ncbiRes.ok) throw new Error("NCBI head HTTP " + ncbiRes.status);
        var ncbi = await ncbiRes.json();
        var study = (ncbi.projects || []).filter(function(p) {
          return p.run === "SRR5452557";
        })[0];
        var headRow = rows.filter(function(r) {
          return r.name === "srr5452557_1.head.fastq";
        })[0];
        if (!study || !headRow || headRow.first_seq !== study.first_seq || headRow.kept !== study.head_kept || !study.first_hit) {
          throw new Error("NCBI record does not match this public head");
        }
        var hit = study.first_hit;
        headRow.study = study.title;
        headRow.bioproject = study.bioproject;
        headRow.species_calls = study.species_call_n;
        headRow.hit_pident = hit.pident;
        headRow.hit_length = hit.length;
        headRow.taxon = hit.name + " " + hit.accession + " " + hit.pident + "% / " + hit.length + " bp";
        var ncbiProjects = (ncbi.projects || []).map(function(p) {
          var info = p.runinfo || {};
          return {
            run: p.run,
            bioproject: p.bioproject,
            title: p.title,
            scientific: info.ScientificName || "",
            strategy: info.LibraryStrategy || "",
            layout: info.LibraryLayout || "",
            spots: info.spots || "",
            avg_length: info.avgLength || "",
            head_reads: p.head_reads,
            head_kept: p.head_kept,
            head_hits: p.head_hits,
            species_calls: p.species_call_n,
            first_hit: p.first_hit
          };
        });
        return {
          params: { pack: pack.pack, files: pack.files.length, source: "fastq-core", ncbi: ncbi.database, seat: ncbi.seat },
          result: {
            files: parsedN,
            pack: rows.length,
            reads: readSum,
            variants: variantSum,
            chimera_flagged: flagged,
            chimera_parent_flags: parentFlags,
            taxon: "fixtures unassigned",
            ncbi: ncbiProjects,
            call_rule: ncbi.call_rule,
            checks: fqCheck.passed + "/" + fqCheck.total,
            rows,
            ok: fqCheck.ok && rows.length === pack.files.length && flagged === chimRec.length && parentFlags === 0 && plain && plain.kept === 18 && plain.variants === 4 && low && low.kept === 0 && plain.taxon === "unassigned" && rows.every(function(r) {
              return /truncated/.test(r.name) ? !r.ok : r.ok;
            })
          },
          seconds: (Date.now() - t0) / 1e3
        };
      }
      if (lab === "lithium-suite" || lab === "lithium-thesis" || lab === "lithium-pages") {
        var liveUrl = lab === "lithium-thesis" ? "/api/lithium/thesis" : lab === "lithium-pages" ? "/api/lithium/pages" : "/api/lithium";
        var liveRes = await fetch(liveUrl, { cache: "no-store" });
        if (!liveRes.ok) throw new Error(lab + " HTTP " + liveRes.status);
        var live = await liveRes.json();
        if (!live || live.ok === false) throw new Error(lab + " catalog is not on this seat");
        if (lab === "lithium-suite") {
          if (!Array.isArray(live.packages)) throw new Error("Package catalog unavailable");
          var pkgs = live.packages;
          return {
            params: { source: liveUrl, organ: live.organ || "lithium" },
            result: {
              packages: pkgs.length,
              ready: pkgs.filter(function(p) {
                return p && p.status && p.status !== "unknown";
              }).length,
              spring_probe: live.working && live.working.spring_probe ? 1 : 0,
              ok: pkgs.length > 0
            },
            seconds: (Date.now() - t0) / 1e3
          };
        }
        if (lab === "lithium-thesis") {
          if (!Array.isArray(live.chapters)) throw new Error("Chapter catalog unavailable");
          var chapters = live.chapters;
          if (live.n != null && live.n !== chapters.length) throw new Error("Chapter count disagrees with the catalog");
          var present = chapters.filter(function(c) {
            return c && c.present;
          }).length;
          return {
            params: { source: liveUrl, organ: live.organ || "lithium-thesis" },
            result: { chapters: live.n || chapters.length, present, ok: present > 0 },
            seconds: (Date.now() - t0) / 1e3
          };
        }
        var scienceN = live.all?.science?.length;
        var methodN = live.all?.methodology?.length;
        if (!Array.isArray(live.all?.science) || !Array.isArray(live.all?.methodology) || live.n_science != null && scienceN !== live.n_science || live.n_methodology != null && methodN !== live.n_methodology)
          throw new Error("Page counts missing or inconsistent");
        return {
          params: { source: liveUrl, organ: live.organ || "lithium-pages" },
          result: { pages: scienceN + methodN, science: scienceN, methodology: methodN, ok: scienceN + methodN > 0 },
          seconds: (Date.now() - t0) / 1e3
        };
      }
      if (lab === "tideglass" || lab === "tideglass-human" || lab === "tideglass-dog" || lab === "tideglass-cat") {
        await loadScript("/static/gps-core.js");
        var kingdom = lab === "tideglass" ? "one-health" : lab.replace("tideglass-", "");
        var kg = window.GpsCore.selfCheck();
        return {
          params: { kingdom, source: "gps-core", version: kg.version },
          result: {
            score: kg.total ? kg.passed / kg.total : 0,
            checks: kg.passed + "/" + kg.total,
            ok: kg.ok,
            ks_top: kg.ks_top
          },
          seconds: (Date.now() - t0) / 1e3
        };
      }
      return null;
    }
    async function postHumanRun(lab, inv) {
      var solved = await solveLab(lab);
      if (!solved) {
        throw new Error(lab + " has no instrument on this desk. Open the live face. This button does not invent a score.");
      }
      var params = solved.params;
      var result = solved.result;
      if (!result || typeof result !== "object") throw new Error("Instrument returned no valid result");
      var seconds = solved.seconds;
      var body = {
        lab,
        kind: "human-run",
        source: "experiments-desk",
        interaction: "human",
        seed: String(params.seed ?? ""),
        params_json: JSON.stringify(params),
        result_json: JSON.stringify(result),
        seconds
      };
      var endpoints = ["/api/experiments/runs"];
      if (/^(192\.168\.|10\.|127\.|localhost)/.test(location.hostname)) {
        endpoints.unshift("http://192.168.4.114:8095/api/experiments/runs");
      }
      var id = "desk-" + (window.crypto?.randomUUID?.() || Date.now().toString(36) + "-" + Math.random().toString(36).slice(2));
      body.id = id;
      var row = {
        id,
        lab,
        at: (/* @__PURE__ */ new Date()).toISOString(),
        kind: body.kind,
        interaction: body.interaction,
        seed: body.seed,
        seconds,
        params,
        result,
        delivery: "Unconfirmed",
        gate: "local"
      };
      var ref = wideBlock(lab);
      var metric = invite(lab).metric;
      var value = result[metric];
      row.metric = metric;
      if (ref && !fingerprints.has(lab)) await identifyReference(lab);
      row.reference = ref ? {
        sha256: fingerprints.get(lab) || null,
        source: "/static/experiments/suite-wide.json",
        n: ref.values.length,
        first100Mean: ref.mu,
        sd: ref.sd,
        low: ref.lo,
        high: ref.hi,
        delta: Number.isFinite(value) ? value - ref.mu : null,
        position: !Number.isFinite(value) ? "unavailable" : value < ref.lo ? "below" : value > ref.hi ? "above" : ref.sd === 0 ? "matches fixed point" : "inside"
      } : null;
      saveReceipt(row, false);
      var ctrl = new AbortController();
      var timer = setTimeout(() => ctrl.abort(), 15e3);
      try {
        var response = await fetch(endpoints[0], {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify(body),
          signal: ctrl.signal
        });
        row.http = response.status;
        var ack = await response.json();
        if (response.ok && ack.ok === true && ack.heard === true && ack.id === id && ack.lab === lab) {
          row.delivery = "Heard";
          row.gate = ack.gate || "ledger";
          row.acknowledged = ack.ts;
        } else if (ack.ok === false) {
          row.delivery = "Rejected";
          row.reason = ack.why || "Ledger declined the result";
        } else row.reason = "No matching acknowledgement";
      } catch (e) {
        row.reason = String(e.message || e);
      } finally {
        clearTimeout(timer);
      }
      if (row.delivery === "Heard") window.dispatchEvent(new CustomEvent("gaia:experiment-logged", { detail: body }));
      return row;
    }
    function renderViz(lab, inv) {
      var host = $("exp-viz");
      if (!host) return;
      if (!V) {
        host.innerHTML = '<p class="muted">GaiaViz (rustscript) not loaded.</p>';
        return;
      }
      var block = wideBlock(lab);
      var vals = seriesMetric(plotRuns(lab, inv), inv);
      if (!vals.length) {
        host.textContent = "No comparable values available.";
        return;
      }
      var axisLo = block && block.sd ? block.lo : inv.lo;
      var axisHi = block && block.sd ? block.hi : inv.hi;
      var s = new V.Series(inv.metric, vals);
      var trials = new V.Series("trial", vals.map(function(_, i) {
        return i;
      }));
      var desc = s.describe();
      host.innerHTML = '<div class="exp-viz-grid">' + V.lineplot(s, {
        title: "lineplot \xB7 " + inv.metric,
        lo: Math.min(axisLo, s.min()),
        hi: Math.max(axisHi, s.max()),
        loRef: axisLo,
        hiRef: axisHi,
        width: 520,
        height: 110
      }) + V.histplot(s, { title: "histplot \xB7 distribution", lo: axisLo, hi: axisHi, bins: 20, width: 520, height: 140 }) + V.boxplot(s, { title: "boxplot \xB7 quartiles", lo: axisLo, hi: axisHi, width: 520, height: 90 }) + V.stripplot(s, { title: "stripplot \xB7 swarm", lo: axisLo, hi: axisHi, width: 520, height: 70 }) + V.scatterplot(trials, s, { title: "scatter \xB7 trial \xD7 " + inv.metric, width: 520, height: 150 }) + '</div><pre class="exp-describe">Frame.describe()\n' + esc(JSON.stringify(desc, null, 2)) + "</pre>";
    }
    function bandBits(title, rows, emptyText) {
      if (!rows || !rows.length) return "<div><b>" + esc(title) + '</b><p class="muted">' + esc(emptyText) + "</p></div>";
      return "<div><b>" + esc(title) + "</b><ul>" + rows.map(function(r) {
        return "<li>" + esc(r.label) + " <em>" + esc(r.n) + "</em></li>";
      }).join("") + "</ul></div>";
    }
    function renderBandIndex() {
      var hero = $("exp-hero");
      if (!hero || !hero.parentNode) return;
      var host = $("exp-band-index");
      if (!host) {
        host = document.createElement("div");
        host.id = "exp-band-index";
        hero.parentNode.insertBefore(host, hero);
      }
      if (!bandLayer || !bandLayer.labs) {
        host.innerHTML = "";
        return;
      }
      var cards = (bandLayer.order || []).map(function(id) {
        var row = bandLayer.labs[id];
        if (!row) return "";
        return '<button type="button" class="exp-band-card' + (id === state.lab ? " on" : "") + '" data-lab="' + esc(id) + '"><strong>' + esc(row.title) + "</strong><em>" + esc(row.kind) + "</em><span>" + esc(row.next) + "</span></button>";
      }).join("");
      host.innerHTML = '<section class="exp-band-index" aria-label="Band layer"><p class="exp-kicker">Band layer \xB7 gaps and peaks</p><p class="exp-why">' + esc(bandLayer.read || "") + '</p><div class="exp-band-cards">' + cards + "</div></section>";
      host.querySelectorAll("[data-lab]").forEach(function(b) {
        b.addEventListener("click", function() {
          selectLab(b.getAttribute("data-lab"));
        });
      });
    }
    function renderBand(lab) {
      var host = $("exp-band");
      if (!host) return;
      var row = bandLayer && bandLayer.labs ? bandLayer.labs[lab] : null;
      if (!row) {
        host.innerHTML = "";
        return;
      }
      if (row.kind === "point") {
        host.innerHTML = '<section class="exp-band" aria-label="Band layer for this lab"><p class="exp-kicker">Band layer \xB7 point</p><p>' + esc(row.next) + "</p></section>";
        return;
      }
      host.innerHTML = '<section class="exp-band" aria-label="Band layer for this lab"><p class="exp-kicker">Band layer \xB7 ' + esc(row.band || "") + "</p><p>" + esc(row.next) + '</p><div class="exp-band-row">' + bandBits("Peaks", row.peaks, "none") + bandBits("Gaps", row.gaps, "no empty slice") + bandBits("Thin", row.thin, "no thin slice") + "</div></section>";
    }
    function renderHero(lab) {
      var inv = invite(lab);
      var st = stats(plotRuns(lab, inv), inv);
      var block = wideBlock(lab);
      $("exp-hero").innerHTML = '<div class="exp-hero-card"><div class="exp-topline"><h2>' + esc(inv.tease) + "</h2>" + labChooser(lab) + '</div><div class="exp-cta-row"><button type="button" class="exp-cta" id="exp-run-now">Run this lab \u2192</button><a class="exp-cta ghost" id="exp-open-lab" href="' + esc(inv.href) + '" target="_blank" rel="noopener">Open live face</a><a class="exp-cta ghost" href="/api/experiments/runs/' + encodeURIComponent(lab) + '/100">Recent ledger</a></div><p id="exp-run-status" role="status" class="muted"></p>' + compareRuns(lab, inv) + '<div id="exp-viz"></div><p class="exp-cap">Ledger values</p><div id="exp-band"></div>' + evidencePanel(lab) + receipts(lab) + provenance(lab) + '<details class="exp-metadata"><summary>Run information and summary statistics</summary><p class="exp-why">' + esc(inv.why) + '</p><div class="exp-stat-row"><div><b>' + st.n + "</b><span>values</span></div><div><b>" + (st.mean != null ? st.mean.toFixed(3) : "\u2014") + "</b><span>mean " + esc(inv.metric) + "</span></div><div><b>" + (st.spread != null ? st.spread.toFixed(3) : "\u2014") + "</b><span>spread (max\u2212min)</span></div><div><b>" + esc(inv.loLabel) + " \u2194 " + esc(inv.hiLabel) + "</b><span>difference axis</span></div></div></details></div>";
      var save = $("exp-save");
      var current = fresh(lab)[0];
      if (save && current) save.onclick = () => downloadEvidence(current.id, current);
      renderViz(lab, inv);
      $("exp-lab-choice").onchange = function() {
        if (this.value) selectLab(this.value);
      };
      var traceLink = $("exp-hero").querySelector(".exp-origin a");
      if (traceLink) traceLink.onclick = async function(event) {
        event.preventDefault();
        var a = recovered.get(lab);
        if (!a || traceLink.dataset.busy) return;
        traceLink.dataset.busy = "true";
        try {
          var res = await fetch(traceLink.href, { cache: "no-store" });
          if (!res.ok) throw Error();
          var bytes = await res.arrayBuffer();
          var digest = await crypto.subtle.digest("SHA-256", bytes);
          if (Array.from(new Uint8Array(digest), (x) => x.toString(16).padStart(2, "0")).join("") !== a.traceHash) throw Error();
          var url = URL.createObjectURL(new Blob([bytes], { type: "application/json" }));
          var download = document.createElement("a");
          download.href = url;
          download.download = lab + ".json";
          document.body.appendChild(download);
          download.click();
          download.remove();
          setTimeout(() => URL.revokeObjectURL(url), 3e4);
          traceLink.textContent = "Verified trace \xB7 download again";
        } catch (_) {
          traceLink.textContent = "Could not verify trace \xB7 retry";
        } finally {
          delete traceLink.dataset.busy;
        }
      };
      var desc = $("exp-viz").querySelector(".exp-describe");
      if (desc) $("exp-hero").querySelector(".exp-metadata").appendChild(desc);
      var cap = $("exp-hero") && $("exp-hero").querySelector(".exp-cap");
      if (cap && block && block.sd === 0) cap.textContent = "Repeated fixed point. No variation across the reference array.";
      else if (cap && block) cap.textContent = "Wide array of " + block.values.length + " inside the first hundred's mean \xB1 2 sd (" + block.lo.toFixed(4) + " to " + block.hi.toFixed(4) + "). Dashes mark that band.";
      renderBand(lab);
      renderBandIndex();
      var bandIndex = $("exp-band-index");
      if (bandIndex && bandIndex.parentNode) bandIndex.parentNode.appendChild(bandIndex);
      var btn = $("exp-run-now");
      if (btn) btn.addEventListener("click", onRunNow);
      pendingLabel();
    }
    var prefix = "gaia.experiments.receipt.v1.";
    var memoryOnly = /* @__PURE__ */ new Map();
    var storageIssue = "";
    var fingerprints = /* @__PURE__ */ new Map();
    var lastLabKey = "gaia.experiments.lastLab.v1";
    var labName = /^[a-z0-9][a-z0-9-]{0,95}$/;
    function validRow(r, key) {
      return r && typeof r.id === "string" && /^desk-[a-z0-9-]{1,96}$/i.test(r.id) && key === prefix + r.id && typeof r.lab === "string" && labName.test(r.lab) && typeof r.at === "string" && Number.isFinite(Date.parse(r.at)) && typeof r.metric === "string" && /^[a-zA-Z0-9_]{1,64}$/.test(r.metric) && ["Heard", "Rejected", "Unconfirmed"].includes(r.delivery) && r.result && typeof r.result === "object" && !Array.isArray(r.result) && r.params && typeof r.params === "object";
    }
    function receiptKeys() {
      var keys = [];
      for (var i = 0; i < localStorage.length; i++) {
        var key = localStorage.key(i);
        if (key && key.startsWith(prefix)) keys.push(key);
      }
      return keys;
    }
    function restoreReceipts() {
      var rows = /* @__PURE__ */ new Map();
      try {
        for (var key of receiptKeys()) {
          var raw = localStorage.getItem(key);
          if (!raw || raw.length > 65536) continue;
          var r;
          try {
            r = JSON.parse(raw);
          } catch (_) {
            continue;
          }
          if (validRow(r, key)) rows.set(r.id, r);
        }
      } catch (_) {
        storageIssue = "Browser storage unavailable. New receipts stay in this tab.";
        recent.forEach((list) => list.forEach((r2) => rows.set(r2.id, r2)));
      }
      memoryOnly.forEach((r2) => rows.set(r2.id, r2));
      recent.clear();
      Array.from(rows.values()).sort((a, b) => Date.parse(b.at) - Date.parse(a.at) || b.id.localeCompare(a.id)).forEach((r2) => {
        var list = fresh(r2.lab);
        if (list.length < 20) {
          list.push(r2);
          recent.set(r2.lab, list);
        } else {
          memoryOnly.delete(r2.id);
          try {
            localStorage.removeItem(prefix + r2.id);
          } catch (_) {
            storageIssue = "Could not trim browser history.";
          }
        }
      });
    }
    function saveReceipt(row, finished) {
      var key = prefix + row.id;
      try {
        if (finished && !memoryOnly.has(row.id) && !localStorage.getItem(key)) return;
        var raw = JSON.stringify(row);
        if (raw.length > 65536 || !validRow(row, key)) throw new Error();
        localStorage.setItem(key, raw);
        memoryOnly.delete(row.id);
      } catch (_) {
        memoryOnly.set(row.id, row);
      }
      restoreReceipts();
    }
    function clearReceipts() {
      if (state.busy || !window.confirm("Clear all experiment receipts on this browser? The server ledger is unchanged.")) return;
      memoryOnly.clear();
      recent.clear();
      storageIssue = "";
      try {
        receiptKeys().forEach((key) => localStorage.removeItem(key));
        localStorage.removeItem(lastLabKey);
      } catch (_) {
        storageIssue = "Could not clear browser storage. Check site permissions.";
      }
      restoreReceipts();
      refreshHistory();
    }
    function refreshHistory() {
      mergeTable();
      state.pickA = state.pickB = null;
      renderHero(state.lab);
      renderTable();
      renderDiff();
    }
    window.addEventListener("storage", function(e) {
      if (e.key && !e.key.startsWith(prefix)) return;
      if (!state.cat || state.busy) return;
      restoreReceipts();
      refreshHistory();
    });
    async function identifyReference(lab) {
      try {
        var data = new TextEncoder().encode(JSON.stringify(wideLabs[lab]));
        var digest = await crypto.subtle.digest("SHA-256", data);
        fingerprints.set(lab, Array.from(new Uint8Array(digest), (x) => x.toString(16).padStart(2, "0")).join(""));
      } catch (_) {
      }
    }
    function comparable(r, metric) {
      return r.metric === metric && Number.isFinite(r.result[metric]);
    }
    function referenceChanged(r, lab) {
      return !!(r.reference?.sha256 && fingerprints.has(lab) && r.reference.sha256 !== fingerprints.get(lab));
    }
    function positionOf(v, ref) {
      if (!ref) return "no reference";
      if (!ref.sd) return v === ref.lo ? "matches fixed point" : "differs from fixed point";
      return v < ref.lo ? "below band" : v > ref.hi ? "above band" : "inside band";
    }
    function comparisonTrack(ref, r, value) {
      if (!ref) return "";
      var low = r ? Math.min(value, ref.lo) : ref.lo;
      var high = r ? Math.max(value, ref.hi) : ref.hi;
      var place = (v) => high === low ? 50 : 4 + 92 * ((v - low) / (high - low));
      var left = place(ref.lo), width = place(ref.hi) - left;
      return '<span class="exp-track" aria-hidden="true"><i style="left:' + left + "%;width:" + width + '%"></i>' + (r ? '<i style="left:' + place(value) + '%"></i>' : "") + "</span>";
    }
    function renderHistory() {
      var hero = $("exp-hero");
      var panel = $("exp-history");
      if (!panel) {
        panel = document.createElement("details");
        panel.id = "exp-history";
        hero.parentNode.insertBefore(panel, hero);
      }
      var ids = roster.filter((id) => wideBlock(id));
      var covered = ids.filter((id) => fresh(id).some((r) => comparable(r, wideLabs[id].metric))).length;
      var all = ids.concat(Array.from(recent.keys()).filter((id) => !ids.includes(id)));
      var issue = storageIssue || (memoryOnly.size ? "Some receipts are only in this tab. Storage is full or a receipt could not be saved." : "");
      panel.innerHTML = "<summary>Compare labs \xB7 " + covered + " / " + ids.length + " with readings" + (issue ? " \xB7 Storage warning" : "") + '</summary><p class="exp-note">Gold shows the latest reading. Blue shows the current reference on each lab\u2019s own scale. \u0394 uses the first 100 mean or the fixed point. Open a lab to see its runs.</p><div class="exp-history-grid">' + all.map((id) => {
        var ref = wideBlock(id), metric = ref ? ref.metric : invite(id).metric;
        var rows = fresh(id), r = rows.find((item) => comparable(item, metric));
        var value = r && r.result[metric];
        var delta = ref && r ? value - ref.mu : null;
        var label = bandLayer?.labs?.[id]?.title || id;
        return '<button type="button" data-history="' + esc(id) + '" aria-pressed="' + (id === state.lab) + '"><strong>' + esc(label) + "</strong><span>" + esc(metric) + " \xB7 " + (ref ? ref.sd === 0 ? "fixed " + fmt(ref.lo) : fmt(ref.lo) + " to " + fmt(ref.hi) : "no reference") + "</span>" + comparisonTrack(ref, r, value) + (r ? "<b>" + fmt(value) + " \xB7 " + positionOf(value, ref) + "</b><span>" + (delta === null ? "" : "\u0394 " + (delta > 0 ? "+" : "") + fmt(delta) + " \xB7 ") + esc(r.delivery) + "</span>" + (referenceChanged(r, id) ? "<span>Reference changed</span>" : "") : "<span>" + (rows.length ? "No matching measurement" : "No local runs") + "</span>") + "<small>" + rows.length + (rows.length === 1 ? " receipt" : " receipts") + (r ? " \xB7 " + esc(r.at.slice(0, 16).replace("T", " ")) + " UTC" : "") + "</small></button>";
      }).join("") + '</div><p class="exp-note">Up to 20 receipts per lab on this browser, including inputs and results. Clearing them leaves the ledger unchanged.</p><button type="button" id="exp-clear" ' + (state.busy ? "disabled" : "") + ">Clear local receipts</button>";
      panel.querySelectorAll("[data-history]").forEach((btn) => btn.addEventListener("click", () => {
        panel.open = false;
        selectLab(btn.dataset.history);
        hero.scrollIntoView({ block: "start" });
        $("exp-run-now")?.focus({ preventScroll: true });
      }));
      $("exp-clear").onclick = clearReceipts;
      return issue;
    }
    var recent = /* @__PURE__ */ new Map();
    var notices = /* @__PURE__ */ new Map();
    var loading = 0;
    var ledgerRows = [];
    function fresh(lab) {
      return recent.get(lab) || [];
    }
    function mergeTable() {
      var local = fresh(state.lab);
      var ids = new Set(local.map((r) => r.id));
      state.runs = local.concat(ledgerRows.filter((r) => !ids.has(r.id)));
    }
    function fmt(x) {
      return Number(x.toPrecision(6)).toString();
    }
    function compareRuns(lab, inv) {
      var warning = renderHistory();
      var block = wideBlock(lab);
      var metric = block ? block.metric : inv.metric;
      var rows = fresh(lab);
      var original = recovered.get(lab);
      var measured = rows.filter((r) => comparable(r, metric));
      var vals = measured.map((r) => r.result[metric]);
      var latest = vals[0];
      var fixed = block && block.sd === 0;
      var title = block ? fixed ? "Fixed reference" : "Reference band" : "Session measurements";
      var html = '<section class="exp-compare" aria-label="Reference and fresh runs"><div class="exp-series"><b>' + title + "</b><span>" + esc(metric) + "</span></div>";
      if (block) {
        html += '<p class="exp-note">' + (fixed ? "Fixed reference at " + fmt(block.lo) + " repeated " + block.values.length + " times." : block.values.length + " selected values inside the first 100 runs\u2019 mean \xB1 2 SD.") + "</p>";
      } else html += '<p class="exp-note">No usable reference. The plots below use available ledger rows.</p>';
      if (original) html += '<p class="exp-note exp-mint">Original mean ' + fmt(original.mean) + " \xB7 sample SD " + fmt(original.sd) + "</p>";
      if (block && lab === "lithium-bioinformatics") html += '<p class="exp-note">The wide generator used a constant file count.</p>';
      if (block || vals.length) {
        var low = Math.min(...vals, block ? block.lo : Infinity);
        var high = Math.max(...vals, block ? block.hi : -Infinity);
        if (low === high) {
          var pad = Math.max(0.01, Math.abs(low) * 0.1);
          low -= pad;
          high += pad;
        }
        var x = (v) => 14 + 492 * (v - low) / (high - low);
        var svg = '<svg viewBox="0 0 520 134" role="img" aria-label="' + esc(title + " and " + vals.length + " fresh values for " + metric) + '">';
        if (block && !fixed) {
          var counts = Array(20).fill(0);
          var step = (block.hi - block.lo) / 20;
          block.values.forEach((v) => {
            if (v >= block.lo && v <= block.hi) counts[Math.min(19, Math.floor((v - block.lo) / step))]++;
          });
          var peak = Math.max(...counts, 1);
          counts.forEach((n, i) => {
            var left = x(block.lo + i * step), w = x(block.lo + (i + 1) * step) - left;
            var height = 75 * n / peak;
            svg += '<rect class="exp-bin" x="' + left + '" width="' + Math.max(0.2, w * 0.92) + '" y="' + (85 - height) + '" height="' + height + '" fill="#83b7e6"><title>Bin ' + (i + 1) + " \xB7 " + n + "</title></rect>";
          });
          [block.lo, block.hi].forEach((v) => {
            svg += '<path d="M' + x(v) + ' 5v118" stroke="#a3c5e8" stroke-dasharray="4 5"/>';
          });
          html += '<p class="exp-note">' + counts.filter(Boolean).length + "/20 bins occupied \xB7 " + fmt(block.lo) + " to " + fmt(block.hi) + "</p>";
        } else if (fixed) {
          svg += '<path class="exp-point" d="M' + x(block.lo) + ' 10v76" stroke="#83b7e6" stroke-width="5"/>';
        }
        svg += '<path d="M14 88H506" stroke="#647681"/>';
        vals.slice().reverse().forEach((v, i) => {
          var last = i === vals.length - 1;
          svg += '<circle class="exp-fresh" cx="' + x(v) + '" cy="' + (last ? 121 : 97 + 8 * (i % 2)) + '" r="' + (last ? 8 : 5) + '" fill="' + (last ? "#ffd28c" : "#111a22") + '" stroke="#ffd28c" stroke-width="2"><title>' + fmt(v) + "</title></circle>";
        });
        html += svg + '</svg><div class="exp-axis"><span>' + fmt(low) + "</span><span>" + fmt(high) + "</span></div>";
        html += '<p class="exp-note">' + (block ? '<span class="exp-blue">\u25AE Frozen reference</span> \xB7 ' : "") + '<span class="exp-gold">\u25CF Latest</span> \xB7 \u25CB Earlier \xB7 ' + vals.length + " fresh</p>";
      }
      if (block) html += original ? orderPlot(original, block, latest) : '<p class="exp-note">' + esc(archiveState) + "</p>";
      if (vals.length) {
        var delta = block ? latest - block.mu : 0;
        var position = !block ? "" : fixed ? delta === 0 ? "matches fixed point" : "differs from fixed point" : latest < block.lo ? "below band" : latest > block.hi ? "above band" : "inside band";
        html += '<p class="exp-latest">Latest ' + esc(metric) + " <strong>" + fmt(latest) + "</strong>" + (block ? " \xB7 " + position + " \xB7 \u0394 " + (delta > 0 ? "+" : "") + fmt(delta) + " vs " + (fixed ? "point" : "first 100 mean") : "") + "</p>";
      } else if (rows.length) html += "<p>No comparable numeric metric in this receipt.</p>";
      html += '<p class="exp-note">Last 20 runs per lab on this browser. Manage them in Compare labs.</p>';
      if (warning) html += '<p role="status" class="exp-failure">' + esc(warning) + "</p>";
      if (measured[0] && measured[0] !== rows[0]) html += '<p class="exp-note">Showing the latest comparable value. The newest receipt uses a different or missing metric.</p>';
      if (measured.some((r) => referenceChanged(r, lab))) html += '<p class="exp-note">Reference changed. Gold points use today\u2019s array. Receipts retain the original comparison.</p>';
      return html + "</section>";
    }
    function receipts(lab) {
      var html = "";
      fresh(lab).forEach((r, i) => {
        html += '<details class="exp-receipt"><summary>' + esc((i ? "Earlier" : "Latest") + " \xB7 " + r.delivery + " \xB7 " + (Number.isFinite(r.result[r.metric]) ? fmt(r.result[r.metric]) + " \xB7 " : "") + r.at.slice(11, 23) + " UTC") + "</summary><pre>" + esc(JSON.stringify(r, null, 2)) + "</pre></details>";
      });
      return html;
    }
    function pendingLabel() {
      if ($("exp-clear")) $("exp-clear").disabled = !!state.busy;
      var btn = $("exp-run-now");
      if (btn) {
        btn.disabled = !!state.busy;
        btn.textContent = state.busy ? "Running " + state.busy + "\u2026" : "Run this lab \u2192";
      }
      var st = $("exp-run-status");
      if (st) st.textContent = state.busy ? "Waiting for " + state.busy : notices.get(state.lab) || (fresh(state.lab).length ? "Latest result" : "");
    }
    async function onRunNow(ev) {
      if (ev) ev.preventDefault();
      if (state.busy) return;
      var lab = state.lab;
      state.busy = lab;
      notices.delete(lab);
      pendingLabel();
      try {
        var out = await postHumanRun(lab, invite(lab));
        if (out) saveReceipt(out, true);
      } catch (e) {
        notices.set(lab, "Run refused \xB7 " + String(e.message || e));
      } finally {
        state.busy = false;
        if (lab === state.lab) {
          mergeTable();
          state.pickA = state.pickB = null;
          renderHero(lab);
          renderTable();
          renderDiff();
        } else {
          renderHistory();
          pendingLabel();
        }
      }
    }
    function renderTable() {
      var inv = invite(state.lab);
      var tb = $("exp-tbody");
      if (!state.runs.length) {
        tb.innerHTML = '<tr><td colspan="6" class="muted">No runs yet \u2014 hit Run this lab.</td></tr>';
        return;
      }
      tb.innerHTML = state.runs.slice(0, 100).map(function(r, i) {
        var m = metricOf(r, inv);
        var kind = r.kind || "";
        var human = fresh(state.lab).includes(r);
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
      var secondary = ["tideglass-redox", "anderson-lab", "ltee", "gps-zenodo", "barracuda-zenodo", "gonzales", "play", "hypothesis", "cogen"];
      PRIMARY.concat(secondary).forEach(function(id) {
        if (!byId[id]) byId[id] = { id, title: id, kind: "lithium" };
      });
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
      try {
        localStorage.setItem(lastLabKey, lab);
      } catch (_) {
      }
      var token = ++loading;
      state.lab = lab;
      ledgerRows = [];
      mergeTable();
      renderHero(lab);
      renderTable();
      state.pickA = state.pickB = null;
      renderDiff();
      $("exp-status").textContent = lab;
      renderLabRail();
      try {
        var d = await (await fetch("/api/experiments/runs/" + encodeURIComponent(lab) + "/100")).json();
        if (token !== loading) return;
        var raw = d.runs || [];
        ledgerRows = raw.filter((r) => isSignalRun(r) && r.lab === lab);
        mergeTable();
        $("exp-status").textContent = ledgerRows.length + " signal / " + (d.n || raw.length) + " raw \xB7 lab=" + lab + " \xB7 gate=" + (d.gate || "?");
        schedulePaint();
      } catch (e) {
        if (token === loading) $("exp-status").textContent = String(e);
      }
    }
    function showDesk() {
      if (!state.cat) state.cat = { labs: [], n: 0 };
      renderLabRail();
      renderHero(state.lab);
      renderTable();
      renderDiff();
    }
    function pullBand() {
      fetch("/static/experiments/suite-band.json").then(function(res) {
        return res.ok ? res.json() : null;
      }).then(function(data) {
        if (!data) return;
        bandLayer = data;
        schedulePaint();
      }).catch(function() {
      });
    }
    async function pullWide() {
      try {
        var response = await fetch("/static/experiments/suite-wide.json");
        if (!response.ok) throw new Error("Reference unavailable");
        var data = await response.json();
        if (!data || !data.labs || Array.isArray(data.labs) || typeof data.labs !== "object") throw new Error("Missing labs");
        wideLabs = data.labs;
        await Promise.all(roster.filter((id) => wideBlock(id)).map(identifyReference));
        referenceState = "loaded";
      } catch (_) {
        referenceState = "unavailable";
      }
      reconcile();
    }
    function pullCatalog() {
      fetch("/api/experiments").then(function(res) {
        return res.ok ? res.json() : null;
      }).then(function(data) {
        if (!data) return;
        state.cat = data;
        var meta = $("exp-meta");
        if (meta) meta.textContent = (state.cat.n || 0) + " labs \xB7 GaiaViz rustscript \xB7 heart biomeGate \xB7 shallow Willis";
        renderLabRail();
      }).catch(function() {
      });
    }
    async function boot() {
      try {
        var grid = document.querySelector(".exp-grid");
        var lead = document.querySelector(".exp-lead");
        if (grid && lead) {
          grid.id = "exp-workbench";
          lead.insertAdjacentHTML("afterend", '<nav class="exp-jumps"><a href="#exp-workbench">View plots \u2193</a><a href="#lithium-lab">Package catalog \u2193</a></nav>');
        }
        var panel = document.createElement("details");
        panel.id = "exp-audit";
        $("exp-hero").before(panel);
        paintAudit();
        try {
          var last = localStorage.getItem(lastLabKey);
          if (last && labName.test(last)) state.lab = last;
        } catch (_) {
        }
        $("exp-status").textContent = state.lab;
        showDesk();
        setTimeout(function() {
          restoreReceipts();
          pullBand();
          pullWide();
          loadOriginals();
          pullCatalog();
          selectLab(state.lab);
        }, 0);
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
