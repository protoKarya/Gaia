/**
 * mic-petaltongue — Live mic → petalTongue + chipmunk jam (rustScript).
 * Wave 5 body / STEEL. Protein twin: static/js/redox/mic-petaltongue-chipmunk.js
 */
import { Result, Ok, Err, Option, None, Some, isSome } from '@protokarya/rustscript';
import { register } from '../amalgam-bus';

type MicErr = { kind: 'fetch' } | { kind: 'denied'; msg: string };

const NOTES = ['C', 'C#', 'D', 'Eb', 'E', 'F', 'F#', 'G', 'Ab', 'A', 'Bb', 'B'] as const;

export interface MicState {
  active: boolean;
  hz: number;
  note: string;
  bpm: number;
}

const st: MicState = { active: false, hz: 130.8, note: 'C3', bpm: 102 };

export function hzToNote(hz: number): string {
  const m = Math.round(12 * Math.log2(Math.max(hz, 55) / 440) + 69);
  return `${NOTES[((m % 12) + 12) % 12]}${Math.floor(m / 12) - 1}`;
}

export function detectPitch(buf: Float32Array, sr: number): Option<number> {
  let rms = 0;
  for (let i = 0; i < buf.length; i++) rms += buf[i]! * buf[i]!;
  if (Math.sqrt(rms / buf.length) < 0.018) return None();
  let bestK = -1, bestC = 0;
  for (let k = Math.floor(sr / 520); k < Math.floor(sr / 75); k++) {
    let c = 0;
    for (let i = 0; i < 512; i++) c += buf[i]! * buf[i + k]!;
    if (c > bestC) { bestC = c; bestK = k; }
  }
  return bestK > 0 ? Some(sr / bestK) : None();
}

export async function converse(text: string): Promise<Result<Record<string, unknown>, MicErr>> {
  const w = window as unknown as { GaiaRedoxBus?: { state?: { vantage?: string } } };
  const v = w.GaiaRedoxBus?.state?.vantage || 'local';
  try {
    const r = await fetch('/api/voice/converse', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({ text, note: st.note, pitch_hz: st.hz, bpm: st.bpm, vantage: v }),
    }).then((x) => x.json()) as Record<string, unknown>;
    return Ok(r);
  } catch {
    return Err({ kind: 'fetch' });
  }
}

export function lockPitch(hz: number, nowMs: number, lastBeat: { t: number }): void {
  st.hz = hz;
  st.note = hzToNote(hz);
  const dt = nowMs - lastBeat.t;
  if (dt > 290) {
    if (dt < 1400) st.bpm = Math.max(72, Math.min(164, 60000 / dt));
    lastBeat.t = nowMs;
  }
}

const api = {
  st, converse, hzToNote, detectPitch, lockPitch,
  legacyGlobal: 'GaiaPetalMic', v: 2,
};
register('mic-petaltongue', api);
const win = window as unknown as Record<string, unknown>;
if (!win.GaiaPetalMic) win.GaiaPetalMic = api;
export { api as micPetaltongue, isSome };
