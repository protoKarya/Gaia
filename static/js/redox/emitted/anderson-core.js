/* MEITOU protein · emitted from RNA petals/anderson-core.ts · do not hand-edit */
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

  // src/petals/anderson-core.ts
  var boot = () => {
  };
  (function() {
    let root = window;
    let R_GOE = 0.5307, R_POISSON = 2 * Math.LN2 - 1;
    function rng(seed) {
      let a = seed >>> 0;
      return function() {
        a = a + 1831565813 >>> 0;
        let t = a;
        t = Math.imul(t ^ t >>> 15, t | 1);
        t ^= t + Math.imul(t ^ t >>> 7, t | 61);
        return ((t ^ t >>> 14) >>> 0) / 4294967296;
      };
    }
    function sites(dim, L) {
      let n = 1, d;
      for (d = 0; d < dim; d++) n *= L;
      return n;
    }
    function hamiltonian(dim, L, W, rand) {
      let n = sites(dim, L), a = new Float64Array(n * n), i, d, stride, x, j;
      for (i = 0; i < n; i++) a[i * n + i] = (rand() - 0.5) * W;
      for (i = 0; i < n; i++) {
        stride = 1;
        for (d = 0; d < dim; d++) {
          x = Math.floor(i / stride) % L;
          j = i + (x === L - 1 ? -(L - 1) * stride : stride);
          a[i * n + j] = 1;
          a[j * n + i] = 1;
          stride *= L;
        }
      }
      return a;
    }
    function tridiagonal(a, n, d, e) {
      let i, j, k, l, f, g, h, hh, scale, row, rowj;
      for (i = n - 1; i > 0; i--) {
        l = i - 1;
        h = 0;
        scale = 0;
        row = i * n;
        if (l > 0) {
          for (k = 0; k <= l; k++) scale += Math.abs(a[row + k]);
          if (scale === 0) e[i] = a[row + l];
          else {
            for (k = 0; k <= l; k++) {
              a[row + k] /= scale;
              h += a[row + k] * a[row + k];
            }
            f = a[row + l];
            g = f >= 0 ? -Math.sqrt(h) : Math.sqrt(h);
            e[i] = scale * g;
            h -= f * g;
            a[row + l] = f - g;
            f = 0;
            for (j = 0; j <= l; j++) {
              g = 0;
              rowj = j * n;
              for (k = 0; k <= j; k++) g += a[rowj + k] * a[row + k];
              for (k = j + 1; k <= l; k++) g += a[k * n + j] * a[row + k];
              e[j] = g / h;
              f += e[j] * a[row + j];
            }
            hh = f / (h + h);
            for (j = 0; j <= l; j++) {
              f = a[row + j];
              e[j] = g = e[j] - hh * f;
              rowj = j * n;
              for (k = 0; k <= j; k++) a[rowj + k] -= f * e[k] + g * a[row + k];
            }
          }
        } else e[i] = a[row + l];
        d[i] = h;
      }
      e[0] = 0;
      for (i = 0; i < n; i++) d[i] = a[i * n + i];
    }
    function ql(d, e, n) {
      let i, l, m, iter, b, c, dd, f, g, p, r, s;
      for (i = 1; i < n; i++) e[i - 1] = e[i];
      e[n - 1] = 0;
      for (l = 0; l < n; l++) {
        iter = 0;
        do {
          for (m = l; m < n - 1; m++) {
            dd = Math.abs(d[m]) + Math.abs(d[m + 1]);
            if (Math.abs(e[m]) <= 2220446049250313e-31 * dd) break;
          }
          if (m !== l) {
            if (iter++ === 80) throw new Error("eigenvalues did not settle");
            g = (d[l + 1] - d[l]) / (2 * e[l]);
            r = Math.sqrt(g * g + 1);
            g = d[m] - d[l] + e[l] / (g + (g >= 0 ? r : -r));
            s = 1;
            c = 1;
            p = 0;
            for (i = m - 1; i >= l; i--) {
              f = s * e[i];
              b = c * e[i];
              r = Math.sqrt(f * f + g * g);
              e[i + 1] = r;
              if (r === 0) {
                d[i + 1] -= p;
                e[m] = 0;
                break;
              }
              s = f / r;
              c = g / r;
              g = d[i + 1] - p;
              r = (d[i] - g) * s + 2 * c * b;
              p = s * r;
              d[i + 1] = g + p;
              g = c * r - b;
            }
            if (r === 0 && i >= l) continue;
            d[l] -= p;
            e[l] = g;
            e[m] = 0;
          }
        } while (m !== l);
      }
    }
    function eigenvalues(a, n) {
      let d = new Float64Array(n), e = new Float64Array(n);
      tridiagonal(a, n, d, e);
      ql(d, e, n);
      return d.sort();
    }
    function ratios(ev, window2) {
      let n = ev.length, keep = Math.max(4, Math.floor(n * window2)), lo = Math.floor((n - keep) / 2), out = [], i, s1, s2;
      for (i = lo + 1; i < lo + keep - 1; i++) {
        s1 = ev[i] - ev[i - 1];
        s2 = ev[i + 1] - ev[i];
        if (s1 > 0 || s2 > 0) out.push(Math.min(s1, s2) / Math.max(s1, s2));
      }
      return out;
    }
    function measure(q, progress) {
      let dim = q.dim, L = q.L, W = q.W, reals = q.reals, window2 = q.window || 0.34, seed = q.seed >>> 0;
      let n = sites(dim, L), means = [], hist = new Array(20).fill(0), count = 0, k, rs, i, sum, t0 = Date.now();
      for (k = 0; k < reals; k++) {
        rs = ratios(eigenvalues(hamiltonian(dim, L, W, rng(seed + 7919 * k)), n), window2);
        sum = 0;
        for (i = 0; i < rs.length; i++) {
          sum += rs[i];
          hist[Math.min(19, Math.floor(rs[i] * 20))]++;
        }
        means.push(sum / rs.length);
        count += rs.length;
        if (progress) progress(k + 1, reals);
      }
      let mean = 0, v = 0;
      for (k = 0; k < reals; k++) mean += means[k];
      mean /= reals;
      for (k = 0; k < reals; k++) v += (means[k] - mean) * (means[k] - mean);
      return {
        dim,
        L,
        W,
        sites: n,
        reals,
        seed,
        window: window2,
        r: mean,
        err: reals > 1 ? Math.sqrt(v / (reals - 1) / reals) : null,
        ratios: count,
        hist,
        ms: Date.now() - t0
      };
    }
    let api2 = { VERSION: "anderson-core 1", R_GOE, R_POISSON, rng, sites, hamiltonian, eigenvalues, ratios, measure };
    root.AndersonCore = api2;
    if (typeof module !== "undefined" && module.exports) module.exports = api2;
    if (typeof init === "function") boot = init;
    else if (typeof set === "function") boot = set;
  })();
  var api = { v: 2, rna: true, boot: () => {
    try {
      boot();
    } catch (e) {
    }
  }, stack: STACK_LAW };
  register("anderson-core", api);
  if (typeof document !== "undefined") {
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", () => api.boot());
    else api.boot();
  }
})();
