/**
 * footprint-live — FootPrint CAD pore + NUCLEUS dogfood → HUD (RNA).
 * Protein: emitted/footprint-live.js
 * LAW: raw IP = data leak · chrome shows π / GAIA@HOME / nestgate.io only.
 */
import { register } from "../amalgam-bus";
import { STACK_LAW } from "../types/common";

const LAW =
  "CIS mesh · FootPrint one continuum · biomegate true · Willis WAN · nestgate SITE · HUD shared view";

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
  return body().fpUrl?.() || "https://footprint.primals.eco/footprint/";
}

function wantMsu(): boolean {
  const h = (location.hash || "").replace(/^#/, "").toLowerCase();
  return ["university", "forehead", "gaiau", "gaia", "msu"].includes(h);
}

/** library.primals.eco · floats ABOVE ancient Library of Alexandria (Museion crust). */
function wantAlexandria(): boolean {
  const h = (location.hash || "").replace(/^#/, "").toLowerCase();
  if (["alexandria", "library", "alex", "museion", "eratosthenes"].includes(h)) return true;
  const host = (location.hostname || "").toLowerCase();
  if (host.startsWith("library.")) return true;
  if (document.body?.dataset?.anchor === "alexandria") return true;
  if (document.documentElement?.dataset?.fpAnchor === "alexandria") return true;
  if (document.querySelector("[data-mount='footprint-live'][data-anchor='alexandria']")) return true;
  return false;
}

function fpEmbed(): string {
  const msu = wantMsu();
  const alex = !msu && wantAlexandria();
  const q: Record<string, string> = {
    view: "globe",
    keepView: "1",
    suppressGuide: "1",
    trueLocal: "1",
    embed: "1",
    goggles: "1",
    cis: "1",
  };
  if (msu) {
    q.lat = "42.7010";
    q.lon = "-84.4822";
    q.zoom = "15";
    q.anchor = "msu";
    q.forehead = "1";
  } else if (alex) {
    q.lat = "31.2008";
    q.lon = "29.9100";
    q.zoom = "16";
    q.anchor = "alexandria";
    q.above = "1";
    q.library = "1";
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

function halves(): { left: string; right: string; sayL: string; sayR: string } {
  const h = (location.hash || "").replace(/^#/, "").toLowerCase();
  if (h === "desks" || h === "desk") {
    return {
      left: "Left half · brain · left eye",
      right: "Right half · brain · right eye",
      sayL: "This desk is the left half.",
      sayR: "The right eye is this half. The globe is the right foot, the outer root.",
    };
  }
  return {
    left: "Left half · left eye",
    right: "Right half · right eye",
    sayL: "Left half of this page.",
    sayR: "Right half of this page. The globe is the right foot, the outer root. The corpus is the left foot, the inner root.",
  };
}

function oneFace(): boolean {
  if (!/hud\.primals\.eco$/i.test(location.hostname) || !/\/senses\/?$/.test(location.pathname)) return false;
  const hash = (location.hash || "").replace(/^#/, "").toLowerCase();
  return hash === "" || hash === "senses" || ["vitruvian", "vitruvius", "eye", "live", "body", "full"].includes(hash);
}

export function mount(host: HTMLElement | null): void {
  if (!host) return;
  if (oneFace()) {
    if (host.id === "sn-footprint-live") host.remove();
    return;
  }
  host.dataset.petal = "footprint-live";
  host.dataset.law = "pi-ip-only";
  const org = body().organismIp?.() || "o.69.0.96.O";
  const half = halves();
  host.innerHTML = `
    <div class="sn-box fp-live" style="border-color:#2dd4bf55">
      <h3><span>FOOTPRINT · LIVE</span><span class="sn-pill">π.house · GAIA@HOME</span>${wantMsu() ? '<span class="sn-pill">MSU ANCHOR</span>' : ""}${wantAlexandria() ? '<span class="sn-pill">ALEXANDRIA ABOVE</span>' : ""}</h3>
      <h3><span>FOOTPRINT · IDE</span><span class="sn-pill">GLOBE</span><span class="sn-pill">TS/rustscript</span><span class="sn-pill">eastGate</span>${wantMsu() ? '<span class="sn-pill">MSU ANCHOR</span>' : ""}${wantAlexandria() ? '<span class="sn-pill">ALEXANDRIA ABOVE</span>' : ""}</h3>
      <p class="sn-kv">${LAW} · ${STACK_LAW}${wantMsu() ? " · FOREHEAD pin 42.7010°N 84.4822°W · over MSU" : ""}${wantAlexandria() ? " · library.primals.eco ABOVE ancient Library · 31.2008°N 29.9100°E" : ""}</p>
      <div id="fp-halves" style="display:grid;grid-template-columns:1fr 1fr;gap:10px;min-height:52vh">
        <section id="gaia-left-eye-stage" aria-label="Left half" style="border:1px solid #f6bb4655;border-radius:12px;background:#070b10;padding:12px;display:flex;flex-direction:column;gap:8px;min-width:0">
          <h3 style="margin:0;color:#f6bb46">${half.left}</h3>
          <svg viewBox="0 0 320 140" role="img" aria-label="Left eye" style="width:100%;height:auto">
            <ellipse cx="160" cy="70" rx="120" ry="46" fill="none" stroke="#f6bb46" stroke-width="2"/>
            <circle cx="148" cy="70" r="22" fill="#f6bb46"/>
            <circle cx="142" cy="64" r="6" fill="#10242a"/>
          </svg>
          <p class="sn-kv">${half.sayL}</p>
          <div style="display:flex;flex-wrap:wrap;gap:6px">
            <a class="grx-vbtn" href="/senses#earth">EARTH goggles</a>
            <a class="grx-vbtn" href="/senses#university">FOREHEAD · university</a>
            <a class="grx-vbtn" href="https://library.primals.eco/">library.primals.eco</a>
            <a class="grx-vbtn" href="/senses#alexandria">Alexandria pin</a>
            <a class="grx-vbtn hot" href="https://footprint.primals.eco/?view=globe&suppressGuide=1" rel="noopener">FootPrint · GLOBE IDE</a>
            <a class="grx-vbtn" id="fp-live-open" href="/right-foot/">left foot · inner root</a>
            <a class="grx-vbtn" href="https://footprint.primals.eco/footprint/" rel="noopener">embed · ${wantAlexandria() ? "ABOVE ancient" : wantMsu() ? "over MSU" : "globe"}</a>
          </div>
        </section>
        <section aria-label="Right half" style="border:1px solid #7dd3fc55;border-radius:12px;background:#070b10;padding:12px;display:flex;flex-direction:column;gap:8px;min-width:0">
          <h3 style="margin:0;color:#7dd3fc">${half.right}</h3>
          <svg viewBox="0 0 320 140" role="img" aria-label="Right eye" style="width:100%;height:auto">
            <ellipse cx="160" cy="70" rx="120" ry="46" fill="none" stroke="#7dd3fc" stroke-width="2"/>
            <circle cx="172" cy="70" r="22" fill="#7dd3fc"/>
            <circle cx="178" cy="64" r="6" fill="#10242a"/>
          </svg>
          <p class="sn-kv">${half.sayR}</p>
          <div style="display:flex;flex-wrap:wrap;gap:6px">
            <a class="grx-vbtn" href="${nestHref()}" rel="noopener">BODY · nestgate.io</a>
            <a class="grx-vbtn" href="/api/willis">/api/willis</a>
            <a class="grx-vbtn" href="/api/gis/mesh">mesh weave</a>
            <a class="grx-vbtn" href="/senses?unify=fp#earth">FootPrint unify</a>
            <span class="sn-pill" id="fp-live-health">pore …</span>
          </div>
          <section id="gaia-right-foot" aria-label="Left foot" style="flex:1;min-height:18vh;min-width:0"></section>
        </section>
      </div>
      <p class="sn-kv" style="margin-top:6px">organism ${org} · water π IP · no raw octets in chrome</p>
    </div>`;
    if (host.querySelector("#gaia-right-foot") && !document.getElementById("gaia-corpus") &&
        !document.querySelector('script[src*="corpus-reader.js"]')) {
      const reader = document.createElement("script");
      reader.src = "/static/js/redox/emitted/corpus-reader.js?v=76";
      document.head.appendChild(reader);
    }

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
  if (oneFace()) {
    document.getElementById("sn-footprint-live")?.remove();
    return;
  }
  const host =
    document.getElementById("sn-footprint-live") ||
    document.getElementById("fp-live-host") ||
    document.querySelector("[data-mount='footprint-live']");
  if (host instanceof HTMLElement) mount(host);
  // INVERT CENTER: hud.primals.eco senses → FootPrint INTO #hud-stage (not buried edge)
  const stage = document.getElementById("hud-stage");
  const onHud =
    /hud\.primals\.eco/i.test(location.hostname) ||
    location.pathname.includes("/senses") ||
    document.documentElement.dataset.face === "trans";
  const want =
    onHud ||
    ["#earth", "#goggles", "#fp", "#footprint", "#alexandria", "#library", "#center"].includes(
      location.hash
    );
  if (want && (stage || document.getElementById("hud-ouroboros"))) {
    let box = document.getElementById("sn-footprint-live");
    if (!box) {
      box = document.createElement("div");
      box.id = "sn-footprint-live";
      box.setAttribute("data-mount", "footprint-live");
      box.style.cssText = "position:relative;z-index:36;margin:0 auto;max-width:1100px;width:100%";
      (stage || document.getElementById("hud-ouroboros") || document.body)!.prepend(box);
    }
    if (stage) {
      stage.dataset.center = "footprint";
      document.documentElement.dataset.hudCenter = "inverted";
      document.documentElement.classList.add("gaia-klein-inverted");
    }
    document.body.classList.add("fp-cis-live");
    document.body.classList.remove("sn-earth-focus");
    mount(box);
    try {
      (window as unknown as { GaiaSensesBoot?: { paint?: () => void } }).GaiaSensesBoot?.paint?.();
    } catch {
      /* ignore */
    }
  }
}

const api = {
  v: 4,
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
