/**
 * pi-windows — NULL/SOFT/HARD π window chirality (rustScript).
 * MEITOU catch-up. Protein twin: static/js/redox/emitted/pi-windows.js
 */
import { register } from '../amalgam-bus';

export type PiWin = 'null' | 'soft' | 'hard';

export function chiral(k: string, v: string): void {
  document.documentElement.dataset[k] = v;
}

export function setWindow(id: PiWin): void {
  chiral('piwin', id);
  chiral('window', id);
}

export function split(on: boolean): void {
  chiral('split', on ? '1' : '0');
}

const api = { chiral, setWindow, split, legacyGlobal: 'GaiaPiWindows', v: 2 };
register('pi-windows', api);
const w = window as unknown as Record<string, unknown>;
if (!w.GaiaPiWindows) w.GaiaPiWindows = api;
export { api as piWindows };
