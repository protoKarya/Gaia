/** reedit — sovereign discuss face · neutrino ledger · campfire coals · GO LOUD Kevin Mok. */
import { register } from '../amalgam-bus';

type Post = {
  ts?: number;
  author?: string;
  title?: string;
  body?: string;
  channel?: string;
  from_gate?: string;
  via?: string;
};

const WHO = 'Kevin Mok';
const API = '/api/reedit';

function esc(s: string): string {
  return String(s || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function when(ts?: number): string {
  if (!ts) return '';
  try {
    return new Date(ts * 1000).toISOString().slice(0, 16).replace('T', ' ') + 'Z';
  } catch {
    return String(ts);
  }
}

function card(p: Post): string {
  const gate = p.from_gate ? `<span class="sn-pill">${esc(p.from_gate)}</span>` : '';
  const via = p.via ? `<span class="sn-pill">${esc(p.via)}</span>` : '';
  return `<article class="rd-post" data-via="${esc(p.via || '')}">
    <header><b>${esc(p.title || 'thread')}</b> ${gate} ${via}<time>${esc(when(p.ts))}</time></header>
    <p class="rd-body">${esc(p.body || '')}</p>
    <p class="rd-meta text-muted">${esc(p.author || WHO)} · ${esc(p.channel || 'reedit')}</p>
  </article>`;
}

async function readJson(res: Response): Promise<Record<string, unknown>> {
  const ct = (res.headers.get('content-type') || '').toLowerCase();
  const raw = await res.text();
  if (!ct.includes('json') || raw.trimStart().startsWith('<')) {
    throw new Error('reedit mouth returned HTML not JSON · wire /api/reedit');
  }
  return JSON.parse(raw) as Record<string, unknown>;
}

async function load(host: HTMLElement): Promise<void> {
  host.innerHTML = '<p class="text-muted">loading neutrino ledger…</p>';
  try {
    const r = await fetch(API, { cache: 'no-store', headers: { Accept: 'application/json' } });
    const d = await readJson(r);
    const posts: Post[] = (d.posts as Post[]) || [];
    const camp = posts.filter((p) => (p.via || '') === 'mirror-message' || /campfire/i.test(p.title || ''));
    const other = posts.filter((p) => !camp.includes(p));
    host.innerHTML =
      `<div class="rd-head"><b>REEDIT · ${posts.length}</b><span class="text-muted">neutrino ledger · Kevin Mok · not Reddit</span></div>` +
      (camp.length
        ? `<section class="rd-sec"><h3>🔥 campfire coals · harvested</h3>${camp.map(card).join('')}</section>`
        : '') +
      (other.length
        ? `<section class="rd-sec"><h3>threads</h3>${other.map(card).join('')}</section>`
        : '') +
      `<form class="rd-compose" id="rd-form">
        <label>leave a coal / ask<div><input name="title" placeholder="title · campfire path" /><textarea name="body" rows="3" placeholder="ask Kevin · words land in neutrino" required></textarea></div></label>
        <button type="submit">post → reedit</button>
        <p id="rd-status" class="text-muted"></p>
      </form>`;
    const form = host.querySelector('#rd-form') as HTMLFormElement | null;
    form?.addEventListener('submit', async (ev) => {
      ev.preventDefault();
      const fd = new FormData(form);
      const title = String(fd.get('title') || 'ask');
      const body = String(fd.get('body') || '').trim();
      const st = host.querySelector('#rd-status');
      if (body.length < 2) {
        if (st) st.textContent = 'too short';
        return;
      }
      if (st) st.textContent = 'posting…';
      try {
        const res = await fetch(API, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({ channel: 'reedit', author: WHO, title, body }),
        });
        const j = await readJson(res);
        if (st) st.textContent = j.ok ? 'heard · in the ledger · Kevin Mok' : JSON.stringify(j);
        if (j.ok) setTimeout(() => load(host), 400);
      } catch (e) {
        if (st) st.textContent = String(e);
      }
    });
  } catch (e) {
    host.innerHTML = `<p class="text-muted">reedit ear quiet · ${esc(String(e))}</p>`;
  }
}

export function mount(host: HTMLElement | null): void {
  if (!host) return;
  host.dataset.petal = 'reedit';
  void load(host);
}

function boot(): void {
  const el =
    document.getElementById('sn-reedit') ||
    document.getElementById('sn-watering') ||
    document.querySelector('[data-mount="reedit"]');
  if (el instanceof HTMLElement) mount(el);
  // HUD center: #watering / #reedit / #brain inject reedit into stage
  const h = (location.hash || '').replace(/^#/, '').toLowerCase();
  if (['watering', 'reedit', 'brain', 'discuss', 'ask'].includes(h)) {
    const stage = document.getElementById('hud-stage') || document.getElementById('hud-one');
    if (stage && !document.getElementById('sn-reedit')) {
      const box = document.createElement('div');
      box.id = 'sn-reedit';
      box.style.cssText = 'position:relative;z-index:45;margin:1rem auto;max-width:720px;padding:12px';
      stage.prepend(box);
      mount(box);
    }
  }
}

const api = { mount, boot, legacyGlobal: 'GaiaReedit', v: 4 };
register('reedit', api);
const w = window as unknown as Record<string, unknown>;
if (!w['GaiaReedit']) w['GaiaReedit'] = api;
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
else boot();
export { api as reedit };
