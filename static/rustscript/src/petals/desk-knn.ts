/**
 * desk-knn — Bard neighbors into INDEX rail. No body pin (that destabilized meta HUD).
 */
import { register } from '../amalgam-bus';

type Item = { name: string; href: string; kind: string; t: string[]; s?: number };

function toks(s: string): string[] {
  return (s || '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim().split(/\s+/).filter((w) => w.length > 2);
}
function dice(a: string[], b: string[]): number {
  if (!a.length || !b.length) return 0;
  const A: Record<string, number> = {};
  a.forEach((t) => { A[t] = 1; });
  let hit = 0;
  b.forEach((t) => { if (A[t]) hit += 1; });
  return (2 * hit) / (a.length + b.length);
}
function here(): string[] {
  const h1 = (document.querySelector('#sn-corpus h1, article h1, .hero h1') as HTMLElement | null)?.textContent || '';
  const path = (location.pathname || '/').replace(/[-_/]/g, ' ');
  return toks(`${h1} ${path} ${document.title || ''} detroit public record`);
}
function items(dewey: any, feet: any, museum: any): Item[] {
  const out: Item[] = [];
  const add = (name: string, href: string, kind: string) => {
    if (!name || !href) return;
    out.push({ name, href, kind, t: toks(`${name} ${href}`) });
  };
  (dewey.faces || []).forEach((f: any) => add(f.name, f.href, 'desk'));
  (dewey.glossary || []).forEach((t: any) => add(t.term, t.href, 'term'));
  (dewey.bestiary || []).forEach((b: any) => add(b.id, b.href || '/bestiary', 'beast'));
  (feet.feet || []).forEach((f: any) => add(f.title, f.href, 'foot'));
  (museum.cards || museum.beasts || []).forEach((c: any) => add(c.title || c.id || c.name, c.href, 'card'));
  return out;
}
function rank(seed: string[], all: Item[]): Item[] {
  return all
    .map((it) => ({ ...it, s: dice(seed, it.t) }))
    .filter((it) => (it.s || 0) > 0.02 && it.href.indexOf(location.pathname) < 0)
    .sort((a, b) => (b.s || 0) - (a.s || 0));
}
function paint(near: Item[]): void {
  const idx = document.getElementById('sn-index');
  if (!idx) return;
  let bard = document.getElementById('sn-bard');
  if (!bard) {
    bard = document.createElement('div');
    bard.id = 'sn-bard';
    const head = idx.querySelector(':scope > b');
    if (head && head.nextSibling) idx.insertBefore(bard, head.nextSibling);
    else idx.insertBefore(bard, idx.firstChild);
  }
  const top = near.slice(0, 6);
  bard.innerHTML =
    '<b>NEAR</b>' +
    (top.map((it) => `<a href="${it.href}">${it.name} <small>${it.kind}</small></a>`).join('') || '<p class="muted">neighbors warming</p>');
  const cat = document.getElementById('sn-catalog');
  if (!cat) return;
  const byHref: Record<string, number> = {};
  near.forEach((it) => { byHref[it.href] = it.s || 0; });
  Array.from(cat.querySelectorAll('a'))
    .sort((a, b) => (byHref[b.getAttribute('href') || ''] || 0) - (byHref[a.getAttribute('href') || ''] || 0))
    .forEach((a) => cat.appendChild(a));
}
function boot(): void {
  if (!document.documentElement.hasAttribute('data-paint')) return;
  const seed = here();
  Promise.all([
    fetch('/api/dewey', { cache: 'no-store' }).then((r) => r.json()).catch(() => ({})),
    fetch('/api/thymus/feet', { cache: 'no-store' }).then((r) => r.json()).catch(() => ({})),
    fetch('/api/museum', { cache: 'no-store' }).then((r) => r.json()).catch(() => ({})),
  ]).then((pack) => paint(rank(seed, items(pack[0], pack[1], pack[2]))));
}

const api = { boot, paint, legacyGlobal: 'GaiaDeskKnn', v: 3, rna: true };
register('desk-knn', api);
const w = window as unknown as Record<string, unknown>;
if (!w.GaiaDeskKnn) w.GaiaDeskKnn = api;
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
else boot();
export { api as deskKnn };
