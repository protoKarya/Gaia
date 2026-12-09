/**
 * campfire-stories — Travelers around the fire · NOW · NEARBY · PATH (RNA).
 * Protein: emitted/campfire-stories.js
 */
// @ts-nocheck
import { register } from "../amalgam-bus";
import { STACK_LAW } from "../types/common";

function card(t) {
    const trail = (t.paths || []).slice(0, 4).join(' → ') || 'the path';
    const ret = t.returns ? ` · return ${t.returns}` : '';
    return `<div class="sn-box"><b>${t.archetype || 'traveler'}</b> · ${t.veil || 'π'} · ${t.where || 'WAN'}${ret}<div class="text-muted">${trail}</div></div>`;
  }
  function mount(el) {
    if (!el) return;
    el.innerHTML = '<b>CAMPFIRE</b><p>who sits here now…</p>';
    const here = location.pathname || '/';
    let hud = (location.hostname || '').indexOf('github.io') >= 0 ? 'https://hud.primals.eco' : '';
    Promise.all([
      fetch(hud + '/api/campfire', { cache: 'no-store', mode: 'cors' }).then((r) => r.json()).catch(() => ({})),
      fetch(hud + '/api/shadow', { cache: 'no-store', mode: 'cors' }).then((r) => r.json()).catch(() => ({}))
    ]).then(([c, sh]) => {
      const now = (c.now && c.now.humans) || 0;
      const then = (c.then && c.then.humans) || 98412;
      const you = ((sh.pins || []).find((p) => p.you) || {}).cc || '';
      const near = (c.nearby || []).map((n) => {
        const mine = you && n.where === you;
        return `<span class="sn-pill"${mine ? ' style="border-color:#4ade80"' : ''}>${mine ? 'you · ' : ''}${n.where} · ${n.n}</span>`;
      }).join(' ');
      const walked = (c.paths || []).find((p) => p.why === here) || (c.paths || [])[0] || {};
      const nPath = walked.humans || 0;
      const why = walked.why || here;
      const em = c.ember || {};
      const coal = em.heat ? ` · ember <b>${em.heat}</b>${em.ready ? ' · ready' : ''}` : '';
      el.innerHTML = `<b>CAMPFIRE · NOW ${now} travelers${coal}</b>`
        + `<p>${nPath} humans have walked <code>${why}</code>${c.now && c.now.returning ? ` · ${c.now.returning} returning` : ''}</p>`
        + `<div>${near || '<span class="sn-pill">NEARBY waiting WAN country</span>'}</div>`
        + (c.stories || []).map((s) => `<p>${s.story || ''}</p>`).join('')
        + (c.travelers || []).map(card).join('')
        + `<p class="text-muted">then ${then} sat here · golgiBody · archetypes kept for return · never IPs · leave a hot coal</p>`
        + `<p><a class="grx-vbtn" href="https://hud.primals.eco/senses#rain">rain ↗</a> <a class="grx-vbtn" href="https://hud.primals.eco/senses#skunky">skunky ↗</a> <a class="grx-vbtn" href="https://protokarya.github.io/sporePrint/cogen/p-np-modalities/">P≠NP ↗</a></p>`;
    });
  }
  function boot() {
    const h = (location.hostname || '').toLowerCase();
    const hash = (location.hash || '').replace('#', '');
    let el = document.getElementById('sn-campfire');
    const physics = h.startsWith('spore') || h.startsWith('cogen') || h.startsWith('hypothesis') || h.startsWith('hud.');
    if (!el && physics) {
      const host = document.getElementById('sn-clutch-pane') || document.getElementById('sn-bottom') || document.querySelector('main.sn-wrap');
      if (host) { el = document.createElement('div'); el.id = 'sn-campfire'; host.appendChild(el); }
    }
    if (!el && (hash === 'skunky' || hash === 'rain' || hash === 'thymus')) {
      const stage = document.querySelector('main.sn-wrap') || document.body;
      el = document.createElement('div'); el.id = 'sn-campfire'; stage.insertBefore(el, stage.firstChild);
    }
    if (el) mount(el);
  }

const api = {
  v: 2,
  rna: true,
  mount,
  boot,
  stack: STACK_LAW,
  legacyGlobal: "GaiaCampfire",
};
register("campfire-stories", api);
(window as unknown as Record<string, unknown>).GaiaCampfire = api;
if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
else boot();
export { api as campfireStories };
