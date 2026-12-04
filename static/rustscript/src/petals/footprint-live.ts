/**
 * footprint-live — FootPrint CAD pore + NUCLEUS dogfood → HUD (RNA).
 * Protein: emitted/footprint-live.js
 * LAW: raw IP = data leak · chrome shows π / GAIA@HOME / nestgate.io only.
 */
import { register } from "../amalgam-bus";
import { STACK_LAW } from "../types/common";

const LAW =
  "FootPrint LIVE · MY POINT = REALITY · GAIA@HOME · π.house · nestgate.io BODY · NUCLEUS dogfood → HUD goggles";

type BodyOrigin = {
  fpUrl?: () => string;
  fpEmbed?: (o?: Record<string, string>) => string;
  fpApiHome?: () => string;
  nestgateUrl?: () => string;
  organismIp?: () => string;
  hostToPi?: (h: string) => string;
};

function body(): BodyOrigin {
  return (window as unknown as { GaiaBodyOrigin?: BodyOrigin }).GaiaBodyOrigin || {};
}

function fpBase(): string {
  return body().fpUrl?.() || "http://192.168.4.248:3002/";
}

function wantMsu(): boolean {
  const h = (location.hash || "").replace(/^#/, "").toLowerCase();
  return ["university", "forehead", "gaiau", "gaia", "msu"].includes(h);
}

function fpEmbed(): string {
  const msu = wantMsu();
  const q: Record<string, string> = {
    eye: "center",
    pane: "1",
    suppressGuide: "1",
    trueLocal: "1",
    embed: "1",
    goggles: "1",
  };
  if (msu) {
    q.lat = "42.7010";
    q.lon = "-84.4822";
    q.zoom = "15";
    q.anchor = "msu";
    q.forehead = "1";
  }
  return (
    body().fpEmbed?.(q) ||
    `${fpBase()}?${Object.entries(q)
      .map(([k, v]) => `${encodeURIComponent(k)}=${encodeURIComponent(v)}`)
      .join("&")}`
  );
}

function nestHref(): string {
  const n = body().nestgateUrl?.() || "https://nestgate.io/";
  return /nestgate\.io/i.test(n) ? n : "https://nestgate.io/";
}

async function probe(url: string): Promise<{ ok: boolean; status: number }> {
  try {
    const r = await fetch(url, { method: "GET", cache: "no-store", mode: "cors" });
    return { ok: r.ok, status: r.status };
  } catch {
    return { ok: false, status: 0 };
  }
}

async function nucleusPulse(): Promise<{ alive: number; gate: string }> {
  try {
    const r = await fetch("/api/senses", { cache: "no-store" });
    if (!r.ok) return { alive: 0, gate: "—" };
    const j = (await r.json()) as { primals_alive?: number; gate?: string };
    return { alive: Number(j.primals_alive) || 0, gate: String(j.gate || "GAIA@HOME") };
  } catch {
    return { alive: 0, gate: "—" };
  }
}

export function mount(host: HTMLElement | null): void {
  if (!host) return;
  host.dataset.petal = "footprint-live";
  host.dataset.law = "pi-ip-only";
  const org = body().organismIp?.() || "o.69.0.96.O";
  host.innerHTML = `
    <div class="sn-box fp-live" style="border-color:#2dd4bf55">
      <h3><span>FOOTPRINT · LIVE</span><span class="sn-pill">π.house · GAIA@HOME</span>${wantMsu() ? '<span class="sn-pill">MSU ANCHOR</span>' : ""}</h3>
      <p class="sn-kv">${LAW} · ${STACK_LAW}${wantMsu() ? " · FOREHEAD pin 42.7010°N 84.4822°W · over MSU" : ""}</p>
      <div class="fp-live-chrome" style="display:flex;flex-wrap:wrap;gap:6px;margin:8px 0">
        <a class="grx-vbtn" href="${nestHref()}" rel="noopener">BODY · nestgate.io</a>
        <a class="grx-vbtn" href="/senses#earth">EARTH goggles</a>
        <a class="grx-vbtn" href="/senses#university">FOREHEAD · university</a>
        <a class="grx-vbtn" href="/senses#willis">Willis chorus</a>
        <a class="grx-vbtn" href="/api/willis">/api/willis</a>
        <a class="grx-vbtn" href="/api/gis/mesh">mesh weave</a>
        <a class="grx-vbtn" href="/senses?unify=fp#earth">FootPrint unify</a>
        <a class="grx-vbtn hot" href="${fpEmbed()}" rel="noopener">FootPrint · ${wantMsu() ? "over MSU" : "π.house"}</a>
        <span class="sn-pill" id="fp-live-pulse">NUCLEUS …</span>
        <span class="sn-pill" id="fp-live-health">pore …</span>
      </div>
      <iframe class="fp-live-frame" title="FootPrint · GAIA@HOME" src="${fpEmbed()}"
        style="width:100%;min-height:52vh;border:1px solid #2dd4bf33;border-radius:10px;background:#050302"></iframe>
      <p class="sn-kv" style="margin-top:6px">organism ${org} · water π IP · no raw octets in chrome</p>
    </div>`;

  void (async () => {
    const pulse = await nucleusPulse();
    const el = host.querySelector("#fp-live-pulse");
    if (el) el.textContent = `NUCLEUS ${pulse.alive} · ${pulse.gate}`;
    const health = await probe(fpBase());
    const h = host.querySelector("#fp-live-health");
    if (h) h.textContent = health.ok ? `pore · π.house · ${health.status}` : "pore · offline · use nestgate.io";
  })();
}

function boot(): void {
  const host =
    document.getElementById("sn-footprint-live") ||
    document.getElementById("fp-live-host") ||
    document.querySelector("[data-mount='footprint-live']");
  if (host instanceof HTMLElement) mount(host);
  // inject into ouroboros when earth/goggles focus
  const ouro = document.getElementById("hud-ouroboros");
  if (ouro && (location.hash === "#earth" || location.hash === "#goggles" || location.hash === "#fp")) {
    let box = document.getElementById("sn-footprint-live");
    if (!box) {
      box = document.createElement("div");
      box.id = "sn-footprint-live";
      box.style.cssText = "position:relative;z-index:30;margin:1rem;max-width:960px";
      ouro.appendChild(box);
    }
    mount(box);
  }
}

const api = {
  v: 3,
  rna: true,
  mount,
  boot,
  fpBase,
  fpEmbed,
  nestHref,
  legacyGlobal: "GaiaFootLive",
  stack: STACK_LAW,
  law: LAW,
};
register("footprint-live", api);
const w = window as unknown as Record<string, unknown>;
if (!w["GaiaFootLive"]) w["GaiaFootLive"] = api;
if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", () => boot());
else boot();
export { api as footprintLive };
