/**
 * barracuda-preprint-lab — MEITOU RNA absorb · petal
 * Protein: emitted/barracuda-preprint-lab.js · run-it-back execute 027 · 2026-12-11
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

  const LAW = "eat our own work · nest scan dogfood · Zenodo + crown orbit measured WGSL";
  const DOI = "10.5281/zenodo.23600720";
  const STAMP = "/data/gut/barracuda-zenodo-23600720.json";
  const DOGFOOD = "/data/gut/barracuda-dogfood.json";
  const TENSORS = "/data/gut/barracuda-tensors-as-shaders.json";
  const LABS = [
    "barracuda-zenodo",
    "barracuda-dogfood",
    "barracuda-lqcd",
    "barracuda-bio",
    "barracuda-md",
    "barracuda-pkpd",
    "barracuda-spectral",
    "barracuda-tensor",
    "barracuda-attention",
    "barracuda-tensors-as-shaders"
  ];
  let stamp = null;
  let dogfood = null;
  let tensors = null;
  const state = { runs: [], busy: false };

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, (c) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c])
    );
  }

  function host() {
    let el = document.getElementById("barracuda-preprint-lab");
    if (!el) {
      el = document.createElement("div");
      el.id = "barracuda-preprint-lab";
      el.setAttribute("data-petal", "barracuda-preprint-lab");
      const shell = document.querySelector(".exp-shell") || document.querySelector("main") || document.body;
      shell.insertBefore(el, shell.firstChild);
    }
    return el;
  }

  function setStatus(msg, ok) {
    const st = document.getElementById("bc-status");
    if (!st) return;
    st.textContent = msg;
    st.className = "bc-status" + (ok === true ? " ok" : ok === false ? " bad" : "");
  }

  async function postRun(lab, kind, result) {
    const body = {
      lab,
      kind,
      source: "barracuda-preprint-lab",
      interaction: "human",
      params_json: JSON.stringify({ doi: DOI, zenodo: 23600720, lab }),
      result_json: JSON.stringify(result || { score: 1, opened: true })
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
    if (!r.ok || !j || j.ok === false) {
      const why = (j && (j.why || j.error)) || ("http-" + r.status);
      throw new Error(why);
    }
    return j;
  }

  function signalRuns() {
    return (state.runs || []).filter((r) => {
      const kind = String(r.kind || "");
      if (/^(page-open|ui-click|interaction)$/i.test(kind)) return false;
      return true;
    });
  }

  function paintRuns() {
    const tb = document.getElementById("bc-runs");
    if (!tb) return;
    const rows = signalRuns().slice(0, 16);
    if (!rows.length) {
      tb.innerHTML = '<tr><td colspan="5" class="muted">no ledger rows yet — stamp a domain</td></tr>';
      return;
    }
    tb.innerHTML = rows
      .map(
        (r) =>
          `<tr><td><code>${esc((r.id || "").slice(0, 28))}</code></td><td>${esc(r.kind)}</td><td>${esc(r.lab)}</td><td>${esc(r.gate || "—")}</td><td>${esc(r.ts || "")}</td></tr>`
      )
      .join("");
  }

  async function loadRuns() {
    try {
      const packs = await Promise.all(
        LABS.map((lab) =>
          fetch("/api/experiments/runs?limit=30&lab=" + encodeURIComponent(lab), { cache: "no-store" })
            .then((r) => r.json())
            .catch(() => ({ runs: [] }))
        )
      );
      const all = [].concat(...packs.map((p) => (p && p.runs) || []));
      const seen = new Set();
      state.runs = all
        .filter((r) => {
          const id = String((r && r.id) || "");
          if (!id || seen.has(id)) return false;
          seen.add(id);
          return String(r.lab || "").indexOf("barracuda") === 0;
        })
        .sort((a, b) => (b.ts || 0) - (a.ts || 0));
    } catch (_) {
      state.runs = [];
    }
    paintRuns();
  }

  async function onStamp(btn) {
    if (state.busy) return;
    const lab = btn.getAttribute("data-bc-run") || "barracuda-zenodo";
    const kind = lab.indexOf("tensors") >= 0 ? "next-arc-intent" : "preprint-dwell";
    const label = btn.getAttribute("data-label") || btn.textContent;
    state.busy = true;
    btn.disabled = true;
    btn.textContent = "stamping…";
    setStatus("posting " + lab + " → /api/experiments/runs …");
    try {
      const j = await postRun(lab, kind, { score: 1, component: lab, doi: DOI });
      btn.textContent = "stamped ✓";
      setStatus(
        "heard · id=" + (j.id || "?") + " · lab=" + (j.lab || lab) + " · gate=" + (j.gate || "?"),
        true
      );
      await loadRuns();
    } catch (e) {
      btn.textContent = label;
      setStatus("ledger miss · " + String(e && e.message ? e.message : e), false);
    } finally {
      btn.disabled = false;
      state.busy = false;
    }
  }

  function paint(el) {
    const z = (stamp && stamp.zenodo) || {};
    const eng = (stamp && stamp.engine) || {};
    const domains = (stamp && stamp.domains) || [];
    const mesh = (stamp && stamp.mesh) || {};
    const next = (stamp && stamp.next_arc) || {};
    const df = dogfood || {};
    const counts = df.counts || {};
    const crown = df.crown || {};
    const zcmp = df.zenodo || {};
    const tensorFam = df.tensor_ai_families || [];
    const topFam = (df.families || []).slice(0, 12);
    const measured = counts.wgsl || zcmp.measured_wgsl || eng.shaders_claimed || 859;
    el.innerHTML = `
      <section class="bc-card" data-law="${esc(LAW)}">
        <p class="bc-kicker">DOGFOOD · CROWN · ZENODO · NEST</p>
        <h2>barraCuda · eat our own work</h2>
        <p class="bc-lead">${esc(z.title || "barraCuda")}. ${esc(z.description || eng.expand || "")}</p>
        <p class="bc-meta">
          <a href="${esc(z.doi_url || "https://doi.org/" + DOI)}" rel="noopener">
            <img alt="DOI" src="${esc(z.badge || "https://zenodo.org/badge/DOI/" + DOI + ".svg")}" height="20"/>
          </a>
          <span class="bc-pill">Zenodo claimed ${esc(zcmp.claimed_shaders || eng.shaders_claimed || 859)}</span>
          <span class="bc-pill hot">nest measured ${esc(measured)} WGSL</span>
          <span class="bc-pill">${esc(counts.rs || "—")} .rs</span>
          <span class="bc-pill">crown ${esc((crown.registry_tests || 5030).toLocaleString?.() || crown.registry_tests || "5,030")} tests</span>
        </p>
        <div class="bc-cta">
          <a class="bc-btn hot" data-bc="crown" href="${esc(crown.href || mesh.crown || "https://protokarya.github.io/sporePrint/primals/barracuda/")}" rel="noopener">crown primal ↗</a>
          <a class="bc-btn" data-bc="zenodo" href="${esc(z.url || "https://zenodo.org/records/23600720")}" rel="noopener">Zenodo record ↗</a>
          <a class="bc-btn" data-bc="zip" href="${esc(z.download || z.url)}" rel="noopener">download zip ↗</a>
          <a class="bc-btn" data-bc="github" href="${esc(eng.github || "https://github.com/ecoPrimals/barraCuda")}" rel="noopener">GitHub ↗</a>
          <a class="bc-btn" data-bc="dogfood-api" href="/api/barracuda/dogfood">dogfood JSON</a>
          <a class="bc-btn" data-bc="experiments" href="${esc(mesh.experiments || "/experiments")}">live experiments</a>
          <button type="button" class="bc-btn" data-bc-run="barracuda-dogfood" data-label="stamp dogfood prove">stamp dogfood prove</button>
        </div>
        <p class="bc-status" id="bc-status">dogfood = nest scan proof · stamp awaits ledger heard</p>
        <section class="bc-dogfood" id="bc-dogfood">
          <p class="bc-kicker">NEST DOGFOOD · ${esc(df.scanned_at || "scan")}</p>
          <p class="bc-meta">${esc(df.law || LAW)} · Δ vs Zenodo = ${esc(zcmp.delta != null ? zcmp.delta : measured - 859)}</p>
          <div class="bc-grid">
            ${topFam
              .map(
                (f) => `<article class="bc-comp" data-family="${esc(f.id)}">
              <h3>${esc(f.id)} <em>${esc(f.n)}</em></h3>
              <p>shader family on nest</p>
              <p class="bc-meta"><code>${esc(f.lab)}</code></p>
              <div class="bc-cta">
                <button type="button" class="bc-btn" data-bc-run="${esc(f.lab)}" data-label="dogfood ${esc(f.id)}">dogfood ${esc(f.id)}</button>
              </div>
            </article>`
              )
              .join("")}
          </div>
        </section>
        <p class="bc-meta">Science domains (Zenodo face) · still stamped as living runs</p>
        <div class="bc-grid">
          ${domains
            .map(
              (d) => `<article class="bc-comp" data-domain="${esc(d.id)}">
            <h3>${esc(d.label)}</h3>
            <p>${esc(d.say)}</p>
            <p class="bc-meta"><code>lab ${esc(d.lab)}</code></p>
            <div class="bc-cta">
              <button type="button" class="bc-btn" data-bc-run="${esc(d.lab)}" data-label="run ${esc(d.label)}">run ${esc(d.label)}</button>
            </div>
          </article>`
            )
            .join("")}
        </div>
        <section class="bc-next" id="tensors-as-shaders">
          <p class="bc-kicker">TENSORS → SHADERS · MODEL D DOGFOOD</p>
          <h3>${esc(next.id || "tensors-as-shaders")}</h3>
          <p>${esc((tensors && tensors.law) || next.law || "ingest + remake ALL tensors in model Ds and AI as shaders")}</p>
          <p class="bc-meta">Measured tensor/AI families: ${tensorFam.map((f) => f.id + "×" + f.n).join(" · ") || "scan pending"} · diaspora models ${esc((tensors && tensors.diaspora && tensors.diaspora.model_tags) || "?")}</p>
          <div class="bc-grid">
            ${(tensors && tensors.surfaces ? tensors.surfaces : [])
              .map(
                (s) => `<article class="bc-comp" data-surface="${esc(s.id)}">
              <h3>${esc(s.id)} <em>${esc(s.coverage_pct)}%</em></h3>
              <p>${esc(s.label)}</p>
              <p class="bc-meta">thin ${esc((s.thin || []).map((t) => t.id).join(",") || "—")} · miss ${esc((s.missing || []).join(",") || "none")}</p>
            </article>`
              )
              .join("")}
          </div>
          <p class="bc-meta">Remake targets</p>
          <div class="bc-grid">
            ${(tensors && tensors.remake_targets ? tensors.remake_targets : [])
              .map(
                (t) => `<article class="bc-comp" data-remake="${esc(t.id)}">
              <h3>${esc(t.id)} <em>${esc(t.status)}</em></h3>
              <p>${esc(t.say)}</p>
              <p class="bc-meta">needs ${(t.needs || []).map(esc).join(" · ")}</p>
              <div class="bc-cta">
                <button type="button" class="bc-btn" data-bc-run="barracuda-tensors-as-shaders" data-label="remake ${esc(t.id)}">stamp ${esc(t.id)}</button>
              </div>
            </article>`
              )
              .join("")}
          </div>
          <div class="bc-cta">
            ${tensorFam
              .slice(0, 8)
              .map(
                (f) =>
                  `<button type="button" class="bc-btn" data-bc-run="${esc(f.lab)}" data-label="tensor fam ${esc(f.id)}">${esc(f.id)} · ${esc(f.n)}</button>`
              )
              .join("")}
            <a class="bc-btn" href="/api/barracuda/tensors">tensors JSON</a>
            <button type="button" class="bc-btn hot" data-bc-run="barracuda-tensors-as-shaders" data-label="stamp tensors→shaders map">stamp tensors→shaders map</button>
          </div>
        </section>
        <h3 class="bc-runs-h">Ledger · barraCuda runs</h3>
        <div class="exp-table-wrap"><table class="exp-table"><thead><tr>
          <th>run</th><th>kind</th><th>lab</th><th>gate</th><th>ts</th>
        </tr></thead><tbody id="bc-runs"></tbody></table></div>
        <p class="bc-foot">${esc(LAW)} · nest <code>${esc(eng.nest_path || "primals/barraCuda")}</code> · <a href="/api/barracuda/dogfood">dogfood</a> · <a href="/api/experiments/runs?lab=barracuda-dogfood&limit=20">raw JSON</a></p>
      </section>`;

    el.querySelectorAll("[data-bc-run]").forEach((btn) => {
      btn.addEventListener("click", () => void onStamp(btn));
    });
    el.querySelectorAll("a[data-bc]").forEach((a) => {
      a.addEventListener("click", () => {
        void postRun("barracuda-zenodo", "preprint-open", {
          score: 1,
          target: a.getAttribute("data-bc"),
          href: a.getAttribute("href")
        })
          .then((j) => setStatus("open stamped · " + (j.id || "?") + " · " + (j.gate || ""), true))
          .catch((e) => setStatus("open ledger miss · " + e.message, false));
      });
    });
    paintRuns();
  }

  async function load() {
    try {
      const r = await fetch(STAMP, { cache: "no-store" });
      if (r.ok) stamp = await r.json();
    } catch (_) {}
    try {
      const d = await fetch(DOGFOOD, { cache: "no-store" });
      if (d.ok) dogfood = await d.json();
    } catch (_) {}
    try {
      const t = await fetch(TENSORS, { cache: "no-store" });
      if (t.ok) tensors = await t.json();
    } catch (_) {}
    if (!stamp) {
      stamp = {
        zenodo: { record: 23600720, doi: DOI, url: "https://zenodo.org/records/23600720", title: "barraCuda" },
        engine: { shaders_claimed: 859, nest_path: "primals/barraCuda" },
        domains: [],
        mesh: {},
        next_arc: { id: "tensors-as-shaders", law: "ingest + remake ALL tensors in model Ds and AI as shaders" }
      };
    }
  }

  async function boot() {
    if (document.documentElement.dataset.bcPreprintBound === "1") return;
    document.documentElement.dataset.bcPreprintBound = "1";
    await load();
    paint(host());
    await loadRuns();
    // auto dogfood prove once per page open
    try {
      const j = await postRun("barracuda-dogfood", "dogfood-scan-view", {
        score: 1,
        wgsl: (dogfood && dogfood.counts && dogfood.counts.wgsl) || 0,
        rs: (dogfood && dogfood.counts && dogfood.counts.rs) || 0,
        doi: DOI
      });
      setStatus(
        "dogfood viewed · measured WGSL=" +
          ((dogfood && dogfood.counts && dogfood.counts.wgsl) || "?") +
          " · id=" +
          (j.id || "?") +
          " · gate=" +
          (j.gate || "?"),
        true
      );
      await loadRuns();
    } catch (_) {}
  }

  const css = document.createElement("style");
  css.id = "barracuda-preprint-css";
  css.textContent = `
#barracuda-preprint-lab{margin:0 0 18px}
.bc-card{background:#0b1218;border:1px solid #243040;border-radius:14px;padding:16px 18px;color:#e0dcd6}
.bc-kicker{margin:0 0 6px;font-size:11px;letter-spacing:.14em;text-transform:uppercase;color:#7dd3a0}
.bc-card h2{margin:0 0 6px;color:#f5f0e8;font-size:1.35rem}
.bc-lead{margin:0 0 10px;color:#9a958d;max-width:58em;font-size:.95rem}
.bc-meta{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin:0 0 12px;color:#9a958d;font-size:.85rem}
.bc-pill{border:1px solid #334155;border-radius:999px;padding:2px 8px;font-size:11px;color:#c4b5a5}
.bc-pill.hot{border-color:#5aad72;color:#86efac}
.bc-dogfood{background:#071018;border:1px solid #1e3a2f;border-radius:12px;padding:12px;margin:0 0 14px}
.bc-comp em{color:#86efac;font-style:normal;font-size:.85rem;margin-left:6px}
.bc-cta{display:flex;flex-wrap:wrap;gap:8px;margin:0 0 14px}
.bc-btn{appearance:none;border:1px solid #334155;background:#0a0c0f;color:#7ea6dc;border-radius:8px;padding:8px 12px;text-decoration:none;font:600 13px/1.2 system-ui,sans-serif;cursor:pointer}
.bc-btn.hot{background:#5aad72;border-color:#5aad72;color:#041008}
.bc-btn:disabled{opacity:.55;cursor:wait}
.bc-status{margin:0 0 12px;color:#9a958d;font-size:.85rem}
.bc-status.ok{color:#86efac}
.bc-status.bad{color:#fca5a5}
.bc-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:10px;margin:0 0 14px}
.bc-comp{background:#071018;border:1px solid #1a2430;border-radius:10px;padding:12px}
.bc-comp h3{margin:0 0 6px;color:#f5f0e8;font-size:1rem}
.bc-comp p{margin:0 0 8px;color:#9a958d;font-size:.85rem}
.bc-next{background:#071018;border:1px solid #2a4034;border-radius:12px;padding:14px;margin:0 0 12px}
.bc-next h3{margin:0 0 6px;color:#d4a574}
.bc-next p{margin:0 0 8px;color:#9a958d}
.bc-runs-h{margin:0 0 8px;color:#d4a574;font-size:.95rem}
.bc-foot{margin:10px 0 0;color:#6b7280;font-size:12px}
.bc-foot a{color:#7ea6dc}`;
  if (!document.getElementById("barracuda-preprint-css")) document.head.appendChild(css);

  const api = { v: 4, rna: true, boot, load, postRun, loadRuns, law: LAW, doi: DOI, legacyGlobal: "GaiaBarracudaPreprint" };
  register("barracuda-preprint-lab", api);
  window.GaiaBarracudaPreprint = api;
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", () => void boot());
  else void boot();
})();


try { register("barracuda-preprint-lab", { rna: true, v: 1, kind: "petal" }); } catch (e) { /* */ }