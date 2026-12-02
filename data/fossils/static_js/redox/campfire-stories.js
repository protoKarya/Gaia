// redox/campfire-stories.js — WIDE BARS · ternary 1>.000<0 · never IPs (<100L)
(function () {
  if (window.GaiaCampfire && window.GaiaCampfire.v >= 4) return;
  let st = { sort: '1st', data: null };
  const TERN = '1 > .000 < 0';

  function veilShort(v) {
    const s = String(v || 'π');
    return s.length > 18 ? (s.slice(0, 4) + '…' + s.slice(-8)) : s;
  }
  function returnTri(n) {
    return (Number(n) || 0) >= 1
      ? '<span class="tri tri-true" title="TRUE return">↺1</span>'
      : '<span class="tri tri-pi" title="π-range · not false">.000</span>';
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
      const hits = Math.max(1, Number(t.hits) || 1);
      return '<div class="cf-bar" role="listitem"><span class="arch">' + arch + '</span><span class="veil" title="' + (t.veil || '') + '">' + veilShort(t.veil) + '</span><span class="where">' + (t.where || 'WAN') + '</span><span class="path" title="' + trail + '">' + trail + '</span><span class="meta">×' + hits + ' · ' + returnTri(t.returns) + '</span></div>';
    }).join('');
  }
  function pathBars(paths) {
    return (paths || []).slice(0, 10).map(function (p) {
      return '<div class="cf-bar path-bar"><span class="path">' + (p.why || '/') + '</span><span class="meta">' + (p.humans || 0) + ' humans</span></div>';
    }).join('');
  }
  function paint(el) {
    if (!el || !st.data) return;
    const c = st.data, now = (c.now && c.now.humans) || 0, then = (c.then && c.then.humans) || 0;
    const story = ((c.stories || [])[0] || {}).story || (now + ' sit around this fire · path not name');
    const tools = ['prev', '1st', 'LAST', 'A-Z', 'M-W', 'S-T'].map(function (k) {
      return '<button type="button" data-cf-sort="' + k + '"' + (st.sort === k ? ' class="on"' : '') + '>' + k + '</button>';
    }).join('');
    el.innerHTML = '<div class="cf-head"><b>CAMPFIRE · HUD AUTO transfer</b><span class="sn-pill">' + now + ' now</span><span class="sn-pill">then ' + then + '</span></div><div class="cf-tern"><b>' + TERN + '</b> · 1=true · .000=π-range · 0=false</div><div class="cf-tools">' + tools + '</div><p class="cf-law">' + story + '</p><div class="cf-bars" role="list">' + rows(c.travelers) + pathBars(c.paths) + '</div><p class="cf-law">WIDE · ternary · never IPs · <a class="grx-vbtn" href="/senses#rain">rain</a> <a class="grx-vbtn" href="/senses#skunky">skunky</a></p>';
    el.querySelectorAll('[data-cf-sort]').forEach(function (b) { b.onclick = function () { st.sort = b.getAttribute('data-cf-sort'); paint(el); }; });
  }
  function mount(el) {
    if (!el) return;
    if (window.GaiaCampfireSkin) window.GaiaCampfireSkin.ensure();
    el.innerHTML = '<b>CAMPFIRE</b><p>loading wide bars…</p>';
    fetch('/api/campfire', { cache: 'no-store' }).then(function (r) { return r.json(); }).then(function (c) {
      st.data = c; paint(el);
    }).catch(function () { el.innerHTML = '<b>CAMPFIRE</b><p>fire waiting WAN</p>'; });
  }
  function boot() {
    let el = document.getElementById('sn-campfire');
    if (!el) {
      const host = document.getElementById('sn-clutch-pane') || document.getElementById('hud-stage') || document.querySelector('main.sn-wrap');
      if (host) { el = document.createElement('div'); el.id = 'sn-campfire'; host.insertBefore(el, host.firstChild); }
    }
    if (el) mount(el);
  }

  const api = { mount: mount, boot: boot, paint: paint, tern: TERN, legacyGlobal: 'GaiaCampfire', v: 4 };
  window.GaiaCampfire = api;
  if (window.GaiaAmalgam && window.GaiaAmalgam.register) window.GaiaAmalgam.register('campfire', api);
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
