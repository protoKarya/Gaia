// redox/senses-views.js — GIS + SENSES forefront. HUD ⟷ nestgate. Klein invert. (<100L)
(function () {
  if (window.GaiaSensesViews) return;
  const SENSE = ['layers','tube','atlas','globe','sphere','pi','body','gate','senses','earth','skunky','ectoderm','anderson','chipmunk','research','paintings','art','windows','perm','desks','desk','mesh','crosstalk','ide','rain','thymus'];

  function mount(id, fn) { const el = document.getElementById(id); if (el && fn) fn(el); }

  function renderPane(tab, data, stage) {
    if (!stage) return;
    const d = data || {};
    const Vine = window.GaiaVineGossipDeck;
    if (tab === 'mesh' || tab === 'footprint' || tab === 'tideglass' || tab === 'sign' || tab === 'wlan') {
      stage.innerHTML = `<div id="sn-protist-mesh"></div><div id="sn-nest-layers"></div>`;
      mount('sn-protist-mesh', window.GaiaProtistMesh && window.GaiaProtistMesh.mount);
      mount('sn-nest-layers', window.GaiaNestLayers && window.GaiaNestLayers.mount);
      return;
    }
    if (tab === 'clutch' || tab === 'investigate' || tab === 'detroit') {
      stage.innerHTML = `<div id="sn-nest-layers"></div>`;
      mount('sn-nest-layers', window.GaiaNestLayers && window.GaiaNestLayers.mount);
      return;
    }
    if (SENSE.includes(tab)) {
      stage.innerHTML = `<div id="sn-epitope-cis"></div><div id="sn-cogen-facets"></div><div id="sn-nest-layers"></div><div id="sn-pi-globe"></div><div id="sn-hubble"></div><div id="sn-perm-mount"></div><div id="sn-pi-win"></div>`;
      mount('sn-epitope-cis', window.GaiaEpitope && function (el) { window.GaiaEpitope.mount(el, 'cis'); });
      mount('sn-cogen-facets', window.GaiaCogenFacets && window.GaiaCogenFacets.mount);
      mount('sn-nest-layers', window.GaiaNestLayers && window.GaiaNestLayers.mount);
      mount('sn-pi-globe', window.GaiaPiSenses && window.GaiaPiSenses.mount);
      mount('sn-hubble', window.GaiaHubbleNadir && window.GaiaHubbleNadir.mount);
      mount('sn-perm-mount', window.GaiaPerm && window.GaiaPerm.mount);
      mount('sn-pi-win', window.GaiaPiWindows && window.GaiaPiWindows.mount);
      return;
    }
    if (tab === 'watering' || tab === 'water' || tab === 'pool' || tab === 'neutrino') {
      stage.innerHTML = `<div id="sn-water-mount"></div>`;
      mount('sn-water-mount', window.GaiaWateringHole && window.GaiaWateringHole.mount);
      return;
    }
    if (tab === 'maze' || tab === 'talos' || tab === 'minotaur' || tab === 'labyrinth' || tab === 'bingo') {
      stage.innerHTML = `<div id="sn-maze-mount"></div>`;
      mount('sn-maze-mount', window.GaiaTalosMaze && window.GaiaTalosMaze.mount);
      return;
    }
    if (tab === 'membrane') {
      stage.innerHTML = `<div id="sn-perm-mount"></div><div id="sn-membrane-earth"></div><div class="sn-box">${d.hex_membrane_svg || ''}</div>${Vine ? Vine.render(d) : ''}`;
      mount('sn-perm-mount', window.GaiaPerm && window.GaiaPerm.mount);
      mount('sn-membrane-earth', window.GaiaMembraneEarth && window.GaiaMembraneEarth.mount);
      return;
    }
    if (tab === 'hypothesis' || tab === 'h1' || tab === 'h0' || tab === 'validate' || tab === 'lab') {
      stage.innerHTML = `<div id="sn-h1-lab"></div><div id="sn-cogen-facets"></div>`;
      mount('sn-h1-lab', window.GaiaHypothesisLab && window.GaiaHypothesisLab.mount);
      mount('sn-cogen-facets', window.GaiaCogenFacets && window.GaiaCogenFacets.mount);
      return;
    }
    if (tab === 'resume') {
      document.documentElement.dataset.face = 'human';
      stage.innerHTML = `<div id="sn-resume-mount"></div>`;
      mount('sn-resume-mount', window.GaiaResumeTrace && window.GaiaResumeTrace.mount);
    }
  }

  function mountTrans(el) {
    if (!el || el.dataset.bound) return;
    el.dataset.bound = '1';
    async function load() {
      if (!document.body.contains(el)) return;
      const d = await fetch('/api/nestgate/corona?klein=1', { cache: 'no-store' }).then((r) => r.json()).catch(() => ({}));
      const g = await fetch('/api/gut', { cache: 'no-store' }).then((r) => r.json()).catch(() => ({}));
      el.innerHTML = `<div class="sn-box" style="border-color:#c084fc"><h3><span>TRANS · nestgate.io · SOURCE</span>
        <a class="grx-vbtn" href="https://nestgate.io/" target="_blank" rel="noopener">source ↗</a>
        <a class="grx-vbtn" href="https://nestgate.io/rss" target="_blank" rel="noopener">RSS spine ↗</a></h3>
        <div class="sn-kv">${g.law || 'HUD unified · nestgate.io is the source · RSS torus pore spine · never iframe'}</div>
        <div id="hud-trans-epitope"></div>
        <div class="klein-mirror">${d.corona_svg || ''}</div><div id="hud-trans-tube"></div></div>`;
      if (window.GaiaEpitope) window.GaiaEpitope.mount(document.getElementById('hud-trans-epitope'), 'trans');
      if (window.GaiaTubeBoard) window.GaiaTubeBoard.renderInto(document.getElementById('hud-trans-tube'));
    }
    load(); setInterval(load, 15000);
  }

  window.GaiaSensesViews = { renderPane, mountTrans };
})();
