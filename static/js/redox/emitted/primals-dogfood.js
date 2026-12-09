/* MEITOU protein · emitted from RNA petals/primals-dogfood.ts · do not hand-edit */
"use strict";
(() => {
  // shim:amalgam-shim
  function register(id, api2) {
    const w = window;
    if (!w.GaiaAmalgam || !w.GaiaAmalgam.register) {
      console.warn("[emit] GaiaAmalgam missing for", id);
      return { ok: false, err: "no-bus" };
    }
    api2.rna = true;
    api2.emit = true;
    return w.GaiaAmalgam.register(id, api2);
  }

  // ../../../../../../Development/FORGE/sporeGarden/rustscript/src/option.ts
  var NONE = Object.freeze({ some: false });

  // src/types/common.ts
  var STACK_LAW = "github>hud-skin>nest-body~primals";

  // src/petals/primals-dogfood.ts
  var LAW = "15 Rust Primals \xB7 NUCLEUS dogfood \xB7 hunt JS/PY/\u03C0 \u2192 rustScript \u2192 RS \xB7 nestgate.io BODY";
  var CANON = [
    "biomeOS",
    "petalTongue",
    "bearDog",
    "songBird",
    "squirrel",
    "nestGate",
    "rhizoCrypt",
    "loamSpine",
    "coralReef",
    "barraCuda",
    "bingoCube",
    "skunkBat",
    "swarmVine",
    "sweetGrass",
    "toadStool"
  ];
  function ensureCss() {
    if (document.getElementById("primals-dogfood-css")) return;
    const s = document.createElement("style");
    s.id = "primals-dogfood-css";
    s.textContent = [
      "#sn-primals-dogfood{margin:.65rem 0;padding:.75rem .85rem;border:1px solid #4ade8055;border-radius:14px;",
      "background:linear-gradient(165deg,#06140fee,#050912f2);color:#dbe7f3;font:12px/1.45 ui-monospace,monospace}",
      "#sn-primals-dogfood .pd-head{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin-bottom:.5rem}",
      "#sn-primals-dogfood .pd-head b{color:#86efac;letter-spacing:.06em}",
      "#sn-primals-dogfood .pd-pill{border:1px solid #4ade8044;border-radius:999px;padding:2px 9px;color:#bbf7d0;font-size:10px}",
      "#sn-primals-dogfood .pd-pill.bad{border-color:#f8717155;color:#fca5a5}",
      "#sn-primals-dogfood .pd-law{color:#94a3b8;font-size:10.5px;margin:0 0 .55rem}",
      "#sn-primals-dogfood .pd-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(9.8rem,1fr));gap:.35rem}",
      "#sn-primals-dogfood .pd-card{border:1px solid #1e293b;border-radius:10px;padding:.4rem .5rem;background:#020617cc}",
      "#sn-primals-dogfood .pd-card.on{border-color:#4ade8066;box-shadow:0 0 0 1px #4ade8022}",
      "#sn-primals-dogfood .pd-card.off{border-color:#f8717133;opacity:.85}",
      "#sn-primals-dogfood .pd-card .id{color:#e2e8f0;font-weight:600}",
      "#sn-primals-dogfood .pd-card .meta{color:#64748b;font-size:10px}",
      "#sn-primals-dogfood .pd-actions{display:flex;flex-wrap:wrap;gap:6px;margin-top:.6rem}",
      "#sn-primals-dogfood .pd-actions a{color:#86efac;border:1px solid #86efac44;border-radius:999px;padding:3px 10px;text-decoration:none}"
    ].join("");
    document.head.appendChild(s);
  }
  function hostEl() {
    let el = document.getElementById("sn-primals-dogfood");
    if (el) return el;
    el = document.createElement("section");
    el.id = "sn-primals-dogfood";
    el.setAttribute("data-petal", "primals-dogfood");
    el.setAttribute("aria-label", "15 Rust Primals dogfood roster");
    const stage = document.getElementById("ng-corona-stage") || document.getElementById("hud-stage") || document.getElementById("hud-one") || document.querySelector("main") || document.body;
    stage.appendChild(el);
    return el;
  }
  function paint(d, atomic) {
    ensureCss();
    const el = hostEl();
    const rows = d.roster && d.roster.length ? d.roster : CANON.map((id) => ({ id, alive: false }));
    const alive = Number(d.primals_alive ?? rows.filter((r) => r.alive).length);
    const total = Number(d.primals_total || 15);
    const pillCls = alive > 0 ? "pd-pill" : "pd-pill bad";
    el.innerHTML = `
    <div class="pd-head">
      <b>\u{1F980} 15 RUST PRIMALS \xB7 DOGFOOD</b>
      <span class="${pillCls}">${alive}/${total} alive</span>
      <span class="pd-pill">${d.capabilities || "\u2014"} caps</span>
      ${atomic != null ? `<span class="pd-pill">atomic ${atomic.toLocaleString()}</span>` : ""}
    </div>
    <p class="pd-law">${d.law || LAW} \xB7 ${STACK_LAW}</p>
    <div class="pd-grid">
      ${rows.map((r) => {
      const id = r.id || "?";
      const on = !!r.alive;
      return `<div class="pd-card ${on ? "on" : "off"}" title="${id}">
            <div class="id">${on ? "\u25CF" : "\u25CB"} ${id}</div>
            <div class="meta">${on ? "alive" : "down"} \xB7 ${r.latency_us ?? "\u2014"}\xB5s${r.g65 ? " \xB7 G65" : ""}${r.ribo ? " \xB7 ribo" : ""}</div>
          </div>`;
    }).join("")}
    </div>
    <div class="pd-actions">
      <a href="/api/primals">/api/primals</a>
      <a href="/api/redox">/api/redox hunt</a>
      <a href="/api/pi-ports">/api/pi-ports</a>
      <a href="/api/fossils/py">py fossils</a>
      <a href="/senses#primals">HUD #primals</a>
      <a href="https://nestgate.io/" rel="noopener">nestgate.io BODY</a>
      <a href="/senses#vitruvian">Vitruvian LIVE</a>
      <a href="/api/corona">corona</a>
    </div>
    <div id="pd-hunt" class="pd-law" style="margin-top:.55rem">redox hunt \u2026</div>`;
    void fillHunt();
  }
  async function fillHunt() {
    const el = document.getElementById("pd-hunt");
    if (!el) return;
    try {
      const r = await fetch("/api/redox", { cache: "no-store" });
      if (!r.ok) {
        el.textContent = "redox hunt offline";
        return;
      }
      const j = await r.json();
      const q = (j.queue || []).slice(0, 8).map((x) => `${x.status || "?"}\xB7${x.id || "?"}`).join(" \xB7 ");
      el.textContent = `HUNT emitted=${j.emitted_js ?? "\u2014"} \xB7 .pi=${j.runtime_pi ?? "\u2014"} \xB7 py_eaten=${j.py_fossils_eaten ?? "\u2014"} \xB7 ${q}`;
    } catch {
      el.textContent = "redox hunt fetch fail";
    }
  }
  async function fetchRoster() {
    let roster = { primals_alive: 0, primals_total: 15, roster: [] };
    let atomic;
    try {
      const r = await fetch("/api/primals", { cache: "no-store" });
      if (r.ok) roster = await r.json();
    } catch {
    }
    try {
      const s = await fetch("/api/senses", { cache: "no-store" });
      if (s.ok) {
        const j = await s.json();
        if (!roster.primals_alive && j.primals_alive) roster.primals_alive = j.primals_alive;
        if (!roster.capabilities && j.capabilities) roster.capabilities = j.capabilities;
        atomic = j.tower_atomic?.atomic_ingested;
      }
    } catch {
    }
    if (!roster.roster || !roster.roster.length) {
      roster.roster = CANON.map((id) => ({ id, alive: (roster.primals_alive || 0) > 0 }));
    }
    return { roster, atomic };
  }
  async function mount(host) {
    if (host) host.id = host.id || "sn-primals-dogfood";
    ensureCss();
    const { roster, atomic } = await fetchRoster();
    paint(roster, atomic);
  }
  function want() {
    const h = (location.hash || "").replace(/^#/, "").toLowerCase();
    return ["primals", "nucleus", "dogfood", "roster"].includes(h);
  }
  function boot() {
    ensureCss();
    if (want() || document.getElementById("ng-corona-stage") || document.getElementById("hud-stage")) {
      void mount();
    }
  }
  var api = {
    v: 1,
    rna: true,
    mount,
    boot,
    law: LAW,
    canon: CANON,
    stack: STACK_LAW,
    legacyGlobal: "GaiaPrimalsDogfood"
  };
  register("primals-dogfood", api);
  window["GaiaPrimalsDogfood"] = api;
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", () => boot());
  else boot();
})();
