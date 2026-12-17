#!/usr/bin/env node
/**
 * Pre-run 100 trials of each live experiment.
 * Seeds and disorder values are a shuffled assortment. Catalogs that do not
 * depend on a seed are read once and recorded 100 times as that same count.
 */
"use strict";

const fs = require("fs");
const path = require("path");

const ROOT = path.resolve(__dirname, "..", "..");
const STATIC = path.join(ROOT, "static");
const OUT = path.join(ROOT, "data", "gut", "suite-100.jsonl");
const POST = process.env.GAIA_RUN_POST || "https://hud.primals.eco/api/experiments/runs";
const N = 100;

global.window = global;

function mulberry32(seed) {
  let a = seed >>> 0;
  return function () {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = Math.imul(a ^ (a >>> 15), a | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function shuffle(items, seed) {
  const rng = mulberry32(seed);
  const a = items.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    const tmp = a[i];
    a[i] = a[j];
    a[j] = tmp;
  }
  return a;
}

function linspace(lo, hi, n) {
  const out = [];
  for (let i = 0; i < n; i++) out.push(+(lo + ((hi - lo) * i) / (n - 1)).toFixed(4));
  return out;
}

const audit = require("./suite_journal.cjs")(ROOT, __filename, N, null);
const local = process.argv.includes("--local");

function load(file) {
  return audit.load(file);
}

function trial(attempt, lab, i, params, result, seconds) {
  params = { ...params, batch: audit.batch, attempt };
  return {
    id: audit.batch + "-suite100-" + lab + "-" + String(i).padStart(3, "0"),
    lab,
    kind: "suite-100",
    source: "prerun-suite-100",
    interaction: "prerun",
    seed: params.seed == null ? "" : String(params.seed),
    seconds: seconds || 0,
    params,
    result
  };
}

function repeat(lab, params, result, seconds) {
  const rows = [];
  const attempt = audit.fixed(lab, params, result);
  for (let i = 0; i < N; i++) {
    rows.push(trial(attempt, lab, i, Object.assign({ trial: i, of: N }, params), result, seconds));
  }
  return rows;
}

function andersonSweep(core) {
  const pairs = [];
  linspace(1, 30, 20).forEach(function (W, wi) {
    for (let s = 0; s < 5; s++) pairs.push({ W, seed: 1000 + wi * 17 + s * 101 });
  });
  return shuffle(pairs, 2026).map(function (pair, i) {
    const t0 = Date.now();
    const spec = { dim: 3, L: 6, W: pair.W, reals: 8, seed: pair.seed };
    const { id, result: m, keep } = audit.attempt("anderson-lab", core, spec,
      () => core.measure(spec), null, "sweep", 2026);
    return trial(id,
      "anderson-lab",
      i,
      { dim: 3, L: 6, W: pair.W, reals: 8, seed: pair.seed, source: "anderson-core", assortment: "disorder-by-seed" },
      { mean_ratio: m.r, err: m.err, ms: m.ms },
      (Date.now() - t0) / 1e3
    );
  });
}

function gonzalesDeep(core) {
  const seeds = shuffle(
    Array.from({ length: N }, function (_, i) { return 5000 + i * 13; }),
    2027
  );
  return seeds.map(function (seed, i) {
    const t0 = Date.now();
    const spec = { dim: 3, L: 6, W: 16, reals: 8, seed: seed };
    const { id, result: m, keep } = audit.attempt("gonzales", core, spec,
      () => core.measure(spec), null, "seed", 2027);
    return trial(id,
      "gonzales",
      i,
      { dim: 3, L: 6, W: 16, reals: 8, seed: seed, source: "anderson-core", assortment: "seed-at-disorder-16" },
      { mean_ratio: m.r, err: m.err, ms: m.ms },
      (Date.now() - t0) / 1e3
    );
  });
}

function lteeDraws(core) {
  const buf = audit.read(path.join(STATIC, "ltee-data", "Concatenated.LTEE.data.all.csv"));
  const chk = core.selfCheck(buf);
  const passed = chk.results.filter(function (row) { return row.pass; }).length;
  const checks = passed + "/" + chk.results.length;
  const rows = core.parse(buf.toString("utf8"));
  const draws = audit.draws(core, rows, N, 2026);
  return shuffle(draws, 2028).map(function (item, i) {
    const { draw } = item;
    const { id, fitness } = audit.score(core, item, null, false, i);
    return trial(id,
      "ltee",
      i,
      { file: "Concatenated.LTEE.data.all.csv", md5: core.DATA_MD5, seed: 2026, draw: i, source: "ltee-core", assortment: "population-bootstrap" },
      {
        fitness,
        dBIC: draw.dBIC,
        better: draw.dBIC > 0 ? "power" : "hyperbolic",
        checks: checks,
        ok: passed === chk.results.length
      },
      0
    );
  });
}

function gpsLabs(core) {
  const g = audit.battery(core);
  const base = { checks: g.passed + "/" + g.total, ok: g.ok, r2: g.r2 };
  const zenodo = Object.assign({ ks_top: g.ks_top, ks_bottom: g.ks_bottom }, base);
  const rcl = Object.assign({ snr_consistent: g.snr_consistent, snr_variable: g.snr_variable }, base);
  const drug = Object.assign({ log2fc: g.log2fc }, base);
  const params = { source: "gps-core", version: g.version, assortment: "fixture-battery" };
  return []
    .concat(repeat("gps-zenodo", params, zenodo, 0))
    .concat(repeat("gps-rcl", params, rcl, 0))
    .concat(repeat("gps4drug", params, drug, 0));
}

function molsearchSeeds(core) {
  const seeds = shuffle(
    Array.from({ length: N }, function (_, i) { return 7000 + i * 29; }),
    2029
  );
  const check = core.selfCheck();
  return seeds.map(function (seed, i) {
    const t0 = Date.now();
    const lead = core.lead();
    const spec = { iterations: 100, maxDepth: 4, target: 0.5, seed };
    const { id, result: run, keep } = audit.attempt("gps-molsearch", core,
      { ...spec, lead, version: check.version }, () => core.optimize(lead, spec), null, "seed", 2029);
    return trial(id,
      "gps-molsearch",
      i,
      { source: "molsearch-core", version: check.version, iterations: 100, seed: seed, assortment: "mcts-seed" },
      {
        score: run.best_reward,
        initial_score: run.initial_score,
        mw: run.mw,
        logP: run.logP,
        checks: check.passed + "/" + check.total,
        ok: check.ok && !run.error
      },
      (Date.now() - t0) / 1e3
    );
  });
}

async function fastqOnce(core) {
  const pack = JSON.parse(audit.read(path.join(STATIC, "fastq", "pack.json"), "utf8"));
  const ncbi = JSON.parse(audit.read(path.join(STATIC, "fastq", "ncbi-head.json"), "utf8"));
  const fqCheck = core.selfCheck();
  const rows = [];
  const seqs = {};
  for (const item of pack.files) {
    const bytes = audit.read(path.join(STATIC, "fastq", item.name));
    let text;
    if (/\.gz$/i.test(item.name)) {
      const inflated = await core.inflate(bytes);
      if (inflated.error) {
        rows.push({ name: item.name, ok: false, error: inflated.error });
        continue;
      }
      text = inflated.text;
    } else {
      text = bytes.toString("utf8");
    }
    const parsed = core.parse(text);
    if (parsed.error) {
      rows.push({ name: item.name, ok: false, error: parsed.error });
      continue;
    }
    const kept = core.qualityFilter(parsed.records);
    const variants = core.dereplicate(kept);
    const row = {
      name: item.name,
      reads: parsed.reads,
      kept: kept.length,
      variants: variants.length,
      top: variants.length ? variants[0].n : 0,
      shannon_variants: +core.shannonCounts(variants.map(function (v) { return v.n; })).toFixed(4),
      taxon: "unassigned",
      mean_len: +parsed.mean_len.toFixed(2),
      mean_phred: +parsed.mean_phred.toFixed(2),
      ok: parsed.ok
    };
    if (item.kind === "public-head") {
      row.first_id = parsed.first_id;
      row.first_seq = parsed.first_seq.slice(0, 60);
      const study = (ncbi.projects || []).find(function (p) { return p.run === "SRR5452557"; });
      if (!study || row.first_seq !== study.first_seq || row.kept !== study.head_kept) {
        throw new Error("NCBI head does not match the local FASTQ head");
      }
      const hit = study.first_hit;
      row.study = study.title;
      row.bioproject = study.bioproject;
      row.species_calls = study.species_call_n;
      row.hit_pident = hit.pident;
      row.hit_length = hit.length;
      row.taxon = hit.name + " " + hit.accession + " " + hit.pident + "% / " + hit.length + " bp";
    }
    seqs[item.name] = parsed.records;
    rows.push(row);
  }
  const parents = seqs["uc17_parents.fastq"] || [];
  const chims = seqs["uc17_chimeras.fastq"] || [];
  const parentSeqs = parents.map(function (r) { return r.seq; });
  const flagged = chims.filter(function (r) { return core.chimeraLike(r.seq, parentSeqs); }).length;
  const parentFlags = parents.filter(function (r) { return core.chimeraLike(r.seq, parentSeqs); }).length;
  const plain = rows.find(function (r) { return r.name === "uc01_plain_se.fastq"; });
  const low = rows.find(function (r) { return r.name === "uc05_qc_low.fastq"; });
  const parsedN = rows.filter(function (r) { return r.ok; }).length;
  const result = {
    files: parsedN,
    pack: rows.length,
    reads: rows.reduce(function (sum, r) { return sum + (r.reads || 0); }, 0),
    variants: rows.reduce(function (sum, r) { return sum + (r.variants || 0); }, 0),
    chimera_flagged: flagged,
    chimera_parent_flags: parentFlags,
    taxon: "fixtures unassigned",
    checks: fqCheck.passed + "/" + fqCheck.total,
    ok: fqCheck.ok && rows.length === pack.files.length && flagged === chims.length && parentFlags === 0 && plain && plain.kept === 18 && plain.variants === 4 && low && low.kept === 0
  };
  if (!result.ok) throw new Error("FASTQ pack failed its own checks");
  return result;
}

async function postOne(row) {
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
  if (!res.ok || text.indexOf('"ok":true') < 0) throw new Error(row.id + " " + res.status + " " + text.slice(0, 180));
}

async function postAll(rows) {
  let heard = 0;
  const queue = rows.slice();
  async function worker() {
    while (queue.length) {
      const row = queue.shift();
      await postOne(row);
      heard += 1;
      if (heard % 100 === 0) console.log("posted", heard, "/", rows.length);
    }
  }
  await Promise.all(Array.from({ length: 6 }, worker));
  return heard;
}

function span(rows, key) {
  const vals = rows.map(function (r) { return +r.result[key]; }).filter(function (v) { return Number.isFinite(v); });
  if (!vals.length) return null;
  const sum = vals.reduce(function (s, v) { return s + v; }, 0);
  return { n: vals.length, min: Math.min.apply(null, vals), max: Math.max.apply(null, vals), mean: sum / vals.length };
}

async function main() {
  const all = [];
  console.log("anderson sweep");
  const anderson = load("anderson-core.js");
  all.push.apply(all, andersonSweep(anderson));
  console.log("gonzales seeds");
  all.push.apply(all, gonzalesDeep(anderson));
  console.log("ltee bootstrap");
  all.push.apply(all, lteeDraws(load("ltee-core.js")));
  console.log("gps fixtures");
  all.push.apply(all, gpsLabs(load("gps-core.js")));
  console.log("molsearch seeds");
  all.push.apply(all, molsearchSeeds(load("molsearch-core.js")));
  console.log("fastq pack");
  const fq = await audit.pack(load("fastq-core.js"), fastqOnce);
  all.push.apply(all, repeat("lithium-bioinformatics", { source: "fastq-core", assortment: "fixed-pack", files: fq.pack }, fq, 0));
  console.log("lithium catalogs");
  const suite = await audit.catalog("https://hud.primals.eco/api/lithium");
  const thesis = await audit.catalog("https://hud.primals.eco/api/lithium/thesis");
  const pages = await audit.catalog("https://hud.primals.eco/api/lithium/pages");
  const pkgs = suite.packages || [];
  all.push.apply(all, repeat("lithium-suite", { source: "/api/lithium", assortment: "fixed-catalog" }, {
    packages: pkgs.length,
    ready: pkgs.filter(function (p) { return p && p.status && p.status !== "unknown"; }).length,
    ok: pkgs.length > 0
  }, 0));
  const chapters = thesis.chapters || [];
  const present = chapters.filter(function (c) { return c && c.present; }).length;
  all.push.apply(all, repeat("lithium-thesis", { source: "/api/lithium/thesis", assortment: "fixed-catalog" }, {
    chapters: thesis.n || chapters.length,
    present: present,
    ok: present > 0
  }, 0));
  const scienceN = pages.n_science || (pages.science || []).length;
  const methodN = pages.n_methodology || (pages.methodology || []).length;
  all.push.apply(all, repeat("lithium-pages", { source: "/api/lithium/pages", assortment: "fixed-catalog" }, {
    pages: scienceN + methodN,
    science: scienceN,
    methodology: methodN,
    ok: scienceN + methodN > 0
  }, 0));
  const gps = audit.battery(load("gps-core.js"));
  ["tideglass", "tideglass-human", "tideglass-dog", "tideglass-cat"].forEach(function (lab) {
    const kingdom = lab === "tideglass" ? "one-health" : lab.replace("tideglass-", "");
    all.push.apply(all, repeat(lab, { kingdom: kingdom, source: "gps-core", version: gps.version, assortment: "fixture-battery" }, {
      score: gps.total ? gps.passed / gps.total : 0,
      checks: gps.passed + "/" + gps.total,
      ok: gps.ok,
      ks_top: gps.ks_top
    }, 0));
  });

  audit.finish(all);
  if (local) return;
  fs.mkdirSync(path.dirname(OUT), { recursive: true });
  fs.writeFileSync(OUT, all.map(function (row) { return JSON.stringify(row); }).join("\n") + "\n");
  const byLab = {};
  all.forEach(function (row) {
    if (!byLab[row.lab]) byLab[row.lab] = [];
    byLab[row.lab].push(row);
  });
  const metricOf = {
    "anderson-lab": "mean_ratio",
    gonzales: "mean_ratio",
    ltee: "fitness",
    "gps-zenodo": "ks_top",
    "gps-rcl": "snr_consistent",
    gps4drug: "log2fc",
    "gps-molsearch": "score",
    "lithium-bioinformatics": "files",
    "lithium-suite": "packages",
    "lithium-thesis": "chapters",
    "lithium-pages": "pages",
    tideglass: "score",
    "tideglass-human": "score",
    "tideglass-dog": "score",
    "tideglass-cat": "score"
  };
  Object.keys(byLab).forEach(function (lab) {
    const s = span(byLab[lab], metricOf[lab]);
    console.log(lab, byLab[lab].length, s ? s.min.toFixed(4) + ".." + s.max.toFixed(4) + " mean " + s.mean.toFixed(4) : "");
  });
  console.log("rows", all.length, "posting", POST);
  const heard = await postAll(all);
  console.log("HEARD", heard);
}

main().catch(function (err) {
  audit.fail(err);
  console.error(err && err.stack ? err.stack : err);
  process.exit(1);
});
