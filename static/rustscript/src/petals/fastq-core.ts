/**
 * fastq-core — classic window-safe RNA
 * Protein served at: /static/fastq-core.js (NOT amalgam emit — the desk and Node load that file)
 * Brick: primals/gaia-hud-rs/src/desk_instruments.rs — quality window, exact collapse, chimera-like, Shannon of counts
 */
// @ts-nocheck

/* FASTQ reader. Four-line records, base counts, mean length, mean Phred, Shannon of the bases present.
   It does not denoise, merge pairs, or assign taxonomy. */
(function (root) {
  "use strict";

  var VERSION = "fastq-core 3";

  function parse(text) {
    var lines = String(text || "").replace(/\r\n/g, "\n").replace(/\r/g, "\n").split("\n");
    if (lines.length && lines[lines.length - 1] === "") lines.pop();
    if (lines.length % 4 !== 0) return { error: "record length " + lines.length };
    var reads = [];
    var bases = { A: 0, C: 0, G: 0, T: 0, N: 0, other: 0 };
    var lengthSum = 0;
    var phredSum = 0;
    var phredN = 0;
    var i, rec, seq, qual, b, q;
    for (i = 0; i < lines.length; i += 4) {
      if (lines[i].charAt(0) !== "@") return { error: "header at line " + (i + 1) };
      if (lines[i + 2].charAt(0) !== "+") return { error: "plus at line " + (i + 3) };
      seq = lines[i + 1].toUpperCase();
      qual = lines[i + 3];
      if (seq.length !== qual.length) return { error: "quality length at " + lines[i].slice(1, 40) };
      for (b = 0; b < seq.length; b++) {
        if (bases[seq.charAt(b)] != null) bases[seq.charAt(b)] += 1;
        else bases.other += 1;
        q = qual.charCodeAt(b) - 33;
        phredSum += q;
        phredN += 1;
      }
      lengthSum += seq.length;
      reads.push({ id: lines[i].slice(1), seq: seq, qual: qual });
    }
    var counted = bases.A + bases.C + bases.G + bases.T + bases.N;
    var shannon = 0;
    ["A", "C", "G", "T", "N"].forEach(function (base) {
      if (!bases[base] || !counted) return;
      var p = bases[base] / counted;
      shannon -= p * Math.log(p);
    });
    var first = reads[0] || null;
    return {
      reads: reads.length,
      mean_len: reads.length ? lengthSum / reads.length : 0,
      mean_phred: phredN ? phredSum / phredN : 0,
      bases: bases,
      shannon: shannon,
      first_id: first ? first.id : "",
      first_seq: first ? first.seq : "",
      records: reads,
      ok: bases.other === 0
    };
  }

  function qualityFilter(records, minQual, window, minLen) {
    if (minQual == null) minQual = 20;
    if (!window) window = 4;
    if (minLen == null) minLen = 50;
    var out = [];
    (records || []).forEach(function (rec) {
      var scores = [];
      var i, k, mean, trim;
      for (i = 0; i < rec.qual.length; i++) scores.push(rec.qual.charCodeAt(i) - 33);
      trim = scores.length;
      for (i = 0; i <= scores.length - window; i++) {
        mean = 0;
        for (k = 0; k < window; k++) mean += scores[i + k];
        mean /= window;
        if (mean < minQual) { trim = i; break; }
      }
      if (trim >= minLen) out.push({ id: rec.id, seq: rec.seq.slice(0, trim), qual: rec.qual.slice(0, trim) });
    });
    return out;
  }

  function dereplicate(records) {
    var counts = {};
    var order = [];
    (records || []).forEach(function (rec) {
      if (counts[rec.seq] == null) { counts[rec.seq] = 0; order.push(rec.seq); }
      counts[rec.seq] += 1;
    });
    order.sort(function (a, b) { return counts[b] - counts[a]; });
    return order.map(function (seq) { return { n: counts[seq], taxon: "unassigned" }; });
  }

  function shannonCounts(counts) {
    var total = 0, i, h, p;
    for (i = 0; i < counts.length; i++) total += counts[i];
    if (total <= 0) return 0;
    h = 0;
    for (i = 0; i < counts.length; i++) {
      if (counts[i] > 0) {
        p = counts[i] / total;
        h -= p * Math.log(p);
      }
    }
    return h;
  }

  function chimeraLike(seq, parents, minArm) {
    if (!minArm) minArm = 40;
    var i, j, k, p, q;
    for (i = 0; i < parents.length; i++) {
      for (j = 0; j < parents.length; j++) {
        if (i === j) continue;
        p = parents[i];
        q = parents[j];
        if (p.length < seq.length || q.length < seq.length) continue;
        for (k = minArm; k <= seq.length - minArm; k++) {
          if (seq.slice(0, k) === p.slice(0, k) && seq.slice(k) === q.slice(k)) return true;
        }
      }
    }
    return false;
  }

  async function inflate(bytes) {
    if (typeof DecompressionStream !== "function") return { error: "gzip needs DecompressionStream" };
    try {
      var stream = new Blob([bytes]).stream().pipeThrough(new DecompressionStream("gzip"));
      return { text: await new Response(stream).text() };
    } catch (e) {
      return { error: String(e && e.message ? e.message : e) };
    }
  }

  function selfCheck() {
    var sample = "@r1\nACGT\n+\nIIII\n@r2\nAAAA\n+\nIIII\n";
    var got = parse(sample);
    var results = [];
    function check(what, pass, detail) {
      results.push({ what: what, pass: !!pass, detail: String(detail) });
    }
    check("two reads", got.reads === 2, got.reads);
    check("mean length 4", got.mean_len === 4, got.mean_len);
    check("five adenines", got.bases && got.bases.A === 5, got.bases && got.bases.A);
    check("Phred I is 40", Math.abs(got.mean_phred - 40) < 1e-9, got.mean_phred);
    check("first sequence", got.first_seq === "ACGT", got.first_seq);
    var bad = parse("@r1\nAC\n+\nI\n");
    check("short quality is an error", !!bad.error, bad.error || "");
    var empty = parse("");
    check("empty file is zero reads", empty.ok && empty.reads === 0, empty.reads);
    var rough = parse("@t\n" + "A".repeat(60) + "C".repeat(20) + "\n+\n" + "I".repeat(60) + '"'.repeat(20) + "\n");
    var trimmed = qualityFilter(rough.records);
    check("quality window trims to 59", trimmed.length === 1 && trimmed[0].seq.length === 59, trimmed.length ? trimmed[0].seq.length : 0);
    var collapsed = dereplicate([{ seq: "AA" }, { seq: "AA" }, { seq: "TT" }]);
    check("exact variants collapse to 2", collapsed.length === 2 && collapsed[0].n === 2 && collapsed[0].taxon === "unassigned", collapsed.length);
    var parentA = "ACAC".repeat(50) + "GTGT".repeat(50);
    var parentB = "CGCG".repeat(50) + "TATA".repeat(50);
    var chim = parentA.slice(0, 80) + parentB.slice(80);
    check("breakpoint is chimera-like", chimeraLike(chim, [parentA, parentB]) && !chimeraLike(parentA, [parentA, parentB]), "uc17");
    var passed = results.filter(function (row) { return row.pass; }).length;
    return { version: VERSION, results: results, passed: passed, total: results.length, ok: passed === results.length };
  }

  var api = {
    VERSION: VERSION,
    parse: parse,
    inflate: inflate,
    qualityFilter: qualityFilter,
    dereplicate: dereplicate,
    shannonCounts: shannonCounts,
    chimeraLike: chimeraLike,
    selfCheck: selfCheck
  };
  root.FastqCore = api;
  if (typeof module !== "undefined" && module.exports) module.exports = api;
})(typeof self !== "undefined" ? self : globalThis);
