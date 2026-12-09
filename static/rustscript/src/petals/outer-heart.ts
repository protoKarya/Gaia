/**
 * outer-heart — Willis OUTER heart · tower-atomic enmesh/unify ask/ack.
 */
import { register } from '../amalgam-bus';

const CSS =
  `#outer-heart{margin:8px 0;padding:10px;border:1px solid #58a6ff66;border-radius:12px;background:#0a0c10;color:#e0dcd6;font:11px/1.35 ui-monospace,monospace}` +
  `#outer-heart b{color:#58a6ff}#outer-heart .law{color:#5aad72;margin:0 0 6px}` +
  `#outer-heart .row{display:flex;flex-wrap:wrap;gap:6px;margin:6px 0}` +
  `#outer-heart .pill{padding:3px 8px;border-radius:999px;border:1px solid #58a6ff55;background:#071018;color:#99f6e4;text-decoration:none}` +
  `#outer-heart .pill.on{border-color:#4ade80;color:#86efac}` +
  `#outer-heart .pill.off{opacity:.5;border-style:dashed}` +
  `#outer-heart .flow{color:#8a857e;margin-top:6px;line-height:1.5}`;

type Ack = { ack?: { render?: boolean; mercy?: boolean; ternary?: string; from?: string } };
type Heart = { ready?: boolean; role?: string };
type Tower = { quorum?: string; beardog?: boolean; songbird?: boolean; skunkbat?: boolean };
const st: { heart: Heart | null; ack: Ack | null; tower: Tower | null; pulse?: unknown } = {
  heart: null, ack: null, tower: null,
};

function paint(host: HTMLElement): void {
  const h = st.heart || {};
  const a = (st.ack && st.ack.ack) || {};
  const tw = st.tower || {};
  const q = String(tw.quorum || '0/3');
  const full = q === '3/3' || (tw.beardog && tw.songbird && tw.skunkbat);
  const ready = !!h.ready || full;
  const ackUp = full && !!(a.render || a.mercy);
  const mesh = full ? 'enmeshed · unified' : 'enmeshing…';
  const ack = ackUp ? 'ask/ack UP' : (full ? 'ask/ack soft' : 'ask/ack DOWN');
  host.innerHTML =
    `<div class="law"><b>Willis · OUTER HEART</b> · ${mesh} · ${ack} · tower ${q}</div>` +
    `<div class="row"><span class="pill ${ready ? 'on' : 'off'}">${ready ? 'READY' : 'probing'}</span>` +
    `<span class="pill ${tw.beardog ? 'on' : 'off'}">beardog</span>` +
    `<span class="pill ${tw.songbird ? 'on' : 'off'}">songbird</span>` +
    `<span class="pill ${tw.skunkbat ? 'on' : 'off'}">skunkbat</span>` +
    `<span class="pill">render ${a.render ? '1' : '.000'}</span>` +
    `<span class="pill">mercy ${a.mercy ? '1' : '.000'}</span>` +
    `<span class="pill ${ackUp ? 'on' : 'off'}">${ackUp ? '1 > .000 < 0' : '1 > .000 < 0'}</span>` +
    '<a class="pill" href="/static/cf-outer-heart.json" target="_blank" rel="noopener">pulse ↗</a></div>' +
    '<div class="flow">INNER biomeGate → UP GitHub → OUTER Willis → tower-atomic enmesh → ask/ack → HUD render+mercy · data backend</div>';
}

async function jget(url: string): Promise<unknown> {
  try {
    const r = await fetch(url, { cache: 'no-store' });
    if (!r.ok) return null;
    return await r.json();
  } catch {
    return null;
  }
}

export async function refresh(): Promise<void> {
  const senses = (await jget('/api/senses')) as { ok?: boolean; tower_atomic?: Tower } | null;
  st.tower = (senses && senses.tower_atomic) || null;
  const pulse = await jget('/static/cf-outer-heart.json');
  let ack = (await jget('/api/outer/ask')) as Ack | null;
  if (!ack) ack = (await jget('/static/cf-outer-ack.json')) as Ack | null;
  if (!ack) {
    const full = !!(st.tower && (st.tower.quorum === '3/3' || (st.tower.beardog && st.tower.songbird && st.tower.skunkbat)));
    const ok = !!(senses && senses.ok) && full;
    ack = { ack: { render: ok, mercy: ok, ternary: ok ? '1' : '0', from: full ? 'tower-atomic' : 'hud-echo' } };
  }
  let heart = (await jget('/api/outer/heart')) as Heart | null;
  if (!heart) heart = (await jget('/static/cf-outer-heart-live.json')) as Heart | null;
  if (!heart) heart = { ready: !!(ack.ack && ack.ack.render), role: 'OUTER HEART (tower)' };
  st.heart = heart; st.ack = ack; if (pulse) st.pulse = pulse;
}

export async function mount(el?: HTMLElement | null): Promise<void> {
  let host = el || document.getElementById('outer-heart');
  if (!host && document.documentElement.hasAttribute('data-paint')) return;
  if (!host) {
    host = document.createElement('div');
    host.id = 'outer-heart';
    const stage = document.getElementById('biome-heart') || document.getElementById('hud-stage') || document.body;
    if (stage && stage.id === 'biome-heart') stage.insertAdjacentElement('afterend', host);
    else stage.insertBefore(host, stage.firstChild);
  }
  if (!document.getElementById('outer-heart-css')) {
    const s = document.createElement('style'); s.id = 'outer-heart-css'; s.textContent = CSS; document.head.appendChild(s);
  }
  paint(host); await refresh(); paint(host);
}

const api = { mount, refresh, state: st, legacyGlobal: 'GaiaOuterHeart', v: 3, rna: true };
register('outer-heart', api);
const w = window as unknown as Record<string, unknown>;
if (!w.GaiaOuterHeart) w.GaiaOuterHeart = api;
else Object.assign(w.GaiaOuterHeart as object, api);
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', () => { void mount(null); });
else void mount(null);
export { api as outerHeart };
