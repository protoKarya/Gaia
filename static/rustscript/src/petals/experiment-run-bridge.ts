/**
 * experiment-run-bridge — MEITOU RNA absorb · petal
 * Protein: emitted/experiment-run-bridge.js · run-it-back execute 027 · 2026-12-11
 * Golgi: cellMembrane/ ≡ golgiBody
 */
// @ts-nocheck
import { register } from "../amalgam-bus";

(function () {
  'use strict';
  if (window.__gaiaExpBridge) return;
  window.__gaiaExpBridge = true;

  // Same-origin first. Dual POST (primals + hud) double-wrote the same ledger.
  var ENDPOINTS = ['/api/experiments/runs'];
  // LAN heart when browser is on house mesh
  if (/^(192\.168\.|10\.|127\.)/.test(location.hostname) || location.hostname === 'localhost') {
    ENDPOINTS.unshift('http://192.168.4.114:8095/api/experiments/runs');
  }

  function uid() {
    return 'run-' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 8);
  }

  function postRun(payload) {
    payload = payload || {};
    var lab = String(payload.lab || '').trim();
    if (!lab || lab === 'unknown') return false;
    // Meta shells own their own stamping — avoid unknown/ui-click flood
    if (lab === 'experiments' && payload.kind === 'ui-click') return false;
    var body = JSON.stringify(Object.assign({
      id: uid(),
      source: 'browser',
      interaction: 'human',
      gate_hint: location.hostname
    }, payload));
    var ok = false;
    function tryAt(i) {
      if (i >= ENDPOINTS.length) return;
      var url = ENDPOINTS[i];
      try {
        fetch(url, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
          body: body,
          mode: 'cors',
          keepalive: true
        }).then(function (r) {
          if (r.ok) ok = true;
          else tryAt(i + 1);
        }).catch(function () { tryAt(i + 1); });
      } catch (e) { tryAt(i + 1); }
    }
    tryAt(0);
    try {
      window.dispatchEvent(new CustomEvent('gaia:experiment-logged', { detail: payload }));
    } catch (e) {}
    return ok;
  }

  window.gaiaExperimentRun = postRun;

  window.addEventListener('gaia:experiment-run', function (ev) {
    postRun((ev && ev.detail) || {});
  });

  function detectLab() {
    var p = (location.pathname || '').toLowerCase().replace(/\/+$/, '');
    var map = {
      '/anderson-lab': 'anderson-lab', '/anderson': 'anderson-lab',
      '/lenski': 'ltee', '/ltee': 'ltee',
      '/gonzales': 'gonzales', '/gonzalez': 'gonzales',
      '/hypothesis': 'hypothesis', '/cogen': 'cogen',
      '/bench': 'bench', '/benchscale': 'bench',
      '/reagents': 'reagents', '/agentreagents': 'reagents',
      '/lisp-desk': 'lisp-desk', '/gut-games': 'gut-games',
      '/mendeleev': 'mendeleev', '/springs': 'springs',
      '/kenshi-reborn': 'kenshi-reborn', '/play': 'play',
      '/chipmunk-song-live': 'chipmunk-song-live',
      '/corpus': 'corpus', '/luna': 'luna', '/wiki': 'wiki',
      '/primals': 'primals', '/experiments': 'experiments',
      '/footprint': 'footprint', '/gps': 'tideglass', '/tideglass': 'tideglass',
      '/enzyme': 'pnp-enzyme', '/pnp': 'pnp-enzyme', '/p-np': 'pnp-enzyme',
      '/enzyme-thesis': 'pnp-enzyme', '/barracuda': 'barracuda-zenodo'
    };
    if (map[p]) return map[p];
    for (var k in map) {
      if (p.indexOf(k) >= 0) return map[k];
    }
    if (location.hostname.indexOf('hypothesis') >= 0) return 'hypothesis';
    if (location.hostname.indexOf('cogen') >= 0) return 'cogen';
    if (location.hostname.indexOf('footprint') >= 0) return 'footprint';
    if (location.hostname.indexOf('tideglass') >= 0) return 'tideglass';
    if (location.hostname.indexOf('nestgate') >= 0 && p.indexOf('play') >= 0) return 'play';
    var h = document.querySelector('h1');
    if (h && /Anderson/i.test(h.textContent || '')) return 'anderson-lab';
    if (h && /Lenski|LTEE|evolution/i.test(h.textContent || '')) return 'ltee';
    var dl = document.body && document.body.getAttribute('data-experiment-lab');
    if (dl && dl !== 'experiments') return dl === 'anderson' ? 'anderson-lab' : dl;
    return '';
  }

  function hookAnderson() {
    var lab = 'anderson-lab';
    // page-open = interaction experiment
    postRun({
      lab: lab,
      kind: 'page-open',
      seed: String((document.getElementById('seed') || {}).value || ''),
      params_json: JSON.stringify({ hash: location.hash || '', href: location.href }),
      result_json: JSON.stringify({ event: 'open' })
    });
    if (location.hash === '#transition') {
      postRun({
        lab: lab,
        kind: 'preset-transition',
        interaction: 'human-hash',
        params_json: JSON.stringify({ preset: 'p1-three-block-sizes' }),
        result_json: JSON.stringify({ queued: true })
      });
    }
    var runBtn = document.getElementById('run');
    if (runBtn) {
      runBtn.addEventListener('click', function () {
        postRun({
          lab: lab,
          kind: 'curve-request',
          seed: String((document.getElementById('seed') || {}).value || ''),
          params_json: JSON.stringify({
            dim: (document.getElementById('dim') || {}).value,
            size: (document.getElementById('size') || {}).value,
            w0: (document.getElementById('w0') || {}).value,
            w1: (document.getElementById('w1') || {}).value,
            steps: (document.getElementById('steps') || {}).value,
            reals: (document.getElementById('reals') || {}).value
          }),
          result_json: JSON.stringify({ event: 'click-run' })
        });
      }, true);
    }
    ['p1', 'p2'].forEach(function (id) {
      var b = document.getElementById(id);
      if (b) b.addEventListener('click', function () {
        postRun({
          lab: lab,
          kind: 'preset',
          interaction: 'human',
          params_json: JSON.stringify({ preset: id }),
          result_json: JSON.stringify({ event: 'preset' })
        });
      }, true);
    });
    // when results table grows, log a completed curve summary (childList only — subtree double-fired)
    var rows = document.getElementById('rows');
    if (rows && window.MutationObserver) {
      var last = 0;
      var pending = null;
      function flush() {
        pending = null;
        var n = rows.querySelectorAll('tr').length;
        if (n <= last) return;
        last = n;
        var cells = rows.querySelectorAll('tr:last-child td');
        var vals = [];
        cells.forEach(function (c) { vals.push((c.textContent || '').trim()); });
        if (vals.length < 3) return;
        var mean = parseFloat(vals[2]);
        var W = parseFloat(vals[1]);
        var err = parseFloat(vals[3]);
        var lattices = parseInt(vals[4], 10);
        var ratios = parseInt(vals[5], 10);
        var seconds = parseFloat(vals[6]) || 0;
        if (!(mean >= 0)) return;
        postRun({
          lab: lab,
          kind: 'curve-result',
          seed: String((document.getElementById('seed') || {}).value || ''),
          params_json: JSON.stringify({
            curve: vals[0], W: W, mean_ratio: mean, err: err,
            lattices: lattices, ratios: ratios, seconds: seconds, row: vals
          }),
          result_json: JSON.stringify({
            curve: vals[0],
            W: W,
            mean_ratio: mean,
            mean: mean,
            err: err,
            lattices: lattices,
            ratios: ratios,
            seconds: seconds,
            regime: mean > 0.45 ? 'spread' : 'localized'
          }),
          seconds: seconds
        });
      }
      new MutationObserver(function () {
        if (pending) return;
        pending = setTimeout(flush, 40);
      }).observe(rows, { childList: true });
    }
  }

  function hookGeneric(lab) {
    postRun({
      lab: lab,
      kind: 'page-open',
      params_json: JSON.stringify({ href: location.href, hash: location.hash || '' }),
      result_json: JSON.stringify({ event: 'open' })
    });
    document.addEventListener('click', function (ev) {
      var t = ev.target;
      if (!t || !t.closest) return;
      var btn = t.closest('button,a.gaia-exp,[data-experiment]');
      if (!btn) return;
      postRun({
        lab: lab,
        kind: 'ui-click',
        params_json: JSON.stringify({
          id: btn.id || '',
          text: (btn.textContent || '').trim().slice(0, 80),
          data: btn.getAttribute('data-experiment') || ''
        }),
        result_json: JSON.stringify({ event: 'click' })
      });
    }, true);
  }

  function boot() {
    var lab = detectLab();
    // petals that stamp their own runs — skip bridge page-open/ui-click spam
    if (lab === 'anderson-lab') hookAnderson();
    else if (
      lab === 'tideglass' ||
      lab === 'experiments' ||
      lab === 'tideglass-redox' ||
      lab === 'tideglass-gis' ||
      lab === 'tideglass-live' ||
      /^tideglass-/.test(lab) ||
      lab === 'barracuda-zenodo' ||
      /^barracuda-/.test(lab) ||
      lab === 'pnp-enzyme' ||
      /^pnp-enzyme/.test(lab) ||
      /^pnp-gen-/.test(lab) ||
      /^pnp-verify-/.test(lab)
    ) return;
    else if (lab) hookGeneric(lab);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();


try { register("experiment-run-bridge", { rna: true, v: 1, kind: "petal" }); } catch (e) { /* */ }