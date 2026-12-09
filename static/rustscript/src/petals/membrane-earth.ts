/**
 * membrane-earth — GAIA@HOME @ bubble + periplasm mount (rustScript).
 * Protein twin: static/js/redox/emitted/membrane-earth.js
 */
import { fromNullable, isSome } from '@protokarya/rustscript';
import { register } from '../amalgam-bus';

function paintAtHome(cv: HTMLCanvasElement | null): void {
  if (!cv) return;
  const ctx = cv.getContext('2d');
  if (!ctx) return;
  let t = 0;
  (function draw() {
    const W = cv.width, H = cv.height, cx = W / 2, cy = H / 2, R = Math.min(W, H) * 0.36;
    ctx.fillStyle = '#08090b'; ctx.fillRect(0, 0, W, H);
    const g = ctx.createRadialGradient(cx - R * 0.2, cy - R * 0.2, R * 0.1, cx, cy, R);
    g.addColorStop(0, '#1a3a5c'); g.addColorStop(1, '#0b1520');
    ctx.beginPath(); ctx.arc(cx, cy, R, 0, Math.PI * 2); ctx.fillStyle = g; ctx.fill();
    ctx.strokeStyle = '#58a6ff55'; ctx.lineWidth = 2; ctx.stroke();
    const br = R * (0.18 + 0.02 * Math.sin(t / 18));
    ctx.beginPath(); ctx.arc(cx, cy + R * 0.12, br, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(88,166,255,0.35)'; ctx.fill();
    ctx.strokeStyle = '#58a6ff'; ctx.stroke();
    ctx.fillStyle = '#e6edf3'; ctx.font = `bold ${Math.floor(br * 1.1)}px ui-monospace,monospace`;
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText('@', cx, cy + R * 0.12 + 1);
    ctx.fillStyle = '#58a6ff99'; ctx.font = '11px ui-monospace,monospace';
    ctx.fillText('GAIA@HOME · @ overlays blue bubble · eastGate law', cx, cy + R + 22);
    t++; requestAnimationFrame(draw);
  })();
}

function mount(host: HTMLElement | null): void {
  if (!host) return;
  host.innerHTML =
    '<div class="sn-box" style="border-color:#58a6ff66;margin-bottom:8px">' +
    '<h3><span>GAIA@HOME · @ on blue bubble</span>' +
    '<span style="display:flex;gap:6px;flex-wrap:wrap">' +
    '<a class="grx-vbtn" href="/senses?at=home#membrane">senses@home</a>' +
    '<a class="grx-vbtn" href="/static/dual-ide.htm">dual IDE ↗</a></span></h3>' +
    '<p class="sn-kv">GAIA@HOME — @ on blue circle · localhost · 192.168.4.* · hud.primals.eco · gates</p>' +
    '<canvas id="athome-globe" width="640" height="360" style="width:100%;max-width:640px;height:auto;background:#08090b;border-radius:8px"></canvas></div>' +
    '<div id="sn-membrane-peri" class="sn-kv">periplasm · protein twin loads GIS/orgs</div>';
  paintAtHome(document.getElementById('athome-globe') as HTMLCanvasElement | null);
  // Protein twin fills periplasm via /api/orgs · /api/gis/cloud · /api/roll
  const live = (window as unknown as { GaiaMembraneEarth?: { mount?: (h: HTMLElement) => void } }).GaiaMembraneEarth;
  // If protein already defined richer mount, prefer not double-paint — this RNA is the type core.
  void live;
}

const api = { mount, paintAtHome, legacyGlobal: 'GaiaMembraneEarth', v: 2 };
register('membrane-earth', api);

try {
  const q = new URLSearchParams(location.search || '');
  const h = (location.hash || '').replace('#', '').toLowerCase();
  if (/^(home|1|true|yes)$/i.test(q.get('at') || '') || ['home', 'athome', 'gaiaathome', 'membrane'].includes(h)) {
    document.addEventListener('DOMContentLoaded', () => {
      setTimeout(() => {
        const hud = fromNullable((window as unknown as { hudOne?: { show: (t: string) => void } }).hudOne ?? null);
        if (isSome(hud)) hud.value.show('membrane');
      }, 200);
    });
  }
} catch { /* ignore */ }

export { api, mount, paintAtHome };
