// redox/senses-boot.js — senses pulse + tabs + Dual IDE · Earth via GaiaAmalgam.loadEarth (<100L)
(function () {
  if (window.hudOne) return;
  const st = { tab: 'desks', senses: null };

  function syncVisibility() {
    const ouro = document.getElementById('hud-ouroboros'), stage = document.getElementById('hud-stage');
    if (ouro) ouro.style.display = st.tab === 'ouroboros' ? 'block' : 'none';
    if (stage) stage.style.display = st.tab === 'ouroboros' ? 'none' : 'block';
    document.querySelectorAll('#hud-tabs [data-tab]').forEach(function (b) { b.classList.toggle('active', b.dataset.tab === st.tab); });
    if (st.tab !== 'ouroboros' && window.GaiaSensesViews) window.GaiaSensesViews.renderPane(st.tab, st.senses, stage);
  }

  async function refresh(isPulse) {
    try {
      const Bus = window.GaiaRedoxBus, v = (Bus && Bus.state && Bus.state.vantage) || 'local';
      const url = isPulse ? '/api/skunky/ingest?vantage=' + v : '/api/senses?vantage=' + v;
      const r = await fetch(url, { method: isPulse ? 'POST' : 'GET', cache: 'no-store' });
      st.senses = await r.json();
      const clk = document.getElementById('sn-utc'), hrt = document.getElementById('sn-heart'), prm = document.getElementById('sn-primals');
      if (clk && st.senses.utc) clk.textContent = st.senses.utc;
      if (hrt && st.senses.heart) {
        const bpm = st.senses.heart.bpm || st.senses.heart.rate, beats = st.senses.heart.beats || st.senses.heart.total_beats || 0;
        hrt.textContent = bpm ? ('♥ ' + Math.round(bpm) + ' BPM · ' + beats + ' beats') : ('♥ ' + beats + ' beats');
      }
      if (prm) prm.textContent = '🦀 ' + (st.senses.primals_alive || 15) + '/15 Primals · ' + ((st.senses.tower_atomic && st.senses.tower_atomic.quorum) || '3/3') + ' Tower';
      if (st.tab === 'skunky' || st.tab === 'membrane' || st.tab === 'atlas' || st.tab === 'layers') syncVisibility();
    } catch (_) {}
  }

  function show(tab) { st.tab = tab || 'desks'; syncVisibility(); }

  function pickTab() {
    const q = new URLSearchParams(location.search || ''), atHome = /^(home|1|true|yes)$/i.test(q.get('at') || '');
    const h = (location.hash || '').replace('#', '').toLowerCase(), path = location.pathname;
    if (['dual', 'dualide', 'dual-ide'].includes(h) || /\/dual(-ide)?\/?$/.test(path)) { location.replace('/static/dual-ide.htm'); return null; }
    if (atHome || ['athome', 'home', 'gaiaathome'].includes(h)) return 'membrane';
    if (['ouroboros', 'mercator', 'matrix'].includes(h)) return 'ouroboros';
    if (['ectoderm', 'paintings', 'art', 'ygg', 'yggdrasil', 'tree', 'ignition'].includes(h)) return 'ectoderm';
    if (['layers', 'tube', 'atlas', 'globe', 'sphere', 'gis', 'pi', 'earth', 'null', 'soft', 'hard', 'perm', 'windows'].includes(h) || /\/(globe|sphere|earth|outer-face)/.test(path)) return 'layers';
    if (['desks', 'desk', 'pixel', 'eyes', 'litho', 'lithodesk'].includes(h)) return 'desks';
    if (['mesh', 'crosstalk', 'spore'].includes(h)) return 'mesh';
    if (['rain', 'thymus', 'water', 'drops'].includes(h)) return 'rain';
    if (['anderson', 'sporeprint', 'rebalance'].includes(h) || /\/(gonzales|ltee|anderson-lab)/.test(path)) return 'anderson';
    if (['membrane', 'vps', 'periplasm', 'pocketbook', 'diderm'].includes(h) || /\/(neural|neural-api)/.test(path)) return 'membrane';
    if (['research', 'gonzales', 'ltee'].includes(h)) return 'research';
    if (['resume', 'cv'].includes(h) || /\/resume/.test(path)) return 'resume';
    if (['chipmunk', 'bigband'].includes(h) || /\/chipmunk/.test(path)) return 'chipmunk';
    return 'desks';
  }

  function ensure(src) {
    const tip = src.split('/').pop().split('?')[0];
    if (document.querySelector('script[src*="' + tip + '"]')) return;
    const s = document.createElement('script'); s.src = src; s.async = false; document.head.appendChild(s);
  }

  function boot() {
    ['amalgam-bus.js?v=10', 'chiasm-core.js?v=3', 'rr-cube.js?v=2', 'biomegate-heart.js?v=1', 'outer-heart.js?v=1', 'neutrino-mesh-pass.js?v=1', 'globe-live-feeds.js?v=2']
      .forEach(function (n) { ensure('/static/js/redox/' + n); });
    if (window.GaiaAmalgam) {
      if (window.GaiaAmalgam.loadEarth) window.GaiaAmalgam.loadEarth();
      if (window.GaiaAmalgam.loadDesk) window.GaiaAmalgam.loadDesk();
      if (window.GaiaAmalgam.loadGut) window.GaiaAmalgam.loadGut();
      if (window.GaiaAmalgam.loadBody) window.GaiaAmalgam.loadBody();
      if (window.GaiaAmalgam.loadWood) window.GaiaAmalgam.loadWood();
      if (window.GaiaAmalgam.absorb) window.GaiaAmalgam.absorb();
      // Prefer emitted RNA protein (upgrades hand petals via api.rna), then hard cutover.
      if (window.GaiaAmalgam.loadEmitted) window.GaiaAmalgam.loadEmitted();
      if (window.GaiaAmalgam.cutover) window.GaiaAmalgam.cutover('hard');
    }
    const tab = pickTab(); if (tab == null) return; st.tab = tab;
    document.addEventListener('click', function (ev) {
      const tb = ev.target.closest('#hud-tabs [data-tab]');
      if (tb) {
        const to = tb.dataset.tab;
        if (to === 'skunky' && st.tab !== 'skunky' && window.GaiaNest) window.GaiaNest.collapse();
        else { if (window.GaiaNest) window.GaiaNest.enter(st.tab, to); show(to); }
      }
      if (ev.target.closest('[data-skunky-pulse]')) refresh(true);
    });
    setTimeout(syncVisibility, 60); refresh(false); setInterval(function () { refresh(false); }, 5000);
  }

  window.hudOne = { show: show, refresh: refresh, state: st };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();
