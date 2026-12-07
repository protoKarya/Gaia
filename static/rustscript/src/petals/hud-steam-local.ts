/**
 * hud-steam-local — STEAM LOCAL · water under pressure · steam:// relaunch (RNA).
 * Protein: emitted/hud-steam-local.js
 */
// @ts-nocheck
import { register } from "../amalgam-bus";
import { STACK_LAW } from "../types/common";

let LAW = 'STEAM LOCAL · water under pressure · steam:// relaunch · never kill client';
  let LIB_URL = '/static/steam-local-library.json';
  let state = {
    games: [],
    q: '',
    lastApp: null,
    launching: false,
    persona: 'Tamison'
  };

  function ensureCss() {
    let old = document.getElementById('hud-steam-local-css');
    if (old) old.remove();
    let s = document.createElement('style');
    s.id = 'hud-steam-local-css';
    s.textContent = [
      '#hud-aperture-cross .ap-steam{position:absolute;z-index:4;inset:auto 2% 2% 2%;max-height:46%;',
      'display:none;flex-direction:column;gap:6px;padding:8px 10px;border-radius:14px;',
      'background:rgba(5,8,15,.92);border:1px solid #1e3a5f;box-shadow:0 0 0 1px rgba(56,189,248,.25),0 12px 40px rgba(0,0,0,.55);',
      'font:10px/1.25 ui-monospace,monospace;color:#e2e8f0;pointer-events:auto}',
      '#hud-aperture-cross[data-unify="steam"] .ap-steam,',
      '#hud-aperture-cross[data-unify="all"] .ap-steam.show-all{display:flex}',
      '#hud-aperture-cross[data-unify="steam"] .ap-steam{inset:8% 6% 8% 6%;max-height:none}',
      '#hud-aperture-cross .ap-steam .st-head{display:flex;flex-wrap:wrap;gap:6px;align-items:center}',
      '#hud-aperture-cross .ap-steam .st-head b{color:#38bdf8;letter-spacing:.06em}',
      '#hud-aperture-cross .ap-steam .st-law{color:#86efac;font-size:9px}',
      '#hud-aperture-cross .ap-steam input[type=search]{flex:1;min-width:120px;background:#020617;border:1px solid #334155;',
      'color:#e2e8f0;border-radius:999px;padding:4px 10px;font:inherit}',
      '#hud-aperture-cross .ap-steam .st-list{overflow:auto;flex:1;min-height:0;display:flex;flex-direction:column;gap:3px}',
      '#hud-aperture-cross .ap-steam .st-row{display:flex;gap:6px;align-items:center;padding:4px 8px;border-radius:8px;',
      'border:1px solid transparent;cursor:pointer;background:rgba(15,23,42,.55)}',
      '#hud-aperture-cross .ap-steam .st-row:hover,#hud-aperture-cross .ap-steam .st-row.on{border-color:#38bdf8;background:rgba(14,165,233,.12)}',
      '#hud-aperture-cross .ap-steam .st-row .id{color:#64748b;min-width:64px}',
      '#hud-aperture-cross .ap-steam .st-row .nm{flex:1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}',
      '#hud-aperture-cross .ap-steam .st-actions{display:flex;gap:5px;flex-wrap:wrap}',
      '#hud-aperture-cross .ap-steam .st-actions button{border:1px solid #334155;background:transparent;color:#94a3b8;',
      'border-radius:999px;padding:3px 10px;font:inherit;cursor:pointer}',
      '#hud-aperture-cross .ap-steam .st-actions button.hot{border-color:#38bdf8;color:#38bdf8}',
      '#hud-aperture-cross .ap-steam .st-actions button.funk{border-color:#fde047;color:#fde047}',
      '#hud-aperture-cross .ap-steam .st-msg{color:#94a3b8;font-size:9px}',
      '#hud-aperture-cross .ap-steam .st-msg.ok{color:#86efac}',
      '#hud-aperture-cross .ap-steam .st-msg.bad{color:#f87171}'
    ].join('');
    document.head.appendChild(s);
  }

  function filtered() {
    let q = (state.q || '').toLowerCase().trim();
    let list = state.games;
    if (q) {
      list = state.games.filter(function (g) {
        return (g.name || '').toLowerCase().indexOf(q) >= 0 || String(g.appid).indexOf(q) >= 0;
      });
    }
    // RimWorld (294100) = HUD colony teacher — pin when browsing
    list = list.slice().sort(function (a, b) {
      let ap = String(a.appid) === '294100' ? 0 : 1;
      let bp = String(b.appid) === '294100' ? 0 : 1;
      return ap - bp;
    });
    return list.slice(0, 80);
  }

  function renderList(panel) {
    let list = panel.querySelector('.st-list');
    if (!list) return;
    let rows = filtered();
    list.innerHTML = rows.map(function (g) {
      let on = state.lastApp && String(state.lastApp) === String(g.appid) ? ' on' : '';
      return '<div class="st-row' + on + '" data-appid="' + g.appid + '" title="' + (g.installdir || '') + '">' +
        '<span class="id">' + g.appid + '</span>' +
        '<span class="nm">' + escapeHtml(g.name || '?') + '</span></div>';
    }).join('') || '<div class="st-msg">no games match</div>';
  }

  function escapeHtml(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c];
    });
  }

  function setMsg(panel, text, cls) {
    let m = panel.querySelector('.st-msg');
    if (!m) return;
    m.className = 'st-msg' + (cls ? ' ' + cls : '');
    m.textContent = text;
  }

  /**
   * FUNKY relaunch done RIGHT:
   *  - never taskkill steam.exe / steamservice
   *  - steam://rungameid/APPID asks the live client to (re)launch
   *  - optional soft nudge: steam://open/games then rungameid
   */
  /** Steam Frame residue: some titles stick at 1440x2560 portrait — force primary landscape via run args */
  function runUrl(appid, forceLandscape) {
    if (forceLandscape || String(appid) === '1643320') {
      // steam://run/ID//args/ — bypasses localconfig LaunchOptions (Steam wipes those live)
      return 'steam://run/' + appid + '//-ResX=2560 -ResY=1440 -Fullscreen -ForceRes/';
    }
    return 'steam://rungameid/' + appid;
  }

  function launch(appid, mode) {
    appid = String(appid || '');
    if (!appid) return;
    state.lastApp = appid;
    state.launching = true;
    let force = mode === 'funky' || appid === '1643320';
    let url = runUrl(appid, force);
    let panel = document.querySelector('#hud-aperture-cross .ap-steam');

    function clickUrl(u) {
      let a = document.createElement('a');
      a.href = u;
      a.style.display = 'none';
      document.body.appendChild(a);
      a.click();
      a.remove();
    }

    try {
      if (mode === 'funky') {
        // soft cycle · never kill steam.exe · force landscape args for Stalker-class titles
        window.location.href = 'steam://open/games';
        setTimeout(function () {
          try { clickUrl(url); } catch (_) { window.location.href = url; }
          state.launching = false;
          if (panel) setMsg(panel, 'funky relaunch → ' + url + ' · client kept alive', 'ok');
        }, 450);
        if (panel) setMsg(panel, 'funky… library then forced ResX/ResY', 'ok');
      } else {
        clickUrl(url);
        state.launching = false;
        if (panel) setMsg(panel, url + ' · no kill', 'ok');
      }
    } catch (e) {
      state.launching = false;
      if (panel) setMsg(panel, 'launch failed · is Steam running?', 'bad');
    }

    try {
      window.dispatchEvent(new CustomEvent('gaia-steam-launch', {
        detail: { appid: appid, mode: mode || 'run', url: url, law: LAW, at: Date.now() }
      }));
    } catch (_) {}

    if (panel) renderList(panel);
  }

  function ensurePanel(box) {
    let image = box.querySelector('#ap-image') || box;
    let panel = box.querySelector('.ap-steam');
    if (!panel) {
      panel = document.createElement('div');
      panel.className = 'ap-steam show-all';
      panel.setAttribute('data-law', LAW);
      panel.innerHTML =
        '<div class="st-head">' +
        '<b>STEAM LOCAL</b><span class="st-law">never kill · steam:// relaunch</span>' +
        '<input type="search" placeholder="filter library…" aria-label="filter steam games">' +
        '</div>' +
        '<div class="st-list"></div>' +
        '<div class="st-actions">' +
        '<button type="button" class="hot" data-st="run" title="steam://rungameid">RUN</button>' +
        '<button type="button" class="funk" data-st="funky" title="funky relaunch · open games then run · client stays">FUNKY RELAUNCH</button>' +
        '<button type="button" data-st="big" title="Big Picture">BIG PICTURE</button>' +
        '<button type="button" data-st="refresh" title="reload library json">refresh</button>' +
        '</div>' +
        '<div class="st-msg">loading library…</div>';
      image.appendChild(panel);

      panel.querySelector('input[type=search]').addEventListener('input', function () {
        state.q = this.value;
        renderList(panel);
      });
      panel.querySelector('.st-list').addEventListener('click', function (ev) {
        let row = ev.target.closest('[data-appid]');
        if (!row) return;
        state.lastApp = row.getAttribute('data-appid');
        renderList(panel);
      });
      panel.querySelector('.st-list').addEventListener('dblclick', function (ev) {
        let row = ev.target.closest('[data-appid]');
        if (!row) return;
        launch(row.getAttribute('data-appid'), 'run');
      });
      panel.querySelector('.st-actions').addEventListener('click', function (ev) {
        let t = ev.target.closest('[data-st]');
        if (!t) return;
        let act = t.getAttribute('data-st');
        if (act === 'refresh') { loadLibrary(panel); return; }
        if (act === 'big') {
          window.location.href = 'steam://open/bigpicture';
          setMsg(panel, 'steam://open/bigpicture', 'ok');
          return;
        }
        if (!state.lastApp) {
          setMsg(panel, 'pick a game first', 'bad');
          return;
        }
        if (act === 'funky') launch(state.lastApp, 'funky');
        else launch(state.lastApp, 'run');
      });
    }
    return panel;
  }

  function loadLibrary(panel) {
    setMsg(panel, 'loading ' + LIB_URL + '…');
    fetch(LIB_URL + '?_=' + Date.now(), { cache: 'no-store' })
      .then(function (r) { return r.json(); })
      .then(function (data) {
        state.games = (data && data.games) || [];
        state.persona = (data && data.persona) || state.persona;
        setMsg(panel, state.games.length + ' local games · ' + state.persona + ' · ' + LAW, 'ok');
        renderList(panel);
      })
      .catch(function () {
        setMsg(panel, 'library json missing · run scan or check /static/steam-local-library.json', 'bad');
      });
  }

  function ensureUnifyBtn(box) {
    let row = box.querySelector('.ap-unify-btns');
    if (!row || row.querySelector('[data-unify="steam"]')) return;
    let btn = document.createElement('button');
    btn.type = 'button';
    btn.setAttribute('data-unify', 'steam');
    btn.title = 'local Steam library · funky relaunch';
    btn.textContent = 'STEAM';
    row.appendChild(btn);
  }

  function mountIntoAperture(box) {
    if (!box) box = document.getElementById('hud-aperture-cross');
    if (!box) return null;
    ensureCss();
    ensureUnifyBtn(box);
    let panel = ensurePanel(box);
    if (!state.games.length) loadLibrary(panel);
    else renderList(panel);
    document.documentElement.dataset.steamLocal = '1';
    return panel;
  }

  function boot() {
    let n = 0;
    let t = setInterval(function () {
      let box = document.getElementById('hud-aperture-cross');
      if (box && box.querySelector('#ap-image')) {
        clearInterval(t);
        mountIntoAperture(box);
      } else if (++n > 80) clearInterval(t);
    }, 120);
    window.addEventListener('gaia-unify-one', function () {
      setTimeout(function () { mountIntoAperture(); }, 60);
    });
  }

const api = {
  v: 3,
  rna: true,
  law: LAW,
  state,
  mountIntoAperture,
  launch,
  loadLibrary,
  boot,
  stack: STACK_LAW,
  legacyGlobal: "GaiaSteamLocal",
};
register("hud-steam-local", api);
(window as unknown as Record<string, unknown>).GaiaSteamLocal = api;
if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
else boot();
export { api as hudSteamLocal };
