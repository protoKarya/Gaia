// redox/senses-boot.js — π-body gate is the HUD compress. GIS stays the face. (<100L)
(function () {
  if (window.hudOne) return;
  const st = { tab: 'ouroboros', senses: null };
  const GATE = ['layers','tube','atlas','globe','sphere','gis','pi','body','gate','desks','desk','mesh','crosstalk','ide','rain','thymus','anderson','ectoderm','skunky','senses','chipmunk','research','paintings','art','windows','perm','null','soft','hard','earth','pixel','nestgate','eyes'];
  const WATER = ['watering','water','pool','neutrino','neutron','pony'];
  const MAZE = ['maze','talos','minotaur','labyrinth','bingo','chase','tracer'];
  const GIS = ['ouroboros','mercator','matrix','hubble','nadir','gps','map','sky','yellowstone','ynp','mammoth','bison'];
  const CV = ['resume','cv','hire','me'];

  function syncVisibility() {
    const ouro = document.getElementById('hud-ouroboros');
    const stage = document.getElementById('hud-stage');
    if (ouro) ouro.style.display = st.tab === 'ouroboros' ? 'block' : 'none';
    if (stage) stage.style.display = st.tab === 'ouroboros' ? 'none' : 'block';
    document.querySelectorAll('#hud-tabs [data-tab]').forEach(b => b.classList.toggle('active', b.dataset.tab === st.tab));
    if (st.tab !== 'ouroboros' && window.GaiaSensesViews) window.GaiaSensesViews.renderPane(st.tab, st.senses, stage);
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
      if (st.tab === 'layers' || st.tab === 'membrane') syncVisibility();
    } catch (_) {}
  }

  function show(tab) { st.tab = tab || 'layers'; syncVisibility(); }

  function pick() {
    const h = (location.hash || '').replace('#', '').toLowerCase();
    const p = location.pathname || '';
    if (GIS.includes(h)) return 'ouroboros';
    if (WATER.includes(h)) return 'watering';
    if (MAZE.includes(h)) return 'maze';
    if (CV.includes(h) || /\/(resume|cv|hire)/.test(p)) return 'resume';
    if (h === 'membrane' || /\/(neural|neural-api)/.test(p)) return 'membrane';
    if (GATE.includes(h) || /\/(globe|sphere|earth|outer-face|desk|ide|code|gaia-ide|pi|body|gate|tube)/.test(p)) return 'layers';
    return st.tab;
  }

  function boot() {
    ['watering-hole.js', 'talos-maze.js'].forEach((src) => {
      if (!document.querySelector('script[src*="' + src + '"]')) {
        const s = document.createElement('script'); s.src = '/static/js/redox/' + src + '?v=2'; document.head.appendChild(s);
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
      if (st.tab === 'resume' || CV.includes(hh)) {
        st.tab = 'resume'; document.documentElement.dataset.face = 'human';
        if (window.hudOne) window.hudOne.show('resume'); return;
      }
      document.documentElement.dataset.face = 'gis';
      if (window.hudOne) window.hudOne.show(st.tab);
      if (st.tab === 'ouroboros' && window.GaiaOuroborosHUD) window.GaiaOuroborosHUD.setMode('mercator');
      if (st.tab === 'ouroboros' && window.GaiaGisHud) window.GaiaGisHud.zoomGis(/yellowstone|ynp|mammoth|bison/.test(hh) ? 'ynp' : 'world');
    }, 220);
    refresh(false);
    setInterval(() => refresh(false), 5000);
  }

  window.hudOne = { show, refresh, state: st };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
