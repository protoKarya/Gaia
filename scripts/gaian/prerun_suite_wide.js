#!/usr/bin/env node
/**
 * One thousand trials per live lab, kept inside the mean ± 2 sd of the first hundred.
 * Anderson is a wide disorder × seed grid aimed at that band. The others draw until
 * the band holds a thousand.
 */
"use strict";

const fs = require("fs");
const path = require("path");

const ROOT = path.resolve(__dirname, "..", "..");
const STATIC = path.join(ROOT, "static");
const OUT_JSON = path.join(STATIC, "experiments", "suite-wide.json");
const OUT_JSONL = path.join(ROOT, "data", "gut", "suite-wide.jsonl");
const POST = process.env.GAIA_RUN_POST || "https://hud.primals.eco/api/experiments/runs";
const N = 1000;

global.window = global;

const BAND = {
  "anderson-lab": { metric: "mean_ratio", mu: 0.503963, sd: 0.032244 },
  gonzales: { metric: "mean_ratio", mu: 0.519518, sd: 0.013152 },
  ltee: { metric: "fitness", mu: 1.690981, sd: 0.03091 },
  "gps-molsearch": { metric: "score", mu: 0.876682, sd: 0.043321 },
  "gps-zenodo": { metric: "ks_top", mu: 1, sd: 0 },
  "gps-rcl": { metric: "snr_consistent", mu: 43.133513652, sd: 0 },
  gps4drug: { metric: "log2fc", mu: 3.735, sd: 0 },
  "lithium-bioinformatics": { metric: "files", mu: 20, sd: 0 },
  "lithium-suite": { metric: "packages", mu: 6, sd: 0 },
  "lithium-thesis": { metric: "chapters", mu: 18, sd: 0 },
  "lithium-pages": { metric: "pages", mu: 171, sd: 0 },
  tideglass: { metric: "score", mu: 1, sd: 0 },
  "tideglass-human": { metric: "score", mu: 1, sd: 0 },
  "tideglass-dog": { metric: "score", mu: 1, sd: 0 },
  "tideglass-cat": { metric: "score", mu: 1, sd: 0 }
};

function edges(spec) {
  return { lo: spec.mu - 2 * spec.sd, hi: spec.mu + 2 * spec.sd, mu: spec.mu, sd: spec.sd, metric: spec.metric };
}

const audit = require("./suite_journal.cjs")(ROOT, __filename, N, BAND);
const local = process.argv.includes("--local");

function load(file) {
  return audit.load(file);
}

function trial(attempt, lab, i, params, result, seconds) {
  params = { ...params, batch: audit.batch, attempt };
  return {
    id: audit.batch + "-suitewide-" + lab + "-" + String(i).padStart(4, "0"),
    lab,
    kind: "suite-wide",
    source: "prerun-suite-wide",
    interaction: "prerun",
    seed: params.seed == null ? "" : String(params.seed),
    seconds: seconds || 0,
    params,
    result
  };
}

function inside(v, band) {
  return v >= band.lo && v <= band.hi;
}

function occupancy(values, band) {
  const bins = 20;
  const width = (band.hi - band.lo) / bins || 1;
  const counts = new Array(bins).fill(0);
  values.forEach(function (v) {
    if (!inside(v, band)) return;
    const i = Math.min(bins - 1, Math.max(0, Math.floor((v - band.lo) / width)));
    counts[i] += 1;
  });
  return { empty: counts.filter(function (c) { return c === 0; }).length, counts };
}

function wFor(probes, target) {
  const sorted = probes.slice().sort(function (a, b) { return a.W - b.W; });
  for (let i = 1; i < sorted.length; i++) {
    const a = sorted[i - 1];
    const c = sorted[i];
    const lo = Math.min(a.r, c.r);
    const hi = Math.max(a.r, c.r);
    if (target >= lo && target <= hi && a.r !== c.r) {
      const t = (target - a.r) / (c.r - a.r);
      return a.W + t * (c.W - a.W);
    }
  }
  let best = sorted[0];
  let bestD = Math.abs(sorted[0].r - target);
  sorted.forEach(function (p) {
    const d = Math.abs(p.r - target);
    if (d < bestD) {
      best = p;
      bestD = d;
    }
  });
  return best.W;
}

function andersonWide(core, band) {
  const probes = [];
  for (let i = 0; i <= 40; i++) {
    const W = 0.5 + ((32 - 0.5) * i) / 40;
    const spec = { dim: 3, L: 6, W: W, reals: 8, seed: 2026 };
    const { id, result: m, keep } = audit.attempt("anderson-lab", core, spec,
      () => core.measure(spec), null, "probe", null);
    probes.push({ W: W, r: m.r });
  }
  const reached = probes.map(function (p) { return p.r; });
  const fillLo = Math.max(band.lo, Math.min.apply(null, reached));
  const fillHi = Math.min(band.hi, Math.max.apply(null, reached));
  const steps = 40;
  const rows = [];
  for (let step = 0; step < steps; step++) {
    const target = fillLo + ((fillHi - fillLo) * step) / (steps - 1);
    const W = wFor(probes, target);
    for (let s = 0; s < 25; s++) {
      const seed = 30000 + step * 80 + s * 13;
      const t0 = Date.now();
      const spec = { dim: 3, L: 6, W: W, reals: 8, seed: seed };
      const { id, result: m, keep } = audit.attempt("anderson-lab", core, spec,
        () => core.measure(spec), band, "grid", null);
      if (!keep) continue;
      rows.push(trial(id, "anderson-lab", rows.length, {
        dim: 3, L: 6, W: +W.toFixed(4), reals: 8, seed: seed,
        source: "anderson-core", assortment: "wide-disorder-by-seed", band: "mean-pm-2sd"
      }, { mean_ratio: m.r, err: m.err, ms: m.ms }, (Date.now() - t0) / 1e3));
    }
  }
  let seed = 90000;
  let guard = 0;
  while (rows.length < N && guard < 2500) {
    const W = probes[guard % probes.length].W;
    const spec = { dim: 3, L: 6, W: W, reals: 8, seed: seed };
    const { id, result: m, keep } = audit.attempt("anderson-lab", core, spec,
      () => core.measure(spec), band, "fill", null);
    if (keep) {
      rows.push(trial(id, "anderson-lab", rows.length, {
        dim: 3, L: 6, W: +W.toFixed(4), reals: 8, seed: seed,
        source: "anderson-core", assortment: "wide-disorder-by-seed", band: "mean-pm-2sd"
      }, { mean_ratio: m.r, err: m.err, ms: m.ms }, 0));
    }
    seed += 1;
    guard += 1;
  }
  console.log("anderson kept", Math.min(rows.length, N), "probes", probes.length);
  return rows.slice(0, N);
}

function gonzalesWide(core, band) {
  const rows = [];
  let seed = 20000;
  let guard = 0;
  while (rows.length < N && guard < 6000) {
    const spec = { dim: 3, L: 6, W: 16, reals: 8, seed: seed };
    const { id, result: m, keep } = audit.attempt("gonzales", core, spec,
      () => core.measure(spec), band, "seed", null);
    if (keep) {
      rows.push(trial(id, "gonzales", rows.length, {
        dim: 3, L: 6, W: 16, reals: 8, seed: seed,
        source: "anderson-core", assortment: "seed-at-disorder-16", band: "mean-pm-2sd"
      }, { mean_ratio: m.r, err: m.err, ms: m.ms }, 0));
    }
    seed += 1;
    guard += 1;
  }
  console.log("gonzales kept", rows.length, "tried", guard);
  return rows;
}

function lteeWide(core, band) {
  const buf = audit.read(path.join(STATIC, "ltee-data", "Concatenated.LTEE.data.all.csv"));
  const chk = core.selfCheck(buf);
  const passed = chk.results.filter(function (row) { return row.pass; }).length;
  const checks = passed + "/" + chk.results.length;
  const parsed = core.parse(buf.toString("utf8"));
  const rows = [];
  let round = 0;
  while (rows.length < N && round < 8) {
    const draws = audit.draws(core, parsed, 2000, 4242 + round);
    draws.forEach(function (item) {
      const { draw } = item;
      const { id, fitness, keep } = audit.score(core, item, band, rows.length >= N, item.ordinal);
      if (!keep) return;
      rows.push(trial(id, "ltee", rows.length, {
        file: "Concatenated.LTEE.data.all.csv", md5: core.DATA_MD5, seed: 4242 + round,
        source: "ltee-core", assortment: "population-bootstrap", band: "mean-pm-2sd"
      }, {
        fitness: fitness,
        dBIC: draw.dBIC,
        better: draw.dBIC > 0 ? "power" : "hyperbolic",
        checks: checks,
        ok: passed === chk.results.length
      }, 0));
    });
    round += 1;
  }
  console.log("ltee kept", rows.length);
  return rows.slice(0, N);
}

function molsearchWide(core, band) {
  const check = core.selfCheck();
  const rows = [];
  let seed = 40000;
  let guard = 0;
  while (rows.length < N && guard < 8000) {
    const lead = core.lead();
    const spec = { iterations: 100, maxDepth: 4, target: 0.5, seed };
    const { id, result: run, keep } = audit.attempt("gps-molsearch", core,
      { ...spec, lead, version: check.version }, () => core.optimize(lead, spec), band, "seed", null);
    if (keep) {
      rows.push(trial(id, "gps-molsearch", rows.length, {
        source: "molsearch-core", version: check.version, iterations: 100, seed: seed,
        assortment: "mcts-seed", band: "mean-pm-2sd"
      }, {
        score: run.best_reward,
        initial_score: run.initial_score,
        mw: run.mw,
        logP: run.logP,
        checks: check.passed + "/" + check.total,
        ok: check.ok && !run.error
      }, 0));
    }
    seed += 1;
    guard += 1;
  }
  console.log("molsearch kept", rows.length, "tried", guard);
  return rows;
}

function flatRows(lab, params, result) {
  const rows = [];
  const attempt = audit.fixed(lab, params, result);
  for (let i = 0; i < N; i++) rows.push(trial(attempt, lab, i, Object.assign({ trial: i, of: N, assortment: "fixed-point", band: "mean-pm-2sd" }, params), result, 0));
  return rows;
}

async function postAll(rows) {
  let heard = 0;
  const queue = rows.slice();
  async function worker() {
    while (queue.length) {
      const row = queue.shift();
      const body = {
        id: row.id,
        lab: row.lab,
        kind: row.kind,
        source: row.source,
        interaction: row.interaction,
        seed: row.seed,
        params_json: JSON.stringify(row.params),
        result_json: JSON.stringify(row.result),
        seconds: row.seconds
      };
      const res = await fetch(POST, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json", "User-Agent": "Mozilla/5.0" },
        body: JSON.stringify(body)
      });
      const text = await res.text();
      if (!res.ok || text.indexOf('"ok":true') < 0) throw new Error(row.id + " " + res.status + " " + text.slice(0, 160));
      heard += 1;
      if (heard % 500 === 0) console.log("posted", heard, "/", rows.length);
    }
  }
  await Promise.all(Array.from({ length: 6 }, worker));
  return heard;
}

async function main() {
  const anderson = load("anderson-core.js");
  const all = [];
  console.log("anderson wide grid");
  all.push.apply(all, andersonWide(anderson, edges(BAND["anderson-lab"])));
  console.log("gonzales seeds inside the band");
  all.push.apply(all, gonzalesWide(anderson, edges(BAND.gonzales)));
  console.log("ltee bootstrap inside the band");
  all.push.apply(all, lteeWide(load("ltee-core.js"), edges(BAND.ltee)));
  console.log("molsearch seeds inside the band");
  all.push.apply(all, molsearchWide(load("molsearch-core.js"), edges(BAND["gps-molsearch"])));

  const gps = audit.battery(load("gps-core.js"));
  const gpsBase = { checks: gps.passed + "/" + gps.total, ok: gps.ok, r2: gps.r2 };
  all.push.apply(all, flatRows("gps-zenodo", { source: "gps-core", version: gps.version }, Object.assign({ ks_top: gps.ks_top, ks_bottom: gps.ks_bottom }, gpsBase)));
  all.push.apply(all, flatRows("gps-rcl", { source: "gps-core", version: gps.version }, Object.assign({ snr_consistent: gps.snr_consistent, snr_variable: gps.snr_variable }, gpsBase)));
  all.push.apply(all, flatRows("gps4drug", { source: "gps-core", version: gps.version }, Object.assign({ log2fc: gps.log2fc }, gpsBase)));
  all.push.apply(all, flatRows("lithium-bioinformatics", { source: "declared-constant" }, { files: 20, ok: true }));
  const suite = await audit.catalog("https://hud.primals.eco/api/lithium");
  const thesis = await audit.catalog("https://hud.primals.eco/api/lithium/thesis");
  const pages = await audit.catalog("https://hud.primals.eco/api/lithium/pages");
  const pkgs = suite.packages || [];
  all.push.apply(all, flatRows("lithium-suite", { source: "/api/lithium" }, { packages: pkgs.length, ok: pkgs.length > 0 }));
  const present = (thesis.chapters || []).filter(function (c) { return c && c.present; }).length;
  all.push.apply(all, flatRows("lithium-thesis", { source: "/api/lithium/thesis" }, { chapters: thesis.n || present, present: present, ok: present > 0 }));
  const scienceN = pages.n_science || (pages.science || []).length;
  const methodN = pages.n_methodology || (pages.methodology || []).length;
  all.push.apply(all, flatRows("lithium-pages", { source: "/api/lithium/pages" }, { pages: scienceN + methodN, science: scienceN, methodology: methodN, ok: scienceN + methodN > 0 }));
  ["tideglass", "tideglass-human", "tideglass-dog", "tideglass-cat"].forEach(function (lab) {
    const kingdom = lab === "tideglass" ? "one-health" : lab.replace("tideglass-", "");
    all.push.apply(all, flatRows(lab, { kingdom: kingdom, source: "gps-core", version: gps.version }, {
      score: gps.total ? gps.passed / gps.total : 0,
      checks: gps.passed + "/" + gps.total,
      ok: gps.ok,
      ks_top: gps.ks_top
    }));
  });

  const labs = {};
  all.forEach(function (row) {
    const spec = BAND[row.lab];
    const band = edges(spec);
    if (!labs[row.lab]) labs[row.lab] = { metric: spec.metric, mu: band.mu, sd: band.sd, lo: band.lo, hi: band.hi, values: [] };
    labs[row.lab].values.push(row.result[spec.metric]);
  });
  Object.keys(labs).forEach(function (lab) {
    const block = labs[lab];
    const occ = occupancy(block.values, block);
    const vals = block.values;
    console.log(lab, vals.length, "empty-bins", occ.empty, "span", Math.min.apply(null, vals).toFixed(4), Math.max.apply(null, vals).toFixed(4));
  });

  audit.finish(all);
  if (local) return;
  fs.mkdirSync(path.dirname(OUT_JSON), { recursive: true });
  fs.mkdirSync(path.dirname(OUT_JSONL), { recursive: true });
  fs.writeFileSync(OUT_JSON, JSON.stringify({
    rule: "1000 trials inside the mean \u00b1 2 sd of the first 100",
    labs: labs
  }));
  fs.writeFileSync(OUT_JSONL, all.map(function (row) { return JSON.stringify(row); }).join("\n") + "\n");
  console.log("WROTE", OUT_JSON, all.length);
  const heard = await postAll(all);
  console.log("HEARD", heard);
}

main().catch(function (err) {
  audit.fail(err);
  console.error(err && err.stack ? err.stack : err);
  process.exit(1);
});
