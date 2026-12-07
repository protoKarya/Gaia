/**
 * one — evolved from static/one.js (RNA).
 * Protein: emitted/one.js
 */
// @ts-nocheck
import { register } from "../amalgam-bus";
import { STACK_LAW } from "../types/common";

let boot: () => void = () => {};
(function () {
  let root = window as any;

let me = Math.random().toString(36).slice(2), chan = null, hushed = false, wait = 0, heard = [], pending = {}, carried = [];
  // IN = nestgate.io · OUT = primals.eco + primal.eco (and hud.* / www.*)
  let KIN = /^https:\/\/([\w-]+\.)*(primals\.eco|primal\.eco|nestgate\.io)$/;
  let state = {ahead: 0, place: null};
  function same(a, b) { return a === b || (!!a && !!b && a.id === b.id); }
  function clean(p) {                                                 // a place is four plain things, nothing more
    if (!p || typeof p.id !== 'string' || !/^[\w-]{1,64}$/.test(p.id) || !isFinite(p.lat) || !isFinite(p.lon)) return null;
    return {id: p.id, name: String(p.name || p.id).slice(0, 120), lat: +p.lat, lon: +p.lon};
  }
  function tell(all) {
    wait = 0;
    if (!chan || hushed) { pending = {}; return; }
    let m = {from: me};
    if (all || pending.ahead) m.ahead = state.ahead;
    if (all || pending.place) m.place = state.place;
    pending = {};
    try { chan.postMessage(m); } catch (e) {}
  }
  function kin(origin) { return origin === root.location.origin || KIN.test(origin); }
  function hand(f) {                                                  // the state, handed to one frame - only if the frame holds a page of this site
    try {
      let to = new URL(f.getAttribute('src') || '', root.location.href).origin;
      if (f.getAttribute('src') && kin(to) && f.contentWindow) f.contentWindow.postMessage({gaiaOne: {ahead: state.ahead, place: state.place}}, to);
    } catch (e) {}
  }
  function fire(changed, wasHeard) { heard.forEach(function (fn) { try { fn(state, changed, !!wasHeard); } catch (e) { if (root.console) console.error(e); } }); }
  function set(part, opts) {
    let changed = {}, any = false, quiet = opts && opts.heard;
    if (part && typeof part.ahead === 'number' && isFinite(part.ahead)) {
      let a = Math.abs(part.ahead) < 1000 ? 0 : part.ahead;
      if (a !== state.ahead) { state.ahead = a; changed.ahead = any = true; }
    }
    if (part && 'place' in part) {
      let p = clean(part.place);
      if (!same(p, state.place)) { state.place = p; changed.place = any = true; }
    }
    if (!any) return false;
    if (!quiet) { for (let k in changed) pending[k] = true; if (!wait) wait = setTimeout(tell, 80); }
    fire(changed, quiet);
    carried.forEach(hand);
    return true;
  }
  try {
    chan = new BroadcastChannel('gaia-atlas');
    chan.onmessage = function (e) {
      let d = e.data || {};
      if (d.from === me) return;
      if (d.ask) { if (!hushed && (state.ahead || state.place)) tell(true); return; }   // a face that just opened asks what the others hold
      let part = {};
      if (typeof d.ahead === 'number' && Math.abs(d.ahead - state.ahead) > 500) part.ahead = d.ahead;
      if ('place' in d) part.place = d.place;
      set(part, {heard: true});
    };
    chan.postMessage({from: me, ask: 1});
  } catch (e) { chan = null; }
  if (root.addEventListener && root.parent && root.parent !== root) root.addEventListener('message', function (e) {   // in a frame: the page that holds it hands the state in
    let d = e.data && e.data.gaiaOne, part = {};
    if (e.source !== root.parent || !kin(e.origin) || !d || typeof d !== 'object') return;
    if (typeof d.ahead === 'number') part.ahead = d.ahead;
    if ('place' in d) part.place = d.place;
    set(part, {heard: true});
  });
  root.gaiaOne = {
    id: me, state: state, set: set,
    on: function (fn) { heard.push(fn); },
    hush: function (on) { hushed = !!on; },
    carry: function (f) { if (carried.indexOf(f) < 0) { carried.push(f); f.addEventListener('load', function () { hand(f); }); } hand(f); },
    now: function () { return Date.now() + state.ahead; }
  };

  if (typeof init === "function") boot = init;
  else if (typeof set === "function") boot = set;
})();
const api = { v: 2, rna: true, boot: () => { try { boot(); } catch (e) {} }, stack: STACK_LAW };
register("one", api);
if (typeof document !== "undefined") {
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", () => api.boot());
  else api.boot();
}
export { api as one };
