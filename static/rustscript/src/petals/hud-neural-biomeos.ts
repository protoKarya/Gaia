/**
 * hud-neural-biomeos — NUCLEUS · Neural API + biomeOS (RNA).
 * Protein: emitted/hud-neural-biomeos.js
 */
// @ts-nocheck
import { register } from "../amalgam-bus";
import { STACK_LAW } from "../types/common";

let ROOT = '/api/neural';
  let pollMs = 8000;
  let timer = null;
  let last = null;

  function $(sel, el) { return (el || document).querySelector(sel); }

  function fetchJson(url, opt) {
    return fetch(url, Object.assign({ credentials: 'same-origin', cache: 'no-store' }, opt || {}))
      .then(function (r) { return r.json(); });
  }

  function status() {
    return fetchJson(ROOT + '/status');
  }

  function rpc(method, params) {
    return fetchJson(ROOT + '/rpc', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ method: method, params: params || {} })
    });
  }

  function pill(ok, label) {
    let c = ok ? '#4ade80' : '#f87171';
    return '<span style="display:inline-flex;align-items:center;gap:5px;padding:2px 8px;border:1px solid ' +
      c + '55;border-radius:999px;color:' + c + ';font-size:10px;letter-spacing:.04em">' +
      '<i style="width:6px;height:6px;border-radius:50%;background:' + c + ';display:inline-block"></i>' +
      label + '</span>';
  }

  function primalRow(p) {
    let alive = !!(p && (p.alive || p.state === 'active'));
    let name = (p && (p.primal || p.name || p.id)) || '?';
    let pid = (p && p.pid) || (p && p.details && p.details.pid) || '';
    return '<div style="display:flex;justify-content:space-between;gap:8px;padding:3px 0;border-bottom:1px solid #1e293b44">' +
      '<span style="color:' + (alive ? '#86efac' : '#64748b') + '">' + name + '</span>' +
      '<span style="color:#64748b;font-size:10px">' + (alive ? 'ACTIVE' : '—') +
      (pid ? ' · ' + pid : '') + '</span></div>';
  }

  function render(host, data) {
    if (!host || !data) return;
    last = data;
    let ok = !!data.ok;
    let mode = data.mode || (data.health && data.health.mode) || '?';
    let healthy = data.primals_healthy != null ? data.primals_healthy : (data.lifecycle && data.lifecycle.healthy);
    let count = data.primals_count != null ? data.primals_count : (data.lifecycle && data.lifecycle.count);
    let caps = data.registered_capabilities != null ? data.registered_capabilities :
      (data.capabilities && data.capabilities.count);
    let providers = data.providers;
    let life = (data.lifecycle && data.lifecycle.primals) || [];
    let pids = data.pids || [];
    let rows = life.length ? life : pids;

    host.innerHTML =
      '<div class="nb-head" style="display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin-bottom:8px">' +
        '<strong style="color:#fde047;letter-spacing:.08em">NUCLEUS · Neural API</strong>' +
        pill(ok, ok ? 'LIVE' : 'DOWN') +
        pill(String(mode).toLowerCase().indexOf('coord') >= 0, String(mode)) +
        '<span style="margin-left:auto;color:#64748b;font-size:10px">:31415 · gaia-pi · polaris</span>' +
      '</div>' +
      '<div class="nb-stats" style="display:grid;grid-template-columns:repeat(auto-fit,minmax(110px,1fr));gap:6px;margin-bottom:10px">' +
        '<div style="border:1px solid #334155;border-radius:8px;padding:6px 8px"><div style="color:#64748b;font-size:9px">PRIMALS</div><div style="color:#e2e8f0;font-size:16px">' +
          (healthy != null ? healthy + '/' + (count || '?') : (data.pids_alive || 0) + '/' + (data.pids_total || 0)) +
        '</div></div>' +
        '<div style="border:1px solid #334155;border-radius:8px;padding:6px 8px"><div style="color:#64748b;font-size:9px">CAPABILITIES</div><div style="color:#e2e8f0;font-size:16px">' +
          (caps != null ? caps : '—') +
        '</div></div>' +
        '<div style="border:1px solid #334155;border-radius:8px;padding:6px 8px"><div style="color:#64748b;font-size:9px">PROVIDERS</div><div style="color:#e2e8f0;font-size:16px">' +
          (providers != null ? providers : '—') +
        '</div></div>' +
      '</div>' +
      '<div class="nb-actions" style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:8px">' +
        '<button type="button" data-nb="rescan" style="font:inherit;color:#7dd3fc;background:transparent;border:1px solid #38bdf855;border-radius:999px;padding:3px 10px;cursor:pointer">topology.rescan</button>' +
        '<button type="button" data-nb="caps" style="font:inherit;color:#86efac;background:transparent;border:1px solid #4ade8055;border-radius:999px;padding:3px 10px;cursor:pointer">capabilities.list</button>' +
        '<button type="button" data-nb="graphs" style="font:inherit;color:#fde047;background:transparent;border:1px solid #fde04755;border-radius:999px;padding:3px 10px;cursor:pointer">graph.list</button>' +
        '<button type="button" data-nb="refresh" style="font:inherit;color:#94a3b8;background:transparent;border:1px solid #334155;border-radius:999px;padding:3px 10px;cursor:pointer">refresh</button>' +
      '</div>' +
      '<div class="nb-out" style="max-height:9rem;overflow:auto;font-size:10px;color:#94a3b8;background:#020617;border:1px solid #1e293b;border-radius:8px;padding:6px 8px;margin-bottom:8px;white-space:pre-wrap"></div>' +
      '<div class="nb-primals" style="max-height:14rem;overflow:auto">' +
        rows.map(primalRow).join('') +
      '</div>';

    host.onclick = function (ev) {
      let t = ev.target.closest('[data-nb]');
      if (!t) return;
      let act = t.getAttribute('data-nb');
      let out = host.querySelector('.nb-out');
      if (act === 'refresh') { refresh(host); return; }
      let method = act === 'rescan' ? 'topology.rescan' : act === 'caps' ? 'capabilities.list' : act === 'graphs' ? 'graph.list' : null;
      if (!method) return;
      if (out) out.textContent = 'calling ' + method + '…';
      rpc(method, {}).then(function (r) {
        if (out) out.textContent = JSON.stringify(r.result || r, null, 2).slice(0, 4000);
        if (act === 'rescan') refresh(host);
      }).catch(function (e) {
        if (out) out.textContent = String(e);
      });
    };
  }

  function refresh(host) {
    status().then(function (data) { render(host, data); })
      .catch(function (e) {
        render(host, { ok: false, mode: 'unreachable', health_error: String(e), pids: [], lifecycle: { primals: [] } });
      });
  }

  function mount(host) {
    if (!host) return { ok: false };
    host.dataset.petal = 'neural-biomeos';
    host.setAttribute('aria-label', 'FULL Neural API + biomeOS');
    host.style.cssText = (host.style.cssText || '') +
      ';border:1px solid #334155;border-radius:12px;padding:10px 12px;background:rgba(7,10,18,.92);backdrop-filter:blur(8px);color:#e2e8f0;font:12px/1.35 ui-monospace,SFMono-Regular,Menlo,monospace';
    refresh(host);
    if (timer) clearInterval(timer);
    timer = setInterval(function () { refresh(host); }, pollMs);
    return { ok: true };
  }

  function ensurePanel() {
    let host = document.getElementById('hud-neural-biomeos');
    if (!host) {
      host = document.createElement('div');
      host.id = 'hud-neural-biomeos';
      host.className = 'hud-neural-biomeos';
      let bar = document.querySelector('.bar') || document.body;
      if (bar && bar.parentNode) {
        let wrap = document.createElement('div');
        wrap.id = 'hud-neural-wrap';
        wrap.style.cssText = 'position:relative;z-index:35;padding:8px 10px;border-bottom:1px solid #1e293b;background:rgba(3,5,10,.88)';
        wrap.appendChild(host);
        if (bar.nextSibling) bar.parentNode.insertBefore(wrap, bar.nextSibling);
        else bar.parentNode.appendChild(wrap);
      } else {
        document.body.appendChild(host);
      }
    }
    return mount(host);
  }

  function mountIntoAperture() {
    let box = document.getElementById('hud-aperture-cross');
    let unify = box && box.querySelector('.ap-unify');
    let img = (unify) || document.getElementById('ap-image') || document.querySelector('.ap-image');
    let host = document.getElementById('pi-neural');
    if (!host) {
      host = document.createElement('section');
      host.id = 'pi-neural';
      host.className = 'pi-layer in-aperture';
      host.setAttribute('aria-label', 'NUCLEUS Neural API');
      host.style.cssText = 'overflow:auto;padding:10px;display:none';
    }
    if (img && host.parentNode !== img) img.appendChild(host);
    // top strip is redundant once aperture NUCLEUS exists — hide the double
    let wrap = document.getElementById('hud-neural-wrap');
    if (wrap && box) wrap.style.display = 'none';
    return mount(host);
  }

  window.GaiaNeuralBiomeos = api;

  // Auto-mount: prefer aperture NUCLEUS; top strip only if no Steam Frame
  function boot() {
    try {
      if (!(document.body && (document.body.getAttribute('data-face') === 'hud' || document.documentElement.getAttribute('data-pi-ide')))) return;
      let n = 0;
      let t = setInterval(function () {
        let box = document.getElementById('hud-aperture-cross');
        if (box && box.querySelector('.ap-unify, #ap-image')) {
          clearInterval(t);
          mountIntoAperture();
        } else if (++n > 40) {
          clearInterval(t);
          ensurePanel();
        }
      }, 100);
    } catch (e) {}
  }

const api = {
  v: 3,
  rna: true,
  mount,
  ensurePanel,
  mountIntoAperture,
  boot,
  last: () => last,
  stack: STACK_LAW,
  legacyGlobal: "GaiaNeuralBiomeos",
};
register("hud-neural-biomeos", api);
(window as unknown as Record<string, unknown>).GaiaNeuralBiomeos = api;
if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
else boot();
export { api as hudNeuralBiomeos };
