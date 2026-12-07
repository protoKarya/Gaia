/**
 * globe-live-feeds — classic senses membrane+geo live petal (rustScript).
 * Wave 1 pilot. Protein twin: static/js/redox/emitted/globe-live-feeds.js
 */
import {
  Result, Ok, Err,
  Option, Some, None, fromNullable, isSome, unwrapOptionOr,
} from '@protokarya/rustscript';
import { register, petalId } from '../amalgam-bus';

type FeedErr = { kind: 'no_host' } | { kind: 'fetch'; where: string };

function setText(id: string, v: string): void {
  const el = document.getElementById(id);
  if (el) el.textContent = v;
}

function fmt(n: unknown): string {
  if (n == null || n === '') return '—';
  try { return Number(n).toLocaleString(); } catch { return String(n); }
}

function paint(host: HTMLElement): void {
  host.innerHTML =
    '<div class="sn-grid2">' +
    '<div class="sn-box" style="border-color:#5ab87a66"><h3><span>MEMBRANE · live</span></h3>' +
    '<div class="sn-kv">' +
    '<div>humans: <b id="lm-humans">—</b> · sessions: <b id="lm-sessions">—</b></div>' +
    '<div>fleet: <b id="lm-fleet">—</b> · ghosts: <b id="lm-ghosts">—</b></div>' +
    '<div>S/N: <b id="lm-sn">—</b> · selectivity: <b id="lm-sel">—</b></div>' +
    '<div>braids: <b id="lm-braids">—</b> · shifters: <b id="lm-shift">—</b> · passages: <b id="lm-pass">—</b></div>' +
    '<div>wake: <b id="lm-wake">—</b> · perturb: <b id="lm-perturb">—</b></div>' +
    '</div></div>' +
    '<div class="sn-box" style="border-color:#58a6ff66"><h3><span>GEOGRAPHY · who\'s where</span>' +
    '<span style="display:flex;gap:6px;flex-wrap:wrap">' +
    '<a class="grx-vbtn" href="/atlas">atlas ↗</a><a class="grx-vbtn" href="/senses#membrane">membrane</a>' +
    '</span></h3><div class="sn-kv"><div><b style="color:#3fb950">Michigan</b> — sovereign home</div>' +
    '<div id="glf-geo-dyn" style="color:#8b949e">polling faces…</div></div></div></div>';
}

async function json(url: string): Promise<Result<Record<string, unknown>, FeedErr>> {
  try {
    const r = await fetch(url, { cache: 'no-store' });
    if (!r.ok) return Err({ kind: 'fetch', where: url });
    return Ok(await r.json() as Record<string, unknown>);
  } catch {
    return Err({ kind: 'fetch', where: url });
  }
}

async function tick(): Promise<void> {
  const chip = await json('/chipmunk');
  const human = await json('/human');
  let senses = await json('/api/senses');
  if (!senses.ok) senses = await json('/senses');

  const c = chip.ok ? chip.value : {};
  const h = human.ok ? human.value : {};
  const b = senses.ok ? senses.value : {};
  const e = (h.energy as Record<string, unknown>) || {};
  const g = (b.graph as Record<string, unknown>) || {};
  const m = (h.membrane as Record<string, unknown>) || {};
  const w = window as unknown as Record<string, unknown>;

  setText('lm-humans', fmt(h.unique_ips ?? h.humans_genuine ?? '—'));
  setText('lm-sessions', fmt(e.total_sessions ?? '—'));
  const fleet = (h.fleet as Record<string, unknown> | undefined)?.total_requests ?? w._liveFleetCount;
  setText('lm-fleet', fmt(fleet ?? '—'));
  setText('lm-ghosts', w._liveBannedNow != null
    ? `${w._liveBannedNow} banned`
    : fmt((h.fleet as Record<string, unknown> | undefined)?.deep_classified ?? '—'));
  setText('lm-sn', String(Math.round(Number(e.signal_to_noise) || 0) || '—'));
  setText('lm-sel', m.selectivity != null ? String(m.selectivity) : '—');
  setText('lm-braids', fmt(g.active_routes ?? '—'));
  setText('lm-shift', fmt(g.shifters ?? 0));
  setText('lm-pass', fmt(g.total_passages ?? '—'));
  setText('lm-wake', c.wake_level != null ? Number(c.wake_level).toFixed(3) : '—');
  setText('lm-perturb', m.perturbation != null ? Number(m.perturbation).toFixed(3) : '—');

  const geo = fromNullable(document.getElementById('glf-geo-dyn'));
  if (isSome(geo)) {
    const heart = b.heart as Record<string, unknown> | undefined;
    const bpm = heart?.bpm ?? heart?.rate ?? '—';
    const tower = (b.tower_atomic as Record<string, unknown> | undefined)?.quorum ?? '—';
    geo.value.textContent = `heart ${bpm} · tower ${tower}`;
  }
}

function mount(host: HTMLElement | null): Result<void, FeedErr> {
  const h = fromNullable(host);
  if (!isSome(h)) return Err({ kind: 'no_host' });
  paint(h.value);
  void tick();
  const w = window as unknown as { _glfTimer?: number };
  if (!w._glfTimer) w._glfTimer = window.setInterval(() => { void tick(); }, 30000);
  return Ok(undefined);
}

const api = {
  mount: (host: HTMLElement) => { mount(host); },
  tick,
  legacyGlobal: 'GaiaGlobeLiveFeeds',
};

register('globe-live-feeds', api);

export { mount, tick, api };
