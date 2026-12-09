/**
 * epitope-sort — alpha < epitope < tense (coGen #14 / Paper 48) (RNA).
 * Protein: emitted/epitope-sort.js
 * Detroit/tuebor/publicRecord living-game sort · feeds HIIT zones + clutch mesh
 */
import { register } from "../amalgam-bus";
import { STACK_LAW } from "../types/common";

export type SortLane = "oral" | "written" | "lossy";
export type SortLevel = "alpha" | "epitope" | "tense";

export function laneOf(href: string): SortLane {
  if (/water|nestgate|maze|mesh|hud\.|senses/i.test(href)) return "oral";
  if (/wiki|anderson|alexandria|detroit|spore|clutch|tuebor|publicrecord/i.test(href)) return "written";
  return "lossy";
}

/** Compression law: H(D|tense) < H(D|epitope) < H(D|alpha) */
export function levelOf(kind: string): SortLevel {
  const k = String(kind || "").toLowerCase();
  if (/is|was|will|tense|temporal/.test(k)) return "tense";
  if (/epitope|behavior|cluster|membrane|hiit|sprint|tempo|recovery/.test(k)) return "epitope";
  return "alpha";
}

export function bitsHint(level: SortLevel): number {
  if (level === "tense") return 1.2;
  if (level === "epitope") return 2.4;
  return 4.8;
}

export function paint(host?: HTMLElement | null): HTMLElement | null {
  const el = host || document.getElementById("sn-epitope");
  if (!el) return null;
  el.hidden = false;
  el.innerHTML = `
    <div style="font:10px/1.3 ui-monospace,monospace;color:#fdba74;margin:4px 0">
      <b>EPITOPE SORT</b>
      <span style="color:#64748b"> alpha &lt; epitope &lt; tense · ${STACK_LAW}</span>
    </div>
    <div style="display:flex;flex-wrap:wrap;gap:4px">
      <span class="grx-vbtn" style="font-size:9px">α ${bitsHint("alpha").toFixed(1)}b</span>
      <span class="grx-vbtn" style="font-size:9px">epitope ${bitsHint("epitope").toFixed(1)}b</span>
      <span class="grx-vbtn" style="font-size:9px">tense ${bitsHint("tense").toFixed(1)}b</span>
    </div>
    <p style="margin:4px 0 0;font:9px ui-monospace,monospace">
      <a class="grx-vbtn" href="https://protokarya.github.io/sporePrint/cogen/epitope-sort-compression/">coGen #14 ↗</a>
      <a class="grx-vbtn" href="https://tuebor.primals.eco/">tuebor sort ↗</a>
      <a class="grx-vbtn" href="https://detroit.primals.eco/">detroit ↗</a>
    </p>`;
  return el;
}

function boot(): void {
  paint();
}

const api = {
  v: 3,
  rna: true,
  laneOf,
  levelOf,
  bitsHint,
  paint,
  boot,
  stack: STACK_LAW,
  legacyGlobal: "GaiaEpitope",
};
register("epitope-sort", api);
const w = window as unknown as Record<string, unknown>;
w.GaiaEpitope = api;
if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", () => setTimeout(boot, 500));
else setTimeout(boot, 500);
export { api as epitopeSort };
