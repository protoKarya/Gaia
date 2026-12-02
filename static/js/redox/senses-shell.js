// redox/senses-shell.js — HUD stage panes · LITHO + membrane petals (<100L)
(function () {
  if (window.GaiaSensesViews) return;

  function atHome(el) {
    if (!el) return;
    if (window.GaiaAtHome && window.GaiaAtHome.mount) return window.GaiaAtHome.mount(el);
    el.innerHTML = '<div class="sn-box" style="border-color:#58a6ff66"><h3><span>GAIA@HOME</span>' +
      '<span style="display:flex;gap:6px;flex-wrap:wrap"><a class="grx-vbtn" href="/senses?at=home#membrane">@home</a>' +
      '<a class="grx-vbtn" href="/static/dual-ide.htm">dual IDE ↗</a>' +
      '<a class="grx-vbtn" href="/static/cf-rr-cube.json" target="_blank" rel="noopener">▣ outer · ☮ inner ↗</a></span></h3>' +
      '<p class="sn-kv">@ on blue bubble · OUTER cube · INNER ☮ tesseract · gates</p>' +
      '<div id="rr-cube" data-geom="outer-cube-inner-peace"></div></div>';
    if (window.GaiaRrCube) window.GaiaRrCube.mount(document.getElementById('rr-cube'));
  }

  function live(el) {
    if (el && window.GaiaGlobeLiveFeeds) window.GaiaGlobeLiveFeeds.mount(el);
  }

  function renderPane(tab, data, stage) {
    if (!stage) return;
    const d = data || {};
    const Vine = window.GaiaVineGossipDeck;

    if (tab === 'desks' || tab === 'desk' || tab === 'litho' || tab === 'ide') {
      stage.innerHTML =
        '<div class="sn-box" style="border-color:#3aa0ff;margin-bottom:8px"><h3><span>LITHO DESK · INSIDE THE HUD</span>' +
        '<span style="display:flex;gap:6px;flex-wrap:wrap"><a class="grx-vbtn active" href="/ide">open full ↗</a>' +
        '<a class="grx-vbtn" href="/static/dual-ide.htm">dual IDE ↗</a>' +
        '<a class="grx-vbtn" href="/static/cf-rr-cube.json" target="_blank" rel="noopener">▣ outer · ☮ ↗</a>' +
        '<a class="grx-vbtn" href="/senses#skunky">gossip</a></span></h3>' +
        '<div class="sn-kv" style="color:#e0b45a;margin-bottom:6px">OUTER cube · INNER ☮ tesseract · litho desk</div>' +
        '<div id="biome-heart"></div><div id="rr-cube" data-geom="outer-cube-inner-peace"></div><div id="sn-campfire"></div><div id="sn-ide-tri"></div></div>' +
        '<iframe id="sn-litho-frame" title="LITHO DESK" src="/ide?embed=1&in=hud" style="width:100%;height:min(72vh,820px);border:1px solid #e0b45a55;border-radius:8px;background:#050302"></iframe>' +
        '<div id="sn-desks-mount" style="margin-top:10px"></div>';
      if (window.GaiaBiomeHeart) window.GaiaBiomeHeart.mount(document.getElementById('biome-heart'));
      if (window.GaiaRrCube) window.GaiaRrCube.mount(document.getElementById('rr-cube'));
      if (window.GaiaCampfire) window.GaiaCampfire.mount(document.getElementById('sn-campfire'));
      if (window.GaiaIdeTri) window.GaiaIdeTri.mount(document.getElementById('sn-ide-tri'));
      if (window.GaiaDesksEyes) window.GaiaDesksEyes.mount(document.getElementById('sn-desks-mount'));
      return;
    }
    if (tab === 'skunky' || tab === 'senses') {
      stage.innerHTML = '<div id="sn-campfire"></div>' + (Vine ? Vine.render(d) : '') +
        '<div class="sn-grid2"><div class="sn-box">' + (d.hex_membrane_svg || '<img src="/api/membrane/svg" style="width:100%" alt="19-Hex Membrane"/>') +
        '</div><div class="sn-box">' + (d.solar_atlas_svg || '<img src="/api/atlas/svg" style="width:100%" alt="Solar Atlas"/>') + '</div></div>';
      if (window.GaiaCampfire) window.GaiaCampfire.mount(document.getElementById('sn-campfire'));
      return;
    }
    if (tab === 'mesh' || tab === 'crosstalk') {
      stage.innerHTML = '<div id="sn-mesh-mount"></div>';
      if (window.GaiaMeshCrosstalk) window.GaiaMeshCrosstalk.mount(document.getElementById('sn-mesh-mount'));
      return;
    }
    if (tab === 'rain' || tab === 'thymus') {
      stage.innerHTML = '<div id="sn-rain-mount"></div>';
      if (window.GaiaRainSurface) window.GaiaRainSurface.mount(document.getElementById('sn-rain-mount'));
      return;
    }
    if (tab === 'anderson' || tab === 'research') {
      stage.innerHTML = '<div class="sn-box"><h3><span>🔬 research · Anderson-QS</span></h3></div><div id="sn-anderson-mount"></div>';
      if (window.GaiaAndersonRebalance) window.GaiaAndersonRebalance.mount(document.getElementById('sn-anderson-mount'));
      return;
    }
    if (tab === 'ectoderm') {
      stage.innerHTML = '<div id="sn-spectrum-mount"></div><div id="sn-ectoderm-mount"></div>';
      if (window.GaiaSpectrum) window.GaiaSpectrum.mount(document.getElementById('sn-spectrum-mount'));
      if (window.GaiaEctodermSkin) window.GaiaEctodermSkin.mount(document.getElementById('sn-ectoderm-mount'));
      return;
    }
    if (tab === 'layers' || tab === 'tube' || tab === 'atlas' || tab === 'globe' || tab === 'sphere' || tab === 'gis' || tab === 'athome' || tab === 'home') {
      stage.innerHTML = '<div id="sn-athome"></div><div id="sn-live-feeds"></div><div id="sn-perm-mount"></div><div id="sn-pi-win"></div><div id="sn-pi-globe"></div>';
      atHome(document.getElementById('sn-athome'));
      live(document.getElementById('sn-live-feeds'));
      if (window.GaiaPerm) window.GaiaPerm.mount(document.getElementById('sn-perm-mount'));
      if (window.GaiaPiWindows) window.GaiaPiWindows.mount(document.getElementById('sn-pi-win'));
      if (window.GaiaPiSenses) window.GaiaPiSenses.mount(document.getElementById('sn-pi-globe'));
      return;
    }
    if (tab === 'membrane') {
      stage.innerHTML = '<div id="sn-athome"></div><div id="sn-live-feeds"></div><div id="sn-perm-mount"></div><div id="sn-membrane-earth"></div>' +
        '<div class="sn-box">' + (d.hex_membrane_svg || '') + '</div>' + (Vine ? Vine.render(d) : '');
      atHome(document.getElementById('sn-athome'));
      live(document.getElementById('sn-live-feeds'));
      if (window.GaiaPerm) window.GaiaPerm.mount(document.getElementById('sn-perm-mount'));
      if (window.GaiaMembraneEarth) window.GaiaMembraneEarth.mount(document.getElementById('sn-membrane-earth'));
      return;
    }
    if (tab === 'resume') {
      stage.innerHTML = '<div class="sn-box"><h3><span>📄 CV is TRANS surface</span></h3><div class="sn-kv">kevin.primals.eco is the outer face.</div></div>';
      return;
    }
    if (tab === 'chipmunk') {
      stage.innerHTML =
        '<div class="sn-box" style="border-color:#5ab87a66;margin-bottom:8px"><h3><span>🐿️ chipmunk · membrane primal</span>' +
        '<span style="display:flex;gap:6px;flex-wrap:wrap"><a class="grx-vbtn" href="/static/chipmunk-face.htm" target="_blank" rel="noopener">full face ↗</a>' +
        '<a class="grx-vbtn" href="/static/dual-ide.htm">dual IDE ↗</a></span></h3>' +
        '<p class="sn-kv">π-ring · sort · braids · campfire · live gate at home</p></div>' +
        '<iframe id="sn-chipmunk-face" title="chipmunk membrane" src="/static/chipmunk-face.htm" style="width:100%;height:min(78vh,900px);border:1px solid #5ab87a55;border-radius:8px;background:#0d1117"></iframe>';
    }
  }

  window.GaiaSensesViews = { renderPane: renderPane };
})();
