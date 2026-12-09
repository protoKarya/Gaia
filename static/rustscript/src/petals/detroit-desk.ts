/**
 * detroit-desk — PUBLIC TRIAD · detroit/publicRecord/defendDetroit (RNA).
 * Protein: emitted/detroit-desk.js
 */
// @ts-nocheck
import { register } from "../amalgam-bus";
import { STACK_LAW } from "../types/common";

const CSS = `#sn-detroit-triad,#sn-detroit-lib,#sn-detroit-faces{margin:.7rem 0;padding:.65rem .75rem;border:1px solid #f8717155;border-radius:12px;background:#071018cc;color:#e6d7c3;font:13px/1.45 ui-monospace,monospace}
#sn-detroit-triad b,#sn-detroit-lib b,#sn-detroit-faces b{color:#f87171;letter-spacing:.05em;display:block;margin-bottom:.35rem}
#sn-detroit-triad a,#sn-detroit-lib a,#sn-detroit-faces a{color:#86efac;display:inline-block;margin:.12rem .3rem .12rem 0}
#sn-detroit-triad .g,#sn-detroit-faces .g{display:grid;grid-template-columns:repeat(auto-fill,minmax(10.5rem,1fr));gap:.35rem}
#sn-detroit-triad .card,#sn-detroit-faces .card{border:1px solid #243044;border-radius:8px;padding:.35rem .45rem;background:#02060e}
#sn-detroit-triad .card em{color:#fca5a5;font-style:normal;font-size:11px}
#sn-detroit-ban{margin:0 0 .8rem;padding:.5rem .7rem;border:1px dashed #f87171;border-radius:10px;color:#fca5a5}`;
  function box(id) {
    let el = document.getElementById(id);
    if (el) return el;
    el = document.createElement('section'); el.id = id;
    (document.querySelector('.phi-minor, aside') || document.querySelector('main') || document.body).appendChild(el);
    return el;
  }
  function a(x) { return '<a class="grx-vbtn" href="' + x.href + '">' + (x.card || x.id) + '</a>'; }
  function paint(d) {
    const ch = d.chiasm || {};
    let ban = document.getElementById('sn-detroit-ban');
    if (!ban) {
      ban = document.createElement('p'); ban.id = 'sn-detroit-ban';
      const art = document.querySelector('.zh-body, .phi-major');
      if (art) art.insertBefore(ban, art.firstChild);
      else document.body.insertBefore(ban, document.body.firstChild);
    }
    ban.textContent = ch.artisan || 'Public record · verify everything.';
    const triad = d.public_triad || d.outer_triad || [
      { id: 'detroit', href: 'https://detroit.primals.eco/', card: 'detroit · SEO', role: 'landing' },
      { id: 'publicRecord', href: 'https://github.com/defendDetroit/publicRecord', card: 'publicRecord', role: 'evidence' },
      { id: 'defendDetroit', href: 'https://github.com/defendDetroit', card: 'defendDetroit', role: 'defense org' }
    ];
    box('sn-detroit-triad').innerHTML = '<b>PUBLIC TRIAD · SEO landing</b><div class="g">' + triad.map(function (f) {
      return '<div class="card">' + a(f) + (f.role ? '<em>' + f.role + '</em>' : '') + '</div>';
    }).join('') + '</div>';
    box('sn-detroit-lib').innerHTML = '<b>RECORD · DEFEND · THREAT · CLONE</b>' + (d.beats || []).map(function (b) {
      return '<a class="grx-vbtn" href="' + b.href + '">' + b.k + '</a> ' + b.v;
    }).join('<br>');
    box('sn-detroit-faces').innerHTML = '<b>FACES · named doors</b><div class="g">' + (d.faces || []).map(function (f) {
      return '<div class="card">' + a(f) + '</div>';
    }).join('') + '</div>';
  }
  function boot() {
    if (!document.getElementById('sn-detroit-css')) {
      const s = document.createElement('style'); s.id = 'sn-detroit-css'; s.textContent = CSS; document.head.appendChild(s);
    }
    fetch('/api/detroit', { cache: 'no-store' }).then(function (r) { return r.json(); }).then(function (d) {
      paint(d);
      const SW = window.GaiaSurfaceWalk;
      if (SW && SW.mount) SW.mount();
    }).catch(function () {
      paint({ public_triad: null, beats: [], faces: [], chiasm: {} });
      const SW = window.GaiaSurfaceWalk;
      if (SW && SW.mount) SW.mount();
    });
  }

const api = {
  v: 2,
  rna: true,
  boot,
  stack: STACK_LAW,
  legacyGlobal: "GaiaDetroitDesk",
};
register("detroit-desk", api);
(window as unknown as Record<string, unknown>).GaiaDetroitDesk = api;
if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
else boot();
export { api as detroitDesk };
