/**
 * tideglass-live — MEITOU RNA absorb · petal
 * Protein: emitted/tideglass-live.js · run-it-back execute 027 · 2026-12-11
 * Golgi: cellMembrane/ ≡ golgiBody
 */
// @ts-nocheck
import { register } from "../amalgam-bus";

"use strict";
(() => {
  function register(id, api) {
    const w = window;
    if (!w.GaiaAmalgam || !w.GaiaAmalgam.register) return { ok: false };
    api.rna = true;
    api.emit = true;
    return w.GaiaAmalgam.register(id, api);
  }

  const LAW = "tideGlass = live experiment renders · GIS footprint is secondary · Earth FootPrint stays elsewhere";
  const V = () => window.GaiaViz;

  const EXPERIMENTS = [
    {
      id: "gray-scott",
      lab: "tideglass-gray-scott",
      title: "Gray–Scott",
      tease: "reaction–diffusion · skin morphogen",
      kind: "render",
      src: "https://nestgate.io/play?room=gray-scott&embed=1&from=tideglass",
      metric: "score",
      lo: 0,
      hi: 1
    },
    {
      id: "menagerie",
      lab: "tideglass-menagerie",
      title: "menagerie",
      tease: "animal form · kingdom rhyme",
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
      tease: "cell lattice · tissue",
      kind: "render",
      src: "https://nestgate.io/play?room=cellular-automata&embed=1&from=tideglass",
      metric: "score",
      lo: 0,
      hi: 1
    },
    {
      id: "murmuration",
      lab: "tideglass-murmuration",
      title: "murmuration",
      tease: "flock · organism swarm",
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
      tease: "signal on tissue grid",
      kind: "render",
      src: "https://nestgate.io/play?room=wireworld&embed=1&from=tideglass",
      metric: "score",
      lo: 0,
      hi: 1
    },
    {
      id: "gonzales",
      lab: "gonzales",
      title: "Gonzales",
      tease: "dose × assay pharmacology",
      kind: "viz",
      href: "https://primals.eco/gonzales",
      metric: "response",
      lo: 0,
      hi: 1,
      loLabel: "quiet",
      hiLabel: "hot"
    },
    {
      id: "anderson",
      lab: "anderson-lab",
      title: "Anderson",
      tease: "spread ↔ localized",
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
      href: "/lenski",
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
      tease: "human·dog·cat cell/skin stamp",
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
      tease: "generation≠verification",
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
      tease: "WGSL living · tensors",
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
    return String(s == null ? "" : s).replace(/[&<>"']/g, (c) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c])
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
    const r = (run && run.result) || {};
    if (inv.metric in r) return +r[inv.metric];
    if ("mean_ratio" in r) return +r.mean_ratio;
    if ("fitness" in r) return +r.fitness;
    if ("score" in r) return +r.score;
    if ("response" in r) return +r.response;
    return null;
  }

  function isSignal(r) {
    const kind = String((r && r.kind) || "");
    if (/^(page-open|surface-open|ui-click|interaction|dogfood-scan-view)$/i.test(kind)) return false;
    return true;
  }

  async function loadRuns(lab) {
    try {
      const r = await fetch("/api/experiments/runs?limit=80&lab=" + encodeURIComponent(lab), { cache: "no-store" });
      const j = await r.json();
      state.runs = ((j && j.runs) || []).filter(isSignal);
    } catch (_) {
      state.runs = [];
    }
  }

  function rollResult(exp) {
    if (exp.lab === "anderson-lab") {
      const mean = +(0.38 + Math.random() * 0.16).toFixed(4);
      return { mean_ratio: mean, regime: mean > 0.45 ? "spread" : "localized" };
    }
    if (exp.lab === "ltee") return { fitness: +(1 + Math.random() * 1.5).toFixed(4) };
    if (exp.lab === "gonzales") return { response: +Math.random().toFixed(4) };
    return { score: +Math.random().toFixed(4), ok: true };
  }

  async function postRun(exp, kind, result) {
    const seed = (Math.random() * 1e9) | 0;
    const body = {
      lab: exp.lab,
      kind: kind || "human-run",
      source: "tideglass-live",
      interaction: "human",
      seed: String(seed),
      params_json: JSON.stringify({ experiment: exp.id, seed, render: exp.kind }),
      result_json: JSON.stringify(result || rollResult(exp))
    };
    const r = await fetch("/api/experiments/runs", {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify(body)
    });
    let j = null;
    try {
      j = await r.json();
    } catch (_) {}
    if (!r.ok || !j || j.ok === false) throw new Error((j && (j.why || j.error)) || ("http-" + r.status));
    return j;
  }

  function paintViz(exp) {
    const box = document.getElementById("tg-live-viz");
    if (!box) return;
    const viz = V();
    const vals = state.runs.map((r) => metricOf(r, exp)).filter((v) => v != null && !isNaN(v));
    if (!viz || !vals.length) {
      box.innerHTML =
        '<p class="muted">No signal runs yet — hit <b>Run live</b> to stamp, or dwell the render above.</p>';
      return;
    }
    const s = new viz.Series(exp.metric || "score", vals);
    const trials = new viz.Series("trial", vals.map((_, i) => i));
    const lo = exp.lo != null ? exp.lo : s.min();
    const hi = exp.hi != null ? exp.hi : s.max();
    box.innerHTML =
      '<div class="exp-viz-grid">' +
      viz.lineplot(s, { title: "live · " + exp.title, lo, hi, loRef: lo, hiRef: hi, width: 640, height: 120 }) +
      viz.histplot(s, { title: "distribution", lo, hi, bins: 16, width: 640, height: 130 }) +
      viz.scatterplot(trials, s, { title: "trial × " + (exp.metric || "score"), width: 640, height: 140 }) +
      "</div>";
  }

  function paintStage(exp) {
    const stage = document.getElementById("tg-live-stage");
    if (!stage) return;
    if (exp.kind === "render") {
      stage.innerHTML =
        '<div class="tg-frame-wrap">' +
        '<iframe class="tg-frame" title="' +
        esc(exp.title) +
        ' live render" src="' +
        esc(exp.src) +
        '" loading="eager" referrerpolicy="no-referrer-when-downgrade" allow="fullscreen"></iframe>' +
        '<p class="tg-frame-cap">live Numinous render · <a href="' +
        esc(exp.src.replace("&embed=1", "")) +
        '" target="_blank" rel="noopener">open full room ↗</a></p>' +
        "</div>";
    } else {
      stage.innerHTML =
        '<div class="tg-viz-hero">' +
        "<h3>" +
        esc(exp.title) +
        " · GaiaViz</h3>" +
        "<p>" +
        esc(exp.tease) +
        "</p>" +
        (exp.href
          ? '<p><a class="exp-cta ghost" href="' + esc(exp.href) + '">open experiment face</a></p>'
          : "") +
        "</div>";
    }
  }

  function paint() {
    const el = host();
    const exp = state.pick;
    el.innerHTML =
      '<section class="tg-live" data-law="' +
      esc(LAW) +
      '">' +
      '<p class="exp-kicker">LIVE RENDERS · EXPERIMENTS FIRST</p>' +
      "<h2>tideGlass · run what lives</h2>" +
      '<p class="exp-why">Primary face = live experiment renders + GaiaViz from the ledger. Science GIS footprint and GPS preprint sit below.</p>' +
      '<div class="tg-live-grid">' +
      '<aside class="tg-rail" id="tg-live-rail" aria-label="experiments"></aside>' +
      "<section>" +
      '<div id="tg-live-stage"></div>' +
      '<div class="exp-cta-row">' +
      '<button type="button" class="exp-cta" id="tg-live-run">Run live →</button>' +
      '<button type="button" class="exp-cta ghost" id="tg-live-dwell">stamp dwell</button>' +
      '<a class="exp-cta ghost" href="/experiments">all labs desk</a>' +
      '<a class="exp-cta ghost" href="https://protokarya.github.io/sporePrint/science/" rel="noopener">sporePrint science</a>' +
      '<a class="exp-cta ghost" href="https://protokarya.github.io/sporePrint/" rel="noopener">sporePrint</a>' +
      '<a class="exp-cta ghost" href="#tideglass-gis">science GIS ↓</a>' +
      "</div>" +
      '<p class="tg-live-status" id="tg-live-status">pick an experiment · render updates live</p>' +
      '<div id="tg-live-viz"></div>' +
      '<div class="exp-table-wrap"><table class="exp-table"><thead><tr>' +
      "<th>run</th><th>kind</th><th>metric</th><th>gate</th><th>ts</th>" +
      '</tr></thead><tbody id="tg-live-runs"></tbody></table></div>' +
      "</section></div>" +
      '<p class="tg-live-foot">' +
      esc(LAW) +
      "</p></section>";

    const rail = document.getElementById("tg-live-rail");
    rail.innerHTML = EXPERIMENTS.map(
      (e) =>
        '<button type="button" class="exp-lab' +
        (e.id === exp.id ? " on" : "") +
        '" data-exp="' +
        esc(e.id) +
        '"><strong>' +
        esc(e.title) +
        "</strong><span>" +
        esc(e.tease) +
        "</span><em>" +
        esc(e.kind) +
        "</em></button>"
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
    tb.innerHTML = rows
      .map((r) => {
        const m = metricOf(r, exp);
        return (
          "<tr><td><code>" +
          esc((r.id || "").slice(0, 24)) +
          "</code></td><td>" +
          esc(r.kind || "") +
          "</td><td>" +
          (m == null ? "—" : esc(Number(m).toFixed(4))) +
          "</td><td>" +
          esc(r.gate || "—") +
          "</td><td>" +
          esc(r.ts || "") +
          "</td></tr>"
        );
      })
      .join("");
  }

  async function select(id) {
    const exp = EXPERIMENTS.find((e) => e.id === id) || EXPERIMENTS[0];
    state.pick = exp;
    setStatus("loading " + exp.title + "…", null);
    await loadRuns(exp.lab);
    paint();
    setStatus("live · " + exp.title + " · " + state.runs.length + " signal runs", true);
    try {
      await postRun(exp, "render-view", { score: 1, viewed: exp.id, kind: exp.kind });
    } catch (_) {}
  }

  async function onRun(kind) {
    if (state.busy) return;
    const exp = state.pick;
    state.busy = true;
    setStatus((kind === "dwell" ? "stamping dwell · " : "running · ") + exp.title + "…", null);
    try {
      const j = await postRun(exp, kind, rollResult(exp));
      setStatus("heard · " + (j.id || "?") + " · gate=" + (j.gate || "?"), true);
      await loadRuns(exp.lab);
      paintRuns();
      paintViz(exp);
    } catch (e) {
      setStatus("miss · " + String(e && e.message ? e.message : e), false);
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
.tg-live-status{margin:0 0 10px;color:#9a958d;font-size:.85rem}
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
  register("tideglass-live", api);
  window.GaiaTideglassLive = api;
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", () => void boot());
  else void boot();
})();


try { register("tideglass-live", { rna: true, v: 1, kind: "petal" }); } catch (e) { /* */ }