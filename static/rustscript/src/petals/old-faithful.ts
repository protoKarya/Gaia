/**
 * old-faithful — water.* geyser · catch&release · LAN tissue (RNA).
 * Protein: emitted/old-faithful.js
 */
// @ts-nocheck
import { register } from "../amalgam-bus";
import { STACK_LAW } from "../types/common";

let st = { hooks: [], erupt: 0, tissue: null, drop: '' };


  function qp(k) {
    try { return new URLSearchParams(location.search).get(k) || ''; } catch (_) { return ''; }
  }

  function paint() {
    let m = document.getElementById('cr-metrics') || document.getElementById('of-metrics');
    let t = document.getElementById('cr-title') || document.getElementById('of-title');
    let r = document.getElementById('cr-renvois') || document.getElementById('of-hooks');
    if (t) t.textContent = st.drop ? ('ψ drop · ' + st.drop.slice(0, 48)) : 'Old Faithful · water geyser';
    if (m) {
      let tissues = (st.tissue && st.tissue.models) ? st.tissue.models.length : '…';
      m.textContent = 'erupt #' + st.erupt + ' · LAN tissue ' + tissues
        + ' · spine nestgate.io/rss · gut→water · mesh fan-out';
    }
    if (r) {
      let html = '';
      (st.hooks || []).forEach(function (h) {
        html += '<a class="grx-vbtn" href="' + h.href + '">' + (h.label || h.href) + '</a>';
      });
      r.innerHTML = html;
    }
  }

  function erupt() {
    st.erupt += 1;
    paint();
    try {
      fetch('/api/wateringhole', { cache: 'no-store' }).then(function (x) { return x.json(); }).then(function (d) {
        if (!d || !d.ok) return;
        let hooks = [
          { href: '/senses', label: '₃₁ Trefoil HUD' },
          { href: '/ide', label: '⧉ LITHO DESK' },
          { href: '/api/tissue', label: '🧠 tissue AI' },
          { href: '/api/water', label: '💧 water LAN' },
          { href: '/static/cf-water-down.json', label: 'cf-water-down' },
          { href: 'https://nestgate.io/rss', label: 'RSS spine' }
        ];
        (d.handoffs || []).slice(0, 4).forEach(function (h) {
          hooks.push({ href: h.url || ('/wateringhole/handoffs/' + h.file), label: (h.file || 'handoff').slice(0, 28) });
        });
        st.hooks = hooks;
        paint();
      }).catch(function () {});
    } catch (_) {}
  }

  function loadTissue() {
    fetch('/api/tissue', { cache: 'no-store' }).then(function (r) { return r.json(); }).then(function (d) {
      st.tissue = d;
      paint();
    }).catch(function () {
      fetch('/static/cf-water-down.json', { cache: 'no-store' }).then(function (r) { return r.json(); }).then(function (d) {
        st.tissue = (d && d.tissue) || null;
        paint();
      }).catch(function () {});
    });
  }

  function boot() {
    st.drop = qp('drop') || qp('path') || '';
    document.body.setAttribute('data-water', 'old-faithful');
    document.body.setAttribute('data-gut', '1');
    paint();
    erupt();
    loadTissue();
    setInterval(erupt, 92000); // Old Faithful cadence metaphor
  }

const api = {
  v: 2,
  rna: true,
  state: st,
  boot,
  stack: STACK_LAW,
  legacyGlobal: "GaiaOldFaithful",
};
register("old-faithful", api);
(window as unknown as Record<string, unknown>).GaiaOldFaithful = api;
if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
else boot();
export { api as oldFaithful };
