/**
 * primals-dogfood — review ALL 15 Rust Primals · NUCLEUS live (RNA).
 * Protein: emitted/primals-dogfood.js
 * LAW: dogfood our work · JS→rustScript→RS · raw IP = leak · π / nestgate.io only in chrome.
 */
import { register } from "../amalgam-bus";
import { STACK_LAW } from "../types/common";

const LAW =
  "15 Rust Primals · NUCLEUS dogfood · hunt JS/PY/π → rustScript → RS · nestgate.io BODY";

const CANON = [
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
  "toadStool",
];

type Row = { id?: string; alive?: boolean; ribo?: boolean; g65?: boolean; pid?: number; latency_us?: number };

type Roster = {
  primals_alive?: number;
  primals_total?: number;
  capabilities?: number;
  roster?: Row[];
  law?: string;
};

function ensureCss(): void {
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
    "#sn-primals-dogfood .pd-actions a{color:#86efac;border:1px solid #86efac44;border-radius:999px;padding:3px 10px;text-decoration:none}",
  ].join("");
  document.head.appendChild(s);
}

function hostEl(): HTMLElement {
  let el = document.getElementById("sn-primals-dogfood");
  if (el) return el;
  el = document.createElement("section");
  el.id = "sn-primals-dogfood";
  el.setAttribute("data-petal", "primals-dogfood");
  el.setAttribute("aria-label", "15 Rust Primals dogfood roster");
  const stage =
    document.getElementById("ng-corona-stage") ||
    document.getElementById("hud-stage") ||
    document.getElementById("hud-one") ||
    document.querySelector("main") ||
    document.body;
  stage.appendChild(el);
  return el;
}

function paint(d: Roster, atomic?: number): void {
  ensureCss();
  const el = hostEl();
  const rows: Row[] =
    d.roster && d.roster.length
      ? d.roster
      : CANON.map((id) => ({ id, alive: false }));
  const alive = Number(d.primals_alive ?? rows.filter((r) => r.alive).length);
  const total = Number(d.primals_total || 15);
  const pillCls = alive > 0 ? "pd-pill" : "pd-pill bad";
  el.innerHTML = `
    <div class="pd-head">
      <b>🦀 15 RUST PRIMALS · DOGFOOD</b>
      <span class="${pillCls}">${alive}/${total} alive</span>
      <span class="pd-pill">${d.capabilities || "—"} caps</span>
      ${atomic != null ? `<span class="pd-pill">atomic ${atomic.toLocaleString()}</span>` : ""}
    </div>
    <p class="pd-law">${d.law || LAW} · ${STACK_LAW}</p>
    <div class="pd-grid">
      ${rows
        .map((r) => {
          const id = r.id || "?";
          const on = !!r.alive;
          return `<div class="pd-card ${on ? "on" : "off"}" title="${id}">
            <div class="id">${on ? "●" : "○"} ${id}</div>
            <div class="meta">${on ? "alive" : "down"} · ${r.latency_us ?? "—"}µs${r.g65 ? " · G65" : ""}${r.ribo ? " · ribo" : ""}</div>
          </div>`;
        })
        .join("")}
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
    <div id="pd-hunt" class="pd-law" style="margin-top:.55rem">redox hunt …</div>`;
  void fillHunt();
}

async function fillHunt(): Promise<void> {
  const el = document.getElementById("pd-hunt");
  if (!el) return;
  try {
    const r = await fetch("/api/redox", { cache: "no-store" });
    if (!r.ok) {
      el.textContent = "redox hunt offline";
      return;
    }
    const j = (await r.json()) as {
      emitted_js?: number;
      runtime_pi?: number;
      py_fossils_eaten?: number;
      queue?: { id?: string; status?: string; kind?: string }[];
      next?: string[];
    };
    const q = (j.queue || []).slice(0, 8)
      .map((x) => `${x.status || "?"}·${x.id || "?"}`)
      .join(" · ");
    el.textContent = `HUNT emitted=${j.emitted_js ?? "—"} · .pi=${j.runtime_pi ?? "—"} · py_eaten=${j.py_fossils_eaten ?? "—"} · ${q}`;
  } catch {
    el.textContent = "redox hunt fetch fail";
  }
}

async function fetchRoster(): Promise<{ roster: Roster; atomic?: number }> {
  let roster: Roster = { primals_alive: 0, primals_total: 15, roster: [] };
  let atomic: number | undefined;
  try {
    const r = await fetch("/api/primals", { cache: "no-store" });
    if (r.ok) roster = (await r.json()) as Roster;
  } catch {
    /* fall through */
  }
  try {
    const s = await fetch("/api/senses", { cache: "no-store" });
    if (s.ok) {
      const j = (await s.json()) as {
        primals_alive?: number;
        capabilities?: number;
        tower_atomic?: { atomic_ingested?: number };
      };
      if (!roster.primals_alive && j.primals_alive) roster.primals_alive = j.primals_alive;
      if (!roster.capabilities && j.capabilities) roster.capabilities = j.capabilities;
      atomic = j.tower_atomic?.atomic_ingested;
    }
  } catch {
    /* ignore */
  }
  if (!roster.roster || !roster.roster.length) {
    roster.roster = CANON.map((id) => ({ id, alive: (roster.primals_alive || 0) > 0 }));
  }
  return { roster, atomic };
}

export async function mount(host?: HTMLElement | null): Promise<void> {
  if (host) host.id = host.id || "sn-primals-dogfood";
  ensureCss();
  const { roster, atomic } = await fetchRoster();
  paint(roster, atomic);
}

function want(): boolean {
  const h = (location.hash || "").replace(/^#/, "").toLowerCase();
  return ["primals", "nucleus", "dogfood", "roster"].includes(h);
}

function boot(): void {
  ensureCss();
  if (want() || document.getElementById("ng-corona-stage") || document.getElementById("hud-stage")) {
    void mount();
  }
}

const api = {
  v: 1,
  rna: true,
  mount,
  boot,
  law: LAW,
  canon: CANON,
  stack: STACK_LAW,
  legacyGlobal: "GaiaPrimalsDogfood",
};
register("primals-dogfood", api);
(window as unknown as Record<string, unknown>)["GaiaPrimalsDogfood"] = api;
if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", () => boot());
else boot();
export { api as primalsDogfood };
