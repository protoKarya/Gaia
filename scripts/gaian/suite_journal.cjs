"use strict";
const fs = require("node:fs");
const path = require("node:path");
const { randomUUID, createHash } = require("node:crypto");
const encode = x => JSON.stringify(x, (_, v) =>
  typeof v === "number" && !Number.isFinite(v) ? { nonfinite: String(v) } :
  v === undefined ? { missing: true } : v);
const hash = bytes => createHash("sha256").update(bytes).digest("hex");
const digest = x => hash(encode(x));

module.exports = function journal(root, file, target, bands) {
  const batch = randomUUID();
  const dir = path.join(root, "data", "gut", "suite-batches", batch);
  fs.mkdirSync(dir, { recursive: true, mode: 0o700 });
  const fd = fs.openSync(path.join(dir, "events.jsonl"), "wx", 0o600);
  const generator = { name: path.basename(file), sha256: hash(fs.readFileSync(file)) };
  const instruments = new Map(), sources = new Map(), inputs = {}, pending = new Map();
  let seq = 0, previous = null, closed = false, broken = false;
  function emit(type, fields) {
    if (broken || closed) throw new Error("Journal unavailable");
    const line = encode({ seq: ++seq, previous, type, time: new Date().toISOString(), ...fields });
    try {
      fs.writeFileSync(fd, line + "\n");
      fs.fsyncSync(fd);
    } catch (e) { broken = true; throw e; }
    previous = hash(line);
    return seq;
  }
  console.log("Trial journal", dir);
  emit("batch", { batch, schema: 1, generator, journal_sha256: hash(fs.readFileSync(__filename)),
    node: process.version, platform: process.platform, arch: process.arch, target, bands });
  function load(filename) {
    const absolute = path.join(root, "static", filename);
    const sha256 = hash(fs.readFileSync(absolute));
    const core = require(absolute);
    if (hash(fs.readFileSync(absolute)) !== sha256) throw new Error("Instrument changed during load");
    instruments.set(core, { name: filename, sha256, version: core.VERSION ?? core.version ?? null });
    return core;
  }
  function read(filename, encoding) {
    const bytes = fs.readFileSync(filename);
    const name = path.relative(path.join(root, "static"), filename).replaceAll("\\", "/");
    const bucket = name.split("/")[0];
    (inputs[bucket] ||= {})[name] = hash(bytes);
    emit("file", { name, sha256: hash(bytes) });
    return encoding ? bytes.toString(encoding) : bytes;
  }
  function start(lab, role, core, params, extra = {}) {
    const instrument = core ? instruments.get(core) : { ...generator, version: null };
    if (!instrument) throw new Error("Unregistered instrument");
    const id = emit("start", { lab, role, instrument, seed: params.seed ?? null,
      params, input_sha256: digest(params), ...extra });
    pending.set(id, lab);
    return id;
  }
  function observe(id, result) { emit("observed", { id, result }); }
  function decide(id, outcome, reason, extra = {}) {
    if (!pending.has(id)) throw new Error("Unexpected decision");
    emit("decision", { id, outcome, reason, ...extra });
    pending.delete(id);
  }
  function attempt(lab, core, params, compute, band, stage, shuffleSeed) {
    const probe = stage === "probe";
    const id = start(lab, probe ? "probe" : "trial", core, params, { stage, shuffleSeed, band });
    const result = compute();
    observe(id, result);
    const metric = lab === "gps-molsearch" ? result?.best_reward : result?.r;
    const keep = select(id, metric, band, probe, !!result?.error);
    return { result, keep, id };
  }
  function select(id, value, band, probe = false, error = false) {
    const reason = error ? "instrument-error" : value == null ? "missing-metric" :
      typeof value !== "number" ? "invalid-metric" : !Number.isFinite(value) ? "nonfinite-metric" : !band ? null :
      value < band.lo ? "below-band" : value > band.hi ? "above-band" : null;
    if (reason) {
      decide(id, "rejected", reason);
      if (!band || probe) throw new Error("Invalid unfiltered trial or probe");
      return false;
    }
    decide(id, probe ? "calibration" : "retained", probe ? "probe" : band ? "inside-band" : "unfiltered");
    return true;
  }
  function draws(core, rows, count, seed) {
    const params = { seed, count, data: inputs["ltee-data"], rows_sha256: digest(rows), group: "all" };
    const parent = start("ltee", "batch", core, params);
    const values = core.resample(rows, "all", count, seed);
    // Persist even surplus draws together before shuffle, scoring or quota checks.
    observe(parent, values);
    decide(parent, "generated", "resample", { count: values.length });
    return values.map((draw, ordinal) => ({ draw, ordinal, parent, seed }));
  }
  function score(core, item, band, full, position) {
    const id = start("ltee", "trial", core, { ...item, data: inputs["ltee-data"] }, { band, position, shuffleSeed: band ? null : 2028 });
    const { draw } = item;
    if (full) {
      observe(id, { scored: false });
      decide(id, "unused", "quota-reached");
      return { keep: false };
    }
    const fitness = core.MODELS.power.f(50000, [draw.pa, draw.pb]);
    observe(id, { fitness });
    return { id, fitness, keep: select(id, fitness, band) };
  }
  async function catalog(url) {
    const route = new URL(url).pathname;
    const lab = "lithium-" + (route === "/api/lithium" ? "suite" : route.split("/").pop());
    const id = start(lab, "source", null, { route });
    const res = await fetch(url, { headers: { "User-Agent": "Mozilla/5.0", Accept: "application/json" } });
    const bytes = Buffer.from(await res.arrayBuffer());
    const sha256 = hash(bytes);
    observe(id, { status: res.status, sha256, size: bytes.length });
    function reject(reason) {
      decide(id, "rejected", reason);
      throw new Error("Catalog " + reason);
    }
    if (!res.ok) reject("http-" + res.status);
    let data;
    try { data = JSON.parse(new TextDecoder().decode(bytes)); } catch { reject("invalid-json"); }
    if (!data || data.ok === false) reject("missing-catalog");
    decide(id, "source", "catalog-read");
    sources.set(route, { id, sha256 });
    return data;
  }
  function battery(core) {
    const id = start("gps", "source", core, {});
    const value = core.selfCheck();
    observe(id, value);
    decide(id, "source", "shared-fixture");
    sources.set("gps-core", { id, sha256: digest(value), core });
    return value;
  }
  async function pack(core, fn) {
    const id = start("lithium-bioinformatics", "source", core, {});
    const value = await fn(core);
    observe(id, { value, files: inputs.fastq });
    decide(id, "source", "fixed-input");
    sources.set("fastq-core", { id, sha256: digest(inputs.fastq), core });
    return value;
  }
  function fixed(lab, params, result) {
    const constant = !!bands && lab === "lithium-bioinformatics";
    const src = constant ? { id: null, sha256: digest(result) } : sources.get(params.source);
    if (!src) throw new Error("Missing fixed input");
    const id = start(lab, constant ? "constant" : "fixed", src.core,
      { ...params, source_id: src.id, source_sha256: src.sha256 });
    observe(id, result);
    decide(id, "projected", constant ? "declared-constant" : "fixed-repeat", { copies: target });
    return id;
  }
  function finish(all) {
    if (pending.size) throw new Error("Missing decision");
    const totals = new Map();
    for (const row of all) totals.set(row.lab, (totals.get(row.lab) || 0) + 1);
    const filled = totals.size === 15 && [...totals.values()].every(n => n === target);
    const rows = all.map(row => JSON.stringify(row)).join("\n") + "\n";
    fs.writeFileSync(path.join(dir, "rows.jsonl"), rows, { flag: "wx", mode: 0o600, flush: true });
    emit("complete", { filled, rows: all.length, rows_sha256: hash(rows) });
    closed = true;
    fs.closeSync(fd);
    if (!filled) throw new Error("Underfilled suite archived locally, publication skipped");
  }
  function fail(err) {
    if (broken || closed) return;
    for (const id of pending.keys()) decide(id, "failed", "exception", { category: ["TypeError", "RangeError", "SyntaxError"].includes(err?.name) ? err.name : "Error" });
    emit("aborted", {});
    closed = true;
    fs.closeSync(fd);
  }
  return { batch, dir, load, read, attempt, draws, score, catalog, battery, pack, fixed, finish, fail };
};
