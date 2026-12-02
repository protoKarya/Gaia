// redox/campfire-stories.js — WIDE BARS · ternary 1>.000<0 · never IPs (<100L)
(function () {
  if (window.GaiaCampfire && window.GaiaCampfire.v >= 3) return;
  const CSS = `#sn-campfire{width:100%;max-width:none;margin:8px 0 12px;padding:10px;border:1px solid #5aad7266;border-radius:12px;background:#071018;color:#e0dcd6;font:12px/1.35 ui-monospace,monospace}
#sn-campfire .cf-head{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin:0 0 8px}
#sn-campfire .cf-head b{color:#d4a574;font-size:13px}
#sn-campfire .cf-tools{display:flex;flex-wrap:wrap;gap:5px;margin:0 0 8px}
#sn-campfire .cf-tools button{padding:4px 8px;border:1px solid #2dd4bf66;border-radius:999px;background:#0a0c10;color:#99f6e4;font:700 10px ui-monospace,monospace;cursor:pointer}
#sn-campfire .cf-tools button.on{border-color:#4ade80;color:#86efac;background:#052e1a}
#sn-campfire .cf-law{color:#8a857e;font-size:11px;margin:0 0 10px}
#sn-campfire .cf-bars{display:flex;flex-direction:column;gap:6px;width:100%}
#sn-campfire .cf-bar{display:grid;grid-template-columns:minmax(7rem,12%) minmax(9rem,22%) minmax(3rem,8%) minmax(0,1fr) auto;gap:8px;align-items:center;width:100%;padding:8px 10px;border:1px solid #5aad72;border-radius:8px;background:linear-gradient(90deg,#0a1410 0%,#071018 55%,#05080e 100%);box-sizing:border-box}
#sn-campfire .cf-bar .arch{color:#4ade80;font-weight:700;text-transform:uppercase;letter-spacing:.04em}
#sn-campfire .cf-bar .veil{color:#58a6ff;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
#sn-campfire .cf-bar .where{color:#fde047}
#sn-campfire .cf-bar .path{color:#e0dcd6;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
#sn-campfire .cf-bar .meta{color:#8a857e;font-size:10px;justify-self:end}
#sn-campfire .cf-bar .tri{font-weight:700;letter-spacing:.06em}
#sn-campfire .cf-bar .tri-true{color:#4ade80}#sn-campfire .cf-bar .tri-pi{color:#58a6ff}#sn-campfire .cf-bar .tri-false{color:#64748b;opacity:.45}
#sn-campfire .cf-bar.path-bar{grid-template-columns:minmax(0,1fr) auto}
#sn-campfire .cf-tern{border:1px solid #58a6ff55;border-radius:8px;padding:6px 8px;margin:0 0 8px;color:#99f6e4;font-size:11px}
#sn-campfire .cf-tern b{color:#fde047}
@media(max-width:720px){#sn-campfire .cf-bar{grid-template-columns:1fr 1fr;grid-auto-rows:auto}#sn-campfire .cf-bar .path,#sn-campfire .cf-bar .meta{grid-column:1/-1}}`;

  let st = { sort: '1st', data: null };
  // LAW: 1 = true · 0 = false · .000 = π-range null · never paint "returns 0" (that is FALSE, not a count)
  const TERN = '1 > .000 < 0';

  function veilShort(v) {
    const s = String(v || 'π');
    return s.length > 18 ? (s.slice(0, 4) + '…' + s.slice(-8)) : s;
  }

  function returnTri(n) {
    const r = Number(n) || 0;
    if (r >= 1) return '<span class="tri tri-true" title="TRUE return">↺1</span>';
    // first-seat / no return yet = π-range, NOT false-zero
    return '<span class="tri tri-pi" title="π-range · not false">.000</span>';
  }

  function rows(travelers) {
    let list = (travelers || []).slice();
    if (st.sort === 'A-Z') list.sort(function (a, b) { return String(a.archetype || '').localeCompare(String(b.archetype || '')); });
    else if (st.sort === 'LAST') list.sort(function (a, b) { return (b.hits || 0) - (a.hits || 0); });
    else if (st.sort === 'M-W') list = list.filter(function (t) { return /watcher|witness|teacher/i.test(t.archetype || ''); });
    else if (st.sort === 'S-T') list = list.filter(function (t) { return /scout|probe|visitor|explorer/i.test(t.archetype || ''); });
    else if (st.sort === 'prev') list = list.slice().reverse();
    return list.slice(0, 28).map(function (t) {
      const trail = (t.paths || []).slice(0, 3).join(' → ') || '—';
      const arch = String(t.archetype || 'traveler').replace(/probe/i, 'pr0be');
      const hits = Math.max(1, Number(t.hits) || 1); // presence ≥1 = true seat
      return '<div class="cf-bar" role="listitem" data-tern="' + TERN + '">' +
        '<span class="arch">' + arch + '</span>' +
        '<span class="veil" title="' + (t.veil || '') + '">' + veilShort(t.veil) + '</span>' +
        '<span class="where">' + (t.where || 'WAN') + '</span>' +
        '<span class="path" title="' + trail + '">' + trail + '</span>' +
        '<span class="meta">×' + hits + ' · ' + returnTri(t.returns) + '</span></div>';
    }).join('');
  }

  function pathBars(paths) {
    return (paths || []).slice(0, 10).map(function (p) {
      return '<div class="cf-bar path-bar"><span class="path">' + (p.why || '/') + '</span><span class="meta">' + (p.humans || 0) + ' humans</span></div>';
    }).join('');
  }

  function paint(el) {
    if (!el || !st.data) return;
    const c = st.data;
    const now = (c.now && c.now.humans) || 0;
    const then = (c.then && c.then.humans) || 0;
    const story = ((c.stories || [])[0] || {}).story || (now + ' sit around this fire · path not name');
    const tools = ['prev', '1st', 'LAST', 'A-Z', 'M-W', 'S-T'].map(function (k) {
      return '<button type="button" data-cf-sort="' + k + '"' + (st.sort === k ? ' class="on"' : '') + '>' + k + '</button>';
    }).join('');
    el.innerHTML =
      '<div class="cf-head"><b>CAMPFIRE · HUD AUTO transfer</b><span class="sn-pill">' + now + ' now</span><span class="sn-pill">then ' + then + '</span></div>' +
      '<div class="cf-tern"><b>' + TERN + '</b> · 1=true · .000=π-range · 0=false · never print returns&nbsp;0</div>' +
      '<div class="cf-tools">' + tools + '</div>' +
      '<p class="cf-law">' + story + '</p>' +
      '<div class="cf-bars" role="list">' + rows(c.travelers) + pathBars(c.paths) + '</div>' +
      '<p class="cf-law">WIDE bars · ternary seat · WRIN / polydusty · never IPs · <a class="grx-vbtn" href="/senses#rain">rain</a> <a class="grx-vbtn" href="/senses#skunky">skunky</a> · <a class="grx-vbtn" href="/static/cf-ternary.json" target="_blank" rel="noopener">1&gt;.000&lt;0</a></p>';
    el.querySelectorAll('[data-cf-sort]').forEach(function (b) {
      b.onclick = function () { st.sort = b.getAttribute('data-cf-sort'); paint(el); };
    });
  }

  function mount(el) {
    if (!el) return;
    if (!document.getElementById('cf-wide-css')) {
      const s = document.createElement('style'); s.id = 'cf-wide-css'; s.textContent = CSS; document.head.appendChild(s);
    }
    el.innerHTML = '<b>CAMPFIRE</b><p>loading wide bars…</p>';
    fetch('/api/campfire', { cache: 'no-store' }).then(function (r) { return r.json(); }).then(function (c) {
      st.data = c; paint(el);
    }).catch(function () { el.innerHTML = '<b>CAMPFIRE</b><p>fire waiting WAN</p>'; });
  }

  function boot() {
    const hash = (location.hash || '').replace('#', '');
    let el = document.getElementById('sn-campfire');
    if (!el) {
      const host = document.getElementById('sn-clutch-pane') || document.getElementById('hud-stage') || document.querySelector('main.sn-wrap');
      if (host) { el = document.createElement('div'); el.id = 'sn-campfire'; host.insertBefore(el, host.firstChild); }
    }
    if (!el && (hash === 'skunky' || hash === 'rain' || hash === 'thymus' || hash === 'desks')) {
      const stage = document.getElementById('hud-stage') || document.querySelector('main.sn-wrap') || document.body;
      el = document.createElement('div'); el.id = 'sn-campfire'; stage.insertBefore(el, stage.firstChild);
    }
    if (el) mount(el);
  }

  window.GaiaCampfire = { mount: mount, boot: boot, paint: paint, tern: TERN, v: 3 };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
