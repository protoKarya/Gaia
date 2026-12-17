/**
 * suite-band — classic window-safe RNA
 * The twenty-slice read of a wide array: gaps, thin slices, peaks.
 * Brick: primals/gaia-hud-rs/src/desk_instruments.rs
 * The desk still paints the published snapshot at /static/experiments/suite-band.json
 */
// @ts-nocheck
(function (root) {
  "use strict";

  var VERSION = "suite-band 1";
  var BINS = 20;

  function inside(v, lo, hi) {
    return v >= lo && v <= hi;
  }

  function countsOf(values, lo, hi, bins) {
    var n = bins || BINS;
    var width = hi > lo ? (hi - lo) / n : 1;
    var counts = [];
    var i, v, idx;
    for (i = 0; i < n; i++) counts.push(0);
    for (i = 0; i < values.length; i++) {
      v = values[i];
      if (!inside(v, lo, hi)) continue;
      idx = width ? Math.floor((v - lo) / width) : 0;
      if (idx < 0) idx = 0;
      if (idx >= n) idx = n - 1;
      counts[idx] += 1;
    }
    return counts;
  }

  function read(values, lo, hi, bins) {
    var counts = countsOf(values, lo, hi, bins);
    var n = counts.length;
    var width = hi > lo ? (hi - lo) / n : 1;
    var nonempty = counts.filter(function (c) { return c > 0; }).sort(function (a, b) { return a - b; });
    var med = nonempty.length ? nonempty[Math.floor(nonempty.length / 2)] : 0;
    var cut = Math.max(8, med * 0.25);
    var peaks = [], gaps = [], thin = [], i, left, right, slice;
    for (i = 0; i < n; i++) {
      slice = { index: i, n: counts[i], lo: lo + i * width, hi: lo + (i + 1) * width };
      left = i ? counts[i - 1] : 0;
      right = i + 1 < n ? counts[i + 1] : 0;
      if (counts[i] === 0) gaps.push(slice);
      else if (counts[i] < cut) thin.push(slice);
      if (counts[i] > left && counts[i] > right && counts[i] >= med && counts[i] > 0) peaks.push(slice);
    }
    return { counts: counts, peaks: peaks, gaps: gaps, thin: thin };
  }

  function selfCheck() {
    var values = [];
    var i;
    for (i = 0; i < 5; i++) values.push(1.1);
    for (i = 0; i < 9; i++) values.push(3.1);
    var got = read(values, 0, 4, 4);
    var hole = got.counts.join(",") === "0,5,0,9" && got.gaps.length === 2 && got.peaks.length === 1 && got.peaks[0].n === 9;
    return { version: VERSION, ok: hole, counts: got.counts, peaks: got.peaks.length, gaps: got.gaps.length };
  }

  var api = { VERSION: VERSION, BINS: BINS, inside: inside, countsOf: countsOf, read: read, selfCheck: selfCheck };
  root.SuiteBand = api;
  if (typeof module !== "undefined" && module.exports) module.exports = api;
})(typeof self !== "undefined" ? self : globalThis);
