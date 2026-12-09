/**
 * Common living types — shared across HUD RNA petals + footPrint-style Brand/Result.
 * Law: DNA=Rust · RNA=rustScript(TS) · protein=emitted JS
 * Schema twin: data/types/COMMON_SCHEMA.json
 */
import type { Brand, Result } from "@protokarya/rustscript";
import { Ok, Err } from "@protokarya/rustscript";

export type FaceHost = Brand<string, "FaceHost">;
export type OrganId = Brand<string, "OrganId">;
export type StackLaw = Brand<string, "StackLaw">;

/** CROWN=github.io · HEAD=hud+footprint+numinous · BODY=nestgate */
export const STACK_LAW = "crown:github.io>HEAD:hud+footprint+numinous>BODY:nestgate~primals" as StackLaw;

const FACES = new Set([
  "hud.primals.eco",
  "nestgate.io",
  "primals.eco",
  "primal.eco",
  "kevin.primals.eco",
  "water.primals.eco",
  "detroit.primals.eco",
  "sporeprint.primals.eco",
  "protokarya.github.io",
]);

const ORGANS = new Set([
  "skin",
  "head",
  "brain",
  "heart",
  "guts",
  "metabolism",
  "muscle",
  "ground",
  "body",
  "desk",
]);

export interface InvalidFace {
  readonly kind: "InvalidFace";
  readonly raw: string;
}
export interface InvalidOrgan {
  readonly kind: "InvalidOrgan";
  readonly raw: string;
}

export function parseFaceHost(raw: string): Result<FaceHost, InvalidFace> {
  const h = String(raw || "").toLowerCase().replace(/^www\./, "");
  if (!FACES.has(h) && ![...FACES].some((f) => h.endsWith(f))) {
    return Err({ kind: "InvalidFace", raw });
  }
  return Ok(h as FaceHost);
}

export function parseOrganId(raw: string): Result<OrganId, InvalidOrgan> {
  const o = String(raw || "").toLowerCase();
  if (!ORGANS.has(o)) return Err({ kind: "InvalidOrgan", raw });
  return Ok(o as OrganId);
}

/** Living amoeba bolus — mirrors /api/amoeba + COMMON_SCHEMA Amoeba */
export interface AmoebaPulse {
  heart?: { total_beats?: number; bpm?: number };
  lung?: { total_breaths?: number };
  total_beats?: number;
  bpm?: number;
  total_breaths?: number;
  unique_visitors?: number;
  uptime_secs?: number;
}

export interface AmoebaBolus {
  ok: boolean;
  living?: boolean;
  gate?: string;
  epoch?: number;
  pulse?: AmoebaPulse;
  temporal?: {
    utc?: string;
    sexagesimal?: string;
    golden_phase?: number;
    active_cron_rings?: string[];
    sidereal_deg?: number;
    phi?: number;
  };
  sun?: { phase?: string; elevation_deg?: number; chord?: string };
  sensors?: { alive?: number; total_sensors?: number; banks?: Record<string, unknown> };
  reedit?: { feeds?: Record<string, number>; total_items?: number; paintings?: number };
  neutron?: Record<string, { total?: number; messages?: Array<{ author?: string; body?: string }> }>;
  models?: { data?: Array<{ id?: string }> };
  heart?: { beats?: number; breaths?: number; bpm?: number };
  primals_alive?: number;
}

export function isAmoebaBolus(x: unknown): x is AmoebaBolus {
  if (!x || typeof x !== "object") return false;
  const o = x as Record<string, unknown>;
  return o.ok === true && (o.living === true || !!o.pulse || !!o.heart || !!o.temporal || !!o.utc);
}
