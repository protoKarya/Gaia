// redox/senses-boot.js — GIS + SENSES forefront. Entire HUD inverted into Klein. (<100L)
(function () {
  if (window.hudOne) return;
  const st = { tab: 'ouroboros', senses: null };
  const GATE = ['layers','tube','atlas','globe','sphere','pi','body','gate','desks','desk','mesh','crosstalk','ide','rain','thymus','anderson','ectoderm','skunky','senses','chipmunk','research','paintings','art','windows','perm','null','soft','hard','earth','pixel','eyes'];
  const WATER = ['watering','water','pool','neutrino','neutron','pony'];
  const MAZE = ['maze','talos','minotaur','labyrinth','bingo','chase','tracer'];
  const CLUTCH = ['clutch','investigate','investigation','detroit','banks'];
  const GIS = ['ouroboros','mercator','matrix','hubble','nadir','map','sky','yellowstone','ynp','mammoth','bison','gis','plates','continents','countries','kenshi'];
  const CV = ['resume','cv','hire','me'];

  function syncVisibility() {
    const ouro = document.getElementById('hud-ouroboros');
    const stage = document.getElementById('hud-stage');
    const human = st.tab === 'resume';
    document.documentElement.dataset.face = human ? 'human' : 'gis';
    const trans = document.getElementById('hud-trans');
    const fold = document.getElementById('hud-klein-fold');
    if (ouro) ouro.style.display = human ? 'none' : 'block';
    if (trans) trans.style.display = human ? 'none' : 'block';
    if (fold) fold.style.display = human ? 'none' : 'block';
    if (stage) {
      stage.style.display = 'block';
      const pane = st.tab === 'ouroboros' ? 'layers' : st.tab;
      if (window.GaiaSensesViews) window.GaiaSensesViews.renderPane(pane, st.senses, stage);
    }
    document.querySelectorAll('#hud-tabs [data-tab]').forEach(b => b.classList.toggle('active', b.dataset.tab === st.tab));
  }

  async function refresh(isPulse) {
    try {
      const Bus = window.GaiaRedoxBus;
      const v = (Bus && Bus.state && Bus.state.vantage) || 'local';
      const r = await fetch(isPulse ? `/api/skunky/ingest?vantage=${v}` : `/api/senses?vantage=${v}`, { method: isPulse ? 'POST' : 'GET', cache: 'no-store' });
      st.senses = await r.json();
      const clk = document.getElementById('sn-utc'), hrt = document.getElementById('sn-heart'), prm = document.getElementById('sn-primals');
      if (clk && st.senses.utc) clk.textContent = st.senses.utc;
      if (hrt && st.senses.heart) hrt.textContent = `♥ 72 BPM · ${st.senses.heart.beats} beats`;
      if (prm) prm.textContent = `🦀 ${st.senses.primals_alive || 15}/15 Primals · ${(st.senses.tower_atomic && st.senses.tower_atomic.quorum) || '3/3'} Tower`;
      if (st.tab !== 'resume') syncVisibility();
    } catch (_) {}
  }

  function show(tab) { st.tab = tab || 'ouroboros'; syncVisibility(); }

  function pick() {
    const h = (location.hash || '').replace('#', '').toLowerCase();
    const p = location.pathname || '';
    if (WATER.includes(h)) return 'watering';
    if (MAZE.includes(h)) return 'maze';
    if (CLUTCH.includes(h) || /\/clutch|\/detroit/.test(p)) return 'clutch';
    if (/^(mesh|footprint|tideglass|sign|wlan|gps)$/.test(h) || /\/(footprint|tideglass)/.test(p)) return 'mesh';
    if (/^(hypothesis|h1|h0|validate|lab)$/.test(h)) return 'hypothesis';
    if (CV.includes(h) || /\/(resume|cv|hire)/.test(p)) return 'resume';
    if (h === 'membrane' || /\/(neural|neural-api)/.test(p)) return 'membrane';
    if (GATE.includes(h) || /\/(globe|sphere|earth|outer-face|desk|ide|pi|body|gate|tube)/.test(p)) return 'layers';
    if (GIS.includes(h)) return 'ouroboros';
    return st.tab;
  }

  function boot() {
    const Bus = window.GaiaRedoxBus;
    if (Bus) Bus.setKlein(true);
    document.documentElement.classList.add('gaia-klein-inverted');
    document.documentElement.dataset.klein = '1';
    document.documentElement.dataset.fold = 'open';
    ['watering-hole.js', 'talos-maze.js'].forEach((src) => {
      if (!document.querySelector('script[src*="' + src + '"]')) {
        const s = document.createElement('script'); s.src = '/static/js/redox/' + src + '?v=' + (window.GAIA_MESH_V || Date.now()); document.head.appendChild(s);
      }
    });
    st.tab = pick();
    document.addEventListener('click', (ev) => {
      const tb = ev.target.closest('#hud-tabs [data-tab]');
      if (tb) {
        const to = tb.dataset.tab;
        if (to === 'ouroboros' && window.GaiaNest) window.GaiaNest.collapse();
        else { if (window.GaiaNest) window.GaiaNest.enter(st.tab, to); show(to); }
      }
      if (ev.target.closest('[data-skunky-pulse]')) refresh(true);
    });
    window.addEventListener('hashchange', () => show(pick()));
    setTimeout(syncVisibility, 60);
    setTimeout(() => {
      const hh = (location.hash || '').replace('#', '').toLowerCase();
      if (st.tab === 'resume' || CV.includes(hh)) { st.tab = 'resume'; document.documentElement.dataset.face = 'human'; if (window.hudOne) window.hudOne.show('resume'); return; }
      document.documentElement.dataset.face = 'gis';
      if (window.hudOne) window.hudOne.show(st.tab);
      if (window.GaiaOuroborosHUD) window.GaiaOuroborosHUD.setMode('dual');
      if (window.GaiaGisHud) window.GaiaGisHud.zoomGis(/yellowstone|ynp|mammoth|bison/.test(hh) ? 'ynp' : 'kenshi');
      if (window.GaiaSensesViews) window.GaiaSensesViews.mountTrans(document.getElementById('hud-trans'));
    }, 220);
    refresh(false);
    setInterval(() => refresh(false), 5000);
  }

  window.hudOne = { show, refresh, state: st };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();
