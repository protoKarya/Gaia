/**
 * as-above-so-below — WAN ABOVE ⇄ local HUD + FootPrint BELOW (RNA).
 * Protein: emitted/as-above-so-below.js
 */
import { Result, Ok, Err } from "@protokarya/rustscript";
import { register } from "../amalgam-bus";
import { STACK_LAW } from "../types/common";

type AasbErr = { kind: "no_host" };

const LAW =
  "CIS mesh · shared view · hud.primals.eco/senses ⇄ nestgate ⇄ FootPrint one continuum · TRANS vertical = UP Willis/outer · DOWN LAN/biomegate";
const CAT = "/api/browse";
const ALT = "/static/lan-wan-hud-mirror.json";

function isElectron(): boolean {
  const w = window as unknown as { footprintDesktop?: unknown };
  return !!(w.footprintDesktop || navigator.userAgent.indexOf("Electron") >= 0);
}

export function isTrueLocal(): boolean {
  if (isElectron()) return true;
  const q = new URLSearchParams(location.search);
  if (q.get("trueLocal") === "1" || q.get("offline") === "1" || q.get("at") === "home") return true;
  const h = (location.hostname || "").toLowerCase();
  const bo = (window as unknown as { GaiaBodyOrigin?: { isHomeHost?: (h: string) => boolean } }).GaiaBodyOrigin;
  if (bo?.isHomeHost) return bo.isHomeHost(h);
  return (
    h === "127.0.0.1" ||
    h === "localhost" ||
    h === "hud.gaia" ||
    h === "pi.gaia" ||
    h.startsWith("192.168.") ||
    h === "o.69.0.96.O"
  );
}

export function localBase(): string {
  const h = (location.hostname || "").toLowerCase();
  const bo = (window as unknown as { GaiaBodyOrigin?: { bodyHttp?: () => string } }).GaiaBodyOrigin;
  if (
    h === "127.0.0.1" ||
    h === "localhost" ||
    h === "hud.gaia" ||
    h === "pi.gaia" ||
    h.startsWith("192.168.")
  ) {
    if ((h === "127.0.0.1" || h === "localhost") && bo?.bodyHttp) {
      return bo.bodyHttp().replace(/\/$/, "");
    }
    return `${location.protocol}//${location.host}`;
  }
  if (bo?.bodyHttp) return bo.bodyHttp().replace(/\/$/, "");
  return "http://192.168.4.147:8080";
}

export function pore(face?: string, path?: string): string {
  let f = (face || "hud.primals.eco").replace(/^https?:\/\//, "").split("/")[0];
  let p = path || "/senses";
  if (!p.startsWith("/")) p = `/${p}`;
  if (isTrueLocal() && f.startsWith("hud.")) return localBase() + p;
  return `/as/${f}${p}`;
}

export function mount(host: HTMLElement | null, opts?: { compact?: boolean }): Result<void, AasbErr> {
  if (!host) return Err({ kind: "no_host" });
  const compact = !!(opts && opts.compact);
  const bo = (window as unknown as {
    GaiaBodyOrigin?: { fpUrl?: () => string; fpEmbed?: (o?: Record<string, string>) => string };
  }).GaiaBodyOrigin;
  const fp = (bo?.fpUrl?.() || "https://footprint.primals.eco/footprint/").replace(/\/?$/, "/");
  const fpEmbed =
    bo?.fpEmbed?.({ view: "globe", keepView: "1", cis: "1", embed: "1" }) ||
    `${fp}?view=globe&keepView=1&cis=1&embed=1`;
  document.documentElement.dataset.stack = String(STACK_LAW);

  host.innerHTML = `
    <div class="sn-box aasb" data-law="as-above-so-below" data-petal="as-above-so-below" data-fold="cis-mesh" style="border-color:#facc1555">
      <h3><span>CIS MESH · SHARED VIEW</span><span class="sn-pill">HUD ⇄ nest ⇄ FootPrint</span></h3>
      <p class="sn-kv">${LAW} · ${STACK_LAW}</p>
      <div class="aasb-grid" style="display:grid;grid-template-columns:${compact ? "1fr" : "1fr 1fr"};gap:8px">
        <div class="aasb-above sn-box" style="border-color:#86efac55">
          <b>CIS · ${isTrueLocal() ? "local HUD senses" : "hud.primals.eco/senses"}</b>
          <div class="aasb-links" style="display:flex;flex-wrap:wrap;gap:5px;margin:6px 0">
            <a class="grx-vbtn" href="${localBase()}/senses">TRUE local</a>
            <a class="grx-vbtn" href="${pore("hud.primals.eco", "/senses")}">pore /as/hud</a>
            ${isTrueLocal() ? "" : '<a class="grx-vbtn" href="https://hud.primals.eco/senses" target="_blank" rel="noopener">WAN CIS ↗</a>'}
            <a class="grx-vbtn" href="https://nestgate.io/atlas" target="_blank" rel="noopener">nestgate atlas</a>
            <button type="button" class="grx-vbtn active" data-aasb="above-senses">pull CIS</button>
          </div>
          ${compact ? "" : '<iframe class="aasb-frame" data-pane="above" title="CIS HUD senses" style="width:100%;min-height:42vh;border:1px solid #86efac33;border-radius:8px;background:#050302"></iframe>'}
        </div>
        <div class="aasb-below sn-box" style="border-color:#2dd4bf55">
          <b>CIS · FootPrint stage (one object continuum)</b>
          <div class="aasb-links" style="display:flex;flex-wrap:wrap;gap:5px;margin:6px 0">
            <a class="grx-vbtn" href="${fp}?view=local&keepView=1">Local zoom</a>
            <a class="grx-vbtn" href="${fp}?view=globe&keepView=1">Globe zoom</a>
            <a class="grx-vbtn" href="${fp}?view=orrery">Orrery member</a>
            <a class="grx-vbtn" href="https://nestgate.io/atlas" target="_blank" rel="noopener">SITE atlas</a>
            <button type="button" class="grx-vbtn active" data-aasb="below-local">pull FootPrint</button>
          </div>
          ${compact ? "" : `<iframe class="aasb-frame" data-pane="below" title="CIS FootPrint continuum" style="width:100%;min-height:42vh;border:1px solid #2dd4bf33;border-radius:8px;background:#050302"></iframe>`}
        </div>
      </div>
      <div id="aasb-mirrors" style="margin-top:8px"></div>
      <p class="sn-kv">CIS mesh shared · TRANS vertical lives at outer /trans · agent JSON = /api/outer/*</p>
    </div>`;

  const setPane = (which: string, url: string) => {
    const fr = host.querySelector(`.aasb-frame[data-pane="${which}"]`) as HTMLIFrameElement | null;
    if (fr) fr.src = url;
  };
  host.querySelectorAll("[data-aasb]").forEach((btn) => {
    (btn as HTMLElement).onclick = () => {
      const k = btn.getAttribute("data-aasb");
      const Cam = (window as unknown as { GaiaHudCam?: { goto: (t: string) => void } }).GaiaHudCam;
      if (k === "above-senses") {
        setPane("above", pore("hud.primals.eco", "/senses"));
        Cam?.goto("mirror");
      } else if (k === "below-local") {
        setPane("below", fpEmbed);
        Cam?.goto("desk");
      }
    };
  });
  if (!compact) {
    setPane("above", pore("hud.primals.eco", "/senses"));
    setPane("below", fpEmbed);
  }

  void Promise.all([
    fetch(CAT, { cache: "no-store" })
      .then((r) => (r.ok ? r.json() : null))
      .catch(() => null),
    fetch(ALT, { cache: "no-store" })
      .then((r) => (r.ok ? r.json() : null))
      .catch(() => null),
  ]).then((xs) => {
    const cat = (xs[0] || xs[1] || {}) as {
      mirrors?: Array<{ id?: string; wan?: string }>;
      as_above_so_below?: { law?: string };
    };
    const box = host.querySelector("#aasb-mirrors");
    if (!box) return;
    const rows = (cat.mirrors || [])
      .map((m) => `<span class="grx-vbtn" style="margin:2px" title="${m.wan || ""}">${m.id}</span>`)
      .join("");
    box.innerHTML = `<b>MIRROR SET</b> ${rows}${
      cat.as_above_so_below ? `<p class="sn-kv">${cat.as_above_so_below.law || ""}</p>` : ""
    }`;
  });
  return Ok(undefined);
}

export function mountFootPrint(panel: HTMLElement | null): void {
  if (!panel) return;
  let box = document.getElementById("fp-hud-mirror");
  if (!box) {
    box = document.createElement("div");
    box.id = "fp-hud-mirror";
    box.className = "fp-section";
    panel.appendChild(box);
  }
  const fp =
    (window as unknown as { GaiaBodyOrigin?: { fpUrl?: () => string } }).GaiaBodyOrigin?.fpUrl?.() ||
    "https://footprint.primals.eco/footprint/";
  box.innerHTML = `
    <h4 style="margin:8px 0 4px;color:#86efac">CIS MESH · FootPrint stage</h4>
    <p style="font:10px/1.35 ui-monospace,monospace;color:#94a3b8;margin:0 0 6px">Shared view onto one continuum · ${STACK_LAW}</p>
    <div style="display:flex;flex-wrap:wrap;gap:4px">
      <a class="grx-vbtn" href="${fp}?view=local&keepView=1" target="_blank" rel="noopener">Local</a>
      <a class="grx-vbtn" href="${fp}?view=globe&keepView=1" target="_blank" rel="noopener">Globe</a>
      <a class="grx-vbtn" href="${fp}?view=orrery" target="_blank" rel="noopener">Orrery</a>
      <a class="grx-vbtn" href="https://nestgate.io/atlas" target="_blank" rel="noopener">nest atlas</a>
      <a class="grx-vbtn" href="${localBase()}/senses" target="_top">HUD senses</a>
    </div>`;
}

export function boot(): void {
  const el = document.getElementById("sn-as-above") || document.getElementById("aasb-host");
  if (el) void mount(el, { compact: el.dataset.compact === "1" });
  const lp = document.getElementById("layer-panel");
  if (lp) mountFootPrint(lp);
  if (location.pathname.replace(/\/$/, "") === "/browse" && !document.getElementById("sn-sovereign-browse")) {
    const main = document.querySelector("main.sn-wrap") || document.body;
    const host = document.createElement("div");
    host.id = "sn-as-above";
    main.insertBefore(host, main.firstChild);
    void mount(host, { compact: false });
  }
}

const api = {
  v: 47,
  rna: true,
  mount,
  mountFootPrint,
  pore,
  law: LAW,
  boot,
  isTrueLocal,
  localBase,
  stack: STACK_LAW,
  legacyGlobal: "GaiaAsAbove",
};
register("as-above-so-below", api);
const w = window as unknown as Record<string, unknown>;
w.GaiaAsAbove = api;
if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
else boot();
export { api as asAboveSoBelow };
