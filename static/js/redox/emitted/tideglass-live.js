/* MEITOU protein · emitted from RNA petals/tideglass-live.ts · do not hand-edit */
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

  // src/petals/tideglass-live.ts
  (() => {
    function register2(id, api2) {
      const w = window;
      if (!w.GaiaAmalgam || !w.GaiaAmalgam.register) return { ok: false };
      api2.rna = true;
      api2.emit = true;
      return w.GaiaAmalgam.register(id, api2);
    }
    const LAW = "tideGlass = live experiment renders \xB7 GIS footprint is secondary \xB7 Earth FootPrint stays elsewhere";
    const V = () => window.GaiaViz;
    const EXPERIMENTS = [
      {
        id: "gps",
        lab: "gps-zenodo",
        title: "Bin Chen GPS",
        tease: "RGES \xB7 RCL \xB7 structure to expression",
        kind: "solver",
        href: "/gps",
        metric: "ks_top",
        lo: -1,
        hi: 1,
        loLabel: "bottom",
        hiLabel: "top"
      },
      {
        id: "molsearch",
        lab: "gps-molsearch",
        title: "MolSearch",
        tease: "MCTS on the LEAD descriptors",
        kind: "solver",
        href: "/gps#molsearch",
        metric: "score",
        lo: 0.4,
        hi: 1,
        loLabel: "start",
        hiLabel: "best"
      },
      {
        id: "gray-scott",
        lab: "tideglass-gray-scott",
        title: "Gray\u2013Scott",
        tease: "reaction\u2013diffusion \xB7 48\xB2 \xB7 80 steps",
        kind: "solver",
        src: "https://nestgate.io/play?room=gray-scott&embed=1&from=tideglass",
        metric: "mean_v",
        lo: 0,
        hi: 0.3
      },
      {
        id: "menagerie",
        lab: "tideglass-menagerie",
        title: "menagerie",
        tease: "animal form \xB7 kingdom rhyme",
        kind: "render",
        src: "https://nestgate.io/play?room=menagerie&embed=1&from=tideglass",
        metric: "score",
        lo: 0,
        hi: 1
      },
      {
        id: "cellular-automata",
        lab: "tideglass-cellular-automata",
        title: "cellular automata",
        tease: "Conway blinker \xB7 period 2",
        kind: "solver",
        src: "https://nestgate.io/play?room=cellular-automata&embed=1&from=tideglass",
        metric: "period",
        lo: 0,
        hi: 4
      },
      {
        id: "murmuration",
        lab: "tideglass-murmuration",
        title: "murmuration",
        tease: "flock \xB7 organism swarm",
        kind: "render",
        src: "https://nestgate.io/play?room=murmuration&embed=1&from=tideglass",
        metric: "score",
        lo: 0,
        hi: 1
      },
      {
        id: "wireworld",
        lab: "tideglass-wireworld",
        title: "Wireworld",
        tease: "one electron along a conductor",
        kind: "solver",
        src: "https://nestgate.io/play?room=wireworld&embed=1&from=tideglass",
        metric: "moved",
        lo: 0,
        hi: 1
      },
      {
        id: "gonzales",
        lab: "gonzales",
        title: "Gonzales",
        tease: "Anderson lattice on the Gonzales page",
        kind: "viz",
        href: "https://primals.eco/gonzales",
        metric: "mean_ratio",
        lo: 0.3863,
        hi: 0.5307,
        loLabel: "localized",
        hiLabel: "spread"
      },
      {
        id: "anderson",
        lab: "anderson-lab",
        title: "Anderson",
        tease: "spread \u2194 localized",
        kind: "viz",
        href: "/anderson-lab#transition",
        metric: "mean_ratio",
        lo: 0.3863,
        hi: 0.5307,
        loLabel: "localized",
        hiLabel: "spread"
      },
      {
        id: "ltee",
        lab: "ltee",
        title: "LTEE",
        tease: "fitness climbs",
        kind: "viz",
        href: "/ltee",
        metric: "fitness",
        lo: 1,
        hi: 2.5,
        loLabel: "ancestral",
        hiLabel: "adapted"
      },
      {
        id: "tideglass",
        lab: "tideglass",
        title: "kingdom assay",
        tease: "human\xB7dog\xB7cat cell/skin stamp",
        kind: "viz",
        href: "#tideglass-kingdom",
        metric: "score",
        lo: 0,
        hi: 1,
        loLabel: "dry",
        hiLabel: "tide"
      },
      {
        id: "enzyme",
        lab: "pnp-enzyme",
        title: "enzyme thesis",
        tease: "generation\u2260verification",
        kind: "viz",
        href: "/enzyme",
        metric: "score",
        lo: 0,
        hi: 1,
        loLabel: "cite",
        hiLabel: "dogfood"
      },
      {
        id: "barracuda",
        lab: "barracuda-zenodo",
        title: "barraCuda",
        tease: "WGSL living \xB7 tensors",
        kind: "viz",
        href: "/barracuda",
        metric: "score",
        lo: 0,
        hi: 1,
        loLabel: "idle",
        hiLabel: "dwell"
      }
    ];
    const state = { pick: EXPERIMENTS[0], runs: [], busy: false };
    function esc(s) {
      return String(s == null ? "" : s).replace(
        /[&<>"']/g,
        (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]
      );
    }
    function host() {
      let el = document.getElementById("tideglass-live");
      if (!el) {
        el = document.createElement("div");
        el.id = "tideglass-live";
        el.setAttribute("data-petal", "tideglass-live");
        const shell = document.querySelector(".exp-shell") || document.querySelector("main") || document.body;
        shell.insertBefore(el, shell.firstChild);
      }
      return el;
    }
    function setStatus(msg, ok) {
      const st = document.getElementById("tg-live-status");
      if (!st) return;
      st.textContent = msg;
      st.className = "tg-live-status" + (ok === true ? " ok" : ok === false ? " bad" : "");
    }
    function metricOf(run, inv) {
      const r = run && run.result || {};
      if (inv.metric in r) return +r[inv.metric];
      if ("mean_ratio" in r) return +r.mean_ratio;
      if ("fitness" in r) return +r.fitness;
      if ("score" in r) return +r.score;
      if ("response" in r) return +r.response;
      return null;
    }
    function isSignal(r) {
      const kind = String(r && r.kind || "");
      if (/^(page-open|surface-open|ui-click|interaction|dogfood-scan-view)$/i.test(kind)) return false;
      return true;
    }
    async function loadRuns(lab) {
      try {
        const r = await fetch("/api/experiments/runs?limit=80&lab=" + encodeURIComponent(lab), { cache: "no-store" });
        const j = await r.json();
        state.runs = (j && j.runs || []).filter(isSignal);
      } catch (_) {
        state.runs = [];
      }
    }
    function loadScript(src) {
      return new Promise((resolve, reject) => {
        const prior = document.querySelector('script[src="' + src + '"]');
        if (prior) {
          resolve();
          return;
        }
        const s = document.createElement("script");
        s.src = src;
        s.onload = () => resolve();
        s.onerror = () => reject(new Error("could not load " + src));
        document.head.appendChild(s);
      });
    }
    function grayScott() {
      var n = 48, steps = 80, F = 0.04, k = 0.06, du = 0.16, dv = 0.08;
      var u = new Float64Array(n * n), v = new Float64Array(n * n);
      var nu = new Float64Array(n * n), nv = new Float64Array(n * n);
      var i, y, x, p, s, uvv, sum, swap;
      for (i = 0; i < u.length; i++) u[i] = 1;
      for (y = 20; y < 28; y++) for (x = 20; x < 28; x++) {
        p = y * n + x;
        u[p] = 0.5;
        v[p] = 0.25;
      }
      function lap(arr, idx) {
        var yy = idx / n | 0, xx = idx % n;
        function at(dy, dx) {
          return arr[(yy + dy + n) % n * n + (xx + dx + n) % n];
        }
        return at(-1, 0) + at(1, 0) + at(0, -1) + at(0, 1) - 4 * arr[idx];
      }
      for (s = 0; s < steps; s++) {
        for (i = 0; i < u.length; i++) {
          uvv = u[i] * v[i] * v[i];
          nu[i] = u[i] + du * lap(u, i) - uvv + F * (1 - u[i]);
          nv[i] = v[i] + dv * lap(v, i) + uvv - (F + k) * v[i];
        }
        swap = u;
        u = nu;
        nu = swap;
        swap = v;
        v = nv;
        nv = swap;
      }
      sum = 0;
      for (i = 0; i < v.length; i++) sum += v[i];
      return { mean_v: sum / v.length, steps, n, ok: sum > 0 };
    }
    function wireworld() {
      var cells = [2, 1, 3, 3, 3, 3, 3, 3];
      var start = 1, steps = 4, s, i, j, heads, next;
      for (s = 0; s < steps; s++) {
        next = cells.slice();
        for (i = 0; i < cells.length; i++) {
          if (cells[i] === 1) next[i] = 2;
          else if (cells[i] === 2) next[i] = 3;
          else if (cells[i] === 3) {
            heads = 0;
            for (j = i - 1; j <= i + 1; j += 2) {
              if (j >= 0 && j < cells.length && cells[j] === 1) heads++;
            }
            if (heads === 1 || heads === 2) next[i] = 1;
          }
        }
        cells = next;
      }
      var head = cells.indexOf(1);
      return { moved: head > start ? 1 : 0, head, steps, ok: head > start };
    }
    function blinker() {
      var w = 5;
      var a = [0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0];
      function step(g) {
        var n = g.slice(), y, x, c2, dy, dx, yy, xx, alive;
        for (y = 0; y < w; y++) for (x = 0; x < w; x++) {
          c2 = 0;
          for (dy = -1; dy <= 1; dy++) for (dx = -1; dx <= 1; dx++) {
            if (!dx && !dy) continue;
            yy = y + dy;
            xx = x + dx;
            if (yy < 0 || xx < 0 || yy >= w || xx >= w) continue;
            c2 += g[yy * w + xx];
          }
          alive = g[y * w + x];
          n[y * w + x] = alive && (c2 === 2 || c2 === 3) || !alive && c2 === 3 ? 1 : 0;
        }
        return n;
      }
      var b = step(a), c = step(b), i, same = true, flipped = false;
      for (i = 0; i < a.length; i++) {
        if (a[i] !== c[i]) same = false;
        if (a[i] !== b[i]) flipped = true;
      }
      return { period: same && flipped ? 2 : 0, ok: same && flipped };
    }
    async function execute(exp) {
      if (exp.id === "gps") {
        await loadScript("/static/gps-core.js");
        const g = window.GpsCore.selfCheck();
        return {
          ks_top: g.ks_top,
          ks_bottom: g.ks_bottom,
          snr_consistent: g.snr_consistent,
          snr_variable: g.snr_variable,
          r2: g.r2,
          log2fc: g.log2fc,
          checks: g.passed + "/" + g.total,
          ok: g.ok,
          lines: g.results.map((r) => (r.pass ? "pass" : "FAIL") + " \xB7 " + r.what + " \xB7 " + r.detail)
        };
      }
      if (exp.id === "anderson" || exp.id === "gonzales") {
        await loadScript("/static/anderson-core.js");
        const m = window.AndersonCore.measure({ dim: 3, L: 6, W: 16, reals: 8, seed: 2026 });
        return { mean_ratio: m.r, err: m.err, W: m.W, L: m.L, reals: m.reals, seed: m.seed, ms: m.ms };
      }
      if (exp.id === "ltee") {
        await loadScript("/static/ltee-core.js");
        const res = await fetch("/static/ltee-data/Concatenated.LTEE.data.all.csv");
        if (!res.ok) throw new Error("LTEE file HTTP " + res.status);
        const buf = new Uint8Array(await res.arrayBuffer());
        const chk = window.LteeCore.selfCheck(buf);
        const passed = chk.results.filter((r) => r.pass).length;
        const text = new TextDecoder().decode(buf);
        const fit = window.LteeCore.compare(window.LteeCore.popPoints(window.LteeCore.parse(text), "all"));
        const fitness = window.LteeCore.MODELS.power.f(5e4, [fit.power.a, fit.power.b]);
        return {
          fitness,
          dBIC: fit.dBIC,
          better: fit.better,
          checks: passed + "/" + chk.results.length,
          ok: passed === chk.results.length
        };
      }
      if (exp.id === "molsearch") {
        await loadScript("/static/molsearch-core.js");
        const ms = window.MolSearchCore.selfCheck();
        return {
          score: ms.best_reward,
          initial_score: ms.initial_score,
          mw: ms.mw,
          logP: ms.logP,
          checks: ms.passed + "/" + ms.total,
          ok: ms.ok
        };
      }
      if (exp.id === "gray-scott") return grayScott();
      if (exp.id === "wireworld") return wireworld();
      if (exp.id === "cellular-automata") return blinker();
      return { viewed: exp.id, kind: exp.kind };
    }
    async function postRun(exp, kind, result) {
      const seed = Math.random() * 1e9 | 0;
      const body = {
        lab: exp.lab,
        kind: kind || "human-run",
        source: "tideglass-live",
        interaction: "human",
        seed: String(seed),
        params_json: JSON.stringify({ experiment: exp.id, seed, render: exp.kind }),
        result_json: JSON.stringify(result || { viewed: exp.id })
      };
      const r = await fetch("/api/experiments/runs", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(body)
      });
      let j = null;
      try {
        j = await r.json();
      } catch (_) {
      }
      if (!r.ok || !j || j.ok === false) throw new Error(j && (j.why || j.error) || "http-" + r.status);
      return j;
    }
    function paintViz(exp) {
      const box = document.getElementById("tg-live-viz");
      if (!box) return;
      const viz = V();
      const vals = state.runs.map((r) => metricOf(r, exp)).filter((v) => v != null && !isNaN(v));
      if (!viz || !vals.length) {
        box.innerHTML = '<p class="muted">No solver runs yet. Run live executes this instrument.</p>';
        return;
      }
      const s = new viz.Series(exp.metric || "score", vals);
      const trials = new viz.Series("trial", vals.map((_, i) => i));
      const lo = exp.lo != null ? exp.lo : s.min();
      const hi = exp.hi != null ? exp.hi : s.max();
      box.innerHTML = '<div class="exp-viz-grid">' + viz.lineplot(s, { title: "live \xB7 " + exp.title, lo, hi, loRef: lo, hiRef: hi, width: 640, height: 120 }) + viz.histplot(s, { title: "distribution", lo, hi, bins: 16, width: 640, height: 130 }) + viz.scatterplot(trials, s, { title: "trial \xD7 " + (exp.metric || "score"), width: 640, height: 140 }) + "</div>";
    }
    function paintStage(exp) {
      const stage = document.getElementById("tg-live-stage");
      if (!stage) return;
      if (exp.kind === "render") {
        stage.innerHTML = '<div class="tg-frame-wrap"><iframe class="tg-frame" title="' + esc(exp.title) + ' live render" src="' + esc(exp.src) + '" loading="eager" referrerpolicy="no-referrer-when-downgrade" allow="fullscreen"></iframe><p class="tg-frame-cap">live Numinous render \xB7 <a href="' + esc(exp.src.replace("&embed=1", "")) + '" target="_blank" rel="noopener">open full room \u2197</a></p></div>';
      } else {
        stage.innerHTML = '<div class="tg-viz-hero"><h3>' + esc(exp.title) + " \xB7 GaiaViz</h3><p>" + esc(exp.tease) + "</p>" + (exp.href ? '<p><a class="exp-cta ghost" href="' + esc(exp.href) + '">open experiment face</a></p>' : "") + "</div>";
      }
    }
    function paint() {
      const el = host();
      const exp = state.pick;
      el.innerHTML = '<section class="tg-live" data-law="' + esc(LAW) + '"><p class="exp-kicker">LIVE RENDERS \xB7 EXPERIMENTS FIRST</p><h2>tideGlass \xB7 run what lives</h2><p class="exp-why">Primary face = live experiment renders + GaiaViz from the ledger. Science GIS footprint and GPS preprint sit below.</p><div class="tg-live-grid"><aside class="tg-rail" id="tg-live-rail" aria-label="experiments"></aside><section><div id="tg-live-stage"></div><div class="exp-cta-row"><button type="button" class="exp-cta" id="tg-live-run">Run live \u2192</button><button type="button" class="exp-cta ghost" id="tg-live-dwell">stamp dwell</button><a class="exp-cta ghost" href="/experiments">all labs desk</a><a class="exp-cta ghost" href="https://protokarya.github.io/sporePrint/science/" rel="noopener">sporePrint science</a><a class="exp-cta ghost" href="https://protokarya.github.io/sporePrint/" rel="noopener">sporePrint</a><a class="exp-cta ghost" href="#tideglass-gis">science GIS \u2193</a></div><p class="tg-live-status" id="tg-live-status">pick an experiment \xB7 render updates live</p><div id="tg-live-viz"></div><div class="exp-table-wrap"><table class="exp-table"><thead><tr><th>run</th><th>kind</th><th>metric</th><th>gate</th><th>ts</th></tr></thead><tbody id="tg-live-runs"></tbody></table></div></section></div><p class="tg-live-foot">' + esc(LAW) + "</p></section>";
      const rail = document.getElementById("tg-live-rail");
      rail.innerHTML = EXPERIMENTS.map(
        (e) => '<button type="button" class="exp-lab' + (e.id === exp.id ? " on" : "") + '" data-exp="' + esc(e.id) + '"><strong>' + esc(e.title) + "</strong><span>" + esc(e.tease) + "</span><em>" + esc(e.kind) + "</em></button>"
      ).join("");
      rail.querySelectorAll("[data-exp]").forEach((btn) => {
        btn.addEventListener("click", () => void select(btn.getAttribute("data-exp")));
      });
      document.getElementById("tg-live-run").addEventListener("click", () => void onRun("human-run"));
      document.getElementById("tg-live-dwell").addEventListener("click", () => void onRun("dwell"));
      paintStage(exp);
      paintRuns();
      paintViz(exp);
    }
    function paintRuns() {
      const tb = document.getElementById("tg-live-runs");
      if (!tb) return;
      const exp = state.pick;
      const rows = state.runs.slice(0, 20);
      if (!rows.length) {
        tb.innerHTML = '<tr><td colspan="5" class="muted">no ledger rows yet</td></tr>';
        return;
      }
      tb.innerHTML = rows.map((r) => {
        const m = metricOf(r, exp);
        return "<tr><td><code>" + esc((r.id || "").slice(0, 24)) + "</code></td><td>" + esc(r.kind || "") + "</td><td>" + (m == null ? "\u2014" : esc(Number(m).toFixed(4))) + "</td><td>" + esc(r.gate || "\u2014") + "</td><td>" + esc(r.ts || "") + "</td></tr>";
      }).join("");
    }
    async function select(id) {
      const exp = EXPERIMENTS.find((e) => e.id === id) || EXPERIMENTS[0];
      state.pick = exp;
      setStatus("loading " + exp.title + "\u2026", null);
      await loadRuns(exp.lab);
      paint();
      setStatus("live \xB7 " + exp.title + " \xB7 " + state.runs.length + " signal runs", true);
      try {
        if (exp.kind !== "solver") await postRun(exp, "render-view", { viewed: exp.id, kind: exp.kind });
      } catch (_) {
      }
    }
    async function onRun(kind) {
      if (state.busy) return;
      const exp = state.pick;
      state.busy = true;
      setStatus((kind === "dwell" ? "stamping dwell \xB7 " : "running \xB7 ") + exp.title + "\u2026", null);
      try {
        const result = kind === "dwell" ? { viewed: exp.id, kind: "dwell" } : await execute(exp);
        const j = await postRun(exp, kind, result);
        const headline = result.checks ? result.checks + " checks" : result.mean_ratio != null ? "ratio " + Number(result.mean_ratio).toFixed(4) : result.fitness != null ? "fitness " + Number(result.fitness).toFixed(4) : result.score != null ? "reward " + Number(result.score).toFixed(4) : result.mean_v != null ? "V " + Number(result.mean_v).toFixed(4) : result.period != null ? "period " + result.period : result.moved != null ? "moved " + result.moved : "heard";
        const detail = result.lines ? "\n" + result.lines.join("\n") : "";
        setStatus("heard \xB7 " + headline + " \xB7 " + (j.id || "?") + detail, result.ok === false ? false : true);
        await loadRuns(exp.lab);
        paintRuns();
        paintViz(exp);
      } catch (e) {
        setStatus("miss \xB7 " + String(e && e.message ? e.message : e), false);
      } finally {
        state.busy = false;
      }
    }
    const css = document.createElement("style");
    css.id = "tideglass-live-css";
    css.textContent = `

#tideglass-live{margin:0 0 20px}

.tg-live{background:#0b1218;border:1px solid #243040;border-radius:14px;padding:16px 18px}

.tg-live h2{margin:0 0 6px;color:#f5f0e8;font-size:1.35rem}

.tg-live-grid{display:grid;grid-template-columns:240px 1fr;gap:14px;margin-top:12px}

@media(max-width:860px){.tg-live-grid{grid-template-columns:1fr}}

.tg-rail{display:flex;flex-direction:column;gap:8px;max-height:72vh;overflow:auto}

.tg-frame-wrap{background:#05070a;border:1px solid #1a2430;border-radius:12px;overflow:hidden;margin:0 0 12px}

.tg-frame{display:block;width:100%;height:min(62vh,560px);border:0;background:#05070a}

.tg-frame-cap{margin:0;padding:8px 12px;font-size:12px;color:#9a958d;background:#0a0c0f}

.tg-frame-cap a{color:#7ea6dc}

.tg-viz-hero{background:#071018;border:1px solid #1a2430;border-radius:12px;padding:16px;margin:0 0 12px}

.tg-viz-hero h3{margin:0 0 6px;color:#f5f0e8}

.tg-live-status{margin:0 0 10px;color:#9a958d;font-size:.85rem;white-space:pre-wrap}

.tg-live-status.ok{color:#86efac}

.tg-live-status.bad{color:#fca5a5}

.tg-live-foot{margin:12px 0 0;color:#6b7280;font-size:12px}`;
    if (!document.getElementById("tideglass-live-css")) document.head.appendChild(css);
    async function boot() {
      if (document.documentElement.dataset.tgLiveBound === "1") return;
      document.documentElement.dataset.tgLiveBound = "1";
      paint();
      await select(state.pick.id);
    }
    const api = { v: 1, rna: true, boot, select, law: LAW, legacyGlobal: "GaiaTideglassLive" };
    register2("tideglass-live", api);
    window.GaiaTideglassLive = api;
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", () => void boot());
    else void boot();
  })();
  try {
    register("tideglass-live", { rna: true, v: 1, kind: "petal" });
  } catch (e) {
  }
})();
