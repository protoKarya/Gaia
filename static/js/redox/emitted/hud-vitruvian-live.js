/* MEITOU protein · emitted from RNA petals/hud-vitruvian-live.ts · do not hand-edit */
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

  // src/petals/hud-vitruvian-live.ts
  var LAW = "FULL LIVE HUD \xB7 nestgate Vitruvian \xB7 tags redox onto body \xB7 vue down \xB7 corona beats";
  var ZONES = [
    {
      id: "head",
      label: "HEAD \xB7 FOREHEAD",
      y: 11,
      color: "#ff8c6b",
      strand: "brain",
      tags: [
        { id: "university", href: "/senses#university", say: "GaiaU \xB7 over MSU" },
        { id: "thesis", href: "https://protokarya.github.io/sporePrint/thesis/", say: "UPPER thesis" },
        { id: "lab", href: "https://hypothesis.primals.eco/", say: "science ethics" },
        { id: "membrane", href: "/senses#membrane", say: "at-home membrane" }
      ]
    },
    {
      id: "brain",
      label: "BRAIN \xB7 DESK",
      y: 22,
      color: "#9b7ed4",
      strand: "brain",
      tags: [
        { id: "desk", href: "/senses#desks", say: "litho desk \u2191" },
        { id: "echo", href: "/senses#mirror", say: "as above \xB7 so below" },
        { id: "med", href: "/neural", say: "neural APU" },
        { id: "dev", href: "/ide", say: "IDE braid" }
      ]
    },
    {
      id: "heart",
      label: "HEART \xB7 3rd EYE",
      y: 34,
      color: "#e056fd",
      strand: "body",
      tags: [
        { id: "mesh", href: "/senses#mesh", say: "mesh catch" },
        { id: "willis", href: "/senses#willis", say: "Willis chorus" },
        { id: "primals", href: "/senses#primals", say: "15/15 NUCLEUS" }
      ]
    },
    {
      id: "torso",
      label: "TORSO \xB7 BODY",
      y: 46,
      color: "#fde047",
      strand: "body",
      tags: [
        { id: "nest", href: "https://nestgate.io/?from=vitruvian", say: "nestgate BODY" },
        { id: "corona", href: "/nestgate", say: "live corona" },
        { id: "atlas", href: "/atlas", say: "body on earth" }
      ]
    },
    {
      id: "gut",
      label: "GUT \xB7 DIGEST",
      y: 58,
      color: "#5aad72",
      strand: "gut",
      tags: [
        { id: "water", href: "https://water.primals.eco/", say: "Old Faithful" },
        { id: "rss", href: "https://nestgate.io/rss", say: "RSS spine" },
        { id: "bio", href: "/senses#skunky", say: "skunky gut" }
      ]
    },
    {
      id: "arms",
      label: "ARMS \xB7 REACH",
      y: 40,
      color: "#6bcb77",
      strand: "body",
      tags: [
        { id: "detroit", href: "https://detroit.primals.eco/", say: "wide body L" },
        { id: "tuebor", href: "https://tuebor.primals.eco/", say: "defend R" },
        { id: "library", href: "https://library.primals.eco/", say: "Alexandria" }
      ]
    },
    {
      id: "legs",
      label: "LEGS \xB7 PATH",
      y: 74,
      color: "#4d96ff",
      strand: "body",
      tags: [
        { id: "earth", href: "/senses#earth", say: "EARTH goggles" },
        { id: "fp", href: "/senses#fp", say: "FootPrint" },
        { id: "walk", href: "/senses#detroit", say: "surface walk" }
      ]
    },
    {
      id: "feet",
      label: "FEET \xB7 GROUND",
      y: 90,
      color: "#58a6ff",
      strand: "skin",
      tags: [
        { id: "365", href: "/paintings", say: "art skin" },
        { id: "kevin", href: "https://kevin.primals.eco/", say: "ME face" },
        { id: "spore", href: "https://protokarya.github.io/sporePrint/", say: "birth" }
      ]
    }
  ];
  var state = { zone: "heart", live: true, beats: 0, primals: 0 };
  function wantLive() {
    const h = (location.hash || "").replace(/^#/, "").toLowerCase();
    if (["vitruvian", "vitruvius", "body", "live", "mesh", "corona", "nest", "full"].includes(h)) return true;
    if (/vitruvian=1|livehud=1|body=1/i.test(location.search)) return true;
    const stage = document.getElementById("hud-stage");
    if (stage && stage.children.length < 2 && !document.getElementById("pi-compose")) return true;
    return h === "" || h === "senses";
  }
  function ensureCss() {
    if (document.getElementById("hud-vitruvian-live-css")) return;
    const s = document.createElement("style");
    s.id = "hud-vitruvian-live-css";
    s.textContent = [
      'html[data-vitruvian-live="1"]{--vl-gold:#fde047;--vl-gut:#5aad72;--vl-brain:#9b7ed4;--vl-body:#fb923c}',
      'html[data-vitruvian-live="1"] #hud-tabs .sn-tab:not([data-vit="1"]),',
      'html[data-vitruvian-live="1"] #hud-spot-rail,',
      'html[data-vitruvian-live="1"] #hud-layer-rail{opacity:.35;max-height:2.2rem;overflow:hidden}',
      'html[data-vitruvian-live="1"] #hud-tabs{display:flex;flex-wrap:wrap;gap:4px}',
      'html[data-vitruvian-live="1"] #hud-tabs .sn-tab[data-vit="1"]{opacity:1;border-color:var(--vl-gold);color:var(--vl-gold)}',
      "#hud-vitruvian-live{position:relative;z-index:28;display:grid;grid-template-columns:minmax(220px,34%) 1fr;gap:10px;",
      "margin:6px 8px 14px;padding:10px;border:1px solid #fde04755;border-radius:14px;",
      "background:linear-gradient(180deg,rgba(12,10,4,.94),rgba(5,8,14,.96));min-height:68vh}",
      "#hud-vitruvian-live .vl-fig{position:relative;min-height:58vh;border:1px solid #334155;border-radius:12px;background:#03050a;overflow:hidden}",
      "#hud-vitruvian-live .vl-fig svg{width:100%;height:100%;display:block}",
      "#hud-vitruvian-live .vl-zone{cursor:pointer}",
      "#hud-vitruvian-live .vl-zone:hover circle,#hud-vitruvian-live .vl-zone.on circle{stroke-width:2.4;filter:drop-shadow(0 0 8px currentColor)}",
      "#hud-vitruvian-live .vl-side{display:flex;flex-direction:column;gap:8px;min-width:0}",
      "#hud-vitruvian-live .vl-bar{display:flex;flex-wrap:wrap;gap:6px;align-items:center;font:10px/1.2 ui-monospace,monospace;color:#cbd5e1}",
      "#hud-vitruvian-live .vl-bar b{color:var(--vl-gold)}",
      "#hud-vitruvian-live .vl-chip{border:1px solid #334155;border-radius:999px;padding:3px 9px;color:#94a3b8;text-decoration:none;background:transparent;font:inherit;cursor:pointer}",
      "#hud-vitruvian-live .vl-chip:hover,#hud-vitruvian-live .vl-chip.on{border-color:#fde047;color:#fde68a}",
      "#hud-vitruvian-live .vl-panel{flex:1;border:1px solid #1e293b;border-radius:10px;padding:8px;background:#020617;overflow:auto}",
      "#hud-vitruvian-live .vl-panel h3{margin:0 0 6px;font:700 12px ui-monospace,monospace;color:#fde68a}",
      "#hud-vitruvian-live .vl-panel .sn-kv{font:10px/1.35 ui-monospace,monospace;color:#94a3b8}",
      "#hud-vitruvian-live #ng-corona-stage .sn-box{margin:0}",
      "#hud-vitruvian-live .vl-tags{display:flex;flex-wrap:wrap;gap:5px;margin-top:8px}",
      "@media (max-width:900px){#hud-vitruvian-live{grid-template-columns:1fr;min-height:auto}.vl-fig{min-height:42vh}}"
    ].join("");
    document.head.appendChild(s);
  }
  function figureSvg() {
    const zones = ZONES.filter((z) => z.id !== "arms").map((z) => {
      const cy = z.y / 100 * 600;
      const r = z.id === "torso" ? 48 : z.id === "head" ? 28 : z.id === "heart" ? 16 : 22;
      return `<g class="vl-zone" data-zone="${z.id}" style="color:${z.color}">
        <circle cx="200" cy="${cy}" r="${r}" fill="${z.color}" fill-opacity="0.08" stroke="${z.color}" stroke-width="1.2"/>
        <text x="200" y="${cy}" text-anchor="middle" dominant-baseline="central" fill="${z.color}" font-size="7" font-family="ui-monospace,monospace" opacity="0.9">${z.label.split("\xB7")[0].trim()}</text>
      </g>`;
    }).join("");
    const arms = ZONES.find((z) => z.id === "arms");
    return `<svg viewBox="0 0 400 600" role="img" aria-label="nestgate Vitruvian live HUD">
    <defs><radialGradient id="vl-glow"><stop offset="0%" stop-color="#fde047" stop-opacity=".18"/><stop offset="100%" stop-color="#fde047" stop-opacity="0"/></radialGradient></defs>
    <circle cx="200" cy="260" r="180" fill="url(#vl-glow)" stroke="#fde047" stroke-width=".6" opacity=".45"/>
    <rect x="70" y="55" width="260" height="470" fill="none" stroke="#5aad72" stroke-width=".5" opacity=".35"/>
    <line x1="200" y1="70" x2="200" y2="540" stroke="#e056fd" stroke-width="1" opacity=".35"/>
    <line x1="90" y1="220" x2="40" y2="320" stroke="${arms.color}" stroke-width="3" opacity=".4" stroke-linecap="round"/>
    <line x1="310" y1="220" x2="360" y2="320" stroke="${arms.color}" stroke-width="3" opacity=".4" stroke-linecap="round"/>
    <g class="vl-zone" data-zone="arms" style="color:${arms.color}">
      <circle cx="55" cy="300" r="14" fill="${arms.color}" fill-opacity=".1" stroke="${arms.color}"/>
      <circle cx="345" cy="300" r="14" fill="${arms.color}" fill-opacity=".1" stroke="${arms.color}"/>
      <text x="200" y="205" text-anchor="middle" fill="${arms.color}" font-size="7" font-family="ui-monospace,monospace">ARMS \xB7 detroit \xB7 tuebor \xB7 library</text>
    </g>
    ${zones}
    <text x="200" y="585" text-anchor="middle" fill="#64748b" font-size="8" font-family="ui-monospace,monospace">nestgate.io Vitruvian \xB7 ${STACK_LAW}</text>
  </svg>`;
  }
  function zonePanel(z) {
    const chips = z.tags.map((t) => `<a class="vl-chip" href="${t.href}" title="${t.say}" data-tag="${t.id}">${t.id}</a>`).join("");
    return `<h3>${z.label}</h3>
    <p class="sn-kv">${z.strand.toUpperCase()} strand \xB7 redox of tag sprawl \xB7 vue onto body \xB7 ${z.tags.length} organs</p>
    <div class="vl-tags">${chips}</div>
    <p class="sn-kv" style="margin-top:8px">beats ${state.beats} \xB7 primals ${state.primals}/15 \xB7 click figure zone or chip</p>`;
  }
  function setZone(id) {
    const z = ZONES.find((x) => x.id === id) || ZONES[2];
    state.zone = z.id;
    document.querySelectorAll("#hud-vitruvian-live .vl-zone").forEach((el) => {
      el.classList.toggle("on", el.getAttribute("data-zone") === z.id);
    });
    document.querySelectorAll("#hud-vitruvian-live .vl-chip[data-zone-jump]").forEach((el) => {
      el.classList.toggle("on", el.getAttribute("data-zone-jump") === z.id);
    });
    const panel = document.getElementById("vl-panel");
    if (panel) panel.innerHTML = zonePanel(z);
    try {
      document.documentElement.dataset.vitZone = z.id;
      document.documentElement.dataset.vitStrand = z.strand;
      window.dispatchEvent(
        new CustomEvent("gaia-vitruvian-zone", { detail: { zone: z.id, strand: z.strand, at: Date.now() } })
      );
    } catch {
    }
  }
  async function pulseLive() {
    try {
      const r = await fetch("/api/nestgate/corona?klein=0", { cache: "no-store" });
      if (r.ok) {
        const j = await r.json();
        state.beats = Number(j.beats) || state.beats;
        state.primals = Number(j.primals_alive) || state.primals;
      }
    } catch {
    }
    try {
      const s = await fetch("/api/senses", { cache: "no-store" });
      if (s.ok) {
        const j = await s.json();
        if (j.primals_alive) state.primals = j.primals_alive;
      }
    } catch {
    }
    const pill = document.getElementById("vl-live-pill");
    if (pill) pill.textContent = `LIVE \xB7 ${state.primals}/15 \xB7 \u2665 ${state.beats}`;
    const panel = document.getElementById("vl-panel");
    const z = ZONES.find((x) => x.id === state.zone);
    if (panel && z) panel.innerHTML = zonePanel(z);
  }
  function redoxTabs() {
    const tabs = document.getElementById("hud-tabs");
    if (!tabs) return;
    const keep = /* @__PURE__ */ new Set(["desk", "earth", "mesh", "skunky", "university", "detroit", "primals", "water", "membrane"]);
    tabs.querySelectorAll(".sn-tab").forEach((t) => {
      const el = t;
      const spot = el.getAttribute("data-spot") || el.getAttribute("data-tab") || "";
      if (keep.has(spot) || spot === "art") el.setAttribute("data-vit", "1");
    });
    if (!tabs.querySelector('[data-spot="vitruvian"]')) {
      const b = document.createElement("button");
      b.className = "sn-tab active";
      b.setAttribute("data-spot", "vitruvian");
      b.setAttribute("data-tab", "vitruvian");
      b.setAttribute("data-vit", "1");
      b.setAttribute("data-layer", "1");
      b.textContent = "Vitruvian LIVE";
      b.title = "nestgate.io Vitruvian \xB7 full live HUD";
      b.onclick = (ev) => {
        ev.preventDefault();
        location.hash = "vitruvian";
        mount();
      };
      tabs.insertBefore(b, tabs.firstChild);
    }
  }
  function mount(host) {
    ensureCss();
    redoxTabs();
    const root = document.documentElement;
    root.dataset.vitruvianLive = "1";
    root.dataset.organBody = "nestgate";
    root.dataset.hudMode = "vitruvian-live";
    if (document.body) {
      document.body.dataset.vitruvianLive = "1";
      document.body.dataset.hudMode = "vitruvian-live";
    }
    const stage = host || document.getElementById("hud-stage") || document.getElementById("hud-one") || document.querySelector("main.sn-wrap");
    if (!stage) return null;
    let box = document.getElementById("hud-vitruvian-live");
    if (!box) {
      box = document.createElement("div");
      box.id = "hud-vitruvian-live";
      box.setAttribute("data-law", LAW);
      if (stage.id === "hud-stage") stage.innerHTML = "";
      stage.appendChild(box);
    }
    const zoneJumps = ZONES.map(
      (z) => `<button type="button" class="vl-chip" data-zone-jump="${z.id}" title="${z.label}">${z.id}</button>`
    ).join("");
    box.innerHTML = `
    <div class="vl-fig" id="vl-fig">${figureSvg()}</div>
    <div class="vl-side">
      <div class="vl-bar">
        <b>VITRUVIAN LIVE</b>
        <span class="sn-kv">${LAW}</span>
        <span class="vl-chip on" id="vl-live-pill">LIVE \xB7 \u2026</span>
        <a class="vl-chip" href="https://nestgate.io/?from=vitruvian-live" rel="noopener">nestgate.io \u2197</a>
        <a class="vl-chip" href="/nestgate">THROUGH /nestgate</a>
        <a class="vl-chip" href="https://library.primals.eco/">library</a>
      </div>
      <div class="vl-bar">${zoneJumps}</div>
      <div class="vl-panel" id="vl-panel"></div>
      ${document.getElementById("ng-corona-stage") && !document.getElementById("ng-corona-stage")?.closest?.("#hud-vitruvian-live")
        ? `<p class="sn-kv"><a class="vl-chip" href="#hud-body-klein">BODY Klein · orrery + π desk ↑</a> · already folded into HUD SKIN</p>`
        : `<div id="ng-corona-stage" data-live="1" aria-label="nestgate corona live"></div>`}
    </div>`;
    box.querySelector("#vl-fig")?.addEventListener("click", (ev) => {
      const g = ev.target?.closest?.("[data-zone]");
      if (g) setZone(g.getAttribute("data-zone") || "heart");
    });
    box.querySelectorAll("[data-zone-jump]").forEach((b) => {
      b.addEventListener("click", () => setZone(b.getAttribute("data-zone-jump") || "heart"));
    });
    setZone(state.zone);
    void pulseLive();
    try {
      const Ng = window.GaiaNestGateCorona;
      Ng?.refresh?.() || Ng?.boot?.();
    } catch {
    }
    try {
      const Vo = window.VitruvianOverlay;
      Vo?.toggle?.("body");
    } catch {
    }
    return box;
  }
  function boot() {
    if (!wantLive() && !document.getElementById("hud-vitruvian-live")) {
      if (document.getElementById("hud-tabs")) {
        ensureCss();
        const stage = document.getElementById("hud-stage");
        if (!(stage && stage.children.length < 2)) return;
      } else return;
    }
    mount();
    setInterval(() => {
      if (document.documentElement.dataset.vitruvianLive === "1") void pulseLive();
    }, 4e3);
  }
  var api = {
    v: 1,
    rna: true,
    law: LAW,
    stack: STACK_LAW,
    zones: ZONES,
    mount,
    boot,
    setZone,
    wantLive,
    legacyGlobal: "GaiaVitruvianLive"
  };
  register("hud-vitruvian-live", api);
  window["GaiaVitruvianLive"] = api;
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", () => boot());
  else boot();
})();
