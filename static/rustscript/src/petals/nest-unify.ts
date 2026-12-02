/**
 * nest-unify — nest enter/collapse algebra (rustScript).
 * Wood-sweep / MEITOU forge. Protein twin: static/js/redox/nest-unify.js
 */
import { register } from '../amalgam-bus';

export type NestTab = string;

const st = { from: '' as NestTab, to: '' as NestTab, open: false };

export function enter(from: NestTab, to: NestTab): void {
  st.from = from; st.to = to; st.open = true;
  try {
    window.dispatchEvent(new CustomEvent('gaia-nest', { detail: { from, to, open: true } }));
  } catch { /* ignore */ }
}

export function collapse(): void {
  st.open = false;
  try {
    window.dispatchEvent(new CustomEvent('gaia-nest', { detail: { from: st.from, to: st.to, open: false } }));
  } catch { /* ignore */ }
}

const api = { enter, collapse, st, legacyGlobal: 'GaiaNestUnify', v: 2 };
register('nest-unify', api);
const w = window as unknown as Record<string, unknown>;
if (!w.GaiaNestUnify) w.GaiaNestUnify = api;
export { api as nestUnify };
