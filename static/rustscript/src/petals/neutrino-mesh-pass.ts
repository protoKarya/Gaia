/**
 * neutrino-mesh-pass — WATER ↔ neutrino ↔ SMTP ↔ gate/agent/mesh (rustScript).
 * Compact on data-paint meta rail; full pour only in #ν-pass / senses hosts. Never body-dump.
 */
import { register } from '../amalgam-bus';

const CSS =
  `#ν-pass{margin:0 0 .55rem;padding:.45rem .55rem;border:1px solid #2dd4bf55;border-radius:8px;background:#071018;color:#e0dcd6;font:10px/1.3 ui-monospace,monospace}` +
  `#ν-pass[data-mode=compact]{padding:.35rem .45rem}` +
  `#ν-pass .ν-head{display:flex;flex-wrap:wrap;align-items:center;gap:4px;margin:0 0 .35rem}` +
  `#ν-pass b{color:#2dd4bf;letter-spacing:.04em;margin-right:2px}` +
  `#ν-pass .pill{padding:2px 6px;border-radius:999px;border:1px solid #2dd4bf44;background:#041018;color:#99f6e4;text-decoration:none}` +
  `#ν-pass .pill.on{border-color:#4ade80;color:#86efac}` +
  `#ν-pass .ν-pour{display:grid;gap:.25rem}` +
  `#ν-pass[data-mode=compact] .ν-pour{display:none}` +
  `#ν-pass[data-mode=compact].open .ν-pour{display:grid;margin-top:.35rem}` +
  `#ν-pass input,#ν-pass textarea{width:100%;box-sizing:border-box;background:#02060e;color:#e6d7c3;border:1px solid #334155;border-radius:6px;padding:.3rem .4rem;font:10px ui-monospace,monospace}` +
  `#ν-pass .log{color:#64748b;max-height:4.5rem;overflow:auto;white-space:pre-wrap;margin-top:4px}` +
  `#ν-pass .gaia-eyes-slot,#gaia-eyes-slot{display:flex;justify-content:center;align-items:center;gap:10px;min-height:28px;margin:4px 0}` +
  `html[data-paint] body > #ν-pass{display:none!important}`;

type PourResult = { neutrino: boolean; pony: boolean; mail: boolean; mesh: boolean };
const st: { last: PourResult | null } = { last: null };

async function post(url: string, body: string): Promise<Record<string, unknown>> {
  try {
    const r = await fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body });
    return (await r.json().catch(() => ({}))) as Record<string, unknown>;
  } catch {
    return { ok: false };
  }
}

export function pour(msg: string, gate?: string, agent?: string): Promise<PourResult> {
  const author = agent || 'hud-agent';
  const from_gate = gate || 'POLARIS';
  const j = JSON.stringify({
    author, from_gate, agent: author, to: 'all-gates', to_gate: 'all-gates',
    channel: 'water', topic: 'water-pass', body: msg, msg,
  });
  return Promise.all([
    post('/api/neutron', j), post('/api/pony', j), post('/api/mail', j), post('/api/mesh/crosstalk', j),
  ]).then((xs) => {
    st.last = {
      neutrino: !!(xs[0] && xs[0].ok),
      pony: !!(xs[1] && xs[1].ok),
      mail: !!(xs[2] && xs[2].ok),
      mesh: !!(xs[3] && (xs[3].ok || (Array.isArray(xs[3].messages) && (xs[3].messages as unknown[]).length))),
    };
    return st.last;
  });
}

function paint(host: HTMLElement, compact: boolean): void {
  const L = st.last || ({} as Partial<PourResult>);
  host.dataset.mode = compact ? 'compact' : 'full';
  host.innerHTML =
    '<div class="ν-head"><b>ν PASS</b>' +
    `<span class="pill ${L.neutrino ? 'on' : ''}">ν</span>` +
    `<span class="pill ${L.pony ? 'on' : ''}">pony</span>` +
    `<span class="pill ${L.mail ? 'on' : ''}">mail</span>` +
    `<span class="pill ${L.mesh ? 'on' : ''}">mesh</span>` +
    (compact
      ? '<button class="pill" type="button" id="ν-toggle" title="pour">pour</button>'
      : '<a class="pill" href="/static/cf-neutrino-mesh.json" target="_blank" rel="noopener">pulse</a>') +
    '</div>' +
    '<div class="ν-pour">' +
    '<input id="ν-gate" placeholder="gate" value="POLARIS"/>' +
    '<input id="ν-agent" placeholder="agent" value="hud-agent"/>' +
    '<textarea id="ν-msg" rows="2" maxlength="1800" placeholder="water down · gate↔agent↔mesh"></textarea>' +
    '<div id="gaia-eyes-slot" class="gaia-eyes-slot" title="L · 3rd · R — three eyes of Gaia"></div>' +
    '<button class="grx-vbtn" id="ν-send" type="button">pass → all</button>' +
    '<div class="log" id="ν-log"></div></div>';
  const tog = document.getElementById('ν-toggle');
  if (tog) tog.onclick = () => { host.classList.toggle('open'); };
  const send = document.getElementById('ν-send');
  if (send) send.onclick = () => {
    const msg = ((document.getElementById('ν-msg') as HTMLTextAreaElement | null)?.value || '').trim();
    if (!msg) return;
    const gate = ((document.getElementById('ν-gate') as HTMLInputElement | null)?.value || 'POLARIS').trim();
    const agent = ((document.getElementById('ν-agent') as HTMLInputElement | null)?.value || 'hud-agent').trim();
    const log = document.getElementById('ν-log');
    if (log) log.textContent = 'pouring…';
    void pour(msg, gate, agent).then((r) => {
      if (log) log.textContent = JSON.stringify(r);
      const t = document.getElementById('ν-msg') as HTMLTextAreaElement | null; if (t) t.value = '';
      paint(host, compact);
      if (compact) host.classList.add('open');
      try { document.dispatchEvent(new CustomEvent('gaia-eyes-remount')); } catch { /* ignore */ }
    });
  };
  try { document.dispatchEvent(new CustomEvent('gaia-eyes-remount')); } catch { /* ignore */ }
}

function pickHost(el?: HTMLElement | null): HTMLElement | null {
  if (el) return el;
  const slot = document.getElementById('ν-pass');
  if (slot) return slot;
  const paint = document.documentElement.hasAttribute('data-paint');
  if (paint) {
    const idx = document.getElementById('sn-index');
    if (!idx) return null;
    const h = document.createElement('div'); h.id = 'ν-pass';
    const bard = document.getElementById('sn-bard');
    if (bard && bard.parentElement === idx) idx.insertBefore(h, bard.nextSibling);
    else idx.insertBefore(h, idx.firstChild?.nextSibling || null);
    return h;
  }
  const stage = document.getElementById('outer-heart') || document.getElementById('hud-stage');
  if (!stage) return null;
  const h = document.createElement('div'); h.id = 'ν-pass';
  stage.insertAdjacentElement('afterend', h);
  return h;
}

export async function mount(el?: HTMLElement | null): Promise<void> {
  const host = pickHost(el);
  if (!host) return;
  if (!document.getElementById('ν-pass-css')) {
    const s = document.createElement('style'); s.id = 'ν-pass-css'; s.textContent = CSS; document.head.appendChild(s);
  }
  const compact = document.documentElement.hasAttribute('data-paint') || host.dataset.mode === 'compact';
  paint(host, compact);
}

const api = { mount, pour, state: st, legacyGlobal: 'GaiaNeutrinoPass', v: 3, rna: true };
register('neutrino-mesh-pass', api);
const w = window as unknown as Record<string, unknown>;
if (!w.GaiaNeutrinoPass) w.GaiaNeutrinoPass = api;
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', () => { void mount(null); });
else void mount(null);
export { api as neutrinoMeshPass };
