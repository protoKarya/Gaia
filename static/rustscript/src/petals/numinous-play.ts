/**
 * numinous-play — ALL catalog rooms LIVE · HEAD organ (RNA).
 * Protein: emitted/numinous-play.js (v7 Vitruvian body sort + list/table/cloud)
 * Full canvas instruments remain in protein until MEITOU full-port wave.
 * This petal owns catalog law + specialized list + register surface.
 */
import { register } from "../amalgam-bus";

export const CREDIT = "https://github.com/blisspixel/numinous";
export const NEST = "https://nestgate.io";
export const FLAG = "times-tables";
export const SPECIALIZED = [
  "times-tables",
  "cellular-automata",
  "chaos-game",
  "golden-angle",
  "galton-board",
  "lissajous",
  "chladni",
  "ripple",
] as const;

export type RoomId = string;

export const LAW =
  "HEAD organ · ALL rooms LIVE · specialized★ + universal · credit blisspixel/numinous · CANS peer S/H/R";

export function roomsUrl(origin = ""): string {
  return `${origin || ""}/api/rooms`;
}

export function playPath(room?: string): string {
  return room ? `/play?room=${encodeURIComponent(room)}` : "/play";
}

/** Ensure protein script is present (emitted). RNA owns law; protein paints. */
export function ensureProtein(doc: Document = document): HTMLScriptElement | null {
  const src = "/static/js/redox/emitted/numinous-play.js?v=53";
  const existing = doc.querySelector('script[src*="numinous-play.js"]');
  if (existing) return existing as HTMLScriptElement;
  const s = doc.createElement("script");
  s.src = src;
  s.defer = true;
  doc.head.appendChild(s);
  return s;
}

export function boot(): void {
  ensureProtein();
  const w = window as unknown as { GaiaNuminousPlay?: { boot?: () => void } };
  try {
    w.GaiaNuminousPlay?.boot?.();
  } catch {
    /* protein boots itself */
  }
}

const api = {
  CREDIT,
  NEST,
  FLAG,
  SPECIALIZED,
  LAW,
  roomsUrl,
  playPath,
  ensureProtein,
  boot,
  legacyGlobal: "GaiaNuminousPlayRna",
  v: 7,
  layer: "HEAD" as const,
};

register("numinous-play", api);
(window as unknown as Record<string, unknown>).GaiaNuminousPlayRna = api;

if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
else boot();

export { api as numinousPlay };
