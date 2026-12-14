/**
 * northgate-hud-sw — MEITOU RNA absorb · worker
 * Protein: emitted/northgate-hud-sw.js · run-it-back execute 027 · 2026-12-11
 * Golgi: cellMembrane/ ≡ golgiBody
 */
// @ts-nocheck
import { register } from "../amalgam-bus";

// ═══════════════════════════════════════════════════════════════════
// GAIA SERVICE WORKER — THE INNER SURFACE OF THE KLEIN BOTTLE
// Outside = the HUD (served from eastGate spine)
// Inside = this worker (lives in the browser, works offline)
// The Klein twist: inside and outside are the SAME surface.
// When online → data flows from spine. When offline → cached bones.
// The organism doesn't stop breathing when the network drops.
// ═══════════════════════════════════════════════════════════════════

const CACHE_NAME = 'gaia-klein-v259';
const NULL_CACHE = 'gaia-null-v259';

const SKELETON_BONES = [
  '/data/cross-fold-null-259.json',
  '/data/thymus-self-image.json',
  '/data/solar-system-259.json',
  '/data/redox-259-full-profile.json',
  '/data/hardware-census-259.json',
  '/data/polymerase-scan-259.json',
  '/data/left-eye-ingestion-259.json',
  '/data/ouroboros-trefoil-259.json',
  '/data/zk-seed-taxonomy-259.json',
  '/data/walkable-surface-259.json',
  '/data/nerve-race-259.json',
];

const CORE_SHELL = [
  '/',
  '/index.html',
  '/app.webmanifest',
  '/gaia-seed.json',
  '/js/boot.js',
  '/js/gaia-globe-core.js',
  '/js/cosmic-view.js',
  '/js/klein-window.js',
  '/js/klein-prism.js',
  '/js/klein-io.js',
  '/js/klein-watcher.js',
  '/js/campfire.js',
  '/klein.html',
];

// ═══ INSTALL — Cache the skeleton (offline bones) ═══
self.addEventListener('install', event => {
  console.log('[SW] Klein bottle forming — caching skeleton bones');
  event.waitUntil(
    Promise.all([
      caches.open(CACHE_NAME).then(cache => cache.addAll(CORE_SHELL)),
      caches.open(NULL_CACHE).then(cache => cache.addAll(SKELETON_BONES)),
    ]).then(() => {
      console.log('[SW] Skeleton cached. Inner surface ready. ∅');
      return self.skipWaiting();
    }).catch(err => {
      console.warn('[SW] Some bones missing — growing from null.', err);
      return self.skipWaiting();
    })
  );
});

// ═══ ACTIVATE — Clean old Klein surfaces ═══
self.addEventListener('activate', event => {
  console.log('[SW] Klein twist — new surface active');
  event.waitUntil(
    caches.keys().then(names =>
      Promise.all(
        names
          .filter(n => n !== CACHE_NAME && n !== NULL_CACHE)
          .map(n => {
            console.log('[SW] Dissolving old surface:', n);
            return caches.delete(n);
          })
      )
    ).then(() => self.clients.claim())
  );
});

// ═══ FETCH — The Klein topology ═══
// Online: fetch from spine (outside surface) → cache a copy (inside)
// Offline: serve from cache (inside surface) → same data, same organism
// The inside IS the outside. Non-orientable. That's the Klein twist.
self.addEventListener('fetch', event => {
  const url = new URL(event.request.url);

  // Only handle same-origin
  if (url.origin !== self.location.origin) return;

  // Data bones: network-first with cache fallback (breathing)
  if (url.pathname.startsWith('/data/') && url.pathname.endsWith('.json')) {
    event.respondWith(
      fetch(event.request)
        .then(response => {
          if (response.ok) {
            const clone = response.clone();
            caches.open(NULL_CACHE).then(cache => cache.put(event.request, clone));
          }
          return response;
        })
        .catch(() => caches.match(event.request))
    );
    return;
  }

  // Pulse/agglutinate: network-only (live heartbeat can't be cached)
  if (url.pathname === '/pulse' || url.pathname === '/agglutinate') {
    return;
  }

  // Everything else: cache-first with network fallback (the shell)
  event.respondWith(
    caches.match(event.request).then(cached => {
      if (cached) return cached;
      return fetch(event.request).then(response => {
        if (response.ok && event.request.method === 'GET') {
          const clone = response.clone();
          caches.open(CACHE_NAME).then(cache => cache.put(event.request, clone));
        }
        return response;
      });
    })
  );
});

// ═══ MESSAGE — Cross-surface communication ═══
self.addEventListener('message', event => {
  if (event.data === 'skipWaiting') {
    self.skipWaiting();
  }
  if (event.data === 'getCacheStats') {
    Promise.all([
      caches.open(CACHE_NAME).then(c => c.keys()),
      caches.open(NULL_CACHE).then(c => c.keys()),
    ]).then(([shell, bones]) => {
      event.source.postMessage({
        type: 'cacheStats',
        shell: shell.length,
        bones: bones.length,
        total: shell.length + bones.length,
        version: CACHE_NAME,
      });
    });
  }
});


try { register("northgate-hud-sw", { rna: true, v: 1, kind: "worker" }); } catch (e) { /* */ }