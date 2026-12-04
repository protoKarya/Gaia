/* MEITOU protein · emitted from RNA petals/willis-chorus.ts · do not hand-edit */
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

  // src/petals/willis-chorus.ts
  var LAW = "Willis circle tags \xB7 back-triangulate cloud fleet chorus \xB7 meta storm \xB7 human+agent visitors \xB7 FootPrint weaves HUD+mesh";
  function ensureCss() {
    if (document.getElementById("willis-chorus-css")) return;
    const s = document.createElement("style");
    s.id = "willis-chorus-css";
    s.textContent = [
      "#sn-willis-chorus{margin:.65rem 0;padding:.75rem .85rem;border:1px solid #38bdf855;border-radius:14px;",
      "background:linear-gradient(165deg,#061018ee,#050912f2);color:#e0f2fe;font:12px/1.45 ui-monospace,monospace}",
      "#sn-willis-chorus .wc-head{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin-bottom:.45rem}",
      "#sn-willis-chorus .wc-head b{color:#7dd3fc;letter-spacing:.06em}",
      "#sn-willis-chorus .wc-pill{border:1px solid #38bdf844;border-radius:999px;padding:2px 9px;color:#a5f3fc;font-size:10px}",
      "#sn-willis-chorus .wc-law{color:#94a3b8;font-size:10.5px;margin:0 0 .55rem}",
      "#sn-willis-chorus .wc-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(10.5rem,1fr));gap:.4rem}",
      "#sn-willis-chorus .wc-card{border:1px solid #1e3a5f;border-radius:10px;padding:.4rem .5rem;background:#020617cc}",
      "#sn-willis-chorus .wc-card .lab{color:#7dd3fc;font-weight:600}",
      "#sn-willis-chorus .wc-card .note{color:#94a3b8;font-size:10px}",
      "#sn-willis-chorus .wc-actions{display:flex;flex-wrap:wrap;gap:6px;margin-top:.6rem}",
      "#sn-willis-chorus .wc-actions a{color:#86efac;border:1px solid #86efac44;border-radius:999px;padding:3px 10px;text-decoration:none}"
    ].join("");
    document.head.appendChild(s);
  }
  function hostEl() {
    let el = document.getElementById("sn-willis-chorus");
    if (el) return el;
    el = document.createElement("section");
    el.id = "sn-willis-chorus";
    el.setAttribute("data-petal", "willis-chorus");
    const stage = document.getElementById("hud-stage") || document.getElementById("hud-ouroboros") || document.getElementById("hud-one") || document.querySelector("main") || document.body;
    stage.appendChild(el);
    return el;
  }
  function paint(d) {
    ensureCss();
    const el = hostEl();
    const faces = d.faces || [];
    const visitors = (d.visitors || []).slice(0, 12);
    const mag = d.magnet || { i0: "SHE \xB7 TERA", i1: "ME", i2: "OTHERS" };
    const fp = d.msu?.fp || d.footprint?.mouth || "https://footprint.primal.eco/";
    el.innerHTML = `
    <div class="wc-head">
      <b>WILLIS CIRCLE \xB7 CHORUS TRIANGULATION</b>
      <span class="wc-pill">5 plasmids</span>
      <span class="wc-pill">${mag.i0}</span>
      <span class="wc-pill">${mag.i1}</span>
      <span class="wc-pill">${mag.i2}</span>
    </div>
    <p class="wc-law">${d.law || LAW} \xB7 ${STACK_LAW}</p>
    <div class="wc-grid">
      ${faces.map(
      (f) => `<div class="wc-card"><div class="lab">${(f.id || "?").toUpperCase()} \xB7 ${f.city || f.name || ""}</div>
          <div class="note">${f.cc || ""} \xB7 ${f.lat},${f.lon} \xB7 plasmid tag</div></div>`
    ).join("")}
    </div>
    <div class="wc-grid" style="margin-top:.55rem">
      ${visitors.map((v) => {
      const near = (v.nearest_willis || []).slice(0, 3).map((n) => `${n.id}:${n.km}km`).join(" \xB7 ");
      return `<div class="wc-card"><div class="lab">${v.you ? "YOU \xB7 " : ""}${v.cc || "??"} \xB7 n=${v.n || 0}</div>
            <div class="note">\u2190 ${near || "willis \u2026"}</div></div>`;
    }).join("") || `<div class="wc-card"><div class="lab">chorus quiet</div><div class="note">rain drops \u2192 nearest Willis</div></div>`}
    </div>
    <div class="wc-actions">
      <a href="${fp}" rel="noopener">FootPrint \xB7 MSU</a>
      <a href="/api/willis">/api/willis</a>
      <a href="/api/gis/mesh">mesh</a>
      <a href="/api/shadow">shadow</a>
      <a href="/senses#earth">EARTH goggles</a>
      <a href="/senses#university">FOREHEAD</a>
    </div>`;
  }
  function mount(host) {
    if (host) host.id = host.id || "sn-willis-chorus";
    ensureCss();
    fetch("/api/willis", { cache: "no-store" }).then((r) => r.json()).then((d) => paint(d)).catch(() => paint({ faces: [], visitors: [] }));
  }
  function want() {
    const h = (location.hash || "").replace(/^#/, "").toLowerCase();
    return ["willis", "chorus", "mesh", "earth", "storm", "visitors", "fp", "footprint"].includes(h);
  }
  function boot() {
    ensureCss();
    if (want() || document.getElementById("hud-ouroboros") || document.getElementById("hud-stage")) {
      mount();
    }
  }
  var api = { v: 1, rna: true, mount, boot, law: LAW, stack: STACK_LAW, legacyGlobal: "GaiaWillisChorus" };
  register("willis-chorus", api);
  window["GaiaWillisChorus"] = api;
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", () => boot());
  else boot();
})();
