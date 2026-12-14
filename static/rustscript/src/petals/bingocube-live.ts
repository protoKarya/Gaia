/** bingocube-live — mesh locator ⟂ FootPrint GIS edge · emits gaia-gaze (RNA). */
import { register } from "../amalgam-bus";

type Locate = { id?: string; lat?: number; lon?: number; note?: string };
type Veil = {
  primal_live?: boolean;
  latency_us?: number;
  walk_stage?: string;
  commitment_hash?: string;
  cells?: { r: number; c: number; glow?: string }[];
  modalities?: Record<string, { ask?: string; pct?: number; cells?: number; state?: string }>;
  locate?: Locate;
  footprint?: { mouth?: string };
  law?: string;
};

export type GaiaGaze = {
  ax: number;
  ay: number;
  depth: number;
  seed: string;
  x: number;
  lat?: number;
  lon?: number;
  note?: string;
  cells?: Veil["cells"];
  at: string;
  law: string;
};

const st = {
  seed: new URLSearchParams(location.search).get("seed") || "msu",
  x: parseFloat(new URLSearchParams(location.search).get("x") || "0.50") || 0.5,
  mode: "spotlight",
};

function apiUrl(): string {
  return `/api/bingocube/veil/${encodeURIComponent(st.seed)}/${st.x.toFixed(3)}/${st.mode}`;
}

function paintCube(cells: Veil["cells"]): void {
  const grid = document.getElementById("bc-cube-grid") || document.getElementById("anc-cube-grid") || document.getElementById("fb-facets");
  if (!grid) return;
  const map: Record<string, { glow?: string }> = {};
  (cells || []).forEach((c) => {
    map[`${c.r},${c.c}`] = c;
  });
  let html = "";
  for (let r = 0; r < 5; r++) {
    for (let c = 0; c < 5; c++) {
      const hit = map[`${r},${c}`];
      html += `<div class="bc-cell fb-cell" style="background:${hit?.glow || "#12141a"}"></div>`;
    }
  }
  grid.innerHTML = html;
}

function emitGaze(d: Veil): GaiaGaze {
  const m = d.modalities || {};
  const loc = d.locate || {};
  const ax = Math.max(0, Math.min(1, (Number(m.attention?.pct) || st.x * 100) / 100));
  const ay = Math.max(0, Math.min(1, (Number(m.curiosity?.cells) || 0) / 25));
  const gaze: GaiaGaze = {
    ax,
    ay,
    depth: st.x,
    seed: st.seed,
    x: st.x,
    lat: loc.lat,
    lon: loc.lon,
    note: loc.note,
    cells: d.cells,
    at: new Date().toISOString(),
    law: "Attention×Curiosity×Interaction = saccade · Gaia flyBrain steers HUD eyeball",
  };
  try {
    sessionStorage.setItem("gaiaGaze", JSON.stringify(gaze));
  } catch {
    /* ignore */
  }
  try {
    window.dispatchEvent(new CustomEvent("gaia-gaze", { detail: gaze }));
  } catch {
    /* ignore */
  }
  const Am = (window as unknown as { GaiaAmalgam?: { emit?: (k: string, v: unknown) => void } }).GaiaAmalgam;
  try {
    Am?.emit?.("gaia-gaze", gaze);
  } catch {
    /* ignore */
  }
  return gaze;
}

async function refresh(): Promise<Veil | null> {
  try {
    const d = (await (await fetch(apiUrl(), { cache: "no-store" })).json()) as Veil;
    paintCube(d.cells);
    const mod = document.getElementById("bc-mod");
    const m = d.modalities;
    if (mod && m) {
      mod.innerHTML = `<div class="sn-box"><b style="color:#38bdf8">Wave · Attention</b><div class="sn-kv">${m.attention?.ask}<br><b>${m.attention?.pct}%</b></div></div>
        <div class="sn-box"><b style="color:#fbbf24">Photon · Curiosity</b><div class="sn-kv">${m.curiosity?.ask}<br><b>${m.curiosity?.cells}</b>/25</div></div>
        <div class="sn-box"><b style="color:#a78bfa">Reaction · Interaction</b><div class="sn-kv">${m.interaction?.ask}<br><b>${m.interaction?.state}</b></div></div>`;
    }
    const fp = d.footprint?.mouth;
    const frame = document.getElementById("bc-fp") as HTMLIFrameElement | null;
    const open = document.getElementById("bc-fp-open") as HTMLAnchorElement | null;
    if (open && fp) open.href = fp;
    if (frame && fp) frame.src = fp.includes("embed=1") ? fp : `${fp}&embed=1&eye=center&pane=1`;
    const pill = document.getElementById("bc-pill");
    if (pill) pill.textContent = `${d.primal_live ? "primal LIVE" : "veil"} · ${st.seed} · x=${st.x.toFixed(2)}`;
    const meta = document.getElementById("bc-meta") || document.getElementById("anc-meta");
    const loc = d.locate || {};
    if (meta) meta.textContent = `${loc.id || "?"} · ${loc.lat}, ${loc.lon} · ${loc.note || ""}`;
    try {
      sessionStorage.setItem(
        "gaiaGisPin",
        JSON.stringify({ id: "bingoCube", lat: loc.lat, lon: loc.lon, col: "#a78bfa", href: `/bingo?seed=${st.seed}` })
      );
    } catch {
      /* ignore */
    }
    emitGaze(d);
    return d;
  } catch {
    return null;
  }
}

function boot(): void {
  if (
    !document.getElementById("bc-live") &&
    !document.getElementById("anc-cube-grid") &&
    !document.getElementById("fb-live")
  ) {
    return;
  }
  document.addEventListener("click", (ev) => {
    const t = ev.target as HTMLElement | null;
    const bx = t?.closest?.("[data-bc-x]") as HTMLElement | null;
    if (bx) {
      st.x = parseFloat(bx.getAttribute("data-bc-x") || "0.5") || 0.5;
      void refresh();
    }
    const bs = t?.closest?.("[data-bc-seed]") as HTMLElement | null;
    if (bs) {
      st.seed = bs.getAttribute("data-bc-seed") || "msu";
      void refresh();
    }
  });
  void refresh();
  setInterval(() => void refresh(), 12000);
}

const api = { mount: boot, boot, refresh, emitGaze, state: st, v: 2, legacyGlobal: "GaiaBingoLive" };
register("bingocube-live", api);
(window as unknown as { GaiaBingoLive?: typeof api }).GaiaBingoLive = api;
if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
else boot();
export { api as bingocubeLive };
