/**
 * kevin-desk — OUTER TRIAD billboard algebra (rustScript).
 * Protein twin: static/js/redox/emitted/kevin-desk.js
 */
import { register } from '../amalgam-bus';

export type TriadFace = { id: string; href: string; card: string; role?: string };

export const OUTER_TRIAD: TriadFace[] = [
  { id: 'kevin', href: 'https://kevin.primals.eco/', card: 'kevin · ME', role: 'SEO landing' },
  { id: 'hud', href: 'https://hud.primals.eco/senses', card: 'hud · Earth', role: 'instrument' },
  { id: 'water', href: 'https://water.primals.eco/', card: 'water · Faithful', role: 'GUT' },
];

export const BEATS = [
  { k: 'WHO', href: 'https://kevin.primals.eco/#who' },
  { k: 'WHAT', href: 'https://thesis.primals.eco/' },
  { k: 'WHY', href: 'https://sporeprint.primals.eco/philosophy/' },
  { k: 'WHERE', href: 'https://hud.primals.eco/senses?sovereign=1#desks' },
  { k: 'HOW', href: 'https://kevin.primals.eco/#metal' },
] as const;

export function mount(host: HTMLElement | null): void {
  if (!host) return;
  host.dataset.petal = 'kevin-desk';
  host.innerHTML =
    '<b>OUTER TRIAD</b> ' +
    OUTER_TRIAD.map((t) => `<a class="grx-vbtn" href="${t.href}">${t.card}</a>`).join(' ') +
    '<div>' +
    BEATS.map((b) => `<a class="grx-vbtn" href="${b.href}">${b.k}</a>`).join(' ') +
    '</div>';
}

const api = { mount, OUTER_TRIAD, BEATS, legacyGlobal: 'GaiaKevinDesk', v: 6, rna: true };
register('kevin-desk', api);
const w = window as unknown as Record<string, unknown>;
if (!w.GaiaKevinDesk) w.GaiaKevinDesk = api;
else Object.assign(w.GaiaKevinDesk as object, api);
export { api as kevinDesk };
