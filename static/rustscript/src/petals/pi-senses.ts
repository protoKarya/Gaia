/**
 * pi-senses — π tube / globe senses (RNA rustScript).
 * Protein: emitted/pi-senses.js · twin static/js/redox/emitted/pi-senses.js
 */
import { Result, Ok, Err } from "@protokarya/rustscript";
import { register } from "../amalgam-bus";
import { STACK_LAW } from "../types/common";

type PiErr = { kind: "no_host" } | { kind: "fetch"; where: string };

type PiLayer = { n?: number; id?: string; r?: number; pi_label?: string; face?: string };
type PiPayload = {
  pi?: number;
  one_over_pi?: number;
  tau?: number;
  law?: string;
  fold_host?: string;
  cis_host?: string;
  sun_song_hex?: string;
  utc?: string;
  beats?: number;
  layers?: PiLayer[];
  svg?: string;
  solar_svg?: string;
  geodesic?: { atlas_svg?: string };
  gis?: { svg?: string };
  unify?: string;
  globes?: string[];
  who?: { i0?: string; i1?: string; i2?: string };
  magnet?: { kind?: string; poles?: number; not?: string; law?: string };
  triad?: { i0?: string; i1?: string; i2?: string };
};

const timers = new WeakMap<HTMLElement, number>();

async function fetchPi(): Promise<Result<PiPayload, PiErr>> {
  const where = "/api/pi";
  try {
    const r = await fetch(where, { headers: { Accept: "application/json" }, cache: "no-store" });
    if (!r.ok) return Err({ kind: "fetch", where });
    return Ok((await r.json()) as PiPayload);
  } catch {
    return Err({ kind: "fetch", where });
  }
}

function paint(el: HTMLElement, d: PiPayload): void {
  document.documentElement.dataset.stack = String(STACK_LAW);
  const lyr = (d.layers || [])
    .map((l) => {
      const fold = String(l.face || "").indexOf("FOLD") >= 0;
      return `<span class="sn-pill" style="border-color:${fold ? "#fb923c" : "#334155"};font-size:12px">L${l.n} ${l.id} r=${l.r} ${l.pi_label || ""}</span>`;
    })
    .join("");

  const who = d.who || { i0: "SHE · TERA", i1: "ME", i2: "OTHERS" };
  const magLaw =
    d.magnet?.law ||
    d.law ||
    "compass magnets · NOT a dipole · bidirectional TRI-POLE · when 2 meet on the planet TERA is the THIRD";
  el.innerHTML = `
    <div class="sn-box" style="border-color:#fb923c66" data-petal="pi-senses" data-magnet="tri-pole">
      <h3><span>π SENSES · PI BODY GATE · TRI-POLE MAGNETS</span>
        <span style="display:flex;gap:6px;flex-wrap:wrap">
          <a class="grx-vbtn active" href="https://nestgate.io/?from=pi-senses" target="_blank" rel="noopener">BODY nest ↗</a>
          <a class="grx-vbtn" href="https://hud.primals.eco/senses?sovereign=1#desks">⧉ HUD SKIN</a>
          <a class="grx-vbtn" href="https://primals.eco/">≈ primals</a>
          <a class="grx-vbtn" href="/atlas">geodesic ↗</a>
        </span>
      </h3>
      <div class="sn-kv" style="color:#86efac">${magLaw}</div>
      <div style="display:flex;flex-wrap:wrap;gap:6px;margin:6px 0">
        <span class="sn-pill" style="border-color:#f87171">i0 · ${who.i0 || "SHE · TERA"}</span>
        <span class="sn-pill" style="border-color:#60a5fa">i1 · ${who.i1 || "ME"}</span>
        <span class="sn-pill" style="border-color:#fde047">i2 · ${who.i2 || "OTHERS"}</span>
        <span class="sn-pill">poles=${d.magnet?.poles || 3} · not ${d.magnet?.not || "dipole"}</span>
      </div>
      <div class="sn-kv">π = <b>${(d.pi || 3.14159265359).toFixed(8)}</b> · 1/π = <b>${(d.one_over_pi || 0.31831).toFixed(5)}</b> · τ = ${(d.tau || 6.28).toFixed(5)}
        · fold <code>${d.fold_host || "?"}</code> · CIS <code>${d.cis_host || "?"}</code>
        · sun-song <b style="color:${d.sun_song_hex || "#fde047"}">${d.sun_song_hex || ""}</b>
        · ${d.utc || ""} · <b>${d.beats || 0}</b> beats · ${STACK_LAW}</div>
      <div style="display:flex;flex-wrap:wrap;gap:5px;margin:8px 0">${lyr}</div>
      <div class="sn-grid2">
        <div>${d.svg || ""}</div>
        <div>${d.solar_svg || ""}</div>
      </div>
      <div class="sn-grid2" style="margin-top:8px">
        <div>${(d.geodesic && d.geodesic.atlas_svg) || ""}</div>
        <div>${(d.gis && d.gis.svg) || ""}</div>
      </div>
      <div class="sn-kv" style="margin-top:8px;color:#94a3b8">${d.unify || ""} · globes: ${(d.globes || []).join(" · ")}</div>
    </div>
    <div id="pi-tube-board"></div>`;

  const w = window as unknown as { GaiaTubeBoard?: { renderInto: (el: HTMLElement | null) => void } };
  if (w.GaiaTubeBoard) w.GaiaTubeBoard.renderInto(document.getElementById("pi-tube-board"));
}

export function mount(host: HTMLElement | null): Result<void, PiErr> {
  if (!host) return Err({ kind: "no_host" });
  host.dataset.petal = "pi-senses";

  const prev = timers.get(host);
  if (prev) window.clearInterval(prev);

  const tick = async () => {
    if (!document.body.contains(host)) {
      const t = timers.get(host);
      if (t) window.clearInterval(t);
      return;
    }
    const r = await fetchPi();
    if (r.ok) paint(host, r.value);
  };

  void tick();
  timers.set(host, window.setInterval(() => {
    void tick();
  }, 8000));
  return Ok(undefined);
}

function ensurePiHost(): HTMLElement | null {
  let el = document.getElementById("ng-pi-globe");
  if (el) return el;
  const fold = document.getElementById("hud-body-klein");
  const parent = fold || document.getElementById("hud-stage") || document.querySelector("main.sn-wrap");
  if (!parent) return null;
  el = document.createElement("div");
  el.id = "ng-pi-globe";
  el.dataset.mount = "pi-senses";
  el.style.cssText = "pointer-events:auto;position:relative;z-index:43";
  parent.insertBefore(el, parent.firstChild);
  return el;
}

function shouldSkip(): boolean {
  const root = document.documentElement;
  if (root.dataset.embed === "1" || root.dataset.organ === "play") return true;
  if (document.body?.dataset.embed === "1" || document.body?.dataset.organ === "play") return true;
  if (document.body?.dataset.experimentLab) return true;
  const p = (location.pathname || "/").toLowerCase();
  if (p === "/play" || p.startsWith("/play/") || p.includes("/rooms")) return true;
  return false;
}

function boot(): void {
  // PLAY / tideGlass embeds — Numinous room owns the face; do not paint π BODY GATE over it
  if (shouldSkip()) return;
  if (document.documentElement.dataset.piSensesBound === "1") {
    const host = ensurePiHost();
    if (host) mount(host);
    return;
  }
  document.documentElement.dataset.piSensesBound = "1";
  const host = ensurePiHost();
  if (host) mount(host);
}

const api = { mount, boot, ensurePiHost, legacyGlobal: "GaiaPiSenses", v: 4, rna: true };
register("pi-senses", api);
const w = window as unknown as Record<string, unknown>;
w.GaiaPiSenses = api;
if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", () => boot());
else boot();
export { api as piSenses };
