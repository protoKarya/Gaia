/** guidestone-spectrum — tone/spectrum algebra. Protein: guidestone-spectrum.js */
import { register } from '../amalgam-bus';
export function playTone(hz: number, dur = 0.4): void {
  try {
    const AC = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    const ac = new AC();
    const o = ac.createOscillator(), g = ac.createGain();
    o.frequency.value = Math.max(40, Math.min(1760, hz));
    g.gain.value = 0.08;
    o.connect(g); g.connect(ac.destination);
    o.start(); o.stop(ac.currentTime + dur);
  } catch { /* ignore */ }
}
export function mount(host: HTMLElement | null): void {
  if (host) host.dataset.petal = 'guidestone-spectrum';
}
const api = { playTone, mount, ensure: mount, legacyGlobal: 'GaiaSpectrum', v: 2 };
register('guidestone-spectrum', api);
const w = window as unknown as Record<string, unknown>;
if (!w.GaiaSpectrum) w.GaiaSpectrum = api;
export { api as guidestoneSpectrum };
