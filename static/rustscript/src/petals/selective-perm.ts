/**
 * selective-perm — 1/π membrane permission zones (rustScript).
 * MEITOU catch-up. Protein twin: static/js/redox/emitted/selective-perm.js
 */
import { register } from '../amalgam-bus';

export function root(): HTMLElement {
  return document.documentElement;
}

export function setPerm(id: string): void {
  root().dataset.perm = id;
  try {
    window.dispatchEvent(new CustomEvent('gaia-perm', { detail: { id } }));
  } catch { /* ignore */ }
}

export function stamp(zone: string): void {
  root().dataset.zone = zone;
}

const api = { root, setPerm, stamp, legacyGlobal: 'GaiaPerm', v: 2 };
register('selective-perm', api);
const w = window as unknown as Record<string, unknown>;
if (!w.GaiaPerm) w.GaiaPerm = api;
export { api as selectivePerm };
