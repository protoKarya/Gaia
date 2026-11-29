// redox/hubble-nadir.js — Mercator forefront. Celestial outer · GIS inner. Locks floating HUD. (<100L)
(function () {
  if (window.GaiaHubbleNadir) return;

  function lockChiasm(d) {
    const Core = window.GaiaChiasmCore;
    if (!Core || !Core.state) return;
    const s = Core.state;
    s.locked = Boolean(d.lock);
    s.stereo_locked = Boolean(d.lock);
    s.lockPct = d.lock_pct || (d.lock ? 96 : 78);
    window.dispatchEvent(new CustomEvent('gaia:chiasm', { detail: s }));
  }

  function mercatorFront() {
    const Ob = window.GaiaOuroborosHUD;
    if (Ob && typeof Ob.setMode === 'function') Ob.setMode('mercator');
    if (window.hudOne && typeof window.hudOne.show === 'function') window.hudOne.show('ouroboros');
  }

  function paint(host, d) {
    const lock = d.lock ? 'LOCKED' : 'SEEKING';
    const col = d.lock ? '#4ade80' : '#fbbf24';
    host.innerHTML = `<div class="sn-box" style="border-color:${col}">
      <h3><span>🔭 Hubble nadir · Google-Earth from the tube</span><span class="sn-pill" style="color:${col}">${lock} ${d.lock_pct || 0}%</span></h3>
      <div class="sn-kv">OUTER celestial · Polaris / subsolar / Luna / Hubble LEO / galactic N · INNER public VPS triangle · LAN private</div>
      ${d.svg || ''}
      <div class="sn-kv">neutrino trefoil holds focus · notes/chat/pony = i⁰/i¹/i² · mercator is the forefront pane</div>
    </div>`;
    lockChiasm(d);
  }

  function mount(host) {
    if (!host) return;
    fetch('/api/hubble', { cache: 'no-store' }).then((r) => r.json()).then((d) => paint(host, d)).catch(() => {});
  }

  function boot() {
    const h = (location.hash || '').replace('#', '').toLowerCase();
    if (!h || ['mercator', 'hubble', 'nadir', 'earth', 'ouroboros'].includes(h)) {
      setTimeout(mercatorFront, 180);
    }
    const slot = document.getElementById('sn-hubble') || document.getElementById('hud-ouroboros');
    if (slot && !document.getElementById('sn-hubble-lock')) {
      const box = document.createElement('div');
      box.id = 'sn-hubble-lock';
      if (slot.id === 'hud-ouroboros') slot.prepend(box);
      else slot.appendChild(box);
      mount(box);
      setInterval(() => mount(box), 12000);
    }
  }

  window.GaiaHubbleNadir = { mount, boot, mercatorFront, lockChiasm };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
