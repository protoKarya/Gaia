/* MEITOU protein · emitted from RNA petals/null-center-walk.ts · do not hand-edit */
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

  // src/petals/null-center-walk.ts
  (() => {
    function register2(id, api2) {
      const w = window;
      if (!w.GaiaAmalgam || !w.GaiaAmalgam.register) return { ok: false };
      api2.rna = true;
      api2.emit = true;
      return w.GaiaAmalgam.register(id, api2);
    }
    const LAW = "I AM MY OWN NULL CENTER \xB7 kevin.primals.eco \xB7 sporePrint + coGen papers orbit ME";
    const API = "/api/self-walk";
    const DOORS = [
      { id: "kevin", label: "kevin \xB7 ME", href: "https://kevin.primals.eco/", kind: "null", say: "NULL CENTER" },
      { id: "hire", label: "hire", href: "https://kevin.primals.eco/hire", kind: "null", say: "CV \xB7 come to me" },
      { id: "spore", label: "sporePrint", href: "https://sporeprint.primals.eco/", kind: "science", say: "birth \xB7 written" },
      { id: "science", label: "science", href: "https://sporeprint.primals.eco/science/", kind: "science", say: "science crown door" },
      { id: "upper", label: "CROWN", href: "https://protokarya.github.io/sporePrint/", kind: "crown", say: "github.io sporePrint" },
      { id: "cogen", label: "coGen", href: "https://cogen.primals.eco/", kind: "paper", say: "lossy creative mouth" },
      { id: "null-bang", label: "NULL IS BANG", href: "https://cogen.primals.eco/NULL_IS_BANG/", kind: "paper", say: "own null paper" },
      { id: "lossy", label: "LOSSY IS CREATIVE", href: "https://cogen.primals.eco/LOSSY_IS_CREATIVE/", kind: "paper", say: "coGen #12" },
      { id: "epitope", label: "epitope sort", href: "https://protokarya.github.io/sporePrint/cogen/epitope-sort-compression/", kind: "paper", say: "coGen #14" },
      { id: "hypothesis", label: "hypothesis", href: "https://hypothesis.primals.eco/", kind: "science", say: "H\u2081" },
      { id: "thesis", label: "thesis", href: "https://thesis.primals.eco/", kind: "science", say: "written thesis" },
      { id: "gps", label: "GPS \xB7 tideGlass", href: "https://hud.primals.eco/gps", kind: "lab", say: "kingdom + gene-sign" },
      { id: "webb", label: "self walk", href: "https://hud.primals.eco/webb", kind: "walker", say: "esotericWebb" },
      { id: "play", label: "Numinous", href: "https://nestgate.io/play", kind: "play", say: "rooms THROUGH" }
    ];
    const state = { graph: null };
    function esc(s) {
      return String(s == null ? "" : s).replace(
        /[&<>"']/g,
        (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]
      );
    }
    function host() {
      let el = document.getElementById("null-center-walk");
      if (!el) {
        el = document.createElement("div");
        el.id = "null-center-walk";
        el.setAttribute("data-petal", "null-center-walk");
        const gis = document.getElementById("tideglass-gis");
        const redox = document.getElementById("tideglass-redox");
        const shell = document.querySelector(".exp-shell") || document.querySelector("main.sn-wrap") || document.querySelector("main") || document.body;
        if (gis && gis.parentNode) gis.parentNode.insertBefore(el, gis.nextSibling);
        else if (redox && redox.parentNode) redox.parentNode.insertBefore(el, redox.nextSibling);
        else shell.appendChild(el);
      }
      return el;
    }
    async function stamp(door) {
      try {
        await fetch("/api/experiments/runs", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            lab: "null-center-walk",
            kind: "null-door",
            source: "null-center-walk",
            interaction: "human",
            params_json: JSON.stringify({ door: door.id, href: door.href, law: "I_AM_MY_OWN_NULL_CENTER" }),
            result_json: JSON.stringify({ score: 1, null_center: "kevin", door: door.id })
          })
        });
      } catch (_) {
      }
    }
    function paint() {
      const el = host();
      const g = state.graph || {};
      const free = g.freedom && g.freedom.ok ? `diameter ${g.freedom.diameter} \u22643\xB0` : "walk live";
      const nullLaw = g.null_center && g.null_center.law || LAW;
      const papers = DOORS.filter((d) => d.kind === "paper" || d.kind === "science" || d.kind === "crown");
      const self = DOORS.filter((d) => d.kind === "null" || d.kind === "walker" || d.kind === "lab" || d.kind === "play");
      const block = (title, rows) => `<div class="ncw-row"><h3>${esc(title)}</h3><div class="ncw-doors">${rows.map(
        (d) => `<a class="ncw-door${d.kind === "null" ? " hot" : ""}" data-door="${esc(d.id)}" href="${esc(d.href)}" title="${esc(d.say)}"><b>${esc(d.label)}</b><em>${esc(d.say)}</em></a>`
      ).join("")}</div></div>`;
      el.innerHTML = `

      <section class="ncw-card" data-law="${esc(nullLaw)}">

        <p class="ncw-kicker">\u2205 NULL CENTER \xB7 SELF WALK</p>

        <h2>I AM MY OWN NULL CENTER</h2>

        <p class="ncw-lead">${esc(nullLaw)}. sporePrint + coGen papers + tideGlass labs connect through <a href="https://kevin.primals.eco/">kevin.primals.eco</a> \u2014 not the other way around. ${esc(free)} \xB7 <a href="/api/self-walk">graph JSON</a> \xB7 <a href="https://hud.primals.eco/webb">webb face</a>.</p>

        ${block("ME \xB7 labs \xB7 walk", self)}

        ${block("sporePrint \xB7 coGen papers", papers)}

      </section>`;
      el.querySelectorAll("[data-door]").forEach((a) => {
        a.addEventListener("click", () => {
          const id = a.getAttribute("data-door");
          const d = DOORS.find((x) => x.id === id) || { id, href: a.href };
          void stamp(d);
        });
      });
    }
    async function load() {
      try {
        const r = await fetch(API, { cache: "no-store" });
        if (r.ok) state.graph = await r.json();
      } catch (_) {
      }
    }
    async function boot() {
      if (document.documentElement.dataset.ncwBound === "1") return;
      document.documentElement.dataset.ncwBound = "1";
      await load();
      paint();
    }
    const css = document.createElement("style");
    css.id = "null-center-walk-css";
    css.textContent = `

#null-center-walk{margin:0 0 18px}

.ncw-card{background:#14100a;border:1px solid #5c4a1e;border-radius:14px;padding:16px 18px;color:#e0dcd6}

.ncw-kicker{margin:0 0 6px;font-size:11px;letter-spacing:.14em;text-transform:uppercase;color:#fde047}

.ncw-card h2{margin:0 0 6px;color:#fef9c3;font-size:1.35rem}

.ncw-lead{margin:0 0 12px;color:#b5a88a;max-width:58em}

.ncw-lead a{color:#fde047}

.ncw-row{margin:0 0 12px}

.ncw-row h3{margin:0 0 8px;color:#d4a574;font-size:.9rem}

.ncw-doors{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:8px}

.ncw-door{display:block;text-decoration:none;background:#0c0a06;border:1px solid #3d3420;border-radius:10px;padding:10px 12px;color:#e0dcd6}

.ncw-door:hover,.ncw-door.hot{border-color:#fde047;color:#fef9c3}

.ncw-door b{display:block;color:#f5f0e8;font-size:.95rem}

.ncw-door em{display:block;font-style:normal;font-size:11px;color:#9a958d;margin-top:4px}`;
    if (!document.getElementById("null-center-walk-css")) document.head.appendChild(css);
    const api = { v: 1, rna: true, boot, paint, law: LAW, legacyGlobal: "GaiaNullCenterWalk" };
    register2("null-center-walk", api);
    window.GaiaNullCenterWalk = api;
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", () => void boot());
    else void boot();
  })();
  try {
    register("null-center-walk", { rna: true, v: 1, kind: "petal" });
  } catch (e) {
  }
})();
