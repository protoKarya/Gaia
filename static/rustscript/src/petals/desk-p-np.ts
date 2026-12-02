/**
 * desk-p-np — ACTUAL DESK hangs UP TOP off P + NP corners (rustScript).
 * MEITOU catch-up. Protein twin: static/js/redox/desk-p-np.js
 */
import { register } from '../amalgam-bus';

export const LAW = 'desk-up-top-p-np' as const;

export function lockCorners(): void {
  const p = document.querySelector('.sn-angle');
  if (p) {
    p.setAttribute('data-desk', 'p');
    p.setAttribute('title', 'P · acute · --rad-p · DESK hangs here');
    p.textContent = 'P';
  }
  const np = document.querySelector('.sn-obtuse');
  if (np) {
    np.setAttribute('data-desk', 'np');
    np.setAttribute('title', 'NP · obtuse · --rad-np · info corner');
  }
  const sw = document.querySelector('.sn-sw');
  if (sw) {
    sw.setAttribute('data-desk', 'not');
    sw.setAttribute('title', '−90 = −i · NOT the desk');
  }
}

const api = { lockCorners, law: LAW, legacyGlobal: 'GaiaDeskPNP', v: 2 };
register('desk-p-np', api);
const w = window as unknown as Record<string, unknown>;
if (!w.GaiaDeskPNP) w.GaiaDeskPNP = api;
export { api as deskPnp };
