// redox/senses-views.js — ALL THINGS ARE π. Compress panes into the π-body gate. (<100L)
(function () {
  if (window.GaiaSensesViews) return;
  const GATE = ['layers','tube','atlas','globe','sphere','gis','pi','body','gate','desks','desk','mesh','crosstalk','ide','rain','thymus','anderson','ectoderm','skunky','senses','chipmunk','research','paintings','art'];

  function mount(id, fn) { const el = document.getElementById(id); if (el && fn) fn(el); }

  function renderPane(tab, data, stage) {
    if (!stage) return;
    const d = data || {};
    const Vine = window.GaiaVineGossipDeck;
    if (GATE.includes(tab) || tab === 'watering' || tab === 'water' || tab === 'pool' || tab === 'neutrino' || tab === 'maze' || tab === 'talos' || tab === 'minotaur' || tab === 'labyrinth' || tab === 'bingo') {
      stage.innerHTML = `<div class="sn-box" style="border-color:#4ade80"><h3><span>π BODY GATE</span><span class="sn-pill">ALL THINGS ARE π</span></h3></div>
        <div id="sn-pi-globe"></div><div id="sn-hubble"></div><div id="sn-ide-tri"></div><div id="sn-desks-mount"></div>
        <div id="sn-water-mount"></div><div id="sn-maze-mount"></div><div id="sn-perm-mount"></div><div id="sn-pi-win"></div>`;
      mount('sn-pi-globe', window.GaiaPiSenses && window.GaiaPiSenses.mount);
      mount('sn-hubble', window.GaiaHubbleNadir && window.GaiaHubbleNadir.mount);
      mount('sn-ide-tri', window.GaiaIdeTri && window.GaiaIdeTri.mount);
      mount('sn-desks-mount', window.GaiaDesksEyes && window.GaiaDesksEyes.mount);
      mount('sn-water-mount', window.GaiaWateringHole && window.GaiaWateringHole.mount);
      mount('sn-maze-mount', window.GaiaTalosMaze && window.GaiaTalosMaze.mount);
      mount('sn-perm-mount', window.GaiaPerm && window.GaiaPerm.mount);
      mount('sn-pi-win', window.GaiaPiWindows && window.GaiaPiWindows.mount);
      return;
    }
    if (tab === 'membrane') {
      stage.innerHTML = `<div id="sn-perm-mount"></div><div id="sn-membrane-earth"></div><div class="sn-box">${d.hex_membrane_svg || ''}</div>${Vine ? Vine.render(d) : ''}`;
      mount('sn-perm-mount', window.GaiaPerm && window.GaiaPerm.mount);
      mount('sn-membrane-earth', window.GaiaMembraneEarth && window.GaiaMembraneEarth.mount);
      return;
    }
    if (tab === 'resume') {
      document.documentElement.dataset.face = 'human';
      stage.innerHTML = `<div id="sn-resume-mount"></div>`;
      mount('sn-resume-mount', window.GaiaResumeTrace && window.GaiaResumeTrace.mount);
    }
  }

  window.GaiaSensesViews = { renderPane };
})();
