/**
 * hiit-cadence — OSINT HIIT zones for the living investigation game (RNA).
 * Protein: emitted/hiit-cadence.js
 * Sources: detroit/tuebor publicRecord · OSINT_HIIT_PASS · membrane permeability · gorilla stride
 *
 * Zones (burst / rest cadence — adversary escalates cost; gorilla cost stays constant):
 *   RECOVERY — high-permeability lattice (LARA, OTIS, dockets) · low revelation alone
 *   TEMPO    — medium membranes (campaign finance × governance)
 *   SPRINT   — cross-membrane correlation / low-permeability surface · denormalize
 */
// @ts-nocheck
import { register } from "../amalgam-bus";
import { STACK_LAW } from "../types/common";

export type HiitZone = "RECOVERY" | "TEMPO" | "SPRINT";

type EdgeHint = {
  id: string;
  label: string;
  membranes: string[];
  zone: HiitZone;
  score: number;
  record?: string;
};

/** Detroit / tuebor / publicRecord training edges — public-record only. */
const EDGES: EdgeHint[] = [
  {
    id: "lara-lattice",
    label: "LARA entity lattice",
    membranes: ["lara"],
    zone: "RECOVERY",
    score: 0.22,
    record: "https://detroit.primals.eco/",
  },
  {
    id: "otis-ichat",
    label: "OTIS / ICHAT criminal search",
    membranes: ["criminal"],
    zone: "RECOVERY",
    score: 0.28,
    record: "https://detroit.primals.eco/",
  },
  {
    id: "pac-board",
    label: "Campaign finance × board seat",
    membranes: ["campaign", "governance"],
    zone: "TEMPO",
    score: 0.55,
    record: "https://tuebor.primals.eco/",
  },
  {
    id: "lara-governance",
    label: "LARA × school/governance board",
    membranes: ["lara", "governance"],
    zone: "SPRINT",
    score: 0.82,
    record: "https://detroit.primals.eco/network/",
  },
  {
    id: "money-board",
    label: "990 / money flow × board capture",
    membranes: ["money", "governance"],
    zone: "SPRINT",
    score: 0.91,
    record: "https://clutch.primals.eco/",
  },
  {
    id: "wilk-vehicles",
    label: "Dark-money vehicle formation (Wilk/Dykema pattern)",
    membranes: ["lara", "campaign", "power"],
    zone: "SPRINT",
    score: 0.94,
    record: "https://detroit.primals.eco/",
  },
  {
    id: "enforcement-bridge",
    label: "Detroit actor ↔ tuebor enforcement bridge",
    membranes: ["criminal", "enforcement", "detroit", "tuebor"],
    zone: "SPRINT",
    score: 0.88,
    record: "https://tuebor.primals.eco/",
  },
];

const ZONE_COLOR: Record<HiitZone, string> = {
  RECOVERY: "#67e8f9",
  TEMPO: "#fde047",
  SPRINT: "#f87171",
};

export function scoreEdge(membranes: string[]): { zone: HiitZone; score: number } {
  const m = new Set((membranes || []).map((x) => String(x).toLowerCase()));
  const cross = m.size >= 2;
  const low = ["money", "power", "enforcement"].some((k) => m.has(k));
  if (cross && low) return { zone: "SPRINT", score: 0.9 };
  if (cross) return { zone: "TEMPO", score: 0.6 };
  if (m.has("lara") || m.has("criminal") || m.has("docket")) return { zone: "RECOVERY", score: 0.25 };
  return { zone: "TEMPO", score: 0.45 };
}

export function nextBurst(n = 3): EdgeHint[] {
  return EDGES.slice()
    .sort((a, b) => b.score - a.score)
    .slice(0, Math.max(1, n));
}

export function paint(host?: HTMLElement | null): HTMLElement | null {
  const el =
    host ||
    document.getElementById("sn-hiit") ||
    document.getElementById("sn-clutch-pane");
  if (!el) return null;
  let box = document.getElementById("sn-hiit");
  if (!box) {
    box = document.createElement("div");
    box.id = "sn-hiit";
    box.setAttribute("data-petal", "hiit-cadence");
    box.setAttribute("data-game", "living");
    if (el.id === "sn-clutch-pane") el.appendChild(box);
    else el.insertBefore(box, el.firstChild);
  }
  const bursts = nextBurst(4);
  box.innerHTML = `
    <div style="margin:6px 0 4px;font:10px/1.3 ui-monospace,monospace;color:#99f6e4">
      <b style="color:#5eead4">HIIT · living game</b>
      <span style="color:#64748b"> burst → rest → burst · epitope sort feeds zones · ${STACK_LAW}</span>
    </div>
    <div style="display:flex;flex-wrap:wrap;gap:4px;margin:4px 0 8px">
      ${(["RECOVERY", "TEMPO", "SPRINT"] as HiitZone[])
        .map(
          (z) =>
            `<span style="border:1px solid ${ZONE_COLOR[z]}66;color:${ZONE_COLOR[z]};border-radius:999px;padding:1px 8px;font:9px ui-monospace,monospace">${z}</span>`,
        )
        .join("")}
    </div>
    <ol style="margin:0;padding-left:1.1rem;font:10.5px/1.35 ui-monospace,monospace;color:#cbd5e1">
      ${bursts
        .map(
          (e) =>
            `<li style="margin:3px 0"><span style="color:${ZONE_COLOR[e.zone]}">${e.zone}</span> · <b>${e.label}</b>
            <span style="color:#64748b">[${e.membranes.join("×")}]</span>
            ${e.record ? `<a href="${e.record}" style="color:#7dd3fc;margin-left:4px">record ↗</a>` : ""}</li>`,
        )
        .join("")}
    </ol>
    <p style="margin:6px 0 0;font:9.5px ui-monospace,monospace;color:#64748b">
      epitope-sort · investigation-game · detroit/tuebor/publicRecord · no PII · journal stays local
    </p>`;
  return box;
}

function boot(): void {
  try {
    if (new URLSearchParams(location.search).get("pane") === "1") return;
    if (window !== window.top) return;
  } catch {
    /* ignore */
  }
  paint();
  try {
    window.dispatchEvent(
      new CustomEvent("gaia-hiit", { detail: { bursts: nextBurst(4), law: "HIIT cadence · living game" } }),
    );
  } catch {
    /* ignore */
  }
}

const api = {
  v: 2,
  rna: true,
  EDGES,
  scoreEdge,
  nextBurst,
  paint,
  boot,
  stack: STACK_LAW,
  legacyGlobal: "GaiaHiit",
};
register("hiit-cadence", api);
(window as unknown as Record<string, unknown>).GaiaHiit = api;
if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", () => setTimeout(boot, 700));
else setTimeout(boot, 700);
export { api as hiitCadence };
