/**
 * earth-goggles — FULL GOGGLES OF EARTH · Gaia from above (RNA).
 * Protein: emitted/earth-goggles.js
 * Ingests FootPrint reality + NUCLEUS dogfood into #hud-ouroboros / unify EARTH.
 * LAW: raw IP = data leak · π IP · GAIA@HOME · nestgate.io only in chrome.
 */
import { register } from "../amalgam-bus";
import { STACK_LAW } from "../types/common";

const LAW =
  "FULL GOGGLES OF EARTH · view of Gaia from ABOVE · FootPrint BELOW · NUCLEUS dogfood · nestgate.io BODY";

type UnifyApi = { setView?: (root: HTMLElement | null, v: string) => void; boot?: () => void };
type LithoApi = { boot?: () => void; reloadHome?: () => Promise<unknown> };
type FootApi = { mount?: (h: HTMLElement | null) => void; fpEmbed?: () => string };
type BodyOrigin = {
  fpEmbed?: (o?: Record<string, string>) => string;
  nestgateUrl?: () => string;
  organismIp?: () => string;
};

function ensureCss(): void {
  if (document.getElementById("earth-goggles-css")) return;
  const s = document.createElement("style");
  s.id = "earth-goggles-css";
  s.textContent = [
    "html[data-goggles='1'] #hud-ouroboros,body.sn-earth-focus #hud-ouroboros{",
    "min-height:72vh;background:radial-gradient(ellipse at 50% 35%,#0b1a2e 0%,#050912 55%,#020408 100%)}",
    "#earth-goggles-chrome{position:relative;z-index:35;display:flex;flex-wrap:wrap;gap:6px;",
    "align-items:center;margin:10px 12px;padding:8px 10px;border-radius:12px;",
    "background:rgba(5,9,18,.88);border:1px solid #38bdf855;color:#e0f2fe;",
    "font:11px/1.35 ui-monospace,monospace}",
    "#earth-goggles-chrome b{color:#7dd3fc;letter-spacing:.06em}",
    "#earth-goggles-chrome .sn-pill{border:1px solid #38bdf844;border-radius:999px;padding:2px 8px;color:#a5f3fc}",
    "#earth-goggles-chrome a{color:#86efac;text-decoration:none;border:1px solid #86efac44;border-radius:999px;padding:3px 10px}",
    "#earth-goggles-frame{position:relative;z-index:28;width:min(96vw,1100px);height:min(58vh,640px);",
    "margin:0 auto 12px;border:1px solid #2dd4bf44;border-radius:14px;overflow:hidden;background:#000;",
    "box-shadow:0 0 60px #0ea5e933}",
    "#earth-goggles-frame iframe{width:100%;height:100%;border:0}",
  ].join("");
  document.head.appendChild(s);
}

function nestHref(): string {
  const B = (window as unknown as { GaiaBodyOrigin?: BodyOrigin }).GaiaBodyOrigin;
  const n = B?.nestgateUrl?.() || "https://nestgate.io/";
  return /nestgate\.io/i.test(n) ? n : "https://nestgate.io/";
}

function wantMsu(): boolean {
  const h = (location.hash || "").replace(/^#/, "").toLowerCase();
  const q = new URLSearchParams(location.search);
  return q.get("msu") === "1" || ["university", "forehead", "gaiau", "msu"].includes(h);
}

function fpEmbed(): string {
  const B = (window as unknown as { GaiaBodyOrigin?: BodyOrigin }).GaiaBodyOrigin;
  const q: Record<string, string> = {
    eye: "center",
    goggles: "1",
    trueLocal: "1",
    embed: "1",
    suppressGuide: "1",
  };
  if (wantMsu()) {
    q.lat = "42.7010";
    q.lon = "-84.4822";
    q.zoom = "15";
    q.anchor = "msu";
    q.forehead = "1";
  }
  return (
    B?.fpEmbed?.(q) ||
    `http://192.168.4.248:3002/?${Object.entries(q)
      .map(([k, v]) => `${encodeURIComponent(k)}=${encodeURIComponent(v)}`)
      .join("&")}`
  );
}

function chrome(host: HTMLElement): HTMLElement {
  let row = document.getElementById("earth-goggles-chrome") as HTMLElement | null;
  if (!row) {
    row = document.createElement("div");
    row.id = "earth-goggles-chrome";
    host.insertBefore(row, host.firstChild);
  }
  const org =
    (window as unknown as { GaiaBodyOrigin?: BodyOrigin }).GaiaBodyOrigin?.organismIp?.() || "o.69.0.96.O";
  row.innerHTML = `
    <b>GOGGLES · EARTH FROM ABOVE</b>
    <span class="sn-pill">GAIA@HOME · ${org}</span>
    <span class="sn-pill">π.house</span>
    <a href="${nestHref()}" rel="noopener">nestgate.io BODY</a>
    <a href="https://gaia.primals.eco/" rel="noopener">FOREHEAD · gaia</a>
    <a href="/senses#university">university</a>
    <a href="/senses#earth">EARTH</a>
    <a href="/senses?unify=earth#ouroboros">unify EARTH</a>
    <a href="/senses?unify=fp&msu=1#earth">FootPrint · MSU</a>
    <span class="sn-pill">${wantMsu() ? "MSU 42.7010°N" : "π.house"}</span>
    <span class="sn-pill" id="eg-nucleus">NUCLEUS …</span>`;
  return row;
}

function frame(host: HTMLElement): HTMLIFrameElement {
  let wrap = document.getElementById("earth-goggles-frame") as HTMLElement | null;
  if (!wrap) {
    wrap = document.createElement("div");
    wrap.id = "earth-goggles-frame";
    host.appendChild(wrap);
  }
  let ifr = wrap.querySelector("iframe") as HTMLIFrameElement | null;
  if (!ifr) {
    ifr = document.createElement("iframe");
    ifr.title = "FootPrint · Gaia from above";
    ifr.allow = "autoplay";
    wrap.appendChild(ifr);
  }
  if (!ifr.dataset.gogglesSrc) {
    ifr.dataset.gogglesSrc = "1";
    ifr.src = fpEmbed();
  }
  return ifr;
}

async function tagNucleus(): Promise<void> {
  const el = document.getElementById("eg-nucleus");
  if (!el) return;
  try {
    const r = await fetch("/api/senses", { cache: "no-store" });
    const j = (await r.json()) as { primals_alive?: number; gate?: string };
    el.textContent = `NUCLEUS ${j.primals_alive || 0} · ${j.gate || "GAIA@HOME"}`;
  } catch {
    el.textContent = "NUCLEUS · —";
  }
}

export function mount(host: HTMLElement | null): void {
  if (!host) return;
  ensureCss();
  document.documentElement.dataset.goggles = "1";
  document.body.classList.add("sn-earth-focus", "sn-earth-public");
  host.dataset.petal = "earth-goggles";
  host.dataset.law = LAW;
  chrome(host);
  frame(host);

  const Unify = (window as unknown as { GaiaUnifyOne?: UnifyApi }).GaiaUnifyOne;
  Unify?.setView?.(document.getElementById("hud-aperture-cross"), "earth");

  const Litho = (window as unknown as { GaiaLithosphere?: LithoApi }).GaiaLithosphere;
  void Litho?.reloadHome?.();

  const Foot = (window as unknown as { GaiaFootLive?: FootApi }).GaiaFootLive;
  Foot?.mount?.(document.getElementById("sn-footprint-live"));

  const Willis = (window as unknown as { GaiaWillisChorus?: { mount?: (h?: HTMLElement | null) => void } })
    .GaiaWillisChorus;
  Willis?.mount?.(document.getElementById("sn-willis-chorus"));

  void tagNucleus();
}

function wantGoggles(): boolean {
  const h = (location.hash || "").replace(/^#/, "").toLowerCase();
  const q = new URLSearchParams(location.search);
  if (q.get("goggles") === "1" || q.get("unify") === "earth" || q.get("unify") === "fp") return true;
  return ["earth", "goggles", "ouroboros", "globe", "fp"].includes(h);
}

function boot(): void {
  ensureCss();
  const ouro = document.getElementById("hud-ouroboros");
  if (!ouro) return;
  if (!wantGoggles() && !document.body.classList.contains("sn-earth-focus")) return;
  mount(ouro);
}

const api = {
  v: 1,
  rna: true,
  mount,
  boot,
  law: LAW,
  stack: STACK_LAW,
  legacyGlobal: "GaiaEarthGoggles",
};
register("earth-goggles", api);
(window as unknown as Record<string, unknown>)["GaiaEarthGoggles"] = api;
if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", () => boot());
else boot();
export { api as earthGoggles };
