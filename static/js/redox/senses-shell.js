// redox/senses-views.js — Pure-Rust Senses Stage Panes (<100 lines, replaces 3,923L senses.html JS).
(function () {
  if (window.GaiaSensesViews) return;

  function renderPane(tab, data, stage) {
    if (!stage) return;
    const d = data || {};
    const Vine = window.GaiaVineGossipDeck;

    if (tab === 'skunky' || tab === 'senses') {
      stage.innerHTML = `
        ${Vine ? Vine.render(d) : ''}
        <div class="sn-grid2">
          <div class="sn-box">${d.hex_membrane_svg || '<img src="/api/membrane/svg" style="width:100%" alt="19-Hex Membrane"/>'}</div>
          <div class="sn-box">${d.solar_atlas_svg || '<img src="/api/atlas/svg" style="width:100%" alt="Solar Atlas"/>'}</div>
        </div>`;
      return;
    }
    if (tab === 'desks' || tab === 'desk') {
      stage.innerHTML = `<div id="sn-ide-tri"></div><div id="sn-desks-mount"></div>`;
      if (window.GaiaIdeTri) window.GaiaIdeTri.mount(document.getElementById('sn-ide-tri'));
      if (window.GaiaDesksEyes) window.GaiaDesksEyes.mount(document.getElementById('sn-desks-mount'));
      return;
    }
    if (tab === 'mesh' || tab === 'crosstalk' || tab === 'ide') {
      stage.innerHTML = `<div id="sn-ide-tri"></div><div id="sn-mesh-mount"></div>`;
      if (window.GaiaIdeTri) window.GaiaIdeTri.mount(document.getElementById('sn-ide-tri'));
      if (window.GaiaMeshCrosstalk) window.GaiaMeshCrosstalk.mount(document.getElementById('sn-mesh-mount'));
      return;
    }
    if (tab === 'rain' || tab === 'thymus') {
      stage.innerHTML = `<div id="sn-rain-mount"></div>`;
      if (window.GaiaRainSurface) window.GaiaRainSurface.mount(document.getElementById('sn-rain-mount'));
      return;
    }
    if (tab === 'anderson') {
      stage.innerHTML = `<div id="sn-anderson-mount"></div>`;
      if (window.GaiaAndersonRebalance) window.GaiaAndersonRebalance.mount(document.getElementById('sn-anderson-mount'));
      return;
    }
    if (tab === 'ectoderm') {
      stage.innerHTML = `<div id="sn-spectrum-mount"></div><div id="sn-ectoderm-mount"></div>`;
      if (window.GaiaSpectrum) window.GaiaSpectrum.mount(document.getElementById('sn-spectrum-mount'));
      if (window.GaiaEctodermSkin) window.GaiaEctodermSkin.mount(document.getElementById('sn-ectoderm-mount'));
      return;
    }
    if (tab === 'layers' || tab === 'tube' || tab === 'atlas' || tab === 'globe' || tab === 'sphere' || tab === 'gis') {
      stage.innerHTML = `<div id="sn-hubble"></div><div id="sn-perm-mount"></div><div id="sn-pi-win"></div><div id="sn-pi-globe"></div>`;
      if (window.GaiaHubbleNadir) window.GaiaHubbleNadir.mount(document.getElementById('sn-hubble'));
      if (window.GaiaPerm) window.GaiaPerm.mount(document.getElementById('sn-perm-mount'));
      if (window.GaiaPiWindows) window.GaiaPiWindows.mount(document.getElementById('sn-pi-win'));
      if (window.GaiaPiSenses) window.GaiaPiSenses.mount(document.getElementById('sn-pi-globe'));
      return;
    }
    if (tab === 'membrane') {
      stage.innerHTML = `<div id="sn-perm-mount"></div><div id="sn-membrane-earth"></div><div class="sn-box">${d.hex_membrane_svg || ''}</div>${Vine ? Vine.render(d) : ''}`;
      if (window.GaiaPerm) window.GaiaPerm.mount(document.getElementById('sn-perm-mount'));
      if (window.GaiaMembraneEarth) window.GaiaMembraneEarth.mount(document.getElementById('sn-membrane-earth'));
      return;
    }
    if (tab === 'research') {
      stage.innerHTML = `<div class="sn-box"><h3><span>🔬 research · Anderson-QS living (no HTML iframe)</span></h3><div class="sn-kv">Gonzales / LTEE live on the TRANS inner membrane, not in this CIS pane.</div></div><div id="sn-anderson-mount"></div>`;
      if (window.GaiaAndersonRebalance) window.GaiaAndersonRebalance.mount(document.getElementById('sn-anderson-mount'));
      return;
    }
    if (tab === 'resume') {
      document.documentElement.dataset.face = 'human';
      stage.innerHTML = `<div id="sn-resume-mount"></div>`;
      if (window.GaiaResumeTrace) window.GaiaResumeTrace.mount(document.getElementById('sn-resume-mount'));
      return;
    }
    if (tab === 'maze' || tab === 'talos' || tab === 'minotaur' || tab === 'labyrinth' || tab === 'bingo') {
      stage.innerHTML = `<div id="sn-maze-mount"></div>`;
      const go = () => window.GaiaTalosMaze && window.GaiaTalosMaze.mount(document.getElementById('sn-maze-mount'));
      if (window.GaiaTalosMaze) go(); else setTimeout(go, 160);
      return;
    }
    if (tab === 'watering' || tab === 'water' || tab === 'pool' || tab === 'neutrino') {
      stage.innerHTML = `<div id="sn-water-mount"></div>`;
      const go = () => window.GaiaWateringHole && window.GaiaWateringHole.mount(document.getElementById('sn-water-mount'));
      if (window.GaiaWateringHole) go(); else setTimeout(go, 160);
      return;
    }
    if (tab === 'chipmunk') {
      stage.innerHTML = `<div class="sn-box"><h3><span>🐿️ chipmunk · heard in HUD, staged in membrane</span></h3><div class="sn-kv">Big Band / VPS chairs are periplasm (cellMembrane). This pane hears beat/breath via the mic hook, no blank iframe.</div></div>`;
    }
  }

  window.GaiaSensesViews = { renderPane };
})();
