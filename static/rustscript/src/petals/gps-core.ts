/**
 * gps-core — classic window-safe RNA
 * Protein served at: /static/gps-core.js (NOT amalgam emit — the desk and Node load that file)
 * Fixture KS, SNR, and the structure-to-expression line. The Cell/LINCS refit stays out of this petal.
 */
// @ts-nocheck

/* Bin Chen GPS fixture core. Same mathematics as ecoPrimals/tideGlass:
   weighted KS (tideglass-core), SNR (tideglass-rcl), linear structure→expression (tideglass-gps4drug).
   These are the deposited fixture checks. They do not refit the Cell 2026 LINCS models. */
(function (root) {
  "use strict";

  var VERSION = "gps-core 1";

  function weightedKs(query, ranked, weights, exponent) {
    if (!query || query.size === 0) return { error: "empty query" };
    if (!ranked || !ranked.length) return { error: "empty ranked list" };
    if (weights && weights.length !== ranked.length) return { error: "weight length " + weights.length + " != " + ranked.length };
    var nHits = 0, i;
    for (i = 0; i < ranked.length; i++) if (query.has(ranked[i])) nHits++;
    var nMiss = ranked.length - nHits;
    if (nHits === 0) return { error: "no overlap" };
    if (nMiss === 0) return { error: "KS undefined" };
    var running = 0, best = 0;
    for (i = 0; i < ranked.length; i++) {
      if (query.has(ranked[i])) {
        var w = weights ? Math.pow(weights[i], exponent) : Math.pow(1, exponent);
        running += w / nHits;
      } else {
        running -= 1 / nMiss;
      }
      if (Math.abs(running) > Math.abs(best)) best = running;
    }
    return { score: best };
  }

  function snr(values) {
    if (!values || values.length < 2) return { error: "need two compounds" };
    var mean = 0, i;
    for (i = 0; i < values.length; i++) mean += values[i];
    mean /= values.length;
    var variance = 0;
    for (i = 0; i < values.length; i++) {
      var d = values[i] - mean;
      variance += d * d;
    }
    variance /= values.length - 1;
    var std = Math.sqrt(variance);
    return { mean: mean, std: std, snr: std > 2.220446049250313e-16 ? mean / std : Infinity };
  }

  function rSquared(predicted, observed) {
    if (predicted.length !== observed.length) return { error: "length mismatch" };
    if (predicted.length < 2) return { error: "need two samples" };
    var mean = 0, i;
    for (i = 0; i < observed.length; i++) mean += observed[i];
    mean /= observed.length;
    var ssRes = 0, ssTot = 0;
    for (i = 0; i < observed.length; i++) {
      var e = observed[i] - predicted[i];
      var d = observed[i] - mean;
      ssRes += e * e;
      ssTot += d * d;
    }
    if (ssTot <= 2.220446049250313e-16) return { r2: 1 };
    return { r2: 1 - ssRes / ssTot };
  }

  function predict(weights, intercept, features) {
    var genes = [], i, k, raw;
    for (i = 0; i < weights.length; i++) {
      if (weights[i].length !== features.length) return { error: "feature dimension" };
      raw = intercept;
      for (k = 0; k < features.length; k++) raw += weights[i][k] * features[k];
      genes.push(raw);
    }
    return { genes: genes };
  }

  function add(out, what, pass, detail) {
    out.push({ what: what, pass: !!pass, detail: detail });
  }

  function selfCheck() {
    var out = [];
    var ranked = ["A", "B", "C", "D", "E", "F"];
    var top = weightedKs(new Set(["A", "B"]), ranked, null, 1);
    add(out, "Hits at the top of a ranked list enrich (weighted KS > 0)", top.score > 0, "score " + top.score);
    var bottom = weightedKs(new Set(["E", "F"]), ranked, null, 1);
    add(out, "Hits at the bottom enrich the other way (weighted KS < 0)", bottom.score < 0, "score " + bottom.score);
    var four = ["A", "B", "C", "D"];
    var weighted = weightedKs(new Set(["A"]), four, [10, 1, 1, 1], 1);
    var uniform = weightedKs(new Set(["A"]), four, null, 1);
    add(out, "A heavier weight on the top hit does not shrink the deviation",
      Math.abs(weighted.score) >= Math.abs(uniform.score),
      "weighted " + weighted.score + ", uniform " + uniform.score);
    var empty = weightedKs(new Set(), ranked, null, 1);
    add(out, "An empty query is refused", !!empty.error, empty.error || "");
    var none = weightedKs(new Set(["X", "Y"]), four, null, 1);
    add(out, "A query with no overlap is refused", !!none.error, none.error || "");
    var mismatch = weightedKs(new Set(["A"]), ["A", "B", "C"], [1, 2], 1);
    add(out, "A weight list of the wrong length is refused", !!mismatch.error, mismatch.error || "");

    var consistent = snr([0.6, 0.62]);
    var variable = snr([0.9, 0.1]);
    add(out, "A steady reversal has a higher signal-to-noise than a swinging one",
      consistent.snr > variable.snr,
      "steady " + consistent.snr.toFixed(4) + ", swinging " + variable.snr.toFixed(4));
    var one = snr([0.5]);
    add(out, "Signal-to-noise needs two compounds", !!one.error, one.error || "");

    var perfect = rSquared([1, 2, 3, 4], [1, 2, 3, 4]);
    add(out, "A perfect line has R² = 1", Math.abs(perfect.r2 - 1) < 1e-10, "R² " + perfect.r2);
    var flat = rSquared([2, 3, 4], [5, 5, 5]);
    add(out, "A constant observation has R² = 1", Math.abs(flat.r2 - 1) < 1e-10, "R² " + flat.r2);
    var badLen = rSquared([1, 2], [1]);
    add(out, "R² refuses vectors of different length", !!badLen.error, badLen.error || "");
    var oneSample = rSquared([1], [2]);
    add(out, "R² needs two samples", !!oneSample.error, oneSample.error || "");

    var features = [300, 2.5, 60, 4, 2, 3, 2];
    var row1 = [0.01, 0.01, 0.01, 0.01, 0.01, 0.01, 0.01];
    var row2 = [0.02, 0.02, 0.02, 0.02, 0.02, 0.02, 0.02];
    var pred = predict([row1, row2], 0, features);
    add(out, "Structure predicts one change per target gene, and the first change is upward",
      pred.genes && pred.genes.length === 2 && pred.genes[0] > 0,
      pred.genes ? pred.genes.map(function (v) { return v.toFixed(4); }).join(", ") : pred.error);
    var base = predict([row1], 0, features);
    var shifted = predict([ [0, 0, 0, 0, 0, 0, 0] ], 2.5, features);
    var zero = predict([ [0, 0, 0, 0, 0, 0, 0] ], 0, features);
    add(out, "An intercept moves every prediction by that amount",
      Math.abs(shifted.genes[0] - zero.genes[0] - 2.5) < 1e-10,
      "shift " + (shifted.genes[0] - zero.genes[0]));

    var passed = out.filter(function (r) { return r.pass; }).length;
    return {
      version: VERSION,
      results: out,
      passed: passed,
      total: out.length,
      ok: passed === out.length,
      ks_top: top.score,
      ks_bottom: bottom.score,
      ks_weighted: weighted.score,
      ks_uniform: uniform.score,
      snr_consistent: consistent.snr,
      snr_variable: variable.snr,
      r2: perfect.r2,
      log2fc: pred.genes ? pred.genes[0] : null,
      log2fc_b: pred.genes ? pred.genes[1] : null,
      base_log2fc: base.genes ? base.genes[0] : null
    };
  }

  var api = {
    VERSION: VERSION,
    weightedKs: weightedKs,
    snr: snr,
    rSquared: rSquared,
    predict: predict,
    selfCheck: selfCheck
  };
  root.GpsCore = api;
  if (typeof module !== "undefined" && module.exports) module.exports = api;
})(typeof self !== "undefined" ? self : globalThis);
