/**
 * gaia-terra — TERRA canvas on FOREHEAD / gaia face (RNA).
 * Protein: emitted/gaia-terra.js
 */
import { register } from "../amalgam-bus";
import { STACK_LAW } from "../types/common";

const LAW = "TERRA · Earth under forehead · MSU origin · FootPrint known point";

function draw(c: HTMLCanvasElement): void {
  const ctx = c.getContext("2d");
  if (!ctx) return;
  const w = c.width;
  const h = c.height;
  const cx = w / 2;
  const cy = h / 2;
  const r = Math.min(w, h) * 0.34;
  ctx.clearRect(0, 0, w, h);
  const g = ctx.createRadialGradient(cx - r * 0.2, cy - r * 0.2, r * 0.1, cx, cy, r);
  g.addColorStop(0, "#1d4ed8");
  g.addColorStop(0.45, "#166534");
  g.addColorStop(1, "#052e16");
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = "#86efac88";
  ctx.lineWidth = 1.5;
  ctx.stroke();
  // MSU pin
  const px = cx + r * 0.08;
  const py = cy - r * 0.12;
  ctx.fillStyle = "#fde047";
  ctx.beginPath();
  ctx.arc(px, py, 4, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#f5f0e8";
  ctx.font = "11px ui-monospace,monospace";
  ctx.fillText("MSU · 42.7010°N 84.4822°W", 12, h - 28);
  ctx.fillStyle = "#94a3b8";
  ctx.fillText(LAW + " · " + STACK_LAW, 12, h - 12);
}

export function mount(host?: HTMLElement | null): void {
  const canvas =
    (host?.querySelector?.("#sn-terra") as HTMLCanvasElement | null) ||
    (document.getElementById("sn-terra") as HTMLCanvasElement | null);
  if (canvas) draw(canvas);
}

function boot(): void {
  mount();
}

const api = { v: 1, rna: true, mount, boot, law: LAW, stack: STACK_LAW, legacyGlobal: "GaiaTerra" };
register("gaia-terra", api);
(window as unknown as Record<string, unknown>)["GaiaTerra"] = api;
if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", () => boot());
else boot();
export { api as gaiaTerra };
