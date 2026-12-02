// redox/globe-live-feeds.js — classic senses live membrane + geo petal (<100L)
(function () {
  if (window.GaiaGlobeLiveFeeds) return;

  function set(id, v) {
    var el = document.getElementById(id);
    if (el) el.textContent = v == null || v === '' ? '—' : v;
  }

  function fmt(n) {
    try { return Number(n).toLocaleString(); } catch (e) { return n; }
  }

  function paint(host) {
    if (!host) return;
    host.innerHTML =
      '<div class="sn-grid2">' +
      '<div class="sn-box" style="border-color:#5ab87a66"><h3><span>MEMBRANE · live</span></h3>' +
      '<div class="sn-kv" id="glf-membrane">' +
      '<div>humans: <b id="lm-humans">—</b> · sessions: <b id="lm-sessions">—</b></div>' +
      '<div>fleet: <b id="lm-fleet">—</b> · ghosts: <b id="lm-ghosts">—</b></div>' +
      '<div>S/N: <b id="lm-sn">—</b> · selectivity: <b id="lm-sel">—</b></div>' +
      '<div>braids: <b id="lm-braids">—</b> · shifters: <b id="lm-shift">—</b> · passages: <b id="lm-pass">—</b></div>' +
      '<div>wake: <b id="lm-wake">—</b> · perturb: <b id="lm-perturb">—</b></div>' +
      '</div></div>' +
      '<div class="sn-box" style="border-color:#58a6ff66"><h3><span>GEOGRAPHY · who\'s where</span>' +
      '<span style="display:flex;gap:6px;flex-wrap:wrap">' +
      '<a class="grx-vbtn" href="/atlas">atlas ↗</a><a class="grx-vbtn" href="/senses#membrane">membrane</a>' +
      '</span></h3>' +
      '<div class="sn-kv" id="glf-geo">' +
      '<div><b style="color:#3fb950">Michigan</b> — sovereign home</div>' +
      '<div id="glf-geo-dyn" style="color:#8b949e">polling faces…</div>' +
      '</div></div></div>';
  }

  function tick() {
    Promise.all([
      fetch('/chipmunk', { cache: 'no-store' }).then(function (r) { return r.json(); }).catch(function () { return {}; }),
      fetch('/human', { cache: 'no-store' }).then(function (r) { return r.json(); }).catch(function () { return {}; }),
      fetch('/api/senses', { cache: 'no-store' }).then(function (r) { return r.json(); }).catch(function () {
        return fetch('/senses', { cache: 'no-store' }).then(function (r) { return r.json(); }).catch(function () { return {}; });
      })
    ]).then(function (d) {
      var c = d[0] || {}, h = d[1] || {}, b = d[2] || {};
      var e = h.energy || {}, g = b.graph || {}, m = h.membrane || {};
      set('lm-humans', fmt(h.unique_ips || h.humans_genuine || '—'));
      set('lm-sessions', e.total_sessions || '—');
      set('lm-fleet', fmt((h.fleet && h.fleet.total_requests) || window._liveFleetCount || '—'));
      set('lm-ghosts', window._liveBannedNow != null ? window._liveBannedNow + ' banned' : ((h.fleet && h.fleet.deep_classified) || '—'));
      set('lm-sn', Math.round(e.signal_to_noise || 0) || '—');
      set('lm-sel', m.selectivity != null ? m.selectivity : '—');
      set('lm-braids', g.active_routes || '—');
      set('lm-shift', fmt(g.shifters || 0));
      set('lm-pass', g.total_passages || '—');
      set('lm-wake', c.wake_level != null ? Number(c.wake_level).toFixed(3) : '—');
      set('lm-perturb', m.perturbation != null ? Number(m.perturbation).toFixed(3) : '—');
      var geo = document.getElementById('glf-geo-dyn');
      if (geo) {
        var faces = (b.faces || b.towers || b.primals_alive || '');
        geo.textContent = faces
          ? ('faces/primals · ' + (typeof faces === 'object' ? JSON.stringify(faces).slice(0, 80) : faces))
          : ('heart ' + ((b.heart && (b.heart.bpm || b.heart.rate)) || '—') + ' · tower ' + ((b.tower_atomic && b.tower_atomic.quorum) || '—'));
      }
    });
  }

  function mount(host) {
    paint(host);
    tick();
    if (!window._glfTimer) window._glfTimer = setInterval(tick, 30000);
  }

  var api = { mount: mount, tick: tick, legacyGlobal: 'GaiaGlobeLiveFeeds' };
  window.GaiaGlobeLiveFeeds = api;
  if (window.GaiaAmalgam && window.GaiaAmalgam.register) window.GaiaAmalgam.register('globe-live-feeds', api);
})();

