/**
 * nest-unify — nest enter → resolve/disclose → always layer null.
 * NEST-01: organ lifecycle sense (loading/live/stale/offline/…).
 */
import { register } from '../amalgam-bus';

export type NestTab = string;
export type OrganState =
  | 'loading'
  | 'live'
  | 'stale'
  | 'offline'
  | 'unauthorized'
  | 'unavailable'
  | 'error';

const st = { from: '' as NestTab, to: '' as NestTab, open: false, layer: 'null' as string };
const TIMEOUT_MS = 8000;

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

type OrganCard = { id: string; href: string; probe?: string; state?: OrganState };

async function probeOrgan(o: OrganCard): Promise<{ id: string; state: OrganState; at: string; ms: number }> {
  const started = Date.now();
  const ctrl = new AbortController();
  const t = window.setTimeout(() => ctrl.abort(), TIMEOUT_MS);
  const url = o.probe?.startsWith('http')
    ? o.probe
    : o.probe
      ? new URL(o.probe, o.href).toString()
      : o.href;
  try {
    const res = await fetch(url, { signal: ctrl.signal, mode: 'cors', credentials: 'omit' });
    window.clearTimeout(t);
    const ms = Date.now() - started;
    if (res.status === 401 || res.status === 403) return { id: o.id, state: 'unauthorized', at: new Date().toISOString(), ms };
    if (res.status >= 500) return { id: o.id, state: 'error', at: new Date().toISOString(), ms };
    if (!res.ok) return { id: o.id, state: 'unavailable', at: new Date().toISOString(), ms };
    // shell 200 alone is not proof of hydration — mark live when body non-empty / JSON ok
    const ct = res.headers.get('content-type') || '';
    if (ct.includes('json')) {
      const j = await res.json().catch(() => null);
      if (!j) return { id: o.id, state: 'stale', at: new Date().toISOString(), ms };
      return { id: o.id, state: 'live', at: new Date().toISOString(), ms };
    }
    const text = await res.text();
    if (text.trim().length < 32) return { id: o.id, state: 'stale', at: new Date().toISOString(), ms };
    return { id: o.id, state: 'live', at: new Date().toISOString(), ms };
  } catch (e) {
    window.clearTimeout(t);
    const ms = Date.now() - started;
    const name = (e as Error)?.name || '';
    if (name === 'AbortError') return { id: o.id, state: 'stale', at: new Date().toISOString(), ms };
    return { id: o.id, state: 'offline', at: new Date().toISOString(), ms };
  }
}

async function paintOrganCards(): Promise<void> {
  const box = document.getElementById('sn-organ-cards');
  if (!box) return;
  box.textContent = 'probing organs…';
  let organs: OrganCard[] = [];
  try {
    const res = await fetch('/api/nest', { credentials: 'omit' });
    const j = await res.json();
    organs = (j?.organ_lifecycle?.organs || []) as OrganCard[];
  } catch {
    organs = [
      { id: 'hud', href: 'https://hud.primals.eco/senses', probe: '/api/nest' },
      { id: 'nestgate', href: 'https://nestgate.io/', probe: '/' },
      { id: 'play', href: 'https://nestgate.io/play', probe: '/play' },
      { id: 'clutch', href: 'https://clutch.primals.eco/', probe: '/graph.json' },
    ];
  }
  const results = await Promise.all(organs.map(probeOrgan));
  box.innerHTML = results
    .map((r) => `<a class="grx-vbtn" data-organ="${r.id}" data-state="${r.state}" href="#">${r.id}: <b>${r.state}</b> · ${r.ms}ms</a>`)
    .join(' ');
  try {
    window.dispatchEvent(new CustomEvent('gaia-organ-life', { detail: { results, at: new Date().toISOString() } }));
  } catch { /* */ }
}

const api = {
  enter, collapse, disclose, resolve, toNull, stripNestedFrames, paintOrganCards, probeOrgan, st,
  legacyGlobal: 'GaiaNest', v: 5,
};
register('nest-unify', api);
const w = window as unknown as Record<string, unknown>;
w.GaiaNestUnify = api;
w.GaiaNest = api;
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => { void paintOrganCards(); });
} else {
  void paintOrganCards();
}
export { api as nestUnify };
