/* MEITOU protein · emitted from RNA petals/tideglass-redox.ts · do not hand-edit */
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

  // src/petals/tideglass-redox.ts
  (() => {
    function register2(id, api2) {
      const w = window;
      if (!w.GaiaAmalgam || !w.GaiaAmalgam.register) return { ok: false };
      api2.rna = true;
      api2.emit = true;
      return w.GaiaAmalgam.register(id, api2);
    }
    const LAW = "redox \xB7 NULL CENTER kevin \xB7 LiTHIUM suite \xB7 tideGlass \u2194 Numinous \u2194 sporePrint thesis \u2194 coGen \u2194 science footprint (not Earth GIS)";
    const STAMP = "/data/gut/tideglass-kingdom.json";
    const FALLBACK = [
      { id: "kevin", label: "I AM MY OWN NULL CENTER", href: "https://kevin.primals.eco/", kind: "null", say: "kevin \xB7 ME \xB7 everything orbits here" },
      { id: "webb", label: "self walk", href: "https://hud.primals.eco/webb", kind: "walker", say: "esotericWebb \xB7 \u22643\xB0" },
      { id: "cogen-null", label: "NULL IS BANG", href: "https://cogen.primals.eco/NULL_IS_BANG/", kind: "paper", say: "own null paper" },
      { id: "cogen-lossy", label: "LOSSY IS CREATIVE", href: "https://cogen.primals.eco/LOSSY_IS_CREATIVE/", kind: "paper", say: "coGen #12" },
      { id: "cogen-epitope", label: "epitope sort", href: "https://protokarya.github.io/sporePrint/cogen/epitope-sort-compression/", kind: "paper", say: "coGen #14" },
      { id: "numinous", label: "Numinous PLAY", href: "https://nestgate.io/play", kind: "play", say: "rooms THROUGH nestgate BODY" },
      { id: "menagerie", label: "menagerie", href: "https://nestgate.io/play?room=menagerie", kind: "play-room", say: "animal form \xB7 kingdom rhyme" },
      { id: "cellular-automata", label: "cellular automata", href: "https://nestgate.io/play?room=cellular-automata", kind: "play-room", say: "cell lattice \xB7 tissue" },
      { id: "gray-scott", label: "Gray\u2013Scott", href: "https://nestgate.io/play?room=gray-scott", kind: "play-room", say: "reaction\u2013diffusion \xB7 skin" },
      { id: "murmuration", label: "murmuration", href: "https://nestgate.io/play?room=murmuration", kind: "play-room", say: "flock \xB7 organism swarm" },
      { id: "wireworld", label: "Wireworld", href: "https://nestgate.io/play?room=wireworld", kind: "play-room", say: "signal on tissue grid" },
      { id: "lithium", label: "LiTHIUM suite", href: "/lithium", kind: "suite", say: "full applied suite \xB7 packages \xB7 Springs" },
      { id: "lithium-thesis", label: "living thesis", href: "/lithium#thesis-01_introduction", kind: "suite", say: "sporePrint dissertation alive on HUD" },
      { id: "enzyme", label: "P\u2260NP enzyme", href: "/enzyme", kind: "suite", say: "generation\u2260verification \xB7 methodology" },
      { id: "gonzales", label: "Gonzales", href: "https://primals.eco/gonzales", kind: "lab", say: "immune \xB7 skin \xB7 neural" },
      { id: "gps", label: "GPS preprint", href: "/gps", kind: "preprint", say: "gene-sign \xB7 Zenodo 17653393" },
      { id: "barracuda", label: "barraCuda WGSL", href: "/barracuda", kind: "preprint", say: "Zenodo 23600720 \xB7 tensors\u2192shaders" },
      { id: "tideglass-gis", label: "science footprint", href: "/gps#tideglass-gis", kind: "gis", say: "tissue GIS \xB7 skin\xB7cells\xB7species" },
      { id: "experiments", label: "live labs", href: "/experiments", kind: "desk", say: "queryable ledger \xB7 LiTHIUM spine" },
      { id: "anderson", label: "Anderson", href: "https://primals.eco/anderson-lab#transition", kind: "lab", say: "localization" },
      { id: "ltee", label: "LTEE", href: "https://primals.eco/lenski", kind: "lab", say: "Lenski evolution" },
      { id: "hypothesis", label: "hypothesis", href: "https://hypothesis.primals.eco/", kind: "door", say: "sovereign scale claim" },
      { id: "cogen", label: "coGen", href: "https://cogen.primals.eco/", kind: "door", say: "lossy is creative" },
      { id: "sporeprint", label: "sporePrint", href: "/sporeprint/", kind: "science", say: "birth \xB7 living on HUD" },
      { id: "spore-science", label: "sporePrint science", href: "/sporeprint/science/", kind: "science", say: "science door \xB7 HUD" },
      { id: "spore-thesis-crown", label: "CROWN thesis snapshot", href: "https://protokarya.github.io/sporePrint/thesis/", kind: "science", say: "github.io UPPER \xB7 snapshot" },
      { id: "crown", label: "CROWN sporePrint", href: "https://protokarya.github.io/sporePrint/", kind: "science", say: "github.io UPPER" },
      { id: "earth-footprint", label: "Earth FootPrint (other organ)", href: "https://footprint.primals.eco/", kind: "gis-earth", say: "geo crust \xB7 not tissue GIS" },
      { id: "senses", label: "HUD senses", href: "/senses", kind: "skin", say: "Klein SKIN" },
      { id: "nestgate", label: "nestgate BODY", href: "https://nestgate.io/", kind: "body", say: "oral \xB7 THROUGH" },
      { id: "tideglass-mouth", label: "tideGlass mouth", href: "https://tideglass.primals.eco/", kind: "mouth", say: "WAN kingdom door" }
    ];
    const FILTERS = [
      { id: "all", label: "all" },
      { id: "null", label: "NULL \xB7 papers" },
      { id: "play", label: "PLAY" },
      { id: "suite", label: "LiTHIUM \xB7 thesis" },
      { id: "labs", label: "labs \xB7 science" },
      { id: "gis", label: "science GIS" },
      { id: "body", label: "BODY \xB7 mouth" },
      { id: "earth", label: "Earth (other)" }
    ];
    const state = { doors: FALLBACK, law: LAW, filter: "suite", focus: null, ops: null };
    function esc(s) {
      return String(s == null ? "" : s).replace(
        /[&<>"']/g,
        (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]
      );
    }
    function host() {
      let el = document.getElementById("tideglass-redox");
      if (!el) {
        el = document.createElement("div");
        el.id = "tideglass-redox";
        el.setAttribute("data-petal", "tideglass-redox");
        const kingdom = document.getElementById("tideglass-kingdom");
        const play = document.getElementById("numinous-play");
        const shell = document.querySelector(".exp-shell") || document.querySelector("main.sn-wrap") || document.querySelector("main") || document.body;
        if (kingdom && kingdom.parentNode) kingdom.parentNode.insertBefore(el, kingdom.nextSibling);
        else if (play && play.parentNode) play.parentNode.insertBefore(el, play);
        else shell.insertBefore(el, shell.firstChild);
      }
      return el;
    }
    function bucket(d) {
      const k = String(d.kind || "");
      if (k === "null" || k === "walker" || k === "paper") return "null";
      if (k.indexOf("play") === 0) return "play";
      if (k === "suite") return "suite";
      if (k === "gis") return "gis";
      if (k === "gis-earth") return "earth";
      if (k === "skin" || k === "body" || k === "mouth") return "body";
      if (["lab", "preprint", "desk", "door", "science"].indexOf(k) >= 0) return "labs";
      return "labs";
    }
    function visibleDoors() {
      const doors = state.doors || FALLBACK;
      if (state.filter === "all") return doors;
      return doors.filter((d) => bucket(d) === state.filter);
    }
    async function stampDoor(d) {
      try {
        await fetch("/api/experiments/runs", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            lab: "tideglass-redox",
            kind: "redox-door",
            source: "tideglass-redox",
            interaction: "human",
            params_json: JSON.stringify({
              door: d.id,
              kind: d.kind,
              href: d.href,
              species: state.focus && state.focus.species,
              skin: state.focus && state.focus.skin,
              cell: state.focus && state.focus.cell
            }),
            result_json: JSON.stringify({ score: 0.85, door: d.id, opened: true, bucket: bucket(d) })
          })
        });
      } catch (_) {
      }
    }
    function paint() {
      const el = host();
      const doors = visibleDoors();
      const nulls = doors.filter((d) => bucket(d) === "null");
      const play = doors.filter((d) => bucket(d) === "play");
      const suite = doors.filter((d) => bucket(d) === "suite");
      const labs = doors.filter((d) => bucket(d) === "labs");
      const gis = doors.filter((d) => bucket(d) === "gis");
      const earth = doors.filter((d) => bucket(d) === "earth");
      const body = doors.filter((d) => bucket(d) === "body");
      const focusLine = state.focus ? `focus \xB7 ${state.focus.species || "\u2014"} \xB7 ${state.focus.skin || "\u2014"} \xB7 ${state.focus.cell || "\u2014"}` : "focus \xB7 synced from kingdom / science footprint / LiTHIUM thesis when you pick";
      const o = state.ops || {};
      const blocked = (o.caps && o.caps.items || []).filter((x) => x.state === "blocked").map((x) => x.id).slice(0, 4);
      const opsLine = o.ok ? `ops \xB7 pin ${o.pin || "\u2014"} \xB7 sha ${String(o.sha || "").slice(0, 8)} \xB7 rss ${o.rss == null ? "\u2014" : o.rss + "kb"} \xB7 tombs ${o.tombs || 0} \xB7 blocked ${blocked.join(", ") || "none"} \xB7 Ctrl/\u2318+K \xB7 <a href="/api/manifest">manifest</a>` : `ops \xB7 loading \xB7 Ctrl/\u2318+K \xB7 <a href="/api/manifest">manifest</a>`;
      const block = (title, rows, note) => !rows.length ? "" : `<div class="tgx-row"><h3>${esc(title)}${note ? ` <span class="tgx-note">${esc(note)}</span>` : ""}</h3><div class="tgx-doors">${rows.map((d) => {
        const ext = /^https?:\/\//.test(d.href) && d.href.indexOf(location.host) < 0;
        return `<a class="tgx-door tgx-${esc(bucket(d))}" data-door="${esc(d.id)}" href="${esc(d.href)}" title="${esc(d.say || "")}"${ext ? ' rel="noopener"' : ""}><b>${esc(d.label)}</b><em>${esc(d.say || d.kind || "")}</em></a>`;
      }).join("")}</div></div>`;
      el.innerHTML = `

      <section class="tgx-card" id="redox" data-law="${esc(state.law)}">

        <p class="tgx-kicker">REDOX \xB7 Wave L \xB7 consume \xB7 no new doors</p>

        <h2>Numinous \xB7 LiTHIUM \xB7 labs \xB7 mesh doors</h2>

        <p class="tgx-lead">${esc(state.law)}. Default filter = LiTHIUM suite. Use chips for the rest \u2014 no door growth this wave.</p>

        <p class="tgx-ops" id="tgx-ops">${opsLine}</p>

        <div class="tgx-filters">

          ${FILTERS.map((f) => `<button type="button" class="tgx-chip${state.filter === f.id ? " on" : ""}" data-filter="${esc(f.id)}">${esc(f.label)}</button>`).join("")}

        </div>

        <p class="tgx-focus" id="tgx-focus">${esc(focusLine)}</p>

        ${block("NULL CENTER \xB7 papers", nulls)}

        ${block("Numinous PLAY", play, "tissue rhyme rooms")}

        ${block("LiTHIUM \xB7 living thesis", suite, "suite spine")}

        ${block("Science footprint", gis, "not Earth")}

        ${block("Living labs & science", labs)}

        ${block("BODY \xB7 SKIN \xB7 mouth", body)}

        ${block("Earth FootPrint", earth, "other organ \xB7 geo")}

      </section>`;
      el.querySelectorAll("[data-filter]").forEach(
        (b) => b.addEventListener("click", () => {
          state.filter = b.getAttribute("data-filter") || "all";
          paint();
        })
      );
      el.querySelectorAll("[data-door]").forEach((a) => {
        a.addEventListener("click", () => {
          const id = a.getAttribute("data-door");
          const d = (state.doors || FALLBACK).find((x) => x.id === id) || { id, href: a.getAttribute("href"), kind: "door" };
          void stampDoor(d);
        });
      });
    }
    function onFocus(ev) {
      const d = ev && ev.detail;
      if (!d || d.source === "redox") return;
      state.focus = {
        species: d.species || null,
        skin: d.skin || null,
        cell: d.cell || null,
        tier: d.tier || null
      };
      const el = document.getElementById("tgx-focus");
      if (el) el.textContent = "focus \xB7 " + (state.focus.species || "\u2014") + " \xB7 " + (state.focus.skin || "\u2014") + " \xB7 " + (state.focus.cell || "\u2014");
    }
    async function load() {
      try {
        const r = await fetch(STAMP, { cache: "no-store" });
        if (r.ok) {
          const j = await r.json();
          if (j && j.redox && Array.isArray(j.redox.doors) && j.redox.doors.length) {
            state.doors = j.redox.doors;
            state.law = j.redox.law || LAW;
          }
        }
      } catch (_) {
      }
    }
    async function loadOps() {
      try {
        const [hz, caps, tombs] = await Promise.all([
          fetch("/api/healthz", { cache: "no-store" }).then((r) => r.json()).catch(() => null),
          fetch("/api/capabilities", { cache: "no-store" }).then((r) => r.json()).catch(() => null),
          fetch("/api/tombstones", { cache: "no-store" }).then((r) => r.json()).catch(() => null)
        ]);
        state.ops = {
          ok: !!(hz && hz.ok),
          pin: hz && hz.production_pin,
          sha: hz && hz.catalog_sha16,
          rss: hz && hz.rss_kb,
          caps,
          tombs: tombs && tombs.archived && tombs.archived.length || 0
        };
      } catch (_) {
        state.ops = { ok: false };
      }
    }
    async function boot() {
      if (document.documentElement.dataset.tgRedoxBound === "1") return;
      document.documentElement.dataset.tgRedoxBound = "1";
      window.addEventListener("gaia:tideglass-focus", onFocus);
      await Promise.all([load(), loadOps()]);
      paint();
    }
    const css = document.createElement("style");
    css.id = "tideglass-redox-css";
    css.textContent = `

#tideglass-redox{margin:0 0 18px}

.tgx-card{background:#0e1412;border:1px solid #2a4034;border-radius:14px;padding:16px 18px;color:#e0dcd6}

.tgx-kicker{margin:0 0 6px;font-size:11px;letter-spacing:.14em;text-transform:uppercase;color:#7dd3a0}

.tgx-card h2{margin:0 0 6px;color:#f5f0e8;font-size:1.2rem}

.tgx-lead{margin:0 0 12px;color:#9a958d;max-width:56em}

.tgx-filters{display:flex;flex-wrap:wrap;gap:8px;margin:0 0 10px}

.tgx-chip{appearance:none;border:1px solid #334155;background:#07100c;color:#7ea6dc;border-radius:8px;padding:7px 11px;font:600 12px/1.2 system-ui,sans-serif;cursor:pointer}

.tgx-chip.on{border-color:#5aad72;color:#86efac;box-shadow:0 0 0 1px #5aad72 inset}

.tgx-ops{margin:0 0 10px;color:#7dd3a0;font-size:.82rem}

.tgx-ops a{color:#86efac}

.tgx-focus{margin:0 0 12px;color:#9a958d;font-size:.85rem}

.tgx-row{margin:0 0 12px}

.tgx-row h3{margin:0 0 8px;color:#d4a574;font-size:.9rem;font-weight:600}

.tgx-note{color:#9a958d;font-weight:500;font-size:.8rem}

.tgx-doors{display:grid;grid-template-columns:repeat(auto-fill,minmax(160px,1fr));gap:8px}

.tgx-door{display:block;text-decoration:none;background:#07100c;border:1px solid #24352c;border-radius:10px;padding:10px 12px;color:#e0dcd6}

.tgx-door:hover{border-color:#7dd3a0;color:#86efac}

.tgx-door b{display:block;color:#f5f0e8;font-size:.95rem}

.tgx-door em{display:block;font-style:normal;font-size:11px;color:#9a958d;margin-top:4px}

.tgx-gis{border-left:3px solid #5aad72}

.tgx-earth{border-left:3px solid #7ea6dc;opacity:.92}

.tgx-null{border-left:3px solid #c4a0e8}

.tgx-play{border-left:3px solid #d4a574}`;
    if (!document.getElementById("tideglass-redox-css")) document.head.appendChild(css);
    const api = { v: 4, rna: true, boot, paint, state, law: LAW, legacyGlobal: "GaiaTideglassRedox" };
    register2("tideglass-redox", api);
    window.GaiaTideglassRedox = api;
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", () => void boot());
    else void boot();
  })();
  try {
    register("tideglass-redox", { rna: true, v: 4, kind: "petal" });
  } catch (e) {
  }
})();
