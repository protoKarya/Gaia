// redox/senses-boot.js — <100-line Controller Orchestrating Rust Senses + Ouroboros + 4-Seat Prism.
(function () {
  if (window.hudOne) return;
  const st = { tab: 'skunky', senses: null };

  function syncVisibility() {
    const ouro = document.getElementById('hud-ouroboros');
    const stage = document.getElementById('hud-stage');
    if (ouro) ouro.style.display = st.tab === 'ouroboros' ? 'block' : 'none';
    if (stage) stage.style.display = st.tab === 'ouroboros' ? 'none' : 'block';
    document.querySelectorAll('#hud-tabs [data-tab]').forEach(b => {
      b.classList.toggle('active', b.dataset.tab === st.tab);
    });
    if (st.tab !== 'ouroboros' && window.GaiaSensesViews) {
      window.GaiaSensesViews.renderPane(st.tab, st.senses, stage);
    }
  }

  async function refresh(isPulse) {
    try {
      const Bus = window.GaiaRedoxBus;
      const v = (Bus && Bus.state && Bus.state.vantage) || 'local';
      const url = isPulse ? `/api/skunky/ingest?vantage=${v}` : `/api/senses?vantage=${v}`;
      const r = await fetch(url, { method: isPulse ? 'POST' : 'GET', cache: 'no-store' });
      st.senses = await r.json();
      const clk = document.getElementById('sn-utc');
      const hrt = document.getElementById('sn-heart');
      const prm = document.getElementById('sn-primals');
      if (clk && st.senses.utc) clk.textContent = st.senses.utc;
      if (hrt && st.senses.heart) hrt.textContent = `♥ 72 BPM · ${st.senses.heart.beats} beats`;
      if (prm) prm.textContent = `🦀 ${st.senses.primals_alive || 15}/15 Primals · ${(st.senses.tower_atomic && st.senses.tower_atomic.quorum) || '3/3'} Tower`;
      if (st.tab === 'skunky' || st.tab === 'membrane' || st.tab === 'atlas') syncVisibility();
    } catch (_) {}
  }

  function show(tab) {
    st.tab = tab || 'skunky';
    syncVisibility();
  }

  function boot() {
    const h = (location.hash || '').replace('#', '').toLowerCase();
    if (['ouroboros', 'mercator', 'matrix'].includes(h)) st.tab = 'ouroboros';
    else if (['ectoderm', 'paintings', 'art', 'ygg', 'yggdrasil', 'tree', 'ignition'].includes(h)) st.tab = 'ectoderm';
    else if (['layers', 'tube', 'atlas', 'globe', 'sphere', 'gis', 'pi'].includes(h) || /\/(globe|sphere|earth)/.test(location.pathname)) st.tab = 'layers';
    else if (['desks', 'desk', 'ide', 'pixel', 'nestgate', 'eyes'].includes(h) || /\/desk/.test(location.pathname)) st.tab = 'desks';
    else if (['mesh', 'crosstalk', 'spore', 'ide', 'code'].includes(h) || /\/(ide|code|gaia-ide)/.test(location.pathname)) st.tab = 'mesh';
    else if (['rain', 'thymus', 'water', 'drops'].includes(h)) st.tab = 'rain';
    else if (['anderson', 'sporeprint', 'rebalance'].includes(h)) st.tab = 'anderson';
    else if (['membrane', 'research', 'resume', 'chipmunk'].includes(h)) st.tab = h;

    document.addEventListener('click', (ev) => {
      const tb = ev.target.closest('#hud-tabs [data-tab]');
      if (tb) {
        const to = tb.dataset.tab;
        if (to === 'skunky' && st.tab !== 'skunky' && window.GaiaNest) window.GaiaNest.collapse();
        else { if (window.GaiaNest) window.GaiaNest.enter(st.tab, to); show(to); }
      }
      if (ev.target.closest('[data-skunky-pulse]')) refresh(true);
    });
    setTimeout(syncVisibility, 60);
    refresh(false);
    setInterval(() => refresh(false), 5000);
  }

  window.hudOne = { show, refresh, state: st };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
