/**
 * chiasm-core — Left(mobile) ⟂ Right(browser) lock (rustScript).
 * Protein twin: static/js/redox/emitted/chiasm-core.js
 */
import { Option, Some, None, fromNullable, isSome } from '@protokarya/rustscript';
import { register } from '../amalgam-bus';

export type EyeRole = 'left' | 'right' | 'third';

export interface ChiasmState {
  role: EyeRole;
  vantage: string;
  locked: boolean;
  remotes: { north: string; east: string };
}

const st: ChiasmState = {
  role: 'third',
  vantage: 'local',
  locked: true,
  remotes: { north: '132831540', east: '19091278' },
};

function channel(name: string): Option<BroadcastChannel> {
  try { return Some(new BroadcastChannel(name)); } catch { return None(); }
}

const bc = channel('gaia-stereo-chiasm');
const ideBc = channel('gaia-ide-focus');

function apply(): void {
  const b = document.body;
  if (!b) return;
  b.setAttribute('data-eye-role', st.role);
  b.setAttribute('data-stereo', st.locked ? 'locked' : 'float');
  b.setAttribute('data-third-eye', 'open');
  b.dataset.bodyState = st.locked ? 'locked' : 'float';
  document.documentElement.dataset.chiasm = st.role;

  // NEVER wipe #stereo-hud-pill — stereo-chiasm owns L·3rd·R gold triad SVGs on ALL browsers
  const pill = document.getElementById('stereo-hud-pill');
  if (pill) {
    pill.classList.toggle('trinocular', st.locked);
    const txt = document.getElementById('sc-pill-txt');
    if (txt) {
      const lab = st.role === 'left' ? 'L·mobile' : st.role === 'right' ? 'R·browser' : '3rd·HUD';
      txt.textContent = (st.locked ? '🔒 ' : '○ ') + lab;
    }
  }
}

export function setRole(eye: string): void {
  st.role = eye === 'left' || eye === 'right' ? eye : 'third';
  st.locked = true;
  apply();
  const msg = { type: 'role', eye: st.role, locked: true, ts: Date.now() };
  if (isSome(bc)) try { bc.value.postMessage(msg); } catch { /* ignore */ }
  if (isSome(ideBc)) {
    try {
      ideBc.value.postMessage({
        ide: st.role === 'left' ? 'i2' : st.role === 'right' ? 'i0' : 'i1',
        eye: st.role, litho: true, ts: msg.ts,
      });
    } catch { /* ignore */ }
  }
}

export function setVantage(v: string): void { st.vantage = v || 'local'; }

if (isSome(bc)) {
  bc.value.addEventListener('message', (e: MessageEvent) => {
    const d = e.data as { eye?: EyeRole; role?: EyeRole } | null;
    if (!d) return;
    if (d.eye || d.role) { st.role = (d.eye || d.role)!; st.locked = true; apply(); }
  });
}

function boot(): void {
  const q = new URLSearchParams(location.search || '');
  const eye = (q.get('eye') || '').toLowerCase();
  if (eye === 'left' || eye === 'right') setRole(eye);
  else if (/Android|Pixel|iPhone|iPad|Mobile/i.test(navigator.userAgent || '')) setRole('left');
  else setRole('right');
  apply();
}

const api = {
  setRole, apply, setVantage, state: st, remotes: st.remotes, v: 3, legacyGlobal: 'GaiaChiasmCore', boot,
};

register('chiasm-core', api);

const w = window as unknown as Record<string, unknown>;
w.GaiaChiasmCore = api;
w.GaiaRedoxBus = w.GaiaRedoxBus || { state: { vantage: 'local' }, setVantage, setKlein: () => {} };
(w.GaiaRedoxBus as { setVantage: typeof setVantage }).setVantage = setVantage;

if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
else boot();

export { st as state, api };
