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
      stage.innerHTML = `<div id="sn-nest-layers"></div><div id="sn-pi-globe"></div><div id="sn-hubble"></div><div id="sn-perm-mount"></div><div id="sn-pi-win"></div>`;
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
    if (!el) return;
    if (!el.dataset.bound) {
      el.dataset.bound = '1';
      el.innerHTML = `<div class="sn-box" id="sn-merc-fold" style="border-color:#fde047;height:100%;min-height:56vh">
        <h3><span>INDEX · Mercator conformal</span>
          <a class="grx-vbtn" href="https://en.wikipedia.org/wiki/Mercator_projection" target="_blank" rel="noopener">Mercator ↗</a></h3>
        <div class="sn-kv">old + next curve · counter-time to the globe · split continents are the memory</div>
        <div id="sn-merc-host" style="min-height:56vh;width:100%"></div></div>`;
    }
    function place(n) {
      const host = document.getElementById('sn-merc-host');
      if (host) {
        const card = document.querySelector('.ob-merc-card');
        if (card && card.parentElement !== host) host.appendChild(card);
        const cvs = document.querySelectorAll('#ob-merc-cv');
        let keep = host.querySelector('#ob-merc-cv');
        cvs.forEach(function (cv) {
          if (!keep) { host.appendChild(cv); keep = cv; return; }
          if (cv !== keep) cv.remove();
        });
        if (!keep) {
          keep = document.createElement('canvas'); keep.id = 'ob-merc-cv'; keep.width = 960; keep.height = 480;
          host.appendChild(keep);
        }
      }
      document.documentElement.dataset.fold = 'open';
      if (window.GaiaPlates) window.GaiaPlates.set('kenshi');
      const B = window.__GaiaOuroBase;
      if (B && B.state) { B.state.mercZoom = 1; B.state.mercCenterY = 0.5; B.state.plateLayer = 'kenshi'; }
      if (window.GaiaEarthAmalgam && window.GaiaEarthAmalgam.size) window.GaiaEarthAmalgam.size();
      if (window.GaiaOuroborosHUD && window.GaiaOuroborosHUD.setMode) window.GaiaOuroborosHUD.setMode('dual');
      if (window.GaiaOuroborosHUD && window.GaiaOuroborosHUD.kick) window.GaiaOuroborosHUD.kick();
      if (n < 40) setTimeout(function () { place(n + 1); }, 160);
    }
    place(0);
  }

  window.GaiaSensesViews = { renderPane, mountTrans };
})();
