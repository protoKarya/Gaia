// redox/pi-senses-globe.js — three HUDs = one π-body. IN · UP · THROUGH. Never iframe. (<100L)
(function () {
  if (window.GaiaPiSenses) return;
  let timer = null;
  function face() {
    const h = (location.hostname || '').toLowerCase();
    if (h.endsWith('nestgate.io')) return 'through';
    if (h === 'primal.eco' || h.endsWith('.primal.eco')) return 'up';
    return 'in';
  }
  function links(d) {
    const cis = (d.cis && d.cis.host) || 'hud.primals.eco';
    const zen = (d.zenith && d.zenith.host) || 'primal.eco';
    const tr = (d.trans && d.trans.host) || 'hud.nestgate.io';
    return '<a class="grx-vbtn" href="https://' + cis + '/senses">🔬 IN</a>'
      + '<a class="grx-vbtn" href="https://' + zen + '/">🔭 UP</a>'
      + '<a class="grx-vbtn" href="https://' + tr + '/">⬆ THROUGH</a>';
  }
  function mount(el) {
    if (!el) return;
    if (timer) clearInterval(timer);
    const who = face();
    async function load() {
      if (!document.body.contains(el)) { clearInterval(timer); return; }
      try {
        const d = await fetch('/api/pi', { headers: { Accept: 'application/json' } }).then(function (r) { return r.json(); });
        const color = who === 'in' ? '#4ade80' : who === 'up' ? '#fde047' : '#c084fc';
        const title = who === 'in' ? '🔬 IN · GIS HUD' : who === 'up' ? '🔭 UP · telescope' : '⬆ THROUGH · tube';
        el.innerHTML = '<div class="sn-box" style="border-color:' + color + '">'
          + '<h3><span>π-body · ' + title + '</span>' + links(d) + '</h3>'
          + '<div class="sn-kv">' + (d.cross || 'three HUDs = one π-body · gossip · never iframe') + '</div>'
          + (who === 'in' ? '<div>' + (d.svg || '') + '</div><div class="sn-grid2" style="margin-top:8px"><div>' + ((d.gis && d.gis.svg) || '') + '</div><div>' + (d.solar_svg || '') + '</div></div>'
            : who === 'through' ? '<div id="pi-tube-board"></div>' : '')
          + '</div>';
        if (who === 'through' && window.GaiaTubeBoard) window.GaiaTubeBoard.renderInto(document.getElementById('pi-tube-board'));
      } catch (_) {}
    }
    load(); timer = setInterval(load, 8000);
  }
  window.GaiaPiSenses = { mount, face };
  const auto = document.getElementById('ng-pi-globe');
  if (auto) {
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { mount(auto); });
    else mount(auto);
  }
})();
