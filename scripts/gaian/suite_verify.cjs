"use strict";
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const hash = s => require("node:crypto").createHash("sha256").update(s).digest("hex");
const read = name => fs.readFileSync(path.join(process.argv[2], name), "utf8");
function lines(text) {
  assert.ok(text.endsWith("\n"), "Torn final line");
  return text.slice(0, -1).split("\n");
}
const events = lines(read("events.jsonl"));
const starts = new Map(), seen = new Map(), choices = new Map(), ordinals = new Map();
let previous = null, head, end;
for (const [index, line] of events.entries()) {
  const e = JSON.parse(line);
  assert.equal(e.seq, index + 1);
  assert.equal(e.previous, previous, "Broken chain at " + e.seq);
  previous = hash(line);
  if (!index) {
    assert.equal(e.type, "batch");
    assert.equal(e.schema, 1);
    head = e;
  } else if (e.type === "start") {
    assert.match(e.instrument.sha256, /^[a-f0-9]{64}$/);
    assert.equal(hash(JSON.stringify(e.params)), e.input_sha256);
    assert.equal(e.seed, e.params.seed ?? null);
    starts.set(e.seq, e);
    if (e.params.source_id) assert.equal(choices.get(e.params.source_id)?.outcome, "source");
    if (e.role === "trial" && e.lab === "ltee") {
      const { parent, ordinal, draw } = e.params;
      assert.equal(starts.get(parent).seed, e.seed);
      assert.deepEqual(seen.get(parent)[ordinal], draw);
      assert(!ordinals.get(parent).has(ordinal));
      ordinals.get(parent).add(ordinal);
    }
  } else if (e.type === "observed") {
    assert(starts.has(e.id) && !seen.has(e.id));
    seen.set(e.id, e.result);
  } else if (e.type === "decision") {
    assert(seen.has(e.id) && !choices.has(e.id) && e.reason);
    choices.set(e.id, e);
    if (e.outcome === "generated") {
      assert.equal(seen.get(e.id).length, e.count);
      ordinals.set(e.id, new Set());
    }
  } else if (e.type === "complete") {
    assert.equal(e.seq, events.length);
    end = e;
  } else assert.equal(e.type, "file", "Unexpected event or aborted batch");
}
assert(end, "Incomplete journal");
assert.equal(starts.size, choices.size);
for (const [id, used] of ordinals) assert.equal(used.size, choices.get(id).count);
const text = read("rows.jsonl");
assert.equal(hash(text), end.rows_sha256);
const counts = new Map(), ids = new Set(), labs = {};
for (const line of lines(text)) {
  const row = JSON.parse(line), id = row.params.attempt, a = starts.get(id);
  assert(!ids.has(row.id));
  ids.add(row.id);
  assert.equal(row.params.batch, head.batch);
  assert.equal(row.lab, a.lab);
  assert.equal(row.seed, String(a.seed ?? ""));
  counts.set(id, (counts.get(id) || 0) + 1);
  labs[row.lab] ||= { rows: 0 };
  labs[row.lab].rows++;
}
assert.equal(ids.size, end.rows);
for (const [id, d] of choices) {
  const a = starts.get(id);
  const n = d.outcome === "projected" ? head.target : d.outcome === "retained" ? 1 : 0;
  assert.equal(counts.get(id) || 0, n, "Projection mismatch at " + id);
  if (a.role === "source" || a.role === "batch") continue;
  const lab = labs[a.lab] ||= { rows: 0 };
  const key = d.outcome === "rejected" ? d.reason : d.outcome;
  lab[key] = (lab[key] || 0) + 1;
}
console.table(labs);
assert.equal(Object.keys(labs).length, 15);
for (const lab of Object.values(labs)) assert.equal(lab.rows, head.target, "Underfilled cohort");
console.log("Verified", head.batch, end.rows, "rows, final SHA-256", previous);
