// redox/minimap-compass.js — Mercator is the corner minimap + compass post. Globe+orrery is the world. (<100L)
(function () {
  if (window.GaiaMinimap) return;
  const CSS = `#hud-ouroboros{position:relative;min-height:72vh}
#hud-ouroboros .ob-grid{display:block!important;position:relative;min-height:68vh}
#hud-ouroboros .ob-left-col{display:block!important;width:100%!important;max-width:none!important;border:none;background:transparent}
#hud-ouroboros .ob-canvas-wrap{min-height:64vh;display:flex;justify-content:center;align-items:center}
#ob-circle-cv{display:block!important;width:min(78vh,86vw)!important;max-width:none!important;height:auto!important;margin:0 auto}
#hud-ouroboros .ob-right-col{position:absolute!important;right:10px;bottom:12px;width:min(268px,34vw)!important;z-index:45}
#hud-ouroboros .ob-merc-card{margin:0;padding:6px 8px 8px;background:rgba(5,11,22,.92);border:1px solid #4ade80;border-radius:14px;box-shadow:0 0 22px #4ade8055}
#hud-ouroboros .ob-merc-card .ob-card-head strong{color:#4ade80}
#ob-merc-cv{width:100%!important;min-height:0!important;aspect-ratio:2/1;height:auto!important;border:1px solid #1e293b}
#hud-ouroboros .ob-matrix-card{display:none!important}
#hud-ouroboros .ob-left-col,#hud-ouroboros .ob-topbar,#sn-pi-orbit,#sn-solar,#sn-polaris,#sn-sky{display:block!important}
html.gaia-klein-inverted #hud-ouroboros .ob-right-col,html.gaia-klein-inverted #hud-ouroboros .ob-merc-card,html.gaia-klein-inverted #ob-merc-cv,html.gaia-klein-inverted #sn-ecliptic-chip,html.gaia-klein-inverted #sn-compass-rose{transform:none!important}
#sn-compass-rose{position:absolute;top:8px;left:8px;width:52px;height:52px;z-index:46;pointer-events:none}
#sn-ecliptic-chip{transform:none!important;max-height:92px;overflow:hidden;margin:0 0 4px;border:1px solid #4ade8044;border-radius:8px}
#sn-ecliptic-chip svg{width:100%!important;height:86px!important}
html[data-face=gis] #hud-stage{max-height:16vh;overflow:auto}`;
  function rose() {
    if (document.getElementById('sn-compass-rose')) return;
    const card = document.querySelector('#hud-ouroboros .ob-merc-card');
    if (!card) return;
    card.style.position = 'relative';
    const el = document.createElement('div'); el.id = 'sn-compass-rose';
    el.innerHTML = '<svg viewBox="0 0 52 52" width="52" height="52"><circle cx="26" cy="26" r="24" fill="#050b16ee" stroke="#4ade80" stroke-width="1.4"/><polygon points="26,4 30,26 26,24 22,26" fill="#f87171"/><polygon points="26,48 30,26 26,28 22,26" fill="#60a5fa"/><text x="26" y="14" text-anchor="middle" fill="#4ade80" font-size="8" font-family="monospace" font-weight="700">N</text></svg>';
    card.appendChild(el);
    const head = card.querySelector('.ob-card-head strong');
    if (head) head.textContent = 'MINIMAP · COMPASS POST · data space';
    const badge = document.querySelector('#hud-ouroboros .ob-badge');
    if (badge) badge.textContent = 'GLOBE OF EARTH + SOLAR SYSTEM · map is minimap';
    if (!document.getElementById('sn-ecliptic-chip')) {
      const chip = document.createElement('div'); chip.id = 'sn-ecliptic-chip';
      card.insertBefore(chip, card.querySelector('#ob-merc-cv') || card.firstChild);
      fetch('/api/nestgate/corona?klein=0', { cache: 'no-store' }).then(function (r) { return r.json(); }).then(function (d) {
        chip.innerHTML = d.corona_svg || '';
        const svg = chip.querySelector('svg'); if (svg) { svg.style.height = '86px'; svg.style.width = '100%'; }
      }).catch(function () {});
    }
  }
  function boot() {
    if (!document.getElementById('sn-minimap-css')) {
      const s = document.createElement('style'); s.id = 'sn-minimap-css'; s.textContent = CSS; document.head.appendChild(s);
    }
    const place = function (n) {
      rose();
      if (window.GaiaOuroborosHUD) window.GaiaOuroborosHUD.setMode('dual');
      if (n < 20) setTimeout(function () { place(n + 1); }, 200);
    };
    place(0);
  }
  window.GaiaMinimap = { rose };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();
