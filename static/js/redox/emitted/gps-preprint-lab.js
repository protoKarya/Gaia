/* MEITOU protein · gps-preprint-lab · Zenodo GPS 17653393 ↔ living experiment runs · 2026-12-09 */
"use strict";
(() => {
  function register(id, api) {
    const w = window;
    if (!w.GaiaAmalgam || !w.GaiaAmalgam.register) return { ok: false };
    api.rna = true;
    api.emit = true;
    return w.GaiaAmalgam.register(id, api);
  }

  const LAW = "preprint snapshot · living experiments · every click is a run";
  const DOI = "10.5281/zenodo.17653393";
  const STAMP = "/data/gut/gps-zenodo-17653393.json";
  let stamp = null;

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, (c) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c])
    );
  }

  function host() {
    let el = document.getElementById("gps-preprint-lab");
    if (!el) {
      el = document.createElement("div");
      el.id = "gps-preprint-lab";
      el.setAttribute("data-petal", "gps-preprint-lab");
      const shell = document.querySelector(".exp-shell") || document.querySelector("main") || document.body;
      shell.insertBefore(el, shell.firstChild);
    }
    return el;
  }

  async function postRun(lab, kind, result) {
    try {
      await fetch("/api/experiments/runs", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          lab,
          kind,
          source: "gps-preprint-lab",
          interaction: "human",
          params_json: JSON.stringify({ doi: DOI, zenodo: 17653393 }),
          result_json: JSON.stringify(result || { score: 1, opened: true })
        })
      });
    } catch (_) {}
  }

  function paint(el) {
    const z = (stamp && stamp.zenodo) || {};
    const comps = (stamp && stamp.components) || [];
    const demos = (stamp && stamp.disease_demos) || [];
    const mesh = (stamp && stamp.mesh) || {};
    el.innerHTML = `
      <section class="gps-card" data-law="${esc(LAW)}">
        <p class="gps-kicker">PREPRINT · LIVING · ZENODO</p>
        <h2>GPS · transcriptomic drug discovery</h2>
        <p class="gps-lead">${esc(z.title || "GPS platform")}</p>
        <p class="gps-meta">
          <a href="${esc(z.doi_url || "https://doi.org/" + DOI)}" rel="noopener">
            <img alt="DOI" src="${esc(z.badge || "https://zenodo.org/badge/DOI/" + DOI + ".svg")}" height="20"/>
          </a>
          <span class="gps-pill">record ${esc(z.record || 17653393)}</span>
          <span class="gps-pill">${esc(z.published || "2025-11-19")}</span>
          <span class="gps-pill">open software</span>
        </p>
        <div class="gps-cta">
          <a class="gps-btn hot" data-gps="zenodo" href="${esc(z.url || "https://zenodo.org/records/17653393")}" rel="noopener">Zenodo record ↗</a>
          <a class="gps-btn" data-gps="portal" href="${esc(z.portal || "http://apps.octad.org/GPS/")}" rel="noopener">OCTAD GPS portal ↗</a>
          <a class="gps-btn" data-gps="github" href="${esc(z.github || "https://github.com/Bin-Chen-Lab/GPS")}" rel="noopener">GitHub GPS ↗</a>
          <a class="gps-btn" data-gps="experiments" href="${esc(mesh.experiments || "/experiments")}">live experiments</a>
          <a class="gps-btn" data-gps="gonzales" href="${esc(mesh.gonzales || "https://primals.eco/gonzales")}">Gonzales face</a>
          <a class="gps-btn" data-gps="gis" href="${esc(mesh.footprint_gis || "https://footprint.primals.eco/footprint/?lat=42.7226&lon=-84.4748&zoom=15&anchor=addrc&goggles=1")}">FootPrint GIS ↗</a>
          <button type="button" class="gps-btn" data-gps-run="gps-zenodo">stamp run</button>
        </div>
        <p class="gps-meta">GPS = gene perturbation signature · GIS = FootPrint · GEO below = Gene Expression Omnibus</p>
        <div class="gps-grid">
          ${comps
            .map(
              (c) => `<article class="gps-comp" data-comp="${esc(c.id)}">
            <h3>${esc(c.name)}</h3>
            <p>${esc(c.say)}</p>
            <p class="gps-meta"><code>${esc(c.artifact || "")}</code> · lab <code>${esc(c.lab)}</code></p>
            <div class="gps-cta">
              <a class="gps-btn" data-gps="${esc(c.id)}" href="${esc(c.portal || z.url)}" rel="noopener">open</a>
              <button type="button" class="gps-btn" data-gps-run="${esc(c.lab)}">run ${esc(c.name)}</button>
            </div>
          </article>`
            )
            .join("")}
        </div>
        <div class="gps-demos">
          ${demos
            .map((d) => `<div class="gps-demo"><b>${esc(d.name)}</b><span>${esc(d.claim)}</span></div>`)
            .join("")}
        </div>
        <p class="gps-foot">${esc(LAW)} · GEO ${(z.geo || []).join(" · ")} · tideGlass rebuild mouth</p>
      </section>`;
    el.querySelectorAll("[data-gps-run]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const lab = btn.getAttribute("data-gps-run") || "gps-zenodo";
        btn.disabled = true;
        btn.textContent = "running…";
        const go = () => {
          const g = window.GpsCore.selfCheck();
          void postRun(lab, "gps-fixture", {
            ks_top: g.ks_top,
            ks_bottom: g.ks_bottom,
            snr_consistent: g.snr_consistent,
            snr_variable: g.snr_variable,
            r2: g.r2,
            log2fc: g.log2fc,
            checks: g.passed + "/" + g.total,
            ok: g.ok,
            component: lab,
            doi: DOI
          });
          btn.textContent = (g.ok ? "passed " : "failed ") + g.passed + "/" + g.total;
        };
        if (window.GpsCore) { go(); return; }
        const s = document.createElement("script");
        s.src = "/static/gps-core.js";
        s.onload = go;
        s.onerror = () => { btn.textContent = "core missing"; };
        document.head.appendChild(s);
      });
    });

  }

  async function load() {
    try {
      const r = await fetch(STAMP, { cache: "no-store" });
      if (r.ok) stamp = await r.json();
    } catch (_) {}
    if (!stamp) {
      stamp = {
        zenodo: { record: 17653393, doi: DOI, url: "https://zenodo.org/records/17653393", title: "GPS · Zenodo software" },
        components: [
          { id: "rcl", name: "RCL", say: "robust collaborative learning", lab: "gps-rcl" },
          { id: "gps4drug", name: "GPS4Drug", say: "structure → expression → screen", lab: "gps4drug", portal: "http://apps.octad.org/GPS/" },
          { id: "molsearch", name: "MolSearch", say: "MCTS multi-objective optimize", lab: "gps-molsearch" }
        ],
        disease_demos: [],
        mesh: {}
      };
    }
  }

  async function boot() {
    if (document.documentElement.dataset.gpsPreprintBound === "1") return;
    document.documentElement.dataset.gpsPreprintBound = "1";
    await load();
    const el = host();
    paint(el);
  }

  const css = document.createElement("style");
  css.textContent = `
#gps-preprint-lab{margin:0 0 18px}
.gps-card{background:#111417;border:1px solid #2a3340;border-radius:14px;padding:16px 18px;color:#e0dcd6}
.gps-kicker{margin:0 0 6px;font-size:11px;letter-spacing:.14em;text-transform:uppercase;color:#5aad72}
.gps-card h2{margin:0 0 6px;color:#f5f0e8;font-size:1.35rem}
.gps-lead{margin:0 0 10px;color:#9a958d;max-width:52em;font-size:.95rem}
.gps-meta{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin:0 0 12px}
.gps-pill{border:1px solid #334155;border-radius:999px;padding:2px 8px;font-size:11px;color:#c4b5a5}
.gps-cta{display:flex;flex-wrap:wrap;gap:8px;margin:0 0 14px}
.gps-btn{appearance:none;border:1px solid #334155;background:#0a0c0f;color:#7ea6dc;border-radius:8px;padding:8px 12px;text-decoration:none;font:600 13px/1.2 system-ui,sans-serif;cursor:pointer}
.gps-btn.hot{background:#5aad72;border-color:#5aad72;color:#041008}
.gps-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:10px;margin:0 0 12px}
.gps-comp{background:#0a0c0f;border:1px solid #232830;border-radius:10px;padding:12px}
.gps-comp h3{margin:0 0 6px;color:#f5f0e8;font-size:1rem}
.gps-comp p{margin:0 0 8px;color:#9a958d;font-size:.85rem}
.gps-demos{display:grid;gap:8px;margin:0 0 10px}
.gps-demo{display:grid;gap:2px;padding:8px 10px;border-radius:8px;border:1px solid #232830;background:#0a0c0f}
.gps-demo b{color:#d4a574}
.gps-demo span{color:#9a958d;font-size:.85rem}
.gps-foot{margin:0;color:#6b7280;font-size:12px}`;
  document.head.appendChild(css);

  const api = { v: 1, rna: true, boot, load, law: LAW, doi: DOI, legacyGlobal: "GaiaGpsPreprint" };
  register("gps-preprint-lab", api);
  window.GaiaGpsPreprint = api;
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", () => void boot());
  else void boot();
})();
