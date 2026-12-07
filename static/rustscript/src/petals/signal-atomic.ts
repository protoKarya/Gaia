/**
 * signal-atomic — C·Fe·N·P·S Periodic Chemistry + Campfire |i^π|=1 (rustScript).
 * Wave 4 gut. Protein twin: static/js/redox/emitted/signal-atomic.js
 */
import { Result, Ok, Err, fromNullable, isSome } from '@protokarya/rustscript';
import { register } from '../amalgam-bus';

type SigErr = { kind: 'no_host' } | { kind: 'fetch'; where: string };

type ElementRow = {
  symbol: string;
  name: string;
  dim: string;
  atomic_mass: number | string;
  human_mass: number | string;
  bot_mass: number | string;
};

type SignalPayload = {
  elements?: ElementRow[];
  human_ceiling_norm?: string | number;
  selectivity_inv_pi?: string | number;
  sovereign_molar_mass?: number | string;
  max_molar_mass?: number | string;
  bot_molar_mass?: number | string;
  i_to_pi?: { re: number | string; im: number | string };
  human_heard?: number | string;
  chorus_heard?: number | string;
  signal_svg?: string;
};

async function json(url: string): Promise<Result<Record<string, unknown>, SigErr>> {
  try {
    const r = await fetch(url, { cache: 'no-store' });
    if (!r.ok) return Err({ kind: 'fetch', where: url });
    return Ok(await r.json() as Record<string, unknown>);
  } catch {
    return Err({ kind: 'fetch', where: url });
  }
}

export async function refresh(): Promise<Result<void, SigErr>> {
  const hostOpt = fromNullable(document.getElementById('sig-atomic-stage'));
  if (!isSome(hostOpt)) return Err({ kind: 'no_host' });
  const host = hostOpt.value;

  const [sigR, senR] = await Promise.all([json('/api/signal'), json('/api/senses')]);
  if (!sigR.ok) return sigR as Result<void, SigErr>;
  const sig = sigR.value as unknown as SignalPayload;
  const sen = senR.ok ? senR.value : {};

  const clk = document.getElementById('sn-utc');
  if (clk && (sen as { utc?: string }).utc) clk.textContent = String((sen as { utc: string }).utc);

  const rows = (sig.elements || []).map((e) => `
    <tr style="border-bottom:1px solid #1e293b">
      <td style="padding:4px;font-weight:700;color:#86efac">${e.symbol} · ${e.name}</td>
      <td style="padding:4px">${e.dim}</td>
      <td style="padding:4px">${e.atomic_mass}</td>
      <td style="padding:4px;color:#4ade80">${e.human_mass} g/mol</td>
      <td style="padding:4px;color:#fb7185">${e.bot_mass} g/mol</td>
    </tr>`).join('');

  const w = window as unknown as { GaiaVineGossipDeck?: { render: (d: unknown) => string } };
  const vine = w.GaiaVineGossipDeck ? w.GaiaVineGossipDeck.render(sen) : '';

  host.innerHTML = `
    <div class="sn-box" style="border-color:#2dd4bf66">
      <h3>
        <span>🧪 SOVEREIGN SIGNAL · Periodic Molar Chemistry (sporePrint/atomic-tensor) ⟂ Campfire |i^π| = ${sig.human_ceiling_norm}</span>
        <span class="sn-pill">Selectivity 1/π = ${sig.selectivity_inv_pi}</span>
      </h3>
      <div class="sn-kv" style="display:flex;flex-wrap:wrap;gap:14px">
        <span>Sovereign Molecule: <b style="color:#4ade80">${sig.sovereign_molar_mass} / ${sig.max_molar_mass} g/mol</b> (settles into nucleus)</span>
        <span>Bot Carbon Dust: <b style="color:#fb7185">${sig.bot_molar_mass} g/mol</b> (evaporates at perimeter)</span>
        <span>i^π = <b>${sig.i_to_pi?.re} + ${sig.i_to_pi?.im}i</b> (|i^π| = 1.0000 exact)</span>
        <span>Campfire Humans Heard: <b style="color:#fde047">${sig.human_heard}</b> · Chorus: <b>${sig.chorus_heard}</b></span>
      </div>
    </div>
    <div class="sn-grid2">
      <div class="sn-box">${sig.signal_svg || ''}</div>
      <div class="sn-box">
        <h3><span>⚛️ 5 Elements of Membrane Life</span><span class="sn-pill">C·Fe·N·P·S</span></h3>
        <table style="width:100%;border-collapse:collapse;font-size:10px;color:#cbd5e1">
          <thead><tr style="color:#94a3b8;text-align:left;border-bottom:1px solid #334155"><th>Element</th><th>Behavior Axis</th><th>Atomic</th><th>Sovereign</th><th>Bot Dust</th></tr></thead>
          <tbody>${rows}</tbody>
        </table>
      </div>
    </div>
    <div style="margin-top:10px">${vine}</div>`;
  return Ok(undefined);
}

function boot(): void {
  void refresh();
  setInterval(() => { void refresh(); }, 6000);
}

const api = { refresh, legacyGlobal: 'GaiaSignalAtomic', v: 2 };
register('signal-atomic', api);
const w = window as unknown as Record<string, unknown>;
if (!w.GaiaSignalAtomic) w.GaiaSignalAtomic = api;
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
else boot();

export { api as signalAtomic };
