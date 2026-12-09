/**
 * hud-vitruvian-live — redox ALL HUD tags → nestgate.io Vitruvian body · FULL LIVE HUD (RNA).
 * Protein: emitted/hud-vitruvian-live.js
 * Law: tags vue down onto anatomy · nestgate = BODY · HUD = SKIN · corona = live pulse
 */
import { register } from "../amalgam-bus";
import { STACK_LAW } from "../types/common";

const LAW =
  "FULL LIVE HUD · nestgate Vitruvian · tags redox onto body · vue down · corona beats";

type Zone = {
  id: string;
  label: string;
  y: number;
  color: string;
  strand: "gut" | "brain" | "body" | "skin";
  tags: { id: string; href: string; say: string }[];
};

/** Tag sprawl → 8 body zones (vue down from ~17+ rails). */
const ZONES: Zone[] = [
  {
    id: "head",
    label: "HEAD · FOREHEAD",
    y: 11,
    color: "#ff8c6b",
    strand: "brain",
    tags: [
      { id: "university", href: "/senses#university", say: "GaiaU · over MSU" },
      { id: "thesis", href: "https://protokarya.github.io/sporePrint/thesis/", say: "UPPER thesis" },
      { id: "lab", href: "https://hypothesis.primals.eco/", say: "science ethics" },
      { id: "membrane", href: "/senses#membrane", say: "at-home membrane" },
    ],
  },
  {
    id: "brain",
    label: "BRAIN · DESK",
    y: 22,
    color: "#9b7ed4",
    strand: "brain",
    tags: [
      { id: "desk", href: "/senses#desks", say: "litho desk ↑" },
      { id: "echo", href: "/senses#mirror", say: "as above · so below" },
      { id: "med", href: "/neural", say: "neural APU" },
      { id: "dev", href: "/ide", say: "IDE braid" },
    ],
  },
  {
    id: "heart",
    label: "HEART · 3rd EYE",
    y: 34,
    color: "#e056fd",
    strand: "body",
    tags: [
      { id: "mesh", href: "/senses#mesh", say: "mesh catch" },
      { id: "willis", href: "/senses#willis", say: "Willis chorus" },
      { id: "primals", href: "/senses#primals", say: "15/15 NUCLEUS" },
    ],
  },
  {
    id: "torso",
    label: "TORSO · BODY",
    y: 46,
    color: "#fde047",
    strand: "body",
    tags: [
      { id: "nest", href: "https://nestgate.io/?from=vitruvian", say: "nestgate BODY" },
      { id: "corona", href: "/nestgate", say: "live corona" },
      { id: "atlas", href: "/atlas", say: "body on earth" },
    ],
  },
  {
    id: "gut",
    label: "GUT · DIGEST",
    y: 58,
    color: "#5aad72",
    strand: "gut",
    tags: [
      { id: "water", href: "https://water.primals.eco/", say: "Old Faithful" },
      { id: "rss", href: "https://nestgate.io/rss", say: "RSS spine" },
      { id: "bio", href: "/senses#skunky", say: "skunky gut" },
    ],
  },
  {
    id: "arms",
    label: "ARMS · REACH",
    y: 40,
    color: "#6bcb77",
    strand: "body",
    tags: [
      { id: "detroit", href: "https://detroit.primals.eco/", say: "wide body L" },
      { id: "tuebor", href: "https://tuebor.primals.eco/", say: "defend R" },
      { id: "library", href: "https://library.primals.eco/", say: "Alexandria" },
    ],
  },
  {
    id: "legs",
    label: "LEGS · PATH",
    y: 74,
    color: "#4d96ff",
    strand: "body",
    tags: [
      { id: "earth", href: "/senses#earth", say: "EARTH goggles" },
      { id: "fp", href: "/senses#fp", say: "FootPrint" },
      { id: "walk", href: "/senses#detroit", say: "surface walk" },
    ],
  },
  {
    id: "feet",
    label: "FEET · GROUND",
    y: 90,
    color: "#58a6ff",
    strand: "skin",
    tags: [
      { id: "365", href: "/paintings", say: "art skin" },
      { id: "kevin", href: "https://kevin.primals.eco/", say: "ME face" },
      { id: "spore", href: "https://protokarya.github.io/sporePrint/", say: "birth" },
    ],
  },
];

const state = { zone: "heart", live: true, beats: 0, primals: 0 };

function wantLive(): boolean {
  const h = (location.hash || "").replace(/^#/, "").toLowerCase();
  if (["vitruvian", "vitruvius", "body", "live", "mesh", "corona", "nest", "full"].includes(h)) return true;
  if (/vitruvian=1|livehud=1|body=1/i.test(location.search)) return true;
  const stage = document.getElementById("hud-stage");
  if (stage && stage.children.length < 2 && !document.getElementById("pi-compose")) return true;
  return h === "" || h === "senses";
}

function ensureCss(): void {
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
    "@media (max-width:900px){#hud-vitruvian-live{grid-template-columns:1fr;min-height:auto}.vl-fig{min-height:42vh}}",
  ].join("");
  document.head.appendChild(s);
}

function figureSvg(): string {
  const zones = ZONES.filter((z) => z.id !== "arms")
    .map((z) => {
      const cy = (z.y / 100) * 600;
      const r = z.id === "torso" ? 48 : z.id === "head" ? 28 : z.id === "heart" ? 16 : 22;
      return `<g class="vl-zone" data-zone="${z.id}" style="color:${z.color}">
        <circle cx="200" cy="${cy}" r="${r}" fill="${z.color}" fill-opacity="0.08" stroke="${z.color}" stroke-width="1.2"/>
        <text x="200" y="${cy}" text-anchor="middle" dominant-baseline="central" fill="${z.color}" font-size="7" font-family="ui-monospace,monospace" opacity="0.9">${z.label.split("·")[0].trim()}</text>
      </g>`;
    })
    .join("");
  const arms = ZONES.find((z) => z.id === "arms")!;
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
      <text x="200" y="205" text-anchor="middle" fill="${arms.color}" font-size="7" font-family="ui-monospace,monospace">ARMS · detroit · tuebor · library</text>
    </g>
    ${zones}
    <text x="200" y="585" text-anchor="middle" fill="#64748b" font-size="8" font-family="ui-monospace,monospace">nestgate.io Vitruvian · ${STACK_LAW}</text>
  </svg>`;
}

function zonePanel(z: Zone): string {
  const chips = z.tags
    .map((t) => `<a class="vl-chip" href="${t.href}" title="${t.say}" data-tag="${t.id}">${t.id}</a>`)
    .join("");
  return `<h3>${z.label}</h3>
    <p class="sn-kv">${z.strand.toUpperCase()} strand · redox of tag sprawl · vue onto body · ${z.tags.length} organs</p>
    <div class="vl-tags">${chips}</div>
    <p class="sn-kv" style="margin-top:8px">beats ${state.beats} · primals ${state.primals}/15 · click figure zone or chip</p>`;
}

function setZone(id: string): void {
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
      new CustomEvent("gaia-vitruvian-zone", { detail: { zone: z.id, strand: z.strand, at: Date.now() } }),
    );
  } catch {
    /* ignore */
  }
}

async function pulseLive(): Promise<void> {
  try {
    const r = await fetch("/api/nestgate/corona?klein=0", { cache: "no-store" });
    if (r.ok) {
      const j = (await r.json()) as { beats?: number; primals_alive?: number };
      state.beats = Number(j.beats) || state.beats;
      state.primals = Number(j.primals_alive) || state.primals;
    }
  } catch {
    /* keep */
  }
  try {
    const s = await fetch("/api/senses", { cache: "no-store" });
    if (s.ok) {
      const j = (await s.json()) as { primals_alive?: number };
      if (j.primals_alive) state.primals = j.primals_alive;
    }
  } catch {
    /* keep */
  }
  const pill = document.getElementById("vl-live-pill");
  if (pill) pill.textContent = `LIVE · ${state.primals}/15 · ♥ ${state.beats}`;
  const panel = document.getElementById("vl-panel");
  const z = ZONES.find((x) => x.id === state.zone);
  if (panel && z) panel.innerHTML = zonePanel(z);
}

function redoxTabs(): void {
  const tabs = document.getElementById("hud-tabs");
  if (!tabs) return;
  const keep = new Set(["desk", "earth", "mesh", "skunky", "university", "detroit", "primals", "water", "membrane"]);
  tabs.querySelectorAll(".sn-tab").forEach((t) => {
    const el = t as HTMLElement;
    const spot = el.getAttribute("data-spot") || el.getAttribute("data-tab") || "";
    if (keep.has(spot) || spot === "art") el.setAttribute("data-vit", "1");
  });
  // inject VITRUVIAN tab if missing
  if (!tabs.querySelector('[data-spot="vitruvian"]')) {
    const b = document.createElement("button");
    b.className = "sn-tab active";
    b.setAttribute("data-spot", "vitruvian");
    b.setAttribute("data-tab", "vitruvian");
    b.setAttribute("data-vit", "1");
    b.setAttribute("data-layer", "1");
    b.textContent = "Vitruvian LIVE";
    b.title = "nestgate.io Vitruvian · full live HUD";
    b.onclick = (ev) => {
      ev.preventDefault();
      location.hash = "vitruvian";
      mount();
    };
    tabs.insertBefore(b, tabs.firstChild);
  }
}

export function mount(host?: HTMLElement | null): HTMLElement | null {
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

  const stage =
    host ||
    document.getElementById("hud-stage") ||
    document.getElementById("hud-one") ||
    document.querySelector("main.sn-wrap");
  if (!stage) return null;

  let box = document.getElementById("hud-vitruvian-live");
  if (!box) {
    box = document.createElement("div");
    box.id = "hud-vitruvian-live";
    box.setAttribute("data-law", LAW);
    // clear hollow stage chrome so Vitruvian IS the HUD
    if (stage.id === "hud-stage") stage.innerHTML = "";
    stage.appendChild(box);
  }

  const zoneJumps = ZONES.map(
    (z) =>
      `<button type="button" class="vl-chip" data-zone-jump="${z.id}" title="${z.label}">${z.id}</button>`,
  ).join("");

  box.innerHTML = `
    <div class="vl-fig" id="vl-fig">${figureSvg()}</div>
    <div class="vl-side">
      <div class="vl-bar">
        <b>VITRUVIAN LIVE</b>
        <span class="sn-kv">${LAW}</span>
        <span class="vl-chip on" id="vl-live-pill">LIVE · …</span>
        <a class="vl-chip" href="https://nestgate.io/?from=vitruvian-live" rel="noopener">nestgate.io ↗</a>
        <a class="vl-chip" href="/nestgate">THROUGH /nestgate</a>
        <a class="vl-chip" href="https://library.primals.eco/">library</a>
      </div>
      <div class="vl-bar">${zoneJumps}</div>
      <div class="vl-panel" id="vl-panel"></div>
      <div id="ng-corona-stage" data-live="1" aria-label="nestgate corona live"></div>
    </div>`;

  box.querySelector("#vl-fig")?.addEventListener("click", (ev) => {
    const g = (ev.target as Element | null)?.closest?.("[data-zone]") as HTMLElement | null;
    if (g) setZone(g.getAttribute("data-zone") || "heart");
  });
  box.querySelectorAll("[data-zone-jump]").forEach((b) => {
    b.addEventListener("click", () => setZone(b.getAttribute("data-zone-jump") || "heart"));
  });

  setZone(state.zone);
  void pulseLive();
  // kick nestgate-corona if present
  try {
    const Ng = (window as unknown as { GaiaNestGateCorona?: { boot?: () => void; refresh?: () => void } })
      .GaiaNestGateCorona;
    Ng?.refresh?.() || Ng?.boot?.();
  } catch {
    /* ignore */
  }
  try {
    const Vo = (window as unknown as { VitruvianOverlay?: { toggle?: (m: string) => void } }).VitruvianOverlay;
    Vo?.toggle?.("body");
  } catch {
    /* ignore */
  }
  return box;
}

function boot(): void {
  if (!wantLive() && !document.getElementById("hud-vitruvian-live")) {
    // still offer tab redox soft
    if (document.getElementById("hud-tabs")) {
      ensureCss();
      // don't force until hash asks — except empty stage
      const stage = document.getElementById("hud-stage");
      if (!(stage && stage.children.length < 2)) return;
    } else return;
  }
  mount();
  setInterval(() => {
    if (document.documentElement.dataset.vitruvianLive === "1") void pulseLive();
  }, 4000);
}

const api = {
  v: 1,
  rna: true,
  law: LAW,
  stack: STACK_LAW,
  zones: ZONES,
  mount,
  boot,
  setZone,
  wantLive,
  legacyGlobal: "GaiaVitruvianLive",
};
register("hud-vitruvian-live", api);
(window as unknown as Record<string, unknown>)["GaiaVitruvianLive"] = api;
if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", () => boot());
else boot();
export { api as hudVitruvianLive };
