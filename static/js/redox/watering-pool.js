// redox/watering-pool.js — shallow HUD pool. Message passing via /api/neutron. (<100L)
(function () {
  if (window.GaiaWateringPool) return;
  function esc(s) { return String(s || '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c])); }
  function ensureTab() {
    const tabs = document.getElementById('hud-tabs');
    if (!tabs || tabs.querySelector('[data-tab="watering"]')) return;
    const b = document.createElement('button');
    b.className = 'sn-tab';
    b.dataset.tab = 'watering';
    b.textContent = '💧 watering · pool';
    const rain = tabs.querySelector('[data-tab="rain"]');
    if (rain && rain.parentNode) rain.parentNode.insertBefore(b, rain.nextSibling);
    else tabs.appendChild(b);
  }
  function row(m) {
    const who = esc((m.author || '?').slice(0, 28));
    const ch = esc(m.channel || 'inbox');
    const body = esc((m.body || '').slice(0, 400));
    return `<div style="padding:6px 0;border-bottom:1px solid #134e4a"><b style="color:#5eead4">${who}</b> <span class="sn-pill">${ch}</span><div style="color:#dbe7f3;margin-top:3px">${body}</div></div>`;
  }
  function mount(el) {
    if (!el) return;
    el.innerHTML = `
      <div class="sn-box">
        <h3><span>💧 WATERING · shallow pool · message passing</span><span class="sn-pill">eastGate look here</span></h3>
        <p style="color:#94a3b8;font-size:12px">Deep well is wateringHole git. This pool is shallow: GET/POST <code>/api/neutron</code> on the prism. Every gate drinks.</p>
        <div style="display:flex;gap:6px;flex-wrap:wrap;margin:8px 0">
          <input id="wt-who" placeholder="who" value="hud" style="width:110px;background:#040a14;color:#ecfeff;border:1px solid #134e4a;padding:6px;border-radius:8px">
          <select id="wt-ch" style="background:#040a14;color:#ecfeff;border:1px solid #134e4a;padding:6px;border-radius:8px">
            <option value="inbox">inbox</option><option value="wire">wire</option><option value="notes">notes</option><option value="pony">pony</option>
          </select>
        </div>
        <textarea id="wt-body" rows="3" placeholder="drop a bead…" style="width:100%;background:#040a14;color:#ecfeff;border:1px solid #134e4a;padding:8px;border-radius:8px"></textarea>
        <div style="margin-top:8px"><button class="grx-vbtn active" id="wt-send">💧 drop</button><a class="grx-vbtn" href="/senses#rain">rain telemetry</a></div>
      </div>
      <div class="sn-grid2">
        <div class="sn-box"><h3><span>inbox · wire</span></h3><div id="wt-feed" class="sn-kv" style="max-height:340px;overflow:auto"></div></div>
        <div class="sn-box"><h3><span>notes</span></h3><div id="wt-notes" class="sn-kv" style="max-height:340px;overflow:auto"></div></div>
      </div>`;
    async function pull() {
      if (!document.body.contains(el)) return;
      try {
        const r = await fetch('/api/neutron', { headers: { Accept: 'application/json' }, cache: 'no-store' }).then(x => x.json());
        const live = [].concat(r.inbox || [], r.wire || []).slice(-36).reverse();
        document.getElementById('wt-feed').innerHTML = live.map(row).join('') || '<p>pool empty</p>';
        document.getElementById('wt-notes').innerHTML = (r.notes || []).slice().reverse().map(row).join('') || '<p>no notes</p>';
      } catch (_) {}
    }
    document.getElementById('wt-send').onclick = async () => {
      const body = (document.getElementById('wt-body').value || '').trim();
      if (!body) return;
      await fetch('/api/neutron', {
        method: 'POST', headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ channel: document.getElementById('wt-ch').value, author: document.getElementById('wt-who').value || 'hud', body })
      });
      document.getElementById('wt-body').value = '';
      pull();
    };
    pull();
    const t = setInterval(() => { if (!document.body.contains(el)) { clearInterval(t); return; } pull(); }, 4000);
  }
  window.GaiaWateringPool = { mount, ensureTab };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', ensureTab);
  else ensureTab();
})();
