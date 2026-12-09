/* MEITOU protein · tideglass-redox · cross-system doors · Numinous + labs · 2026-12-09 */
"use strict";
(() => {
  function register(id, api) {
    const w = window;
    if (!w.GaiaAmalgam || !w.GaiaAmalgam.register) return { ok: false };
    api.rna = true;
    api.emit = true;
    return w.GaiaAmalgam.register(id, api);
  }

  const LAW = "redox · NULL CENTER kevin · tideGlass ↔ Numinous ↔ sporePrint ↔ coGen ↔ GIS";
  const STAMP = "/data/gut/tideglass-kingdom.json";
  const FALLBACK = [
    { id: "kevin", label: "I AM MY OWN NULL CENTER", href: "https://kevin.primals.eco/", kind: "null", say: "kevin · ME" },
    { id: "webb", label: "self walk", href: "https://hud.primals.eco/webb", kind: "walker", say: "≤3° graph" },
    { id: "numinous", label: "Numinous PLAY", href: "https://nestgate.io/play", kind: "play", say: "rooms THROUGH nestgate" },
    { id: "menagerie", label: "menagerie", href: "https://nestgate.io/play?room=menagerie", kind: "play-room", say: "animal form play" },
    { id: "cellular-automata", label: "cellular automata", href: "https://nestgate.io/play?room=cellular-automata", kind: "play-room", say: "cell lattice" },
    { id: "gray-scott", label: "Gray–Scott", href: "https://nestgate.io/play?room=gray-scott", kind: "play-room", say: "reaction–diffusion" },
    { id: "gonzales", label: "Gonzales", href: "https://primals.eco/gonzales", kind: "lab", say: "immune · skin · neural" },
    { id: "gps", label: "GPS / kingdom", href: "https://hud.primals.eco/gps", kind: "preprint", say: "cell/skin surface" },
    { id: "experiments", label: "live labs", href: "https://hud.primals.eco/experiments", kind: "desk", say: "ledger desk" },
    { id: "cogen", label: "coGen", href: "https://cogen.primals.eco/", kind: "paper", say: "lossy creative" },
    { id: "cogen-null", label: "NULL IS BANG", href: "https://cogen.primals.eco/NULL_IS_BANG/", kind: "paper", say: "own null" },
    { id: "sporeprint", label: "sporePrint", href: "https://sporeprint.primals.eco/", kind: "science", say: "birth" },
    { id: "footprint", label: "FootPrint GIS", href: "https://footprint.primals.eco/footprint/?lat=42.7226&lon=-84.4748&zoom=15&anchor=addrc&goggles=1", kind: "gis", say: "GPS gene-sign on crust" },
    { id: "tideglass-gis", label: "GPS ⟂ GIS viz", href: "https://hud.primals.eco/gps#tideglass-gis", kind: "gis", say: "campus map + run charts" },
    { id: "anderson", label: "Anderson", href: "https://primals.eco/anderson-lab#transition", kind: "lab", say: "localization" },
    { id: "ltee", label: "LTEE", href: "https://primals.eco/lenski", kind: "lab", say: "evolution" },
    { id: "senses", label: "HUD senses", href: "https://hud.primals.eco/senses", kind: "skin", say: "Klein SKIN" },
    { id: "nestgate", label: "nestgate", href: "https://nestgate.io/", kind: "body", say: "BODY" }
  ];

  const state = { doors: FALLBACK, law: LAW };

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, (c) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c])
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
          params_json: JSON.stringify({ door: d.id, kind: d.kind, href: d.href }),
          result_json: JSON.stringify({ score: 0.85, door: d.id, opened: true })
        })
      });
    } catch (_) {}
  }

  function paint() {
    const el = host();
    const doors = state.doors || FALLBACK;
    const play = doors.filter((d) => String(d.kind || "").indexOf("play") === 0);
    const nulls = doors.filter((d) => ["null", "walker", "paper"].indexOf(d.kind) >= 0);
    const labs = doors.filter((d) => ["lab", "preprint", "desk", "gis", "door", "science"].indexOf(d.kind) >= 0);
    const body = doors.filter((d) => ["skin", "body", "mouth"].indexOf(d.kind) >= 0);
    const block = (title, rows) =>
      !rows.length
        ? ""
        : `<div class="tgx-row"><h3>${esc(title)}</h3><div class="tgx-doors">${rows
            .map(
              (d) =>
                `<a class="tgx-door" data-door="${esc(d.id)}" href="${esc(d.href)}" title="${esc(d.say || "")}"${/^https?:\/\//.test(d.href) && d.href.indexOf(location.host) < 0 ? ' rel="noopener"' : ""}><b>${esc(d.label)}</b><em>${esc(d.say || d.kind || "")}</em></a>`
            )
            .join("")}</div></div>`;

    el.innerHTML = `
      <section class="tgx-card" data-law="${esc(state.law)}">
        <p class="tgx-kicker">REDOX · CROSS-SYSTEM</p>
        <h2>Numinous · labs · mesh doors</h2>
        <p class="tgx-lead">${esc(state.law)}. Walk from kingdom cell/skin into PLAY rooms and living labs — each door stamps the ledger.</p>
        ${block("NULL CENTER · papers", nulls)}
        ${block("Numinous PLAY", play)}
        ${block("Living labs & science", labs)}
        ${block("BODY · SKIN · mouth", body)}
      </section>`;

    el.querySelectorAll("[data-door]").forEach((a) => {
      a.addEventListener("click", () => {
        const id = a.getAttribute("data-door");
        const d = doors.find((x) => x.id === id) || { id, href: a.getAttribute("href"), kind: "door" };
        void stampDoor(d);
      });
    });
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
    } catch (_) {}
  }

  async function boot() {
    if (document.documentElement.dataset.tgRedoxBound === "1") return;
    document.documentElement.dataset.tgRedoxBound = "1";
    await load();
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
.tgx-row{margin:0 0 12px}
.tgx-row h3{margin:0 0 8px;color:#d4a574;font-size:.9rem;font-weight:600}
.tgx-doors{display:grid;grid-template-columns:repeat(auto-fill,minmax(160px,1fr));gap:8px}
.tgx-door{display:block;text-decoration:none;background:#07100c;border:1px solid #24352c;border-radius:10px;padding:10px 12px;color:#e0dcd6}
.tgx-door:hover{border-color:#7dd3a0;color:#86efac}
.tgx-door b{display:block;color:#f5f0e8;font-size:.95rem}
.tgx-door em{display:block;font-style:normal;font-size:11px;color:#9a958d;margin-top:4px}`;
  if (!document.getElementById("tideglass-redox-css")) document.head.appendChild(css);

  const api = { v: 1, rna: true, boot, paint, law: LAW, legacyGlobal: "GaiaTideglassRedox" };
  register("tideglass-redox", api);
  window.GaiaTideglassRedox = api;
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", () => void boot());
  else void boot();
})();
