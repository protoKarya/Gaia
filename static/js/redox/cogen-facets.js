// redox/cogen-facets.js — coGen is how we sort SELF. Tense first, epitope second, alpha last. (<100L)
(function () {
  if (window.GaiaCogenFacets) return;
  const BASE = 'https://cogen.primals.eco/';
  const TCOL = { is: '#4ade80', was: '#d4a574', will: '#c084fc' };
  const TLAB = { is: 'IS · observable', was: 'WAS · recorded', will: 'WILL BE · null' };
  const SELF = [
    ['HUD GIS', 'https://hud.primals.eco/senses', 'instrument', 'is'],
    ['H₁', 'https://hud.primals.eco/senses#hypothesis', 'instrument', 'is'],
    ['claim', 'https://hypothesis.primals.eco/', 'instrument', 'is'],
    ['nestgate', 'https://nestgate.io/', 'source', 'is'],
    ['me', 'https://kevin.primals.eco/', 'human', 'is'],
    ['cogen', BASE + 'EPITOPE_SORT_COMPRESSION', 'sort', 'is'],
    ['detroit', 'https://detroit.primals.eco/', 'investigation', 'was'],
    ['spore', 'https://sporeprint.primals.eco/', 'knowledge', 'was'],
    ['clutch', 'https://clutch.primals.eco/', 'investigation', 'was'],
    ['anderson', 'https://anderson.primals.eco/', 'knowledge', 'was'],
    ['wiki', 'https://wiki.primals.eco/', 'knowledge', 'was'],
    ['water', 'https://water.primals.eco/', 'intake', 'will'],
    ['maze', 'https://hud.primals.eco/senses#maze', 'maze', 'will'],
    ['membrane', 'https://hud.primals.eco/senses#membrane', 'immune', 'will']
  ];
  const P = [
    ['EPITOPE_SORT_COMPRESSION', 'sort', 'is'], ['THE_INTERACTION_SURFACE', 'instrument', 'is'],
    ['THE_LENS_CORRECTION', 'instrument', 'is'], ['DECLARATION_PROTOCOL', 'declaration', 'is'],
    ['THREE_MODALITIES', 'triad', 'is'], ['MEMBRANES_ALL_THE_WAY_DOWN', 'membrane', 'is'],
    ['THE_CIRCUMFERENCE_AND_THE_DIAMETER', 'pi', 'is'], ['DISCONTINUITY_IS_HALTING', 'tense', 'is'],
    ['WHALEFALL', 'knowledge', 'was'], ['ACCUMULATION_NOT_GROWTH', 'land', 'was'],
    ['THE_TELLING', 'knowledge', 'was'], ['GAIA_WAS_THE_SEED', 'seed', 'was'],
    ['THE_FIRST_TOOL', 'investigation', 'will'], ['THE_HEROES_JOURNEY', 'investigation', 'will'],
    ['LOSSY_IS_CREATIVE', 'compression', 'will'], ['NP_EQUALS_FUN', 'maze', 'will']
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
  function cols(list, hrefFn, labFn, eFn, tIdx) {
    const g = { is: [], was: [], will: [] };
    list.forEach((r) => (g[r[tIdx]] || g.will).push(r));
    return ['is', 'was', 'will'].map(function (t) {
      const links = (g[t] || []).map((r) => `<a class="grx-vbtn" href="${hrefFn(r)}">${labFn(r)}<small> · ${eFn(r)}</small></a>`).join('');
      return `<section><h3 style="color:${TCOL[t]}">${TLAB[t]}</h3><div class="phi-cluster">${links}</div></section>`;
    }).join('');
  }
  function mount(el, mode) {
    if (!el) return;
    const who = face();
    const self = cols(SELF, (r) => r[1], (r) => r[0], (r) => r[2], 3);
    const papers = cols(P, (r) => BASE + r[0], (r) => r[0].replace(/_/g, ' ').slice(0, 26), (r) => r[1], 2);
    const head = `<div class="sn-box" style="border-color:#4ade80"><h3><span>SELF SORT · ${who}</span>
      <a class="grx-vbtn" href="${BASE}EPITOPE_SORT_COMPRESSION">coGen #14 ↗</a>
      <span class="sn-pill">this is how we sort self</span></h3>
      <div class="sn-kv">H(D|tense) &lt; H(D|epitope) &lt; H(D|alpha). Faces first. Papers second. Alphabet last.</div>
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
