/**
 * hud-desk-edge — DESK IS the HUD EDGE · P · NP · −i · +90 (RNA).
 * Protein: emitted/hud-desk-edge.js
 */
import { register } from "../amalgam-bus";
import { STACK_LAW } from "../types/common";

const LAW = "DESK EDGE · key= · was|is|will · ∞/0=null · f(null)=! · NP=FUN · π";
const CORNERS = [
  { sel: ".sn-angle", desk: "p", label: "P", title: "P · verify · the key/equals exists · DESK EDGE" },
  { sel: ".sn-obtuse", desk: "np", label: "NP", title: "NP · must search · lossy gaps · i · DESK EDGE" },
  { sel: ".sn-sw", desk: "not", label: "−i", title: "−i · imaginary · f(null)=! · DESK EDGE SW" },
  { sel: ".sn-ne", desk: "np-hang", label: "+90", title: "+90 · +i · π face · DESK EDGE NE" },
];

function ensureCss(): void {
  if (document.getElementById("hud-desk-edge-css")) return;
  const s = document.createElement("style");
  s.id = "hud-desk-edge-css";
  s.textContent = [
    'html[data-hud-edge="1"] .sn-angle,html[data-hud-edge="1"] .sn-obtuse,html[data-hud-edge="1"] .sn-ne,html[data-hud-edge="1"] .sn-sw{box-shadow:inset 0 0 0 2px #facc15,0 0 18px rgba(250,204,21,.35)}',
    'html[data-hud-spot="desk"] .sn-angle,html[data-hud-spot="desk"] .sn-obtuse,html[data-hud-spot="desk"] .sn-ne,html[data-hud-spot="desk"] .sn-sw{box-shadow:inset 0 0 0 2px #58a6ff,0 0 14px rgba(88,166,255,.4)}',
    ".sn-angle.is-edge,.sn-obtuse.is-edge,.sn-ne.is-edge,.sn-sw.is-edge{outline:2px solid #fde68a;z-index:130}",
    "#hud-desk-edge-pill{position:fixed;left:50%;top:calc(var(--rail-t,40px) + 4px);transform:translateX(-50%);z-index:150;padding:3px 10px;border-radius:999px;font:10px ui-monospace,monospace;color:#fde68a;background:rgba(5,8,15,.92);border:1px solid rgba(250,204,21,.5);pointer-events:none;opacity:0;transition:opacity .25s}",
    'html[data-hud-edge="1"] #hud-desk-edge-pill,html[data-hud-spot="desk"] #hud-desk-edge-pill{opacity:1}',
  ].join("");
  document.head.appendChild(s);
}

export function lockCorners(): void {
  document.documentElement.dataset.stack = String(STACK_LAW);
  CORNERS.forEach((c) => {
    const el = document.querySelector(c.sel) as HTMLElement | null;
    if (!el) return;
    el.setAttribute("data-desk", c.desk);
    el.setAttribute("data-hud-edge", "1");
    el.setAttribute("role", "button");
    el.setAttribute("tabindex", "0");
    el.title = c.title;
    if (c.label) el.textContent = c.label;
    el.classList.add("is-edge");
  });
  if (!document.getElementById("hud-desk-edge-pill")) {
    const p = document.createElement("div");
    p.id = "hud-desk-edge-pill";
    p.textContent = `DESK = HUD EDGE · P · NP · −i · +90 · f(null)=! · ${STACK_LAW}`;
    (document.body || document.documentElement).appendChild(p);
  }
}

export function gotoDesk(from?: string): void {
  document.documentElement.dataset.hudEdge = "1";
  document.documentElement.dataset.hudEdgeFrom = from || "desk";
  document.documentElement.dataset.stack = String(STACK_LAW);
  try {
    const Cam = (window as unknown as { GaiaHudCam?: { goto?: (t: string) => void } }).GaiaHudCam;
    if (Cam?.goto) Cam.goto("desk");
    else if (location.hash !== "#desks" && location.hash !== "#desk") location.hash = "desks";
  } catch {
    /* ignore */
  }
  try {
    window.dispatchEvent(new CustomEvent("gaia-hud-edge", { detail: { from: from || "desk", law: LAW } }));
  } catch {
    /* ignore */
  }
  try {
    (window as unknown as { GaiaNull?: { lockAll?: () => void } }).GaiaNull?.lockAll?.();
  } catch {
    /* ignore */
  }
  try {
    const rgb = (window as unknown as {
      GaiaRgbPlanes?: { mountOnSenses?: () => void; setEnabled?: (on: boolean) => void };
    }).GaiaRgbPlanes;
    rgb?.mountOnSenses?.();
    rgb?.setEnabled?.(true);
  } catch {
    /* ignore */
  }
}

export function bind(): void {
  ensureCss();
  lockCorners();
  document.addEventListener("click", (ev) => {
    const el = (ev.target as HTMLElement | null)?.closest(
      '[data-desk],[data-hud-edge="1"].sn-angle,[data-hud-edge="1"].sn-obtuse,[data-hud-edge="1"].sn-ne,[data-hud-edge="1"].sn-sw',
    ) as HTMLElement | null;
    if (!el) return;
    if (!el.matches(".sn-angle,.sn-obtuse,.sn-ne,.sn-sw")) return;
    ev.preventDefault();
    gotoDesk(el.getAttribute("data-desk") || el.textContent || "edge");
  });
  document.addEventListener("keydown", (ev) => {
    if (ev.key !== "Enter" && ev.key !== " ") return;
    const el = (ev.target as HTMLElement | null)?.closest?.(".sn-angle,.sn-obtuse,.sn-ne,.sn-sw") as
      | HTMLElement
      | null;
    if (!el) return;
    ev.preventDefault();
    gotoDesk(el.getAttribute("data-desk") || "edge");
  });
  window.addEventListener("gaia-hud-cam", ((ev: CustomEvent) => {
    const spot = ev.detail && ev.detail.spot;
    if (spot === "desk" || spot === "litho") document.documentElement.dataset.hudEdge = "1";
    else if (spot && spot !== "desk") document.documentElement.dataset.hudEdge = "0";
  }) as EventListener);
  const h = (location.hash || "").replace(/^#/, "");
  if (h === "desks" || h === "desk" || h === "litho") document.documentElement.dataset.hudEdge = "1";
}

const api = {
  v: 3,
  rna: true,
  law: LAW,
  lockCorners,
  gotoDesk,
  bind,
  stack: STACK_LAW,
  legacyGlobal: "GaiaDeskEdge",
};
register("hud-desk-edge", api);
const w = window as unknown as Record<string, unknown>;
w.GaiaDeskEdge = api;
const pnp = w.GaiaDeskPNP as { lockCorners?: typeof lockCorners; law?: string; v?: number } | undefined;
if (pnp) {
  pnp.lockCorners = lockCorners;
  pnp.law = LAW;
  pnp.v = Math.max(pnp.v || 0, 3);
}
if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", bind);
else bind();
export { api as hudDeskEdge };
