// redox/watering-hole.js — HUD wateringHole · poll ALL gates' work (<100L)
(function () {
  if (window.GaiaWateringHole) return;
  let timer = null;

  function card(kind, who, body, meta) {
    return `<div class="sn-box" style="margin:0 0 8px;border-color:${kind === 'inbox' ? '#3dcf6a55' : kind === 'pony' ? '#3aa0ff55' : kind === 'mesh' ? '#e0b45a55' : '#334155'}">
      <div style="display:flex;justify-content:space-between;gap:8px;flex-wrap:wrap;font:11px monospace;color:#8a7350">
        <span><b style="color:#e0b45a">${kind}</b> · ${who || '?'}</span>
        <span>${meta || ''}</span>
      </div>
      <div class="sn-kv" style="margin-top:6px;white-space:pre-wrap">${body || ''}</div>
    </div>`;
  }

  function row(m) {
    if (!m || typeof m !== 'object') {
      try { m = JSON.parse(m); } catch (_) { return card('raw', '?', String(m).slice(0, 400), ''); }
    }
    if (m.source === 'gut') return card('gut', m.gate || 'eastGate', `${m.type} · ${m.file}`, m.ts || '');
    if (m.source === 'handoff') return card('handoff', 'shared', `<a href="${m.url || '#'}" style="color:#5eead4">${m.file}</a>`, 'wateringHole/handoffs');
    if (m.from_gate) return card('mesh', `${m.from_gate} → ${m.to_gate || '*'}`, m.msg || '', m.topic || '');
    if (m.author || m.channel) return card(m.channel === 'pony-express' || m.channel === 'pony' ? 'pony' : 'inbox', m.author || '?', m.body || m.msg || '', m.ts || m.channel || '');
    return card('note', m.author || 'gaia', m.body || JSON.stringify(m).slice(0, 400), m.ts || '');
  }

  function mount(el) {
    if (!el) return;
    if (timer) clearInterval(timer);
    el.innerHTML = `
      <div class="sn-box" style="border-color:#5eead455;margin-bottom:10px">
        <h3><span>WATERING HOLE · ALL GATES' WORK</span>
          <span style="display:flex;gap:6px;flex-wrap:wrap">
            <a class="grx-vbtn active" href="/senses#watering">poll</a>
            <a class="grx-vbtn" href="/wateringhole">hugo hole ↗</a>
            <a class="grx-vbtn" href="/senses#mesh">mesh</a>
            <button class="grx-vbtn" id="wh-refresh">refresh</button>
          </span>
        </h3>
        <div class="sn-kv" style="color:#e0b45a">Alone is always harder than learning from others · overlapping work drinks here</div>
        <div id="wh-counts" class="sn-kv" style="margin-top:6px">polling…</div>
      </div>
      <div id="wh-feed"></div>`;

    async function load() {
      if (!document.body.contains(el)) { clearInterval(timer); return; }
      try {
        const d = await fetch('/api/wateringhole', { cache: 'no-store' }).then(r => r.json());
        const c = d.counts || {};
        document.getElementById('wh-counts').textContent =
          `pony ${c.pony || 0} · inbox ${c.inbox || 0} · mesh ${c.mesh || 0} · gut ${c.gut || 0} · handoffs ${c.handoffs || 0} · total ${c.total || 0}`;
        const stream = []
          .concat((d.inbox || []).map(x => typeof x === 'string' ? (() => { try { return JSON.parse(x); } catch (_) { return x; } })() : x))
          .concat((d.pony || []).map(x => typeof x === 'string' ? (() => { try { return JSON.parse(x); } catch (_) { return x; } })() : x))
          .concat((d.mesh || []).map(x => typeof x === 'string' ? (() => { try { return JSON.parse(x); } catch (_) { return x; } })() : x))
          .concat(d.gut || [])
          .concat(d.handoffs || []);
        document.getElementById('wh-feed').innerHTML = stream.slice(0, 40).map(row).join('') || '<div class="sn-kv">hole is dry — pour work</div>';
      } catch (e) {
        document.getElementById('wh-counts').textContent = 'hole unreachable · retry';
      }
    }
    document.getElementById('wh-refresh').onclick = load;
    load();
    timer = setInterval(load, 20000);
  }

  window.GaiaWateringHole = { mount };
})();
