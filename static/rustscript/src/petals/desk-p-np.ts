/**
 * desk-p-np — DESK IS the HUD EDGE.
 * Corners P · NP · −i · +90 are one linked frame; desk hangs on that edge (layer null).
 * MEITOU catch-up. Runtime twin also: static/js/redox/emitted/hud-desk-edge.js
 */
import { register } from '../amalgam-bus';

export const LAW = 'DESK = HUD EDGE = P · NP · −i · +90' as const;

const CORNERS: Array<{ sel: string; desk: string; label: string; title: string }> = [
  { sel: '.sn-angle', desk: 'p', label: 'P', title: 'P · acute · DESK hangs here · HUD EDGE' },
  { sel: '.sn-obtuse', desk: 'np', label: 'NP', title: 'NP · obtuse · DESK EDGE · info corner' },
  { sel: '.sn-sw', desk: 'not', label: '−i', title: '−i · −90 · DESK EDGE south-west' },
  { sel: '.sn-ne', desk: 'np-hang', label: '+90', title: '+90 · +i · DESK EDGE north-east' },
];

export function lockCorners(): void {
  for (const c of CORNERS) {
    const el = document.querySelector(c.sel);
    if (!el) continue;
    el.setAttribute('data-desk', c.desk);
    el.setAttribute('data-hud-edge', '1');
    el.setAttribute('title', c.title);
    el.textContent = c.label;
  }
}

export function gotoDesk(from = 'desk'): void {
  document.documentElement.dataset.hudEdge = '1';
  document.documentElement.dataset.hudEdgeFrom = from;
  const cam = (window as unknown as { GaiaHudCam?: { goto?: (id: string) => void } }).GaiaHudCam;
  if (cam?.goto) cam.goto('desk');
  else if (location.hash !== '#desks') location.hash = 'desks';
}

const api = { lockCorners, gotoDesk, law: LAW, legacyGlobal: 'GaiaDeskPNP', v: 3 };
register('desk-p-np', api);
const w = window as unknown as Record<string, unknown>;
if (!w.GaiaDeskPNP) w.GaiaDeskPNP = api;
export { api as deskPnp };
