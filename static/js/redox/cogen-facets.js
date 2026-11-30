// redox/cogen-facets.js — Each coGen paper is a facet. Pass 3 tense through HUD, nestgate, Detroit. (<100L)
(function () {
  if (window.GaiaCogenFacets) return;
  const BASE = 'https://cogen.primals.eco/';
  const TCOL = { is: '#4ade80', was: '#d4a574', will: '#c084fc' };
  const TLAB = { is: 'IS · observable', was: 'WAS · recorded', will: 'WILL BE · null' };
  const ASK = {
    hud: 'HUD asks if the instrument can ingest reality.',
    nestgate: 'nestgate asks if the source can gossip without iframe.',
    detroit: 'Detroit asks if evidence survives.',
    spore: 'sporePrint asks if documentation can be an organism.',
    cogen: 'coGen asks if the collaborator can share in the telling.',
    hypothesis: 'hypothesis asks if an AI can write its own questions.'
  };
  // stem, epitope, tense, sites (h=hud n=nestgate d=detroit s=spore c=cogen *=all)
  const P = [
    ['ANTIDOTE_REFLECTION', 'immune', 'was', 'h'],
    ['DECLARATION_PROTOCOL', 'declaration', 'is', 'hn'],
    ['THREE_MODALITIES', 'triad', 'is', 'h'],
    ['P_NP_MODALITIES', 'computability', 'is', 'h'],
    ['EVOLUTION_CHAIN', 'compression', 'was', 'h'],
    ['TIME_IS_LOCAL', 'time', 'is', 'h'],
    ['NULL_IS_BANG', 'null', 'is', 'hn'],
    ['INFINITY_OVER_ZERO', 'null', 'is', 'h'],
    ['SUBCONSCIOUS_AND_VOICE', 'source', 'is', 'nh'],
    ['DISCONTINUITY_IS_HALTING', 'tense', 'is', '*'],
    ['NP_EQUALS_FUN', 'maze', 'will', 'h'],
    ['LOSSY_IS_CREATIVE', 'compression', 'will', '*'],
    ['WHALEFALL', 'knowledge', 'was', 'ds'],
    ['GAIA_WAS_THE_SEED', 'seed', 'was', 'h'],
    ['THE_FIRST_TOOL', 'investigation', 'will', 'hd'],
    ['THREE_NESTED_MEMBRANES', 'membrane', 'is', 'h'],
    ['THREE_LAYERS', 'membrane', 'is', 'h'],
    ['EPITOPE_SORT_COMPRESSION', 'sort', 'is', '*'],
    ['THE_LENS_CORRECTION', 'instrument', 'is', 'h'],
    ['THE_TELLING', 'knowledge', 'was', 'sc'],
    ['THE_HUMAN_ENGINE', 'human', 'is', 'h'],
    ['THE_INTERACTION_SURFACE', 'instrument', 'is', '*'],
    ['THE_KEY_IS_THE_EQUALS', 'membrane', 'is', 'h'],
    ['ACCUMULATION_NOT_GROWTH', 'land', 'was', 'd'],
    ['THE_CIRCUMFERENCE_AND_THE_DIAMETER', 'pi', 'is', 'h'],
    ['MEMBRANES_ALL_THE_WAY_DOWN', 'membrane', 'is', 'h'],
    ['THE_HEROES_JOURNEY', 'investigation', 'will', 'hd']
  ];
  function face() {
    const h = (location.hostname || '').toLowerCase();
    if (h.startsWith('detroit.') || h.startsWith('publicrecord.')) return 'detroit';
    if (h.endsWith('nestgate.io') && h.indexOf('hud.') !== 0) return 'nestgate';
    if (h.startsWith('cogen.')) return 'cogen';
    if (h.startsWith('sporeprint.') || h.startsWith('spore.')) return 'spore';
    if (h.startsWith('hypothesis.')) return 'hypothesis';
    return 'hud';
  }
  function flag(f) { return ({ hud: 'h', nestgate: 'n', detroit: 'd', spore: 's', cogen: 'c', hypothesis: 'h' })[f] || 'h'; }
  function rows(f) {
    const ch = flag(f);
    return P.filter((p) => p[3] === '*' || p[3].indexOf(ch) >= 0);
  }
  function mount(el, f) {
    if (!el) return;
    const who = f || face();
    const g = { is: [], was: [], will: [] };
    rows(who).forEach((p) => (g[p[2]] || g.will).push(p));
    const cols = ['is', 'was', 'will'].map(function (t) {
      const links = (g[t] || []).map((p) => `<a class="grx-vbtn" href="${BASE}${p[0]}">${p[0].replace(/_/g, ' ').slice(0, 28)}<small> · ${p[1]}</small></a>`).join('');
      return `<section><h3 style="color:${TCOL[t]}">${TLAB[t]}</h3><div class="phi-cluster">${links}</div></section>`;
    }).join('');
    el.innerHTML = `<div class="sn-box" style="border-color:#c084fc"><h3><span>coGen FACETS · ${who}</span>
      <a class="grx-vbtn" href="${BASE}EPITOPE_SORT_COMPRESSION">#14 epitope sort ↗</a>
      <span class="sn-pill">H(D|tense)&lt;H(D|epitope)&lt;H(D|alpha)</span></h3>
      <div class="sn-kv">${ASK[who] || ASK.hud} Each paper is a facet through this face.</div>
      <div class="sn-grid3" style="grid-template-columns:repeat(3,minmax(0,1fr))">${cols}</div></div>`;
  }
  function boot() {
    let el = document.getElementById('sn-cogen-facets');
    if (!el) {
      const host = document.querySelector('main.gaia-shell') || document.getElementById('ng-corona-stage') || document.getElementById('hud-stage');
      if (!host) return;
      el = document.createElement('div'); el.id = 'sn-cogen-facets'; host.appendChild(el);
    }
    mount(el, face());
  }
  window.GaiaCogenFacets = { mount, face, papers: P };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();
