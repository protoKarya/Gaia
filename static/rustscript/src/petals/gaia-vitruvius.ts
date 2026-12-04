/**
 * gaia-vitruvius — Vitruvian canvas on FOREHEAD / gaia face (RNA).
 * Protein: emitted/gaia-vitruvius.js
 */
import { register } from "../amalgam-bus";
import { STACK_LAW } from "../types/common";

const LAW = "VITRUVIAN · body measure · φ · Gaia draws herself";

function draw(c: HTMLCanvasElement): void {
  const ctx = c.getContext("2d");
  if (!ctx) return;
  const w = c.width;
  const h = c.height;
  const cx = w / 2;
  const cy = h / 2;
  const r = Math.min(w, h) * 0.36;
  ctx.clearRect(0, 0, w, h);
  ctx.fillStyle = "#050302";
  ctx.fillRect(0, 0, w, h);
  ctx.strokeStyle = "#fde04788";
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.stroke();
  ctx.strokeStyle = "#86efac66";
  ctx.strokeRect(cx - r * 0.72, cy - r * 0.72, r * 1.44, r * 1.44);
  ctx.strokeStyle = "#fde68a";
  ctx.beginPath();
  ctx.moveTo(cx, cy - r * 0.9);
  ctx.lineTo(cx, cy + r * 0.95);
  ctx.moveTo(cx - r * 0.55, cy - r * 0.15);
  ctx.lineTo(cx + r * 0.55, cy - r * 0.15);
  ctx.moveTo(cx, cy - r * 0.05);
  ctx.lineTo(cx - r * 0.7, cy + r * 0.85);
  ctx.moveTo(cx, cy - r * 0.05);
  ctx.lineTo(cx + r * 0.7, cy + r * 0.85);
  ctx.stroke();
  ctx.fillStyle = "#94a3b8";
  ctx.font = "11px ui-monospace,monospace";
  ctx.fillText("VITRUVIAN · φ · " + STACK_LAW, 12, h - 12);
}

export function mount(host?: HTMLElement | null): void {
  const canvas =
    (host?.querySelector?.("#sn-vitruvius") as HTMLCanvasElement | null) ||
    (document.getElementById("sn-vitruvius") as HTMLCanvasElement | null);
  if (canvas) draw(canvas);
}

function boot(): void {
  mount();
}

const api = { v: 1, rna: true, mount, boot, law: LAW, stack: STACK_LAW, legacyGlobal: "GaiaVitruvius" };
register("gaia-vitruvius", api);
(window as unknown as Record<string, unknown>)["GaiaVitruvius"] = api;
if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", () => boot());
else boot();
export { api as gaiaVitruvius };
