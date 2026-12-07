/**
 * hud-body-origin — ALL localhost → GAIA@HOME = o.69.0.96.O (RNA).
 * Protein: emitted/hud-body-origin.js
 */
import { register } from "../amalgam-bus";
import { STACK_LAW } from "../types/common";

type Sphere = { id?: string; ip?: string; pi?: string; role?: string; evolves_to?: string };
type Cfg = {
  family_id?: string;
  organism_ip?: string;
  organism_glyph?: string;
  localhost_for_all?: string;
  athome?: { name?: string; ip?: string; collapse?: string };
  pi?: { veil?: string; house?: string; body?: string; desk?: string; brain?: string };
  body?: {
    ip?: string;
    pi?: string;
    http?: string;
    https?: string;
    hud?: string;
    nestgate?: string;
  };
  brain?: { ip?: string; pi?: string; http?: string };
  desk?: { ip?: string; pi?: string };
  footprint?: {
    ip?: string;
    url?: string;
    embed?: string;
    lan?: string;
    athome?: string;
    api_home?: string;
    ide?: boolean;
    globe?: boolean;
    rustscript?: string;
  };
  piLan?: Record<string, string>;
  pi_gates?: Record<string, string>;
  spheres?: Record<string, Sphere>;
  wan?: { public?: string; hud?: string };
};

const ORGANISM = "o.69.0.96.O";
const FALLBACK: Cfg = {
  family_id: "gaia-pi",
  organism_ip: ORGANISM,
  organism_glyph: "o . 6 9 . 0 . 9 6 . O",
  localhost_for_all: ORGANISM,
  athome: { name: "GAIA@HOME", ip: ORGANISM, collapse: "http://192.168.4.248:8080/?at=home" },
  pi: {
    veil: "3.14~~~~~~~",
    house: "π.house",
    body: "π.43.38.32",
    desk: "π.69.39.93",
    brain: "π.82.9.74",
  },
  body: {
    ip: "192.168.4.147",
    pi: "π.43.38.32",
    http: "http://192.168.4.147:8080",
    https: "https://192.168.4.147:8443",
    hud: "http://192.168.4.147:8080/static/dual-ide.htm",
    nestgate: "https://nestgate.io/",
  },
  brain: { ip: "192.168.4.244", pi: "π.82.9.74", http: "http://192.168.4.244:8080" },
  desk: { ip: "192.168.4.100", pi: "π.69.39.93" },
  footprint: {
    ip: "192.168.4.114",
    /** CIS mesh window onto ONE FootPrint continuum (biomegate true · Willis WAN) */
    url: "https://footprint.primals.eco/footprint/",
    embed:
      "https://footprint.primals.eco/footprint/?view=globe&keepView=1&suppressGuide=1&embed=1&goggles=1&cis=1",
    lan: "https://footprint.primals.eco/",
    athome: "https://footprint.primals.eco/?view=local&keepView=1",
    api_home: "https://footprint.primals.eco/footprint/",
    ide: true,
    globe: true,
    rustscript: "CIS shared view · FootPrint one object continuum",
  },
  piLan: {
    self_ip: ORGANISM,
    self_gate: "GAIA@HOME",
    organism_ip: ORGANISM,
    northGate: "192.168.4.147",
    eastGate: "192.168.4.248",
    brain: "192.168.4.244",
    blueGate: "192.168.4.100",
  },
  spheres: {
    organism: { id: "GAIA@HOME", ip: ORGANISM, pi: "3.14~~~~~~~", role: "localhost for ALL" },
    northGate: { ip: "192.168.4.147", pi: "π.43.38.32" },
    eastGate: { ip: "192.168.4.244", pi: "π.82.9.74" },
    eastFace: { ip: "192.168.4.248", pi: "π.house" },
    blueGate: { ip: "192.168.4.100", pi: "π.69.39.93" },
    sporeGate: { ip: "192.168.4.3", pi: "π.86.20.89" },
    grapheneGate: { ip: "192.168.4.104", pi: "π.50.28.84" },
    wan: { ip: "162.226.225.148", pi: "π.wan" },
    loopback: { ip: "127.0.0.1", evolves_to: ORGANISM },
    localhost: { ip: "localhost", evolves_to: ORGANISM },
  },
  wan: { public: "162.226.225.148", hud: "https://hud.primals.eco" },
};

const LOOP_RE = /^(127\.0\.0\.1|localhost|\[::1\]|::1)$/i;
const LOOP_IN_URL = /^https?:\/\/(127\.0\.0\.1|localhost|\[::1\])(:\d+)?/i;
const state: { cfg: Cfg; ready: boolean; evolved: number; observer: MutationObserver | null } = {
  cfg: FALLBACK,
  ready: false,
  evolved: 0,
  observer: null,
};

export function organismIp(): string {
  return state.cfg.organism_ip || ORGANISM;
}
export function bodyIp(): string {
  return (state.cfg.body && state.cfg.body.ip) || FALLBACK.body!.ip!;
}
export function bodyHttp(): string {
  return (state.cfg.body && state.cfg.body.http) || FALLBACK.body!.http!;
}
export function nestgateUrl(): string {
  return (state.cfg.body && state.cfg.body.nestgate) || FALLBACK.body!.nestgate!;
}
export function piVeil(): string {
  return (state.cfg.pi && state.cfg.pi.veil) || FALLBACK.pi!.veil!;
}
export function bodyPi(): string {
  return (state.cfg.body && state.cfg.body.pi) || FALLBACK.pi!.body!;
}
export function spheres(): Record<string, Sphere> {
  return state.cfg.spheres || FALLBACK.spheres || {};
}
export function isLoopHost(h: string): boolean {
  return !!h && LOOP_RE.test(String(h).trim());
}
export function isHomeHost(hRaw: string): boolean {
  const h = String(hRaw || "").trim();
  if (!h) return false;
  if (h === organismIp() || h === "GAIA@HOME" || /^gaia@home$/i.test(h)) return true;
  if (isLoopHost(h)) return true;
  if (h === "hud.gaia" || h === "pi.gaia") return true;
  if (h === bodyIp()) return true;
  const S = spheres();
  for (const k of Object.keys(S)) {
    if (S[k] && S[k].ip === h) return true;
  }
  return /^192\.168\./.test(h);
}
export function fpEmbed(extra?: Record<string, string>): string {
  const base = (state.cfg.footprint && state.cfg.footprint.embed) || FALLBACK.footprint!.embed!;
  if (!extra) return base;
  try {
    const u = new URL(base);
    Object.keys(extra).forEach((k) => u.searchParams.set(k, extra[k]));
    return u.toString();
  } catch {
    return base;
  }
}
export function fpUrl(): string {
  return (state.cfg.footprint && state.cfg.footprint.url) || FALLBACK.footprint!.url!;
}
export function fpApiHome(): string {
  return (state.cfg.footprint && state.cfg.footprint.api_home) || FALLBACK.footprint!.api_home!;
}

export function evolveUrl(url: string): string {
  if (!url) return url;
  const s = String(url);
  if (!LOOP_IN_URL.test(s)) return s;
  try {
    const u = new URL(s);
    const body = state.cfg.body || FALLBACK.body!;
    const fp = state.cfg.footprint || FALLBACK.footprint!;
    if (u.port === "3002" || /:3002(\/|$)/.test(s)) {
      if (u.pathname.indexOf("/api/") === 0) {
        return `http://${fp.ip}:3002${u.pathname}${u.search}${u.hash}`;
      }
      return fpEmbed(Object.fromEntries(u.searchParams.entries()));
    }
    if (u.port === "8795") {
      u.hostname = body.ip!;
      u.port = "8795";
      return u.toString();
    }
    u.hostname = body.ip!;
    if (!u.port || u.port === "80") u.port = "8080";
    return u.toString();
  } catch {
    return s.replace(/127\.0\.0\.1|localhost|\[::1\]/gi, bodyIp());
  }
}

export function hostToPi(hRaw: string): string {
  const h = String(hRaw || "").trim();
  if (isLoopHost(h) || h === organismIp()) return piVeil();
  const S = spheres();
  for (const k of Object.keys(S)) {
    if (S[k] && S[k].ip === h && S[k].pi) return S[k].pi!;
  }
  if (state.cfg.pi_gates) {
    for (const g of Object.keys(state.cfg.pi_gates)) {
      const gate = (state.cfg.piLan && state.cfg.piLan[g]) || (S[g] && S[g].ip);
      if (gate === h) return state.cfg.pi_gates[g];
    }
  }
  if (/^192\.168\./.test(h)) return (state.cfg.pi && state.cfg.pi.house) || "π.house";
  return bodyPi();
}

function evolveAttr(el: Element, attr: string): boolean {
  if (!el || !el.getAttribute) return false;
  const v = el.getAttribute(attr);
  if (!v || !LOOP_IN_URL.test(v)) return false;
  const next = evolveUrl(v);
  if (next && next !== v) {
    el.setAttribute(attr, next);
    state.evolved++;
    return true;
  }
  return false;
}

export function evolveAllDom(root?: ParentNode | Document): number {
  const r = root || document;
  let n = 0;
  r.querySelectorAll("a[href], iframe[src], img[src], source[src], link[href]").forEach((el) => {
    const attr =
      el.hasAttribute("href") && (el.tagName === "A" || el.tagName === "LINK") ? "href" : "src";
    if (evolveAttr(el, attr)) n++;
  });
  return n;
}

function ensureAthomePill(): HTMLAnchorElement | null {
  const existing = document.getElementById("pi-athome-pill") as HTMLAnchorElement | null;
  if (existing) return existing;
  const home = document.getElementById("pi-home-pill");
  if (!home || !home.parentNode) return null;
  const a = document.createElement("a");
  a.id = "pi-athome-pill";
  a.className = "hot";
  a.setAttribute("data-athome", "1");
  home.parentNode.insertBefore(a, home.nextSibling);
  return a;
}

function ensureSphereStrip(): HTMLElement | null {
  const chrome = document.querySelector("#hud-aperture-cross .ap-chrome");
  if (!chrome) return null;
  let row = chrome.querySelector(".ap-spheres") as HTMLElement | null;
  if (!row) {
    row = document.createElement("div");
    row.className = "ap-spheres";
    row.style.cssText =
      "display:flex;flex-wrap:wrap;gap:4px;width:100%;margin-top:2px;font:9px/1.2 ui-monospace,monospace";
    row.setAttribute("aria-label", "ALL sphere IPs · evolved to GAIA@HOME");
    const org = chrome.querySelector(".ap-org");
    if (org && org.nextSibling) chrome.insertBefore(row, org.nextSibling);
    else chrome.appendChild(row);
  }
  const S = spheres();
  const keys = ["organism", "northGate", "eastFace", "eastGate", "blueGate", "sporeGate", "grapheneGate", "wan"];
  // LAW: raw IP = data leak · chrome shows π IP / GAIA@HOME only
  row.innerHTML = keys
    .map((k) => {
      const s = S[k];
      if (!s) return "";
      const pi = s.pi || (k === "organism" ? "3.14~~~~~~~" : "π.house");
      const label = k === "organism" ? `GAIA@HOME · ${ORGANISM}` : `${k} · ${pi}`;
      const tip = `${s.role || k} · nestgate.io · water π`;
      const color = k === "organism" ? "#fde68a" : "#7dd3fc";
      const border = k === "organism" ? "#fbbf2466" : "#38bdf844";
      return `<span title="${tip}" style="border:1px solid ${border};color:${color};border-radius:999px;padding:1px 7px;background:#0b122088">${label}</span>`;
    })
    .join("");
  return row;
}

export function applyDom(): void {
  const body = state.cfg.body || FALLBACK.body!;
  const org = organismIp();
  const pi = bodyPi();
  const veil = piVeil();
  const root = document.documentElement;
  root.dataset.bodyIp = body.ip || "";
  root.dataset.organismIp = org;
  root.dataset.bodyPi = pi;
  root.dataset.piVeil = veil;
  root.dataset.familyId = state.cfg.family_id || "gaia-pi";
  root.dataset.originEvolved = "1";
  root.dataset.athome = "1";
  root.dataset.localhostForAll = org;
  root.dataset.stack = String(STACK_LAW);

  const w = window as unknown as Record<string, unknown>;
  w.__GAIA_LOCALHOST__ = org;
  w.__GAIA_ATHOME__ = "GAIA@HOME";
  w.__GAIA_BODY_IP__ = body.ip;
  w.__GAIA_BODY_PI__ = pi;
  w.__GAIA_PI_VEIL__ = veil;

  evolveAllDom(document);

  const pill = document.getElementById("pi-home-pill") as HTMLAnchorElement | null;
  if (pill) {
    if (isLoopHost(location.hostname)) pill.href = body.hud || FALLBACK.body!.hud!;
    pill.textContent = `gaia-pi · ${body.ip} · ${pi}`;
    pill.title = `BODY socket · identity ${org} · ${veil}`;
  }
  const athome = ensureAthomePill();
  if (athome) {
    athome.href = (state.cfg.athome && state.cfg.athome.collapse) || FALLBACK.athome!.collapse!;
    athome.textContent = `GAIA@HOME · ${org}`;
    athome.title = `localhost for ALL spheres · ${org} · ${veil}`;
  }
  ensureSphereStrip();

  let tip = document.querySelector("#hud-aperture-cross .ap-org-ip") as HTMLElement | null;
  const rd = document.querySelector("#hud-aperture-cross .ap-readout");
  if (rd && !tip) {
    tip = document.createElement("span");
    tip.className = "ap-org-ip";
    tip.style.cssText =
      "display:inline-block;margin-left:8px;padding:1px 8px;border-radius:999px;border:1px solid #fbbf2466;color:#fde68a;background:#42200688;font:inherit";
    rd.appendChild(tip);
  }
  if (tip) {
    tip.textContent = `${org} · localhost ALL · ${veil}`;
    tip.title = "GAIA@HOME · every sphere collapses here";
  }

  try {
    window.dispatchEvent(
      new CustomEvent("gaia-body-origin", {
        detail: {
          cfg: state.cfg,
          bodyHttp: bodyHttp(),
          organism_ip: org,
          localhost_for_all: org,
          pi,
          veil,
          spheres: spheres(),
          evolved: state.evolved,
          athome: true,
          stack: String(STACK_LAW),
          at: Date.now(),
        },
      }),
    );
  } catch {
    /* ignore */
  }
}

function watchDom(): void {
  if (state.observer || typeof MutationObserver === "undefined") return;
  state.observer = new MutationObserver((muts) => {
    let need = false;
    for (let i = 0; i < muts.length; i++) {
      const m = muts[i];
      if (m.type === "attributes" && (m.attributeName === "href" || m.attributeName === "src")) {
        need = true;
        break;
      }
      if (m.addedNodes && m.addedNodes.length) {
        need = true;
        break;
      }
    }
    if (need) evolveAllDom(document);
  });
  state.observer.observe(document.documentElement, {
    subtree: true,
    childList: true,
    attributes: true,
    attributeFilter: ["href", "src"],
  });
}

export function load(): Promise<Cfg> {
  return fetch("/data/gut/gaia-pi-body-origin.json", { cache: "no-store", credentials: "same-origin" })
    .then((r) => (r.ok ? r.json() : null))
    .then((j: Cfg | null) => {
      if (j && j.body) state.cfg = j;
      state.ready = true;
      applyDom();
      watchDom();
      return state.cfg;
    })
    .catch(() => {
      state.ready = true;
      applyDom();
      watchDom();
      return state.cfg;
    });
}

const api = {
  v: 4,
  rna: true,
  law: "ALL localhost → GAIA@HOME = o.69.0.96.O · sockets on π LAN BODY",
  state,
  load,
  bodyHttp,
  bodyIp,
  nestgateUrl,
  fpEmbed,
  fpUrl,
  fpApiHome,
  organismIp,
  piVeil,
  bodyPi,
  hostToPi,
  spheres,
  isLoopHost,
  isHomeHost,
  evolveUrl,
  evolveAllDom,
  applyDom,
  fallback: FALLBACK,
  stack: STACK_LAW,
  legacyGlobal: "GaiaBodyOrigin",
};
register("hud-body-origin", api);
const w = window as unknown as Record<string, unknown>;
w.GaiaBodyOrigin = api;
w.__GAIA_LOCALHOST__ = ORGANISM;
w.__GAIA_ATHOME__ = "GAIA@HOME";
window.addEventListener("gaia-aperture-ready", () => applyDom());
window.addEventListener("gaia-unify-one", () => applyDom());
if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", () => {
  void load();
});
else void load();
export { api as hudBodyOrigin };
