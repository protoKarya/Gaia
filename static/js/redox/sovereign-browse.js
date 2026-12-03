// sovereign-browse.js — membrane browser · LAN/WAN/local mirrors · not a Blink rewrite (<120L)
(function () {
  'use strict';
  if (window.GaiaSovereignBrowse) return;

  var LAW = 'eat the role of the browser for Gaia faces · Chromium/Firefox/Edge become optional render pods';
  var CAT = '/lan-wan-hud-mirror.json';
  var ALT = '/static/lan-wan-hud-mirror.json';

  function $(id) { return document.getElementById(id); }

  function poreUrl(face, path) {
    face = (face || 'hud.primals.eco').replace(/^https?:\/\//, '').split('/')[0];
    path = path || '/';
    if (path.charAt(0) !== '/') path = '/' + path;
    return '/as/' + face + path;
  }

  function chip(m) {
    var lan = m.lan ? '<a class="grx-vbtn" href="' + m.lan + '" data-mirror="lan">' + m.id + ' · LAN</a>' : '';
    var wan = m.wan ? '<a class="grx-vbtn" href="' + m.wan + '" data-mirror="wan" target="_blank" rel="noopener">' + m.id + ' · WAN</a>' : '';
    var loc = m.local ? '<button type="button" class="grx-vbtn" data-local="' + m.local + '">' + m.id + ' · local</button>' : '';
    return '<div class="sn-box" style="margin:6px 0"><b>' + m.id + '</b> ' + lan + ' ' + wan + ' ' + loc +
      (m.note ? '<p class="text-muted">' + m.note + '</p>' : '') + '</div>';
  }

  function go(url) {
    var pore = $('sn-pore');
    var addr = $('sn-browse-addr');
    if (addr) addr.value = url;
    if (pore) pore.src = url;
  }

  function mount(host) {
    if (!host) return;
    host.innerHTML =
      '<div class="sn-box" style="border-color:#e0b45a55">' +
      '<h3><span>SOVEREIGN BROWSE</span><span class="sn-pill">LAN ⟂ WAN ⟂ local</span></h3>' +
      '<p class="text-muted">' + LAW + '</p>' +
      '<form id="sn-browse-form" style="display:flex;gap:8px;flex-wrap:wrap;margin:8px 0">' +
      '<input id="sn-browse-face" placeholder="hud.primals.eco" value="hud.primals.eco" style="min-width:12rem;flex:1"/>' +
      '<input id="sn-browse-path" placeholder="/senses" value="/senses" style="min-width:8rem;flex:1"/>' +
      '<button class="grx-vbtn active">Walk /as/</button></form>' +
      '<input id="sn-browse-addr" readonly style="width:100%;margin:4px 0;opacity:.8"/>' +
      '<iframe id="sn-pore" class="sn-frame" style="width:100%;min-height:70vh;border:1px solid #e0b45a55;border-radius:8px;background:#050302" title="Gaia pore"></iframe>' +
      '<div id="sn-browse-mirrors"></div>' +
      '<div class="sn-box" style="margin-top:8px"><b>RENDER PODS · compare</b>' +
      '<p class="text-muted">Chromium + Mozilla as scaffolds under the membrane — not DRM jailbreaks.</p>' +
      '<button type="button" class="grx-vbtn" id="sn-pod-membrane">membrane pore</button> ' +
      '<button type="button" class="grx-vbtn" id="sn-pod-chromium">open Chromium/WebView</button> ' +
      '<button type="button" class="grx-vbtn" id="sn-pod-mozilla">open Firefox/Mozilla</button> ' +
      '<a class="grx-vbtn" href="/browse/compare">compare desk ↗</a></div>' +
      '<p><a class="grx-vbtn" href="/senses">HUD</a> <a class="grx-vbtn" href="/api/browse">/api/browse</a> ' +
      '<a class="grx-vbtn" href="https://hud.primals.eco/senses">WAN mirror ↗</a></p></div>';

    var form = $('sn-browse-form');
    if (form) form.onsubmit = function (e) {
      e.preventDefault();
      go(poreUrl($('sn-browse-face').value, $('sn-browse-path').value));
      return false;
    };

    function absNow() {
      var a = $('sn-browse-addr');
      var u = (a && a.value) || poreUrl('hud.primals.eco', '/senses');
      if (u.indexOf('http') === 0) return u;
      return location.origin + u;
    }
    function openPod(which) {
      var u = absNow();
      if (which === 'membrane') { go(u.replace(location.origin, '') || u); return; }
      // scaffold launch: OS browser pods — ungoogled/Chromium vs Firefox for compare
      window.open(u, 'gaia-pod-' + which);
    }
    if ($('sn-pod-membrane')) $('sn-pod-membrane').onclick = function () { openPod('membrane'); };
    if ($('sn-pod-chromium')) $('sn-pod-chromium').onclick = function () { openPod('chromium'); };
    if ($('sn-pod-mozilla')) $('sn-pod-mozilla').onclick = function () { openPod('mozilla'); };

    Promise.all([
      fetch(CAT, { cache: 'no-store' }).then(function (r) { return r.ok ? r.json() : null; }).catch(function () { return null; }),
      fetch(ALT, { cache: 'no-store' }).then(function (r) { return r.ok ? r.json() : null; }).catch(function () { return null; }),
      fetch('/api/browse', { cache: 'no-store' }).then(function (r) { return r.ok ? r.json() : null; }).catch(function () { return null; })
    ]).then(function (xs) {
      var cat = xs[2] || xs[0] || xs[1] || { mirrors: [] };
      var box = $('sn-browse-mirrors');
      if (box) box.innerHTML = '<b>MIRRORS</b>' + (cat.mirrors || []).map(chip).join('');
      box && box.querySelectorAll('[data-local]').forEach(function (btn) {
        btn.onclick = function () { go(btn.getAttribute('data-local')); };
      });
      go(poreUrl('hud.primals.eco', '/senses'));
    });
  }

  function boot() {
    var el = $('sn-sovereign-browse') || $('sn-pore') && $('sn-pore').closest('main');
    if ($('sn-sovereign-browse')) mount($('sn-sovereign-browse'));
    else if (location.pathname.replace(/\/$/, '') === '/browse') {
      var main = document.querySelector('main.sn-wrap') || document.body;
      var host = document.createElement('div');
      host.id = 'sn-sovereign-browse';
      main.appendChild(host);
      mount(host);
    }
  }

  window.GaiaSovereignBrowse = { mount: mount, poreUrl: poreUrl, law: LAW, boot: boot };
  window.GaiaNestBrowser = window.GaiaSovereignBrowse;
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
