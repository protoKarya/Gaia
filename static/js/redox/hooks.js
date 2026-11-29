// redox/hooks.js — ? 1D line · ?? 2D Klein · ??? 3-system coexist · O cron rings (desk ⟷ HUD ⟷ site) (<100 lines).
(function () {
  if (window.GaiaHooks) return;
  const Bus = () => window.GaiaRedoxBus;
  const st = { tri: 0 }; // ??? : 0 asleep · 1 see (image/HUD) · 2 touch (φ 38.2% + sound)
  const bc = (() => { try { return new BroadcastChannel('gaia-atlas'); } catch (_) { return null; } })();

  function toast(text, col) {
    let t = document.getElementById('gaia-hook-toast');
    if (!t) {
      t = document.createElement('div'); t.id = 'gaia-hook-toast';
      t.style.cssText = 'position:fixed;right:12px;bottom:12px;z-index:10050;padding:8px 12px;border-radius:8px;background:#071018;font:11px monospace;color:#e2e8f0;border:1px solid #334155;max-width:340px';
      document.body.appendChild(t);
    }
    t.textContent = text; t.style.borderColor = col || '#4ade80';
  }
  function phi(on) {
    let p = document.getElementById('gaia-phi-pane');
    if (!on) { if (p) p.remove(); return; }
    if (!p) {
      p = document.createElement('div'); p.id = 'gaia-phi-pane';
      p.style.cssText = 'position:fixed;left:var(--rail-l,58px);top:var(--rail-t,50px);width:38.2%;height:38.2vh;z-index:80;pointer-events:none;border:1px dashed #fb923c;border-radius:0 0 18px 0;background:rgba(251,146,60,.08)';
      document.body.appendChild(p);
    }
  }
  function sync(mark, mode) {
    const B = Bus(); if (!B) return;
    const crons = Object.keys(B.state.cron).filter(k => B.state.cron[k]);
    const hook = { mark, target: 'desk', layer: B.state.activeLayer, mode: String(mode), ts: Date.now() };
    if (window.gaiaOne) window.gaiaOne.set({ hook, klein: B.state.klein, crons, front: mark });
    if (bc) try { bc.postMessage({ hook, klein: B.state.klein, crons }); } catch (_) {}
    document.documentElement.dataset.hk1 = B.state.hooks.q1 ? '1' : '0';
    document.documentElement.dataset.hk2 = B.state.hooks.q2 ? '1' : '0';
    document.documentElement.dataset.hk3 = String(st.tri);
    B.emit('hook', mark);
  }

  function pull(mark) {
    const B = Bus(); if (!B) return;
    let n = String(mark || '?');
    if (n === 'q1') n = '?'; if (n === 'q2') n = '??'; if (n === 'q3') n = '???';
    if (n === '○' || n === '0') n = 'O';
    if (n === '?') {
      B.state.hooks.q1 = !B.state.hooks.q1;
      if (B.state.hooks.q1) { B.setVantage('local'); fetch('/api/signal', { headers: { Accept: 'application/json' } }).catch(() => {}); }
      toast('? 1D line · signal ' + (B.state.hooks.q1 ? 'ON' : 'off') + ' (refined 1-space)', '#58a6ff');
    } else if (n === '??') {
      B.setKlein(!B.state.klein);
      toast('?? 2D Klein · ' + (B.state.klein ? 'TRANS fold' : 'CIS upright') + ' (refined 2-space)', '#bc8cff');
    } else if (n === '???') {
      st.tri = (st.tri + 1) % 3;
      B.state.hooks.q3 = st.tri !== 0;
      const names = ['asleep', 'see · image+HUD', 'touch · φ 38.2% + sun-song'];
      phi(st.tri === 2);
      if (st.tri === 1 && window.hudOne) window.hudOne.show('ectoderm');
      if (st.tri === 2) {
        if (window.hudOne) window.hudOne.show('chipmunk');
        if (window.GaiaSpectrum) window.GaiaSpectrum.playTone(98, 1.4, 'sawtooth');
      }
      toast('??? 3 systems coexist → ' + names[st.tri], '#3fb950');
    } else if (n === 'O') {
      const rings = ['R0', 'R1', 'R2', 'R3', 'R4', 'R5', 'R6'];
      const nxt = rings.find(r => !B.state.cron[r]) || rings[0];
      B.toggleCron(nxt);
      toast('O cron · ' + nxt + ' · rings [' + rings.filter(r => B.state.cron[r]).join(',') + ']', '#fde047');
    }
    paintDesk();
    sync(n, n === '???' ? st.tri : (B.state.hooks.q1 ? 1 : 0));
  }

  function paintDesk() {
    const rail = document.querySelector('.sn-left');
    if (!rail) return;
    let row = document.getElementById('sn-hooks');
    if (!row) {
      row = document.createElement('div'); row.id = 'sn-hooks';
      row.style.cssText = 'display:flex;flex-direction:column;gap:3px;margin-top:auto';
      rail.appendChild(row);
    }
    const B = Bus(); const h = (B && B.state.hooks) || {};
    row.innerHTML = [
      ['?', h.q1, '1D'], ['??', h.q2, '2D'], ['???', st.tri, '3D'], ['O', true, 'cron']
    ].map(([m, on]) => `<button class="grx-mini-btn ${on ? 'on' : ''}" data-hk="${m}" style="writing-mode:horizontal-tb;transform:none">${m}</button>`).join('');
  }

  function boot() {
    paintDesk();
    document.addEventListener('click', (e) => {
      const b = e.target.closest('[data-hk]');
      if (b) { e.preventDefault(); pull(b.dataset.hk); }
    });
    if (window.gaiaOne) window.gaiaOne.on((s, ch) => { if (ch && ch.hook && s.hook) { /* heard from other face */ } });
    if (bc) bc.addEventListener('message', (e) => {
      const hk = e.data && e.data.hook; if (!hk || !hk.mark) return;
      if (hk.mark === '??' && Bus()) Bus().setKlein(!!e.data.klein);
    });
  }
  window.GaiaHooks = { pull, paintDesk, state: st };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
