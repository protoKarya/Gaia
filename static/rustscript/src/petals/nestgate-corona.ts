/**
 * nestgate-corona — BODY corona + ecliptic wander (RNA rustScript).
 * Protein: static/js/redox/emitted/nestgate-corona.js (+ twin nestgate-corona.js)
 * Law: nestgate = BODY · HUD = SKIN · against hud.primals.eco
 */
import { Result, Ok, Err } from "@protokarya/rustscript";
import { register } from "../amalgam-bus";
import { STACK_LAW } from "../types/common";

type CoronaErr = { kind: "no_host" } | { kind: "fetch"; where: string };

type Wander = { body?: string; lon?: number };
type CoronaPayload = {
  utc?: string;
  beats?: number;
  moon_phase?: string;
  moon_lit_pct?: number;
  wander?: Wander[];
  corona_svg?: string;
  primals_alive?: number;
};

const PLANET_ART = [
  "125-gallery-pisort-reality.jpg",
  "132-backscan-eye-evolution.jpg",
  "135-backscan-mushroom-taxonomy.jpg",
  "124-gallery-engagement-engine.jpg",
  "129-smell-animal-kingdom.jpg",
  "131-smell-gut-is-instinct.jpg",
  "126-gallery-background-painter.jpg",
  "134-backscan-same-tree.jpg",
];

const st: { klein: boolean; data: CoronaPayload | null; artIdx: number; timer: number | null } = {
  klein: false,
  data: null,
  artIdx: 0,
  timer: null,
};

async function fetchCorona(): Promise<Result<CoronaPayload, CoronaErr>> {
  const where = `/api/nestgate/corona?klein=${st.klein ? "1" : "0"}`;
  try {
    const r = await fetch(where, { cache: "no-store" });
    if (!r.ok) return Err({ kind: "fetch", where });
    const d = (await r.json()) as CoronaPayload;
    // dogfood: never paint 0/15 when senses/primals know better
    if (!d.primals_alive) {
      try {
        const s = await fetch("/api/senses", { cache: "no-store" });
        if (s.ok) {
          const j = (await s.json()) as { primals_alive?: number };
          if (j.primals_alive) d.primals_alive = j.primals_alive;
        }
      } catch {
        /* keep corona */
      }
      try {
        const p = await fetch("/api/primals", { cache: "no-store" });
        if (p.ok) {
          const j = (await p.json()) as { primals_alive?: number };
          if (j.primals_alive) d.primals_alive = Math.max(d.primals_alive || 0, j.primals_alive);
        }
      } catch {
        /* keep */
      }
    }
    return Ok(d);
  } catch {
    return Err({ kind: "fetch", where });
  }
}

function paint(): void {
  const host = document.getElementById("ng-corona-stage");
  if (!host || !st.data) return;
  const d = st.data;
  const clk = document.getElementById("sn-utc");
  const hrt = document.getElementById("sn-heart");
  if (clk && d.utc) clk.textContent = d.utc;
  if (hrt) hrt.textContent = `♥ GUT · ${d.beats || 0} beats`;
  document.documentElement.dataset.nestBeats = String(d.beats || 0);
  document.documentElement.dataset.stack = String(STACK_LAW);
  document.documentElement.dataset.organBody = "nestgate";

  const artFile = PLANET_ART[st.artIdx % PLANET_ART.length];
  const wanderPills = (d.wander || [])
    .map((w) => `<span class="sn-pill" style="font-size:12px">${w.body}: ${w.lon}°</span>`)
    .join(" ");

  host.innerHTML = `
    <div class="sn-box" style="border-color:#3dcf6a66" data-organ="body" data-petal="nestgate-corona">
      <h3>
        <span>⬆ NESTGATE · BODY · GLOBE·BODY RHYTHM (${st.klein ? "TRANS ⇆ INVERTED" : "CIS ⇄ NORMAL"})</span>
        <div style="display:flex;gap:5px;flex-wrap:wrap">
          <a href="https://hud.primals.eco/senses?sovereign=1&up=1#desks" class="grx-mini-btn on">⧉ HUD SKIN</a>
          <button class="grx-mini-btn ${st.klein ? "on" : ""}" data-ng-klein="1">Klein Flip (${st.klein ? "TRANS" : "CIS"})</button>
          <button class="grx-mini-btn" data-ng-art="1">4th-Seat Planet</button>
          <a href="https://primals.eco/" class="grx-mini-btn">≈ primals</a>
        </div>
      </h3>
      <div class="sn-kv" style="margin-bottom:6px;color:#e0b45a">BODY tube · SKIN above · ${STACK_LAW}</div>
      <div class="sn-kv" style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:6px">
        <span>🌙 <b>${d.moon_phase || "?"}</b> (${d.moon_lit_pct ?? 0}% lit)</span>
        ${wanderPills}
      </div>
      <div class="sn-grid2">
        <div>${d.corona_svg || ""}</div>
        <div class="sn-box" style="display:flex;flex-direction:column;justify-content:space-between">
          <div>
            <h3><span>🎨 4th-Seat Planetary Ectoderm</span><span class="sn-pill">#${st.artIdx + 1}/${PLANET_ART.length}</span></h3>
            <img src="/paintings/${artFile}" alt="${artFile}" style="width:100%;height:190px;object-fit:cover;border-radius:8px;border:1px solid #334155"/>
          </div>
          <div class="sn-kv" style="margin-top:6px">8 layers · <code>nestgate.io</code> BODY · <b>${d.primals_alive ?? 0}/15</b> Rust Primals · <a href="/senses#primals" style="color:#86efac">dogfood roster</a></div>
        </div>
      </div>
    </div>
    <div id="sn-primals-dogfood" style="margin-top:10px"></div>
    <div id="ng-tube-layers" style="margin-top:10px"></div>`;

  const w = window as unknown as {
    GaiaTubeBoard?: { renderInto: (el: HTMLElement | null) => void };
    GaiaPrimalsDogfood?: { mount?: (h?: HTMLElement | null) => void };
  };
  if (w.GaiaPrimalsDogfood?.mount) w.GaiaPrimalsDogfood.mount(document.getElementById("sn-primals-dogfood"));
  if (w.GaiaTubeBoard) w.GaiaTubeBoard.renderInto(document.getElementById("ng-tube-layers"));
}

export async function load(): Promise<Result<void, CoronaErr>> {
  const r = await fetchCorona();
  if (!r.ok) return r as Result<void, CoronaErr>;
  st.data = r.value;
  paint();
  return Ok(undefined);
}

export function mount(host: HTMLElement | null): Result<void, CoronaErr> {
  if (!host) return Err({ kind: "no_host" });
  host.dataset.petal = "nestgate-corona";
  host.dataset.organ = "body";
  void load();
  return Ok(undefined);
}

function boot(): void {
  st.klein = location.hash.includes("klein");
  if (document.documentElement.dataset.ngCoronaBound === "1") {
    void load();
    return;
  }
  document.documentElement.dataset.ngCoronaBound = "1";
  document.addEventListener("click", (ev) => {
    const t = ev.target as HTMLElement | null;
    if (!t) return;
    if (t.closest("[data-ng-klein]")) {
      st.klein = !st.klein;
      const bus = (window as unknown as { GaiaRedoxBus?: { setKlein: (k: boolean) => void } }).GaiaRedoxBus;
      if (bus) bus.setKlein(st.klein);
      void load();
    }
    if (t.closest("[data-ng-art]")) {
      st.artIdx += 1;
      paint();
    }
  });
  void load();
  if (st.timer) window.clearInterval(st.timer);
  st.timer = window.setInterval(() => {
    void load();
  }, 15000);
  const pi = (window as unknown as { GaiaPiSenses?: { mount: (el: HTMLElement | null) => void } }).GaiaPiSenses;
  if (pi) pi.mount(document.getElementById("ng-pi-globe"));
}

const api = {
  mount,
  load,
  paint,
  legacyGlobal: "GaiaNestGateCorona",
  v: 3,
  rna: true,
};
register("nestgate-corona", api);

const w = window as unknown as Record<string, unknown>;
w.GaiaNestGateCorona = api;
if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
else boot();

export { api as nestgateCorona };
