/* MEITOU protein · emitted from RNA petals/viz-frame.ts · do not hand-edit */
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

  // src/petals/viz-frame.ts
  var Series = class {
    name;
    data;
    constructor(name, data = []) {
      this.name = name;
      this.data = data.map(Number).filter((v) => !Number.isNaN(v));
    }
    get length() {
      return this.data.length;
    }
    mean() {
      if (!this.data.length) return NaN;
      return this.data.reduce((a, b) => a + b, 0) / this.data.length;
    }
    min() {
      return this.data.length ? Math.min(...this.data) : NaN;
    }
    max() {
      return this.data.length ? Math.max(...this.data) : NaN;
    }
    std() {
      const m = this.mean();
      if (!this.data.length) return NaN;
      const v = this.data.reduce((a, b) => a + (b - m) * (b - m), 0) / this.data.length;
      return Math.sqrt(v);
    }
    quantile(q) {
      if (!this.data.length) return NaN;
      const s = [...this.data].sort((a, b) => a - b);
      const i = (s.length - 1) * q;
      const lo = Math.floor(i), hi = Math.ceil(i);
      if (lo === hi) return s[lo];
      return s[lo] * (hi - i) + s[hi] * (i - lo);
    }
    describe() {
      return {
        count: this.length,
        mean: this.mean(),
        std: this.std(),
        min: this.min(),
        "25%": this.quantile(0.25),
        "50%": this.quantile(0.5),
        "75%": this.quantile(0.75),
        max: this.max()
      };
    }
  };
  var Frame = class _Frame {
    rows;
    constructor(rows = []) {
      this.rows = rows.slice();
    }
    static fromRecords(rows) {
      return new _Frame(rows);
    }
    get length() {
      return this.rows.length;
    }
    col(name) {
      return new Series(name, this.rows.map((r) => Number(r[name])));
    }
    select(...names) {
      return new _Frame(this.rows.map((r) => {
        const o = {};
        names.forEach((n) => {
          o[n] = r[n];
        });
        return o;
      }));
    }
    assign(name, fn) {
      this.rows = this.rows.map((r, i) => ({ ...r, [name]: fn(r, i) }));
      return this;
    }
    head(n = 5) {
      return new _Frame(this.rows.slice(0, n));
    }
    describe(cols) {
      const names = cols || Object.keys(this.rows[0] || {}).filter((k) => typeof this.rows[0][k] === "number");
      const out = {};
      names.forEach((n) => {
        out[n] = this.col(n).describe();
      });
      return out;
    }
  };
  function esc(s) {
    return String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  }
  function svgShell(W, H, title, body) {
    return `<svg class="vf-plot" viewBox="0 0 ${W} ${H}" width="100%" height="${H}" role="img" aria-label="${esc(title)}">
    <rect width="${W}" height="${H}" fill="#0a0c0f" rx="8"/>
    <text x="12" y="18" fill="#9a958d" font-size="11">${esc(title)}</text>
    ${body}
  </svg>`;
  }
  function histplot(s, opts = {}) {
    const W = opts.width || 420, H = opts.height || 160, bins = opts.bins || 24;
    const lo = opts.lo ?? s.min(), hi = opts.hi ?? s.max();
    const span = hi - lo || 1;
    const counts = new Array(bins).fill(0);
    s.data.forEach((v) => {
      let b = Math.floor((v - lo) / span * bins);
      if (b < 0) b = 0;
      if (b >= bins) b = bins - 1;
      counts[b]++;
    });
    const mx = Math.max(...counts, 1);
    const padL = 36, padR = 12, padT = 28, padB = 28;
    const iw = W - padL - padR, ih = H - padT - padB;
    const bars = counts.map((c, i) => {
      const x = padL + i / bins * iw;
      const h = c / mx * ih;
      const y = padT + ih - h;
      return `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${(iw / bins - 1).toFixed(1)}" height="${h.toFixed(1)}" fill="${opts.color || "#7ea6dc"}" opacity=".85"/>`;
    }).join("");
    return svgShell(W, H, opts.title || `hist \xB7 ${s.name}`, bars + `<text x="${padL}" y="${H - 8}" fill="#9a958d" font-size="10">${lo.toFixed(3)}</text><text x="${W - padR}" y="${H - 8}" fill="#9a958d" font-size="10" text-anchor="end">${hi.toFixed(3)}</text>`);
  }
  function lineplot(s, opts = {}) {
    const W = opts.width || 420, H = opts.height || 120;
    const pad = 8, padT = 24;
    const lo = opts.lo ?? s.min(), hi = opts.hi ?? s.max();
    const span = hi - lo || 1;
    const pts = s.data.map((v, i) => {
      const x = pad + i / Math.max(1, s.data.length - 1) * (W - 2 * pad);
      const y = padT + (1 - (v - lo) / span) * (H - padT - pad);
      return `${x.toFixed(1)},${y.toFixed(1)}`;
    }).join(" ");
    let refs = "";
    if (opts.hi != null) {
      const y = padT + (1 - (opts.hi - lo) / span) * (H - padT - pad);
      refs += `<line x1="0" y1="${y}" x2="${W}" y2="${y}" stroke="#5aad72" stroke-dasharray="3 3" opacity=".45"/>`;
    }
    if (opts.lo != null) {
      const y = padT + (1 - (opts.lo - lo) / span) * (H - padT - pad);
      refs += `<line x1="0" y1="${y}" x2="${W}" y2="${y}" stroke="#d4a574" stroke-dasharray="3 3" opacity=".45"/>`;
    }
    return svgShell(
      W,
      H,
      opts.title || `line \xB7 ${s.name}`,
      refs + `<polyline fill="none" stroke="${opts.color || "#7ea6dc"}" stroke-width="2" points="${pts}"/>`
    );
  }
  function boxplot(s, opts = {}) {
    const W = opts.width || 420, H = opts.height || 100;
    const q1 = s.quantile(0.25), q2 = s.quantile(0.5), q3 = s.quantile(0.75);
    const lo = opts.lo ?? s.min(), hi = opts.hi ?? s.max();
    const span = hi - lo || 1;
    const padL = 24, padR = 24, y = 48, h = 28;
    const X = (v) => padL + (v - lo) / span * (W - padL - padR);
    const body = `
    <line x1="${X(s.min())}" y1="${y}" x2="${X(s.max())}" y2="${y}" stroke="#9a958d"/>
    <rect x="${X(q1)}" y="${y - h / 2}" width="${Math.max(2, X(q3) - X(q1))}" height="${h}" fill="#7ea6dc" opacity=".35" stroke="#7ea6dc"/>
    <line x1="${X(q2)}" y1="${y - h / 2}" x2="${X(q2)}" y2="${y + h / 2}" stroke="#f5f0e8" stroke-width="2"/>
    <text x="${X(q2)}" y="${y + h / 2 + 14}" fill="#9a958d" font-size="10" text-anchor="middle">med ${q2.toFixed(3)}</text>`;
    return svgShell(W, H, opts.title || `box \xB7 ${s.name}`, body);
  }
  function scatterplot(xs, ys, opts = {}) {
    const W = opts.width || 420, H = opts.height || 180;
    const padL = 36, padR = 12, padT = 28, padB = 28;
    const n = Math.min(xs.length, ys.length);
    const xlo = Math.min(...xs.data.slice(0, n)), xhi = Math.max(...xs.data.slice(0, n));
    const ylo = Math.min(...ys.data.slice(0, n)), yhi = Math.max(...ys.data.slice(0, n));
    const xsp = xhi - xlo || 1, ysp = yhi - ylo || 1;
    const dots = [];
    for (let i = 0; i < n; i++) {
      const x = padL + (xs.data[i] - xlo) / xsp * (W - padL - padR);
      const y = padT + (1 - (ys.data[i] - ylo) / ysp) * (H - padT - padB);
      dots.push(`<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="2.5" fill="${opts.color || "#5aad72"}" opacity=".75"/>`);
    }
    return svgShell(W, H, opts.title || `scatter \xB7 ${xs.name}\xD7${ys.name}`, dots.join(""));
  }
  function stripplot(s, opts = {}) {
    const W = opts.width || 420, H = opts.height || 80;
    const lo = opts.lo ?? s.min(), hi = opts.hi ?? s.max();
    const span = hi - lo || 1;
    const pad = 20;
    const dots = s.data.slice(0, 200).map((v, i) => {
      const x = pad + (v - lo) / span * (W - 2 * pad);
      const y = 40 + (i % 7 - 3) * 3;
      return `<circle cx="${x.toFixed(1)}" cy="${y}" r="2" fill="${opts.color || "#d4a574"}" opacity=".7"/>`;
    }).join("");
    return svgShell(W, H, opts.title || `strip \xB7 ${s.name}`, dots);
  }
  var viz = { Series, Frame, histplot, lineplot, boxplot, scatterplot, stripplot };
  if (typeof window !== "undefined") {
    window.GaiaViz = viz;
    try {
      register("viz-frame", { ok: true, plots: ["hist", "line", "box", "scatter", "strip"] });
    } catch (_) {
    }
  }
})();
