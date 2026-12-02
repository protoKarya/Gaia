// redox/outer-heart.js — Willis OUTER heart · ask/ack DOWN render+mercy (<100L)
(function () {
  if (window.GaiaOuterHeart && window.GaiaOuterHeart.v >= 1) return;
  const CSS = `#outer-heart{margin:8px 0;padding:10px;border:1px solid #58a6ff66;border-radius:12px;background:#0a0c10;color:#e0dcd6;font:11px/1.35 ui-monospace,monospace}
#outer-heart b{color:#58a6ff}#outer-heart .law{color:#5aad72;margin:0 0 6px}
#outer-heart .row{display:flex;flex-wrap:wrap;gap:6px;margin:6px 0}
#outer-heart .pill{padding:3px 8px;border-radius:999px;border:1px solid #58a6ff55;background:#071018;color:#99f6e4;text-decoration:none}
#outer-heart .pill.on{border-color:#4ade80;color:#86efac}
#outer-heart .pill.off{opacity:.5;border-style:dashed}
#outer-heart .flow{color:#8a857e;margin-top:6px;line-height:1.5}`;
  const st = { heart: null, ack: null };

  function paint(host) {
    if (!host) return;
    const h = st.heart || {};
    const a = (st.ack && st.ack.ack) || {};
    const ready = !!h.ready;
    host.innerHTML =
      '<div class="law"><b>Willis · OUTER HEART</b> · enmeshed · ask/ack DOWN</div>' +
      '<div class="row">' +
      '<span class="pill ' + (ready ? 'on' : 'off') + '">' + (ready ? 'READY' : 'probing') + '</span>' +
      '<span class="pill">render ' + (a.render ? '1' : '.000') + '</span>' +
      '<span class="pill">mercy ' + (a.mercy ? '1' : '.000') + '</span>' +
      '<span class="pill">1 &gt; .000 &lt; 0</span>' +
      '<a class="pill" href="/static/cf-outer-heart.json" target="_blank" rel="noopener">pulse ↗</a>' +
      '</div>' +
      '<div class="flow">INNER biomeGate → UP GitHub → OUTER Willis → DOWN ask/ack → HUD render+mercy · becomes data backend</div>';
  }

  async function refresh() {
    try {
      // Prefer same-origin HUD static + try outer via relative if proxied; else WAN-safe static only
      const pulse = await fetch('/static/cf-outer-heart.json', { cache: 'no-store' }).then(function (r) { return r.json(); }).catch(function () { return null; });
      // ask through gaia-hud path if stamped helper exists; else synthesize from senses
      let ack = null;
      try {
        const r = await fetch('/api/outer/ask', { cache: 'no-store' });
        if (r.ok) ack = await r.json();
      } catch (_) {}
      if (!ack) {
        ack = await fetch('/static/cf-outer-ack.json', { cache: 'no-store' }).then(function (r) { return r.json(); }).catch(function () { return null; });
      }
      if (!ack) {
        const s = await fetch('/api/senses', { cache: 'no-store' }).then(function (r) { return r.json(); }).catch(function () { return {}; });
        const ok = !!(s && s.ok);
        ack = { ack: { render: ok, mercy: ok, ternary: ok ? '1' : '0', from: 'hud-echo' } };
      }
      let heart = null;
      try {
        const r = await fetch('/api/outer/heart', { cache: 'no-store' });
        if (r.ok) heart = await r.json();
      } catch (_) {}
      if (!heart) {
        heart = await fetch('/static/cf-outer-heart-live.json', { cache: 'no-store' }).then(function (r) { return r.json(); }).catch(function () { return null; });
      }
      if (!heart) heart = { ready: !!(ack.ack && ack.ack.render), role: 'OUTER HEART (echo)' };
      st.heart = heart; st.ack = ack;
      if (pulse) st.pulse = pulse;
    } catch (_) {}
  }

  async function mount(el) {
    let host = el || document.getElementById('outer-heart');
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
    paint(host);
    await refresh();
    paint(host);
  }

  window.GaiaOuterHeart = { mount: mount, refresh: refresh, state: st, v: 1 };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { mount(null); });
  else mount(null);
})();
