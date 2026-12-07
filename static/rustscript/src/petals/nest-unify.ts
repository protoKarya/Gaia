/**
 * nest-unify — nest enter → resolve/disclose → always layer null.
 * Tab clicks change HUD; nesting never leaves a window-in-window.
 */
import { register } from '../amalgam-bus';

export type NestTab = string;

const st = { from: '' as NestTab, to: '' as NestTab, open: false, layer: 'null' as string };

function root(): HTMLElement {
  return document.documentElement;
}

function stripNestedFrames(): void {
  document.querySelectorAll('iframe#sn-litho-frame, iframe[data-nest-frame="1"]').forEach((n) => n.remove());
}

export function enter(from: NestTab, to: NestTab): void {
  st.from = from; st.to = to; st.open = true; st.layer = 'nest';
  root().dataset.nest = 'open';
  try { window.dispatchEvent(new CustomEvent('gaia-nest', { detail: { from, to, open: true } })); } catch { /* */ }
}

export function collapse(): void {
  st.open = false;
  try { window.dispatchEvent(new CustomEvent('gaia-nest', { detail: { from: st.from, to: st.to, open: false } })); } catch { /* */ }
}

/** Disclose nest chrome — strip recursive frames, land at layer null. */
export function disclose(): void {
  collapse();
  stripNestedFrames();
  st.layer = 'null';
  root().dataset.nest = 'null';
  try { window.dispatchEvent(new CustomEvent('gaia-nest', { detail: { from: st.from, to: st.to, open: false, layer: 'null', disclose: true } })); } catch { /* */ }
}

/** Nest then resolve: algebra runs, UI stays at layer null. */
export function resolve(): void {
  disclose();
}

export function toNull(): void { resolve(); }

const api = { enter, collapse, disclose, resolve, toNull, stripNestedFrames, st, legacyGlobal: 'GaiaNest', v: 3 };
register('nest-unify', api);
const w = window as unknown as Record<string, unknown>;
w.GaiaNestUnify = api;
w.GaiaNest = api;
export { api as nestUnify };
