/**
 * peace-ratio — ☮ ratio canvas on FOREHEAD / gaia face (RNA).
 * Protein: emitted/peace-ratio.js
 */
import { register } from "../amalgam-bus";
import { STACK_LAW } from "../types/common";

const LAW = "☮ RATIO · Dual Totality is ☮ · falsity expensive · collapse = value";

function draw(c: HTMLCanvasElement): void {
  const ctx = c.getContext("2d");
  if (!ctx) return;
  const w = c.width;
  const h = c.height;
  const cx = w / 2;
  const cy = h / 2;
  const r = Math.min(w, h) * 0.32;
  ctx.clearRect(0, 0, w, h);
  ctx.fillStyle = "#050912";
  ctx.fillRect(0, 0, w, h);
  ctx.strokeStyle = "#86efac";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(cx, cy - r);
  ctx.lineTo(cx, cy + r);
  ctx.moveTo(cx, cy);
  ctx.lineTo(cx - r * 0.72, cy + r * 0.55);
  ctx.moveTo(cx, cy);
  ctx.lineTo(cx + r * 0.72, cy + r * 0.55);
  ctx.stroke();
  ctx.strokeStyle = "#fde04755";
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.arc(cx, cy, r * 1.18, 0, Math.PI * 2);
  ctx.stroke();
  ctx.fillStyle = "#fde68a";
  ctx.font = "12px ui-monospace,monospace";
  ctx.fillText("☮ · Dual Totality · " + STACK_LAW, 12, h - 12);
}

export function mount(host?: HTMLElement | null): void {
  const canvas =
    (host?.querySelector?.("#sn-peace") as HTMLCanvasElement | null) ||
    (document.getElementById("sn-peace") as HTMLCanvasElement | null);
  if (canvas) draw(canvas);
}

function boot(): void {
  mount();
}

const api = { v: 1, rna: true, mount, boot, law: LAW, stack: STACK_LAW, legacyGlobal: "GaiaPeaceRatio" };
register("peace-ratio", api);
(window as unknown as Record<string, unknown>)["GaiaPeaceRatio"] = api;
if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", () => boot());
else boot();
export { api as peaceRatio };
