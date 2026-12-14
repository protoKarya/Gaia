/**
 * tideglass-kingdom — MEITOU RNA absorb · petal
 * Protein: emitted/tideglass-kingdom.js · run-it-back execute 027 · 2026-12-11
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

  const LAW = "One Health · human·dog·cat first · then the animal kingdom · every pick is a run";
  const STAMP = "/data/gut/tideglass-kingdom.json";
  const NOISE_KIND = /^(page-open|surface-open|science-footprint-open|gis-surface-open|ui-click|interaction)$/i;
  const state = { cat: null, tier: "core", species: "human", skin: "epidermis", cell: null, runs: [], syncing: false };

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, (c) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c])
    );
  }

  function host() {
    let el = document.getElementById("tideglass-kingdom");
    if (!el) {
      el = document.createElement("div");
      el.id = "tideglass-kingdom";
      el.setAttribute("data-petal", "tideglass-kingdom");
      const shell = document.querySelector(".exp-shell") || document.querySelector("main") || document.body;
      const gps = document.getElementById("gps-preprint-lab");
      if (gps && gps.parentNode) gps.parentNode.insertBefore(el, gps.nextSibling);
      else shell.insertBefore(el, shell.firstChild);
    }
    return el;
  }

  function speciesOf(id) {
    return ((state.cat && state.cat.species) || []).find((s) => s.id === id) || null;
  }

  function skinMeta(id) {
    return ((state.cat && state.cat.skin_types) || []).find((s) => s.id === id) || { id, label: id, say: "" };
  }

  async function postRun(kind, extra) {
    const sp = speciesOf(state.species);
    const cell = (sp && sp.cells || []).find((c) => c.id === state.cell) || null;
    const skin = skinMeta(state.skin);
    const lab = "tideglass-" + state.species;
    const body = {
      lab,
      kind: kind || "kingdom-pick",
      source: "tideglass-kingdom",
      interaction: "human",
      params_json: JSON.stringify({
        species: state.species,
        latin: sp && sp.latin,
        tier: state.tier,
        skin: state.skin,
        cell: state.cell,
        role: cell && cell.role
      }),
      result_json: JSON.stringify(
        Object.assign(
          {
            score: 1,
            species: state.species,
            skin: skin.label,
            cell: state.cell || "",
            compartment: cell && cell.role
          },
          extra || {}
        )
      )
    };
    try {
      const r = await fetch("/api/experiments/runs", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body)
      });
      const j = await r.json();
      state.runs.unshift({
        id: j.id || "local",
        lab,
        kind: body.kind,
        species: state.species,
        skin: state.skin,
        cell: state.cell
      });
      paintRuns();
      return j;
    } catch (_) {
      return null;
    }
  }

  function signalRuns() {
    return (state.runs || []).filter((r) => {
      const kind = String(r.kind || "");
      const lab = String(r.lab || "");
      if (!lab || lab === "unknown") return false;
      if (NOISE_KIND.test(kind)) return false;
      return true;
    });
  }

  function emitFocus() {
    if (state.syncing) return;
    try {
      window.dispatchEvent(
        new CustomEvent("gaia:tideglass-focus", {
          detail: {
            species: state.species,
            skin: state.skin,
            cell: state.cell,
            tier: state.tier,
            source: "kingdom"
          }
        })
      );
    } catch (_) {}
  }

  function syncGis() {
    const G = window.GaiaTideglassGis;
    if (!G || !G.state) return;
    try {
      G.state.species = state.species;
      G.state.skin = state.skin;
      G.state.cell = state.cell;
      G.state.tier = state.tier;
      if (typeof G.paint === "function" && !state.syncing) {
        state.syncing = true;
        G.paint();
        state.syncing = false;
      }
    } catch (_) {
      state.syncing = false;
    }
    emitFocus();
  }

  function applyFocus(d) {
    if (!d || d.source === "kingdom") return;
    state.syncing = true;
    if (d.tier) state.tier = d.tier;
    if (d.species) state.species = d.species;
    if (d.skin) state.skin = d.skin;
    if (d.cell != null) state.cell = d.cell;
    state.syncing = false;
    paint();
  }

  function paintRuns() {
    const tb = document.getElementById("tg-runs");
    if (!tb) return;
    const rows = signalRuns().slice(0, 24);
    tb.innerHTML = rows
      .map(
        (r) =>
          `<tr><td>${esc(r.id)}</td><td>${esc(r.kind)}</td><td>${esc(r.species)}</td><td>${esc(r.skin)}</td><td>${esc(r.cell || "—")}</td><td>${esc(r.lab)}</td></tr>`
      )
      .join("");
  }

  function paint() {
    const el = host();
    const cat = state.cat || { species: [], skin_types: [], tiers: { core: [], near: [], wide: [] }, gonzales: {} };
    const list = (cat.species || []).filter((s) => {
      if (state.tier === "all") return true;
      if (state.tier === "core") return s.tier === "core";
      if (state.tier === "near") return s.tier === "core" || s.tier === "near";
      return true;
    });
    const sp = speciesOf(state.species) || list[0];
    if (sp && sp.id !== state.species) state.species = sp.id;
    if (sp && !(sp.skins || []).includes(state.skin)) state.skin = (sp.skins || ["epidermis"])[0];
    if (sp && state.cell && !(sp.cells || []).some((c) => c.id === state.cell)) state.cell = null;
    if (sp && !state.cell && sp.cells && sp.cells[0]) state.cell = sp.cells[0].id;

    const skins = (sp && sp.skins) || [];
    const cells = (sp && sp.cells) || [];

    el.innerHTML = `
      <section class="tg-card" data-law="${esc(LAW)}">
        <p class="tg-kicker">TIDEGLASS · ONE HEALTH · KINGDOM</p>
        <h2>Cell &amp; skin experiment surface</h2>
        <p class="tg-lead">${esc(LAW)}. Gonzales compartments: <b>immune · skin · neural</b>. Start with human, dog, cat — then branch.</p>
        <div class="tg-tiers" role="tablist">
          ${["core", "near", "wide", "all"]
            .map(
              (t) =>
                `<button type="button" class="tg-chip${state.tier === t ? " on" : ""}" data-tier="${t}">${t === "core" ? "human·dog·cat" : t}</button>`
            )
            .join("")}
        </div>
        <div class="tg-species" role="list">
          ${list
            .map(
              (s) =>
                `<button type="button" class="tg-sp${state.species === s.id ? " on" : ""}" data-species="${esc(s.id)}" title="${esc(s.latin)}"><span>${esc(s.glyph || "")}</span><b>${esc(s.id)}</b><em>${esc(s.latin)}</em></button>`
            )
            .join("")}
        </div>
        <div class="tg-panels">
          <div>
            <h3>Skin types · ${esc(sp && sp.id)}</h3>
            <div class="tg-skins">
              ${skins
                .map((sid) => {
                  const m = skinMeta(sid);
                  return `<button type="button" class="tg-chip${state.skin === sid ? " on" : ""}" data-skin="${esc(sid)}" title="${esc(m.say)}">${esc(m.label)}</button>`;
                })
                .join("")}
            </div>
          </div>
          <div>
            <h3>Cell types</h3>
            <div class="tg-cells">
              ${cells
                .map(
                  (c) =>
                    `<button type="button" class="tg-cell${state.cell === c.id ? " on" : ""}" data-cell="${esc(c.id)}" title="${esc(c.say)}"><b>${esc(c.id)}</b><span>${esc(c.role)}</span><em>${esc(c.say)}</em></button>`
                )
                .join("")}
            </div>
          </div>
        </div>
        <div class="tg-cta">
          <button type="button" class="tg-btn hot" data-act="assay">run assay</button>
          <button type="button" class="tg-btn" data-act="screen">screen signature</button>
          <button type="button" class="tg-btn" data-act="cross">cross-species bridge</button>
          <a class="tg-btn" href="/gps">GPS preprint</a>
          <a class="tg-btn" href="#tideglass-gis">science footprint</a>
          <a class="tg-btn" href="https://nestgate.io/play">Numinous PLAY</a>
          <a class="tg-btn" href="https://nestgate.io/play?room=menagerie">menagerie</a>
          <a class="tg-btn" href="https://primals.eco/gonzales">Gonzales</a>
          <a class="tg-btn" href="/experiments">all labs</a>
        </div>
        <p class="tg-status" id="tg-status">selected · ${esc(state.species)} · ${esc(state.skin)} · ${esc(state.cell || "—")}</p>
        <div class="exp-table-wrap"><table class="exp-table"><thead><tr>
          <th>run</th><th>kind</th><th>species</th><th>skin</th><th>cell</th><th>lab</th>
        </tr></thead><tbody id="tg-runs"></tbody></table></div>
      </section>`;

    el.querySelectorAll("[data-tier]").forEach((b) =>
      b.addEventListener("click", () => {
        state.tier = b.getAttribute("data-tier") || "core";
        syncGis();
        paint();
      })
    );
    el.querySelectorAll("[data-species]").forEach((b) =>
      b.addEventListener("click", () => {
        state.species = b.getAttribute("data-species") || "human";
        state.cell = null;
        syncGis();
        void postRun("species-focus", { score: 0.6 });
        paint();
      })
    );
    el.querySelectorAll("[data-skin]").forEach((b) =>
      b.addEventListener("click", () => {
        state.skin = b.getAttribute("data-skin") || "epidermis";
        syncGis();
        void postRun("skin-pick", { score: 0.7 });
        paint();
      })
    );
    el.querySelectorAll("[data-cell]").forEach((b) =>
      b.addEventListener("click", () => {
        state.cell = b.getAttribute("data-cell");
        syncGis();
        void postRun("cell-pick", { score: 0.8 });
        paint();
      })
    );
    el.querySelectorAll("[data-act]").forEach((b) =>
      b.addEventListener("click", async () => {
        const act = b.getAttribute("data-act");
        const st = document.getElementById("tg-status");
        if (st) st.textContent = "posting " + act + "…";
        await postRun(act, { score: 1, action: act });
        if (st) st.textContent = "stamped · " + state.species + " · " + state.skin + " · " + (state.cell || "—") + " · " + act;
      })
    );
    paintRuns();
  }

  async function loadRuns() {
    try {
      const j = await fetch("/api/experiments/runs?limit=40&lab=tideglass-human", { cache: "no-store" }).then((r) => r.json());
      const more = await Promise.all(
        ["tideglass-dog", "tideglass-cat", "tideglass"].map((lab) =>
          fetch("/api/experiments/runs?limit=20&lab=" + lab, { cache: "no-store" })
            .then((r) => r.json())
            .catch(() => ({ runs: [] }))
        )
      );
      const all = []
        .concat((j && j.runs) || [])
        .concat(...more.map((m) => (m && m.runs) || []));
      state.runs = all.map((r) => ({
        id: r.id,
        lab: r.lab,
        kind: r.kind,
        species: (r.params && r.params.species) || (r.result && r.result.species) || (r.lab || "").replace(/^tideglass-/, ""),
        skin: (r.params && r.params.skin) || (r.result && r.result.skin) || "—",
        cell: (r.params && r.params.cell) || (r.result && r.result.cell) || ""
      }));
    } catch (_) {}
  }

  async function load() {
    try {
      const r = await fetch(STAMP, { cache: "no-store" });
      if (r.ok) state.cat = await r.json();
    } catch (_) {}
    if (!state.cat) state.cat = { species: [], skin_types: [], tiers: {} };
  }

  async function boot() {
    if (document.documentElement.dataset.tgKingdomBound === "1") return;
    document.documentElement.dataset.tgKingdomBound = "1";
    window.addEventListener("gaia:tideglass-focus", (ev) => applyFocus(ev && ev.detail));
    await load();
    await loadRuns();
    paint();
  }

  const css = document.createElement("style");
  css.id = "tideglass-kingdom-css";
  css.textContent = `
#tideglass-kingdom{margin:0 0 18px}
.tg-card{background:#111417;border:1px solid #2a3340;border-radius:14px;padding:16px 18px;color:#e0dcd6}
.tg-kicker{margin:0 0 6px;font-size:11px;letter-spacing:.14em;text-transform:uppercase;color:#5aad72}
.tg-card h2{margin:0 0 6px;color:#f5f0e8;font-size:1.35rem}
.tg-lead{margin:0 0 12px;color:#9a958d;max-width:54em}
.tg-tiers,.tg-skins,.tg-cta{display:flex;flex-wrap:wrap;gap:8px;margin:0 0 12px}
.tg-chip,.tg-btn{appearance:none;border:1px solid #334155;background:#0a0c0f;color:#7ea6dc;border-radius:8px;padding:8px 12px;font:600 13px/1.2 system-ui,sans-serif;cursor:pointer;text-decoration:none}
.tg-chip.on,.tg-sp.on,.tg-cell.on{border-color:#5aad72;box-shadow:0 0 0 1px #5aad72 inset;color:#86efac}
.tg-btn.hot{background:#5aad72;border-color:#5aad72;color:#041008}
.tg-species{display:grid;grid-template-columns:repeat(auto-fill,minmax(140px,1fr));gap:8px;margin:0 0 14px}
.tg-sp{text-align:left;background:#0a0c0f;border:1px solid #232830;border-radius:10px;padding:10px;color:#e0dcd6;cursor:pointer}
.tg-sp span{display:block;font-size:1.25rem}
.tg-sp b{display:block;color:#f5f0e8}
.tg-sp em{display:block;font-style:normal;font-size:11px;color:#9a958d}
.tg-panels{display:grid;grid-template-columns:1fr 1.4fr;gap:14px;margin:0 0 12px}
@media(max-width:820px){.tg-panels{grid-template-columns:1fr}}
.tg-panels h3{margin:0 0 8px;color:#d4a574;font-size:.95rem}
.tg-cells{display:grid;grid-template-columns:repeat(auto-fill,minmax(160px,1fr));gap:8px}
.tg-cell{text-align:left;background:#0a0c0f;border:1px solid #232830;border-radius:10px;padding:10px;color:#e0dcd6;cursor:pointer}
.tg-cell b{display:block;color:#f5f0e8}
.tg-cell span{display:block;font-size:11px;color:#5aad72;text-transform:uppercase;letter-spacing:.06em}
.tg-cell em{display:block;font-style:normal;font-size:12px;color:#9a958d;margin-top:4px}
.tg-status{margin:0 0 10px;color:#9a958d;font-size:.85rem}`;
  if (!document.getElementById("tideglass-kingdom-css")) document.head.appendChild(css);

  const api = { v: 2, rna: true, boot, paint, state, law: LAW, legacyGlobal: "GaiaTideglassKingdom" };
  register("tideglass-kingdom", api);
  window.GaiaTideglassKingdom = api;
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", () => void boot());
  else void boot();
})();


try { register("tideglass-kingdom", { rna: true, v: 1, kind: "petal" }); } catch (e) { /* */ }