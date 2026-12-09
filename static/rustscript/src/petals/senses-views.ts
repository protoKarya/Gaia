/**
 * senses-views — HUD stage panes · LITHO + membrane petals (rustScript).
 * MEITOU round. Protein twin: static/js/redox/senses-shell.js
 */
import { register } from '../amalgam-bus';

type W = Record<string, { mount?: (el: HTMLElement | null) => void; render?: (d: unknown) => string } | undefined>;
const win = (): W => window as unknown as W;

function atHome(el: HTMLElement | null): void {
  if (!el) return;
  const ath = win().GaiaAtHome;
  if (ath && ath.mount) { ath.mount(el); return; }
  el.innerHTML =
    '<div class="sn-box" style="border-color:#58a6ff66"><h3><span>GAIA@HOME</span><span style="display:flex;gap:6px;flex-wrap:wrap">' +
    '<a class="grx-vbtn" href="/senses?at=home#membrane">@home</a><a class="grx-vbtn" href="/static/dual-ide.htm">dual IDE ↗</a></span></h3>' +
    '<p class="sn-kv">@ on blue bubble · OUTER cube · INNER ☮ · gates</p><div id="rr-cube" data-geom="outer-cube-inner-peace"></div></div>';
  win().GaiaRrCube?.mount?.(document.getElementById('rr-cube'));
}

function live(el: HTMLElement | null): void {
  if (el) win().GaiaGlobeLiveFeeds?.mount?.(el);
}

function mountIf(id: string, g: string): void {
  const el = document.getElementById(id);
  const api = win()[g];
  if (el && api && api.mount) api.mount(el);
}

function nestedFrame(): boolean {
  try {
    const q = new URLSearchParams(location.search || '');
    if (q.get('embed') === '1' || q.get('in') === 'hud') return true;
    return window.self !== window.top;
  } catch { return true; }
}

export function renderPane(tab: string, data: Record<string, unknown> | null | undefined, stage: HTMLElement | null): void {
  if (!stage) return;
  const d = data || {};
  const Vine = win().GaiaVineGossipDeck;
  if (tab === 'desks' || tab === 'desk' || tab === 'litho' || tab === 'ide') {
    // Flat desk at layer null — never iframe /ide into itself (nest resolve/disclose)
    stage.innerHTML =
      '<div class="sn-box" style="border-color:#3aa0ff;margin-bottom:8px" data-nest-layer="null">' +
      '<h3><span>LITHO DESK · LAYER NULL</span>' +
      '<span style="display:flex;gap:6px;flex-wrap:wrap">' +
      '<span class="grx-vbtn active" data-nest-disclose="1" title="always layer null">null</span>' +
      '<a class="grx-vbtn" href="/static/dual-ide.htm">dual IDE ↗</a>' +
      '<a class="grx-vbtn" href="/senses#skunky">gossip</a></span></h3>' +
      '<p class="sn-kv">tabs move the HUD · nest resolves + discloses · no window-in-window' +
      (nestedFrame() ? ' · disclosed from nest' : '') + '</p>' +
      '<div id="biome-heart"></div><div id="outer-heart"></div><div id="ν-pass"></div>' +
      '<div id="rr-cube" data-geom="outer-cube-inner-peace"></div><div id="sn-campfire"></div>' +
      '<div id="sn-ide-tri"></div><div id="sn-litho-desk"></div></div>' +
      '<div id="sn-desks-mount" style="margin-top:10px"></div>';
    'biome-heart:GaiaBiomeHeart,outer-heart:GaiaOuterHeart,ν-pass:GaiaNeutrinoPass,rr-cube:GaiaRrCube,sn-campfire:GaiaCampfire,sn-ide-tri:GaiaIdeTri,sn-litho-desk:GaiaLithoDesk,sn-desks-mount:GaiaDesksEyes'
      .split(',').forEach((p) => { const x = p.split(':'); mountIf(x[0], x[1]); });
    const Nest = (window as unknown as { GaiaNest?: { resolve?: () => void } }).GaiaNest;
    if (Nest && Nest.resolve) Nest.resolve();
    return;
  }
  if (tab === 'skunky' || tab === 'senses') {
    stage.innerHTML = '<div id="sn-campfire"></div>' + (Vine?.render ? Vine.render(d) : '') +
      '<div class="sn-grid2"><div class="sn-box">' + (String(d.hex_membrane_svg || '<img src="/api/membrane/svg" style="width:100%" alt="19-Hex Membrane"/>')) +
      '</div><div class="sn-box">' + (String(d.solar_atlas_svg || '<img src="/api/atlas/svg" style="width:100%" alt="Solar Atlas"/>')) + '</div></div>';
    mountIf('sn-campfire', 'GaiaCampfire'); return;
  }
  if (tab === 'mesh' || tab === 'crosstalk') { stage.innerHTML = '<div id="sn-mesh-mount"></div>'; mountIf('sn-mesh-mount', 'GaiaMeshCrosstalk'); return; }
  if (tab === 'rain' || tab === 'thymus') { stage.innerHTML = '<div id="sn-rain-mount"></div>'; mountIf('sn-rain-mount', 'GaiaRainSurface'); return; }
  if (tab === 'anderson' || tab === 'research') {
    stage.innerHTML = '<div class="sn-box"><h3><span>🔬 research · Anderson-QS</span></h3></div><div id="sn-anderson-mount"></div>';
    mountIf('sn-anderson-mount', 'GaiaAndersonRebalance'); return;
  }
  if (tab === 'ectoderm') {
    stage.innerHTML = '<div id="sn-spectrum-mount"></div><div id="sn-ectoderm-mount"></div>';
    mountIf('sn-spectrum-mount', 'GaiaSpectrum'); mountIf('sn-ectoderm-mount', 'GaiaEctodermSkin'); return;
  }
  if (tab === 'layers' || tab === 'tube' || tab === 'atlas' || tab === 'globe' || tab === 'sphere' || tab === 'gis' || tab === 'athome' || tab === 'home') {
    stage.innerHTML = '<div id="sn-athome"></div><div id="sn-live-feeds"></div><div id="sn-perm-mount"></div><div id="sn-pi-win"></div><div id="sn-pi-globe"></div>';
    atHome(document.getElementById('sn-athome')); live(document.getElementById('sn-live-feeds'));
    mountIf('sn-perm-mount', 'GaiaPerm'); mountIf('sn-pi-win', 'GaiaPiWindows'); mountIf('sn-pi-globe', 'GaiaPiSenses'); return;
  }
  if (tab === 'membrane') {
    stage.innerHTML = '<div id="sn-athome"></div><div id="sn-live-feeds"></div><div id="sn-perm-mount"></div><div id="sn-membrane-earth"></div>' +
      '<div class="sn-box">' + String(d.hex_membrane_svg || '') + '</div>' + (Vine?.render ? Vine.render(d) : '');
    atHome(document.getElementById('sn-athome')); live(document.getElementById('sn-live-feeds'));
    mountIf('sn-perm-mount', 'GaiaPerm'); mountIf('sn-membrane-earth', 'GaiaMembraneEarth'); return;
  }
  if (tab === 'resume') { stage.innerHTML = '<div class="sn-box"><h3><span>📄 CV is TRANS surface</span></h3><div class="sn-kv">kevin.primals.eco is the outer face.</div></div>'; return; }
  if (tab === 'chipmunk') {
    stage.innerHTML =
      '<div class="sn-box" style="border-color:#5ab87a66;margin-bottom:8px"><h3><span>🐿️ chipmunk · membrane primal</span>' +
      '<span style="display:flex;gap:6px;flex-wrap:wrap"><a class="grx-vbtn" href="/static/chipmunk-face.htm" target="_blank" rel="noopener">full face ↗</a></span></h3></div>' +
      '<iframe id="sn-chipmunk-face" title="chipmunk membrane" src="/static/chipmunk-face.htm" style="width:100%;height:min(78vh,900px);border:1px solid #5ab87a55;border-radius:8px;background:#0d1117"></iframe>';
  }
}

const api = { renderPane, nestedFrame, legacyGlobal: 'GaiaSensesViews', v: 4, rna: true };
register('senses-views', api);
const w = window as unknown as Record<string, unknown>;
if (!w.GaiaSensesViews) w.GaiaSensesViews = api;
else Object.assign(w.GaiaSensesViews as object, api);
export { api as sensesViews };
