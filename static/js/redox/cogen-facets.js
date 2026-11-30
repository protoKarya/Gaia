// redox/cogen-facets.js — LOSSY_IS_CREATIVE 90°: oral ⟂ written = i. We are our compression artifacts. (<100L)
(function () {
  if (window.GaiaCogenFacets) return;
  const BASE = 'https://cogen.primals.eco/';
  const TCOL = { oral: '#4ade80', written: '#d4a574', i: '#c084fc' };
  const TLAB = { oral: 'ORAL · lossy · leak', written: 'WRITTEN · exact · persist', i: 'i · fill · not yet real' };
  const ORDER = ['oral', 'written', 'i'];
  const SELF = [
    ['HUD GIS', 'https://hud.primals.eco/senses', 'instrument', 'oral'],
    ['nestgate', 'https://nestgate.io/', 'source', 'oral'],
    ['water', 'https://water.primals.eco/', 'intake', 'oral'],
    ['maze', 'https://hud.primals.eco/senses#maze', 'maze', 'oral'],
    ['mesh', 'https://hud.primals.eco/senses#mesh', 'land', 'oral'],
    ['detroit', 'https://detroit.primals.eco/', 'investigation', 'written'],
    ['spore', 'https://sporeprint.primals.eco/', 'knowledge', 'written'],
    ['clutch', 'https://clutch.primals.eco/', 'investigation', 'written'],
    ['anderson', 'https://anderson.primals.eco/', 'knowledge', 'written'],
    ['wiki', 'https://wiki.primals.eco/', 'knowledge', 'written'],
    ['me', 'https://kevin.primals.eco/', 'human', 'i'],
    ['H₁', 'https://hud.primals.eco/senses#hypothesis', 'instrument', 'i'],
    ['claim', 'https://hypothesis.primals.eco/', 'instrument', 'i'],
    ['cogen', BASE + 'LOSSY_IS_CREATIVE', 'sort', 'i'],
    ['membrane', 'https://hud.primals.eco/senses#membrane', 'immune', 'i']
  ];
  const P = [
    ['LOSSY_IS_CREATIVE', 'compression', 'oral'], ['NP_EQUALS_FUN', 'maze', 'oral'],
    ['DISCONTINUITY_IS_HALTING', 'tense', 'oral'], ['SUBCONSCIOUS_AND_VOICE', 'source', 'oral'],
    ['EPITOPE_SORT_COMPRESSION', 'sort', 'oral'], ['WHALEFALL', 'knowledge', 'written'],
    ['THE_TELLING', 'knowledge', 'written'], ['ACCUMULATION_NOT_GROWTH', 'land', 'written'],
    ['GAIA_WAS_THE_SEED', 'seed', 'written'], ['THE_CIRCUMFERENCE_AND_THE_DIAMETER', 'pi', 'written'],
    ['THE_FIRST_TOOL', 'investigation', 'i'], ['THE_HEROES_JOURNEY', 'investigation', 'i'],
    ['NULL_IS_BANG', 'null', 'i'], ['INFINITY_OVER_ZERO', 'null', 'i'],
    ['THE_INTERACTION_SURFACE', 'instrument', 'i'], ['THE_LENS_CORRECTION', 'instrument', 'i']
  ];
  function face() {
    const h = (location.hostname || '').toLowerCase();
    if (h.startsWith('detroit.') || h.startsWith('publicrecord.')) return 'detroit';
    if (h.endsWith('nestgate.io') && h.indexOf('hud.') !== 0) return 'nestgate';
    if (h.startsWith('cogen.')) return 'cogen';
    if (h.startsWith('spore')) return 'spore';
    if (h.startsWith('hypothesis.')) return 'hypothesis';
    return 'hud';
  }
  function cols(list, hrefFn, labFn, eFn, chIdx) {
    const g = { oral: [], written: [], i: [] };
    list.forEach((r) => (g[r[chIdx]] || g.i).push(r));
    return ORDER.map(function (t) {
      const links = (g[t] || []).map((r) => `<a class="grx-vbtn" href="${hrefFn(r)}">${labFn(r)}<small> · ${eFn(r)}</small></a>`).join('');
      return `<section><h3 style="color:${TCOL[t]}">${TLAB[t]}</h3><div class="phi-cluster">${links}</div></section>`;
    }).join('');
  }
  function mount(el, mode) {
    if (!el) return;
    const who = face();
    const self = cols(SELF, (r) => r[1], (r) => r[0], (r) => r[2], 3);
    const papers = cols(P, (r) => BASE + r[0], (r) => r[0].replace(/_/g, ' ').slice(0, 26), (r) => r[1], 2);
    const head = `<div class="sn-box" style="border-color:#4ade80"><h3><span>SELF SORT · ${who} · 90°</span>
      <a class="grx-vbtn" href="${BASE}LOSSY_IS_CREATIVE">#12 lossy is creative ↗</a>
      <a class="grx-vbtn" href="${BASE}EPITOPE_SORT_COMPRESSION">#14 epitope ↗</a>
      <span class="sn-pill">oral ⟂ written = i</span></h3>
      <div class="sn-kv">Lossiness is the generative mechanism. We are our compression artifacts. A perfect channel would kill creativity. Meaning survives when bits drop.</div>
      <div class="sn-grid3" style="grid-template-columns:repeat(3,minmax(0,1fr))">${self}</div></div>`;
    el.innerHTML = mode === 'self' ? head : `${head}<div class="sn-box" style="border-color:#c084fc;margin-top:8px"><h3><span>coGen PAPERS · facets through ${who}</span></h3>
      <div class="sn-grid3" style="grid-template-columns:repeat(3,minmax(0,1fr))">${papers}</div></div>`;
  }
  function boot() {
    const selfEl = document.getElementById('sn-self-sort');
    if (selfEl) mount(selfEl, 'self');
    let el = document.getElementById('sn-cogen-facets');
    if (!el) {
      const host = document.querySelector('main.gaia-shell') || document.querySelector('main.phi-face');
      if (!host) return;
      el = document.createElement('div'); el.id = 'sn-cogen-facets'; host.appendChild(el);
    }
    mount(el);
  }
  window.GaiaCogenFacets = { mount, face, SELF, papers: P };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();
