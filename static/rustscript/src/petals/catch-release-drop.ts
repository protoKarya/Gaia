/**
 * catch-release-drop — Multi-Drop Live HTTP Rain Flow boot (rustScript).
 * MEITOU round. Protein twin: static/js/redox/emitted/catch-release-drop.js
 * Split: rain algebra → catch-release-rain.ts
 */
import { register } from '../amalgam-bus';
import { PAL, makeNodes, spawnDrop, frame, type Drop, type Ripple } from '../lib/catch-release-rain';

export function waterUrl(rawPath: string): string {
  return `https://water.primals.eco/?drop=${encodeURIComponent(rawPath)}&ts=${Date.now()}`;
}

export function start(canvasId = 'bg-super'): { ok: boolean } {
  const c = document.getElementById(canvasId) as HTMLCanvasElement | null;
  if (!c) return { ok: false };
  const ctx = c.getContext('2d');
  if (!ctx) return { ok: false };
  const rawPath = location.pathname === '/encounter'
    ? (new URLSearchParams(location.search).get('from') || '/rain-flow') : location.pathname;
  const waterTarget = waterUrl(rawPath);
  const splashBtn = document.getElementById('cr-splash-now') as HTMLAnchorElement | null;
  if (splashBtn) splashBtn.href = waterTarget;
  const title = document.getElementById('cr-title');
  if (title) title.textContent = `🌧️ ψ(${rawPath}) · Live Rain Flow of Humans & Agents`;

  let W = (c.width = window.innerWidth), H = (c.height = window.innerHeight);
  window.addEventListener('resize', () => { W = c.width = window.innerWidth; H = c.height = window.innerHeight; });
  const chars = rawPath.replace(/[^a-zA-Z0-9]/g, '') || 'ANDERSONRAINFLOW';
  const nodes = makeNodes(W, H, chars);
  const drops: Drop[] = [], ripples: Ripple[] = [];
  let lastSeq = 0, hold = new URLSearchParams(location.search).get('hold') === '1', secs = 12;

  async function pollRain(): Promise<void> {
    try {
      const r = await fetch(`/api/rain?since=${lastSeq}`, { headers: { Accept: 'application/json' } }).then((x) => x.json());
      if (r.seq_head) lastSeq = r.seq_head;
      (r.drops || []).forEach((d: { kind?: string; seq?: number; path?: string }) => spawnDrop(drops, d, W, H));
      const m = document.getElementById('cr-metrics');
      if (m && r.counts) {
        m.textContent = `🌧️ ${r.drops_last_60s || 0} drops/60s · Unique Veils: ${r.unique_veils.total} (🧑 Human ${r.counts.human} · 🤖 Agent ${r.counts.agent} · 🕷️ Crawler ${r.counts.crawler})`;
      }
    } catch { /* ignore */ }
  }

  function draw(): void { frame(ctx!, W, H, nodes, drops, ripples); requestAnimationFrame(draw); }
  draw(); void pollRain(); setInterval(() => { void pollRain(); }, 2000);
  void fetch('/api/renvois?code=GAIA', { headers: { Accept: 'application/json' } }).then((r) => r.json()).then((rv) => {
    const box = document.getElementById('cr-renvois');
    if (box && rv.nodes) {
      box.innerHTML = rv.nodes.slice(0, 5).map((n: { route?: string; code?: string }) =>
        `<a class="grx-vbtn" href="${n.route || '/senses'}">Collapse → ${n.code}</a>`).join('');
    }
  }).catch(() => {});
  const holdBtn = document.getElementById('cr-hold-btn');
  if (holdBtn) holdBtn.onclick = () => {
    hold = !hold; holdBtn.classList.toggle('active', hold);
    holdBtn.textContent = hold ? '▶ Resume Splash to water.primals.eco' : '🔬 Hold Rain Flow Here';
  };
  setInterval(() => {
    if (!hold) {
      secs = Math.max(0, secs - 1);
      const el = document.getElementById('cr-sec'); if (el) el.textContent = String(secs);
      if (secs === 0) location.href = waterTarget;
    }
  }, 1000);
  return { ok: true };
}

const api = { start, waterUrl, PAL, legacyGlobal: 'GaiaCatchRelease', v: 2, rna: true };
register('catch-release-drop', api);
const w = window as unknown as Record<string, unknown>;
if (!w.GaiaCatchRelease) w.GaiaCatchRelease = api;
if (document.getElementById('bg-super')) start();
export { api as catchReleaseDrop };
