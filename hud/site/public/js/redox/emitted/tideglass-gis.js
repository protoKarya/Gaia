/* MEITOU protein · tideglass-gis · SCIENCE footprint · GIS of skin·cells·species · 2026-12-09 */
"use strict";
(() => {
  function register(id, api) {
    const w = window;
    if (!w.GaiaAmalgam || !w.GaiaAmalgam.register) return { ok: false };
    api.rna = true;
    api.emit = true;
    return w.GaiaAmalgam.register(id, api);
  }

  const LAW = "science footprint · GIS of skin · cells · species — explore + listen the tissue map (not Earth FootPrint)";
  const STAMP = "/data/gut/tideglass-kingdom.json";
  const ROLE_HZ = { keratinocyte: 220, immune: 330, neural: 440, hepatocyte: 165, fibroblast: 196, endothelial: 247, line: 294 };
  const SKIN_DEPTH = {
    mucosa: 0,
    epidermis: 1,
    dermis: 2,
    intact: 3,
    "barrier-disrupted": 4,
    atopic: 5,
    "ipsc-skin": 6
  };

  const state = {
    cat: null,
    runs: [],
    tier: "core",
    species: "human",
    skin: "epidermis",
    cell: null,
    listening: false,
    audio: null
  };

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, (c) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c])
    );
  }

  function host() {
    let el = document.getElementById("tideglass-gis");
    if (!el) {
      el = document.createElement("div");
      el.id = "tideglass-gis";
      el.setAttribute("data-petal", "tideglass-gis");
      const redox = document.getElementById("tideglass-redox");
      const kingdom = document.getElementById("tideglass-kingdom");
      const shell = document.querySelector(".exp-shell") || document.querySelector("main") || document.body;
      if (kingdom && kingdom.parentNode) kingdom.parentNode.insertBefore(el, kingdom.nextSibling);
      else if (redox && redox.parentNode) redox.parentNode.insertBefore(el, redox);
      else shell.insertBefore(el, shell.firstChild);
    }
    return el;
  }

  function speciesList() {
    const all = (state.cat && state.cat.species) || [];
    return all.filter((s) => {
      if (state.tier === "all") return true;
      if (state.tier === "core") return s.tier === "core";
      if (state.tier === "near") return s.tier === "core" || s.tier === "near";
      return true;
    });
  }

  function spOf(id) {
    return ((state.cat && state.cat.species) || []).find((s) => s.id === id) || null;
  }

  function skinMeta(id) {
    return ((state.cat && state.cat.skin_types) || []).find((s) => s.id === id) || { id, label: id, say: "" };
  }

  function realRuns() {
    const junk = /^(tideglass|unknown|redox|gis|primals|null|—)?$/i;
    return (state.runs || []).filter((r) => {
      const sp = String(r.species || "");
      return sp && !junk.test(sp) && !/^tideglass/.test(sp);
    });
  }

  function countBy(rows, key) {
    const m = {};
    rows.forEach((r) => {
      const k = String((r && r[key]) || "").trim();
      if (!k || k === "—") return;
      m[k] = (m[k] || 0) + 1;
    });
    return Object.keys(m)
      .map((k) => ({ k, n: m[k] }))
      .sort((a, b) => b.n - a.n);
  }

  function barSvg(title, rows, color) {
    const top = rows.slice(0, 8);
    if (!top.length) return `<div class="tgg-chart"><h3>${esc(title)}</h3><p class="muted">no runs yet</p></div>`;
    const max = Math.max(1, ...top.map((r) => r.n));
    const H = 28 + top.length * 22;
    const bars = top
      .map((r, i) => {
        const y = 24 + i * 22;
        const w = Math.max(4, Math.round((r.n / max) * 220));
        return `<text x="4" y="${y + 12}" fill="#9a958d" font-size="11">${esc(r.k).slice(0, 12)}</text>
          <rect x="100" y="${y}" width="${w}" height="13" rx="3" fill="${color}" opacity="0.9"></rect>
          <text x="${110 + w}" y="${y + 11}" fill="#e0dcd6" font-size="11">${r.n}</text>`;
      })
      .join("");
    return `<div class="tgg-chart"><h3>${esc(title)}</h3><svg viewBox="0 0 380 ${H}" width="100%" height="${H}">${bars}</svg></div>`;
  }

  function stopListen() {
    if (state.audio) {
      try {
        state.audio.osc.stop();
        state.audio.ctx.close();
      } catch (_) {}
      state.audio = null;
    }
    state.listening = false;
    if (window.speechSynthesis) window.speechSynthesis.cancel();
  }

  function listenNow() {
    stopListen();
    const sp = spOf(state.species);
    const cell = ((sp && sp.cells) || []).find((c) => c.id === state.cell);
    const skin = skinMeta(state.skin);
    const role = (cell && cell.role) || "line";
    const hz = ROLE_HZ[role] || 262;
    const depth = SKIN_DEPTH[state.skin] != null ? SKIN_DEPTH[state.skin] : 2;
    const freq = hz * (1 + depth * 0.04);

    try {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (Ctx) {
        const ctx = new Ctx();
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = role === "neural" ? "sine" : role === "immune" ? "triangle" : "sine";
        osc.frequency.value = freq;
        gain.gain.value = 0.0001;
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start();
        gain.gain.exponentialRampToValueAtTime(0.05, ctx.currentTime + 0.08);
        gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 1.4);
        osc.stop(ctx.currentTime + 1.5);
        state.audio = { ctx, osc };
        state.listening = true;
      }
    } catch (_) {}

    const say = [sp && sp.latin, skin.label, cell && cell.id, cell && cell.say].filter(Boolean).join(". ");
    if (window.speechSynthesis && say) {
      const u = new SpeechSynthesisUtterance(say);
      u.rate = 0.95;
      u.pitch = 1;
      window.speechSynthesis.speak(u);
    }
    void stamp("tissue-listen", { hz: freq, role, score: 1 });
  }

  function tissueMap() {
    const list = speciesList();
    const W = 560;
    const H = 340;
    const cx = W / 2;
    const cy = H / 2 + 10;
    const n = Math.max(1, list.length);
    const nodes = list
      .map((s, i) => {
        const ang = -Math.PI / 2 + (i / n) * Math.PI * 2;
        const ring = s.tier === "core" ? 78 : s.tier === "near" ? 118 : 158;
        const x = cx + Math.cos(ang) * ring;
        const y = cy + Math.sin(ang) * ring;
        const on = state.species === s.id;
        const runN = realRuns().filter((r) => r.species === s.id).length;
        const r = on ? 22 : 14 + Math.min(8, runN);
        return { s, x, y, r, on, runN, ang };
      });

    const links = nodes
      .map((a) => {
        const b = nodes.find((n) => n.s.id === state.species);
        if (!b || a.s.id === state.species) return "";
        if (a.s.branch !== b.s.branch && a.s.tier !== "core") return "";
        return `<line x1="${a.x}" y1="${a.y}" x2="${b.x}" y2="${b.y}" stroke="#1e3a2f" stroke-width="1" opacity="0.55"></line>`;
      })
      .join("");

    const dots = nodes
      .map(
        (n) => `<g class="tgg-sp${n.on ? " on" : ""}" data-species="${esc(n.s.id)}" transform="translate(${n.x.toFixed(1)},${n.y.toFixed(1)})" style="cursor:pointer">
        <circle r="${n.r}" fill="${n.on ? "#123524" : "#0a1210"}" stroke="${n.on ? "#86efac" : "#3d5a4a"}" stroke-width="${n.on ? 2.5 : 1.5}"></circle>
        <text y="4" text-anchor="middle" fill="#e0dcd6" font-size="${n.on ? 11 : 9}">${esc(n.s.glyph || n.s.id.slice(0, 3))}</text>
        <text y="${n.r + 12}" text-anchor="middle" fill="${n.on ? "#86efac" : "#9a958d"}" font-size="10">${esc(n.s.id)}</text>
      </g>`
      )
      .join("");

    // skin depth rings (tissue layers around selected species)
    const skins = ((spOf(state.species) || {}).skins) || Object.keys(SKIN_DEPTH);
    const skinRings = skins
      .map((sid, i) => {
        const rr = 36 + i * 10;
        const on = state.skin === sid;
        return `<circle cx="${cx}" cy="${cy}" r="${rr}" fill="none" stroke="${on ? "#7ea6dc" : "#1a2a28"}" stroke-width="${on ? 2 : 1}" stroke-dasharray="${on ? "0" : "3 4"}" opacity="0.7" data-skin="${esc(sid)}" style="cursor:pointer"></circle>`;
      })
      .join("");

    return `<svg class="tgg-tissue" viewBox="0 0 ${W} ${H}" width="100%" height="${H}" role="img" aria-label="science footprint tissue GIS">
      <rect width="${W}" height="${H}" fill="#071018" rx="12"></rect>
      <text x="14" y="20" fill="#7dd3a0" font-size="11" letter-spacing="0.12em">SCIENCE FOOTPRINT · TISSUE GIS</text>
      <text x="14" y="36" fill="#9a958d" font-size="11">species regions · skin depth rings · cell markers</text>
      <circle cx="${cx}" cy="${cy}" r="28" fill="#0c1a14" stroke="#5aad72" stroke-width="1.5"></circle>
      <text x="${cx}" y="${cy + 4}" text-anchor="middle" fill="#86efac" font-size="10">skin</text>
      ${skinRings}
      ${links}
      ${dots}
    </svg>`;
  }

  function cellPanel() {
    const sp = spOf(state.species);
    const cells = (sp && sp.cells) || [];
    const skins = (sp && sp.skins) || [];
    return `
      <div class="tgg-explore">
        <h3>Explore · ${esc(sp ? sp.latin : state.species)}</h3>
        <p class="tgg-say">Skin layers = GIS depth. Cell types = features. Click to focus · Listen to hear the tissue.</p>
        <div class="tgg-skins">
          ${skins
            .map((sid) => {
              const m = skinMeta(sid);
              return `<button type="button" class="tgg-chip${state.skin === sid ? " on" : ""}" data-skin="${esc(sid)}" title="${esc(m.say)}">${esc(m.label)}</button>`;
            })
            .join("")}
        </div>
        <div class="tgg-cells">
          ${cells
            .map(
              (c) =>
                `<button type="button" class="tgg-cell${state.cell === c.id ? " on" : ""}" data-cell="${esc(c.id)}" title="${esc(c.say)}"><b>${esc(c.id)}</b><span>${esc(c.role)}</span><em>${esc(c.say)}</em></button>`
            )
            .join("")}
        </div>
        <div class="tgg-cta">
          <button type="button" class="tgg-btn hot" data-act="listen">listen tissue</button>
          <button type="button" class="tgg-btn" data-act="assay">stamp assay</button>
          <button type="button" class="tgg-btn" data-act="stop">stop</button>
          <a class="tgg-btn" href="#tideglass-kingdom">kingdom desk</a>
        </div>
        <p class="tgg-status" id="tgg-status">focus · ${esc(state.species)} · ${esc(state.skin)} · ${esc(state.cell || "—")}</p>
      </div>`;
  }

  function syncKingdom() {
    const K = window.GaiaTideglassKingdom;
    if (!K || !K.paint) return;
    try {
      if (K.state) {
        K.state.species = state.species;
        K.state.skin = state.skin;
        K.state.cell = state.cell;
        K.state.tier = state.tier;
      }
    } catch (_) {}
  }

  function paint() {
    const el = host();
    const runs = realRuns();
    el.innerHTML = `
      <section class="tgg-card" data-law="${esc(LAW)}">
        <p class="tgg-kicker">SCIENCE FOOTPRINT · NOT EARTH GIS</p>
        <h2>GIS of skin · cells · species</h2>
        <p class="tgg-lead">${esc(LAW)}. Walk the kingdom tissue map — skin depth, cell features, species regions. Listen to hear what you land on.</p>
        <div class="tgg-tiers">
          ${["core", "near", "wide", "all"]
            .map((t) => `<button type="button" class="tgg-chip${state.tier === t ? " on" : ""}" data-tier="${t}">${t === "core" ? "human·dog·cat" : t}</button>`)
            .join("")}
        </div>
        <div class="tgg-grid">
          <div>${tissueMap()}</div>
          <div>${cellPanel()}</div>
        </div>
        <div class="tgg-charts" id="tgg-charts">
          ${barSvg("runs by species", countBy(runs, "species"), "#5aad72")}
          ${barSvg("runs by skin", countBy(runs, "skin"), "#7ea6dc")}
          ${barSvg("runs by cell", countBy(runs, "cell"), "#d4a574")}
        </div>
        <p class="tgg-cap">FootPrint Earth is a different organ · this is the science footprint of GPS gene-sign / One Health tissue.</p>
      </section>`;

    el.querySelectorAll("[data-tier]").forEach((b) =>
      b.addEventListener("click", () => {
        state.tier = b.getAttribute("data-tier") || "core";
        paint();
      })
    );
    el.querySelectorAll("[data-species]").forEach((b) =>
      b.addEventListener("click", () => {
        state.species = b.getAttribute("data-species") || "human";
        state.cell = null;
        const sp = spOf(state.species);
        if (sp && sp.cells && sp.cells[0]) state.cell = sp.cells[0].id;
        if (sp && sp.skins && sp.skins.length && sp.skins.indexOf(state.skin) < 0) state.skin = sp.skins[0];
        syncKingdom();
        void stamp("species-explore", { score: 0.7 });
        paint();
      })
    );
    el.querySelectorAll("[data-skin]").forEach((b) =>
      b.addEventListener("click", () => {
        state.skin = b.getAttribute("data-skin") || "epidermis";
        syncKingdom();
        void stamp("skin-explore", { score: 0.75 });
        paint();
      })
    );
    el.querySelectorAll("[data-cell]").forEach((b) =>
      b.addEventListener("click", () => {
        state.cell = b.getAttribute("data-cell");
        syncKingdom();
        void stamp("cell-explore", { score: 0.85 });
        paint();
      })
    );
    const listen = el.querySelector("[data-act=listen]");
    if (listen) listen.addEventListener("click", () => listenNow());
    const stop = el.querySelector("[data-act=stop]");
    if (stop) stop.addEventListener("click", () => stopListen());
    const assay = el.querySelector("[data-act=assay]");
    if (assay)
      assay.addEventListener("click", async () => {
        await stamp("tissue-assay", { score: 1, action: "assay" });
        const st = document.getElementById("tgg-status");
        if (st) st.textContent = "stamped · " + state.species + " · " + state.skin + " · " + (state.cell || "—");
        await loadRuns();
        paint();
      });
  }

  async function stamp(kind, extra) {
    const sp = spOf(state.species);
    const cell = ((sp && sp.cells) || []).find((c) => c.id === state.cell);
    try {
      await fetch("/api/experiments/runs", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          lab: "tideglass-" + state.species,
          kind: kind || "tissue-gis",
          source: "tideglass-science-footprint",
          interaction: "human",
          params_json: JSON.stringify({
            species: state.species,
            latin: sp && sp.latin,
            skin: state.skin,
            cell: state.cell,
            role: cell && cell.role,
            gis: "science-footprint"
          }),
          result_json: JSON.stringify(Object.assign({ score: 0.9, species: state.species, skin: state.skin, cell: state.cell }, extra || {}))
        })
      });
    } catch (_) {}
  }

  async function loadRuns() {
    try {
      const labs = ["tideglass-human", "tideglass-dog", "tideglass-cat", "tideglass-mouse", "tideglass-pig", "tideglass-zebrafish", "tideglass"];
      const packs = await Promise.all(
        labs.map((lab) =>
          fetch("/api/experiments/runs?limit=50&lab=" + lab, { cache: "no-store" })
            .then((r) => r.json())
            .catch(() => ({ runs: [] }))
        )
      );
      const all = [].concat(...packs.map((p) => (p && p.runs) || []));
      state.runs = all.map((r) => ({
        species: (r.params && r.params.species) || (r.result && r.result.species) || String(r.lab || "").replace(/^tideglass-/, "") || "",
        skin: (r.params && r.params.skin) || (r.result && r.result.skin) || "",
        cell: (r.params && r.params.cell) || (r.result && r.result.cell) || ""
      }));
    } catch (_) {
      state.runs = [];
    }
  }

  async function loadCat() {
    try {
      const r = await fetch(STAMP, { cache: "no-store" });
      if (r.ok) state.cat = await r.json();
    } catch (_) {}
    if (!state.cat) state.cat = { species: [], skin_types: [] };
    const sp = spOf(state.species);
    if (sp && !state.cell && sp.cells && sp.cells[0]) state.cell = sp.cells[0].id;
  }

  async function boot() {
    if (document.documentElement.dataset.tgGisBound === "1") return;
    document.documentElement.dataset.tgGisBound = "1";
    await loadCat();
    await loadRuns();
    paint();
    void stamp("science-footprint-open", { opened: true, score: 0.4 });
  }

  const css = document.createElement("style");
  css.id = "tideglass-gis-css";
  css.textContent = `
#tideglass-gis{margin:0 0 18px}
.tgg-card{background:#0b1218;border:1px solid #243040;border-radius:14px;padding:16px 18px;color:#e0dcd6}
.tgg-kicker{margin:0 0 6px;font-size:11px;letter-spacing:.14em;text-transform:uppercase;color:#7dd3a0}
.tgg-card h2{margin:0 0 6px;color:#f5f0e8;font-size:1.25rem}
.tgg-lead{margin:0 0 12px;color:#9a958d;max-width:58em}
.tgg-tiers,.tgg-skins,.tgg-cta{display:flex;flex-wrap:wrap;gap:8px;margin:0 0 12px}
.tgg-grid{display:grid;grid-template-columns:1.15fr 1fr;gap:14px;margin:0 0 12px}
@media(max-width:920px){.tgg-grid{grid-template-columns:1fr}}
.tgg-chip,.tgg-btn{appearance:none;border:1px solid #334155;background:#0a0c0f;color:#7ea6dc;border-radius:8px;padding:8px 12px;font:600 13px/1.2 system-ui,sans-serif;cursor:pointer;text-decoration:none}
.tgg-chip.on,.tgg-cell.on{border-color:#5aad72;color:#86efac;box-shadow:0 0 0 1px #5aad72 inset}
.tgg-btn.hot{background:#5aad72;border-color:#5aad72;color:#041008}
.tgg-explore h3{margin:0 0 6px;color:#d4a574}
.tgg-say{margin:0 0 10px;color:#9a958d;font-size:.9rem}
.tgg-cells{display:grid;grid-template-columns:repeat(auto-fill,minmax(140px,1fr));gap:8px;margin:0 0 12px}
.tgg-cell{text-align:left;background:#0a0c0f;border:1px solid #232830;border-radius:10px;padding:10px;color:#e0dcd6;cursor:pointer}
.tgg-cell b{display:block;color:#f5f0e8}.tgg-cell span{display:block;font-size:11px;color:#5aad72;text-transform:uppercase;letter-spacing:.05em}
.tgg-cell em{display:block;font-style:normal;font-size:12px;color:#9a958d;margin-top:4px}
.tgg-status{margin:0;color:#9a958d;font-size:.85rem}
.tgg-charts{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:10px}
.tgg-chart{background:#071018;border:1px solid #1a2430;border-radius:10px;padding:8px}
.tgg-chart h3{margin:0 0 4px;color:#d4a574;font-size:.85rem}
.tgg-cap{margin:10px 0 0;color:#9a958d;font-size:.82rem}
.tgg-tissue .tgg-sp.on text{font-weight:700}`;
  if (!document.getElementById("tideglass-gis-css")) document.head.appendChild(css);

  const api = { v: 2, rna: true, boot, paint, law: LAW, legacyGlobal: "GaiaTideglassGis" };
  register("tideglass-gis", api);
  window.GaiaTideglassGis = api;
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", () => void boot());
  else void boot();
})();
