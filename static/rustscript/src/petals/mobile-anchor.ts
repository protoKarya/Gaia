/**
 * mobile-anchor — Pixel/iPhone Outer-Web-IN progressive PWA walk (rustScript).
 * Wave 5 body / STEEL. Protein twin: static/js/redox/emitted/mobile-anchor.js
 */
import { Result, Ok, Err } from '@protokarya/rustscript';
import { register } from '../amalgam-bus';

type AnchorErr = { kind: 'chiasm' } | { kind: 'veil' };

export interface AnchorState {
  x: number;
  gx: number;
  gy: number;
  vantage: string;
  veil: string;
  rttMs: number;
  locked: boolean;
  room: string;
  device: string;
}

function detectDevice(): string {
  const ua = navigator.userAgent || '';
  if (/iPhone|iPad|iPod/i.test(ua)) return '🍎 iPhone · iosGate';
  if (/Pixel/i.test(ua)) return '📱 Pixel · grapheneGate';
  if (/Android/i.test(ua)) return '🤖 Android Anchor';
  return '💻 Browser Anchor';
}

const qs = new URLSearchParams(location.search);
const st: AnchorState = {
  x: 0.24, gx: 0.5, gy: 0.5, vantage: 'local', veil: 'spotlight',
  rttMs: 0, locked: false,
  room: qs.get('room') || qs.get('chiasm') || 'house',
  device: detectDevice(),
};

export function updatePad(nx: number, ny: number): void {
  st.gx = Math.max(0.05, Math.min(0.95, nx));
  st.gy = Math.max(0.05, Math.min(0.95, ny));
}

export async function stepWalkIn(): Promise<Result<AnchorState, AnchorErr>> {
  const t0 = performance.now();
  try {
    const payload = {
      chiasm: st.room, eye: 'left', device: st.device,
      gx: st.gx, gy: st.gy, view: st.veil, vantage: st.vantage,
      veil: st.veil, reveal_x: st.x, ts: Date.now(),
    };
    const r = await fetch('/chiasm', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(payload),
    }).then((x) => x.json()) as { trinocular?: boolean; left_paired?: boolean };
    st.rttMs = Math.round(performance.now() - t0);
    const near = st.rttMs < 95 ? 0.24 : 0.14;
    st.x = Math.min(1.0, +(st.x + near).toFixed(2));
    st.locked = !!(r.trinocular || r.left_paired || st.x >= 0.85);
    return Ok(st);
  } catch {
    return Err({ kind: 'chiasm' });
  }
}

export async function veilCells(): Promise<Result<Record<string, unknown>, AnchorErr>> {
  try {
    const v = await fetch(
      `/api/bingocube/veil?seed=${encodeURIComponent(st.room)}&x=${st.x}&mode=${st.veil}`,
      { headers: { Accept: 'application/json' } },
    ).then((r) => r.json());
    return Ok(v as Record<string, unknown>);
  } catch {
    return Err({ kind: 'veil' });
  }
}

const api = { st, stepWalkIn, updatePad, veilCells, legacyGlobal: 'GaiaMobileAnchor', v: 2 };
register('mobile-anchor', api);
const w = window as unknown as Record<string, unknown>;
if (!w.GaiaMobileAnchor) w.GaiaMobileAnchor = api;
export { api as mobileAnchor };
