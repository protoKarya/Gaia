// redox/resume-trace.js — ME is the first human trace. CV doors into Anderson-QS + sporePrint. (<100L)
(function () {
  if (window.GaiaResumeTrace) return;
  function paint(host, d) {
    if (!host) return;
    document.documentElement.dataset.face = 'human';
    const roles = (d.roles || []).map((r) => `<div class="sn-kv">${r}</div>`).join('');
    const doors = (d.doors || []).map((x) => `<a class="grx-vbtn${x.id === 'anderson' ? ' active' : ''}" href="${x.href}">${x.label}</a>`).join('');
    host.innerHTML = `<div class="sn-box" style="border-color:#fde047">
      <h3><span>📄 ME · first human trace</span><span class="sn-pill">${d.who || 'Kevin Mok'}</span></h3>
      <div class="sn-kv">ORCID ${d.orcid || ''} · living CV <a href="/resume">/resume</a> · kevin.primals.eco · this bead starts the explorer trail</div>
      ${roles}
      <div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:8px">${doors}
        <a class="grx-vbtn" href="/resume">full CV ↗</a>
      </div>
    </div>
    <div id="sn-anderson-mount"></div>`;
    if (window.GaiaAndersonRebalance) window.GaiaAndersonRebalance.mount(host.querySelector('#sn-anderson-mount'));
    if (window.GaiaNest && window.GaiaNest.seedMe) window.GaiaNest.seedMe();
  }
  function mount(host) {
    if (!host) return;
    fetch('/api/resume', { cache: 'no-store' }).then((r) => r.json()).then((d) => paint(host, d)).catch(() => {
      paint(host, { who: 'Kevin Mok', orcid: '0009-0004-2141-0321', roles: [], doors: [
        { id: 'anderson', href: '/senses#anderson', label: 'Anderson-QS experiments' },
        { id: 'spore', href: '/sporeprint', label: 'sporePrint' }
      ] });
    });
  }
  window.GaiaResumeTrace = { mount };
})();
