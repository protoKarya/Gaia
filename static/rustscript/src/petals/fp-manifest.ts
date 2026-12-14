/**
 * fp-manifest — MEITOU RNA absorb · petal
 * Protein: emitted/fp-manifest.js · run-it-back execute 027 · 2026-12-11
 * Golgi: cellMembrane/ ≡ golgiBody
 */
// @ts-nocheck
import { register } from "../amalgam-bus";

// SPDX-License-Identifier: AGPL-3.0-or-later
/**
 * SourceManifest — capability-based, locality-agnostic discovery registry.
 *
 * Primal pattern: modules self-describe capabilities; callers discover at runtime.
 * Endpoints, known locations, and map defaults are runtime-configurable registries,
 * not compile-time constants.
 */
export function endpointKey(raw) {
    return raw;
}
// ── Registries ─────────────────────────────────────
const endpoints = new Map();
const sourceManifests = new Map();
const knownLocations = new Map();
let mapViewDefaults = {
    center: [0, 0],
    zoom: 18,
};
let defaultsInitialized = false;
let defaultsInitializer = null;
/** Register the bootstrap function (called lazily on first registry access). */
export function setManifestDefaultsInitializer(initializer) {
    defaultsInitializer = initializer;
}
function ensureDefaults() {
    if (defaultsInitialized)
        return;
    defaultsInitialized = true;
    defaultsInitializer?.();
}
/** @internal Reset all registries — for tests only. */
export function clearManifestRegistry() {
    endpoints.clear();
    sourceManifests.clear();
    knownLocations.clear();
    mapViewDefaults = { center: [0, 0], zoom: 18 };
    defaultsInitialized = false;
}
// ── Endpoints ──────────────────────────────────────
export function registerEndpoint(key, url) {
    endpoints.set(key, url);
}
/** Register only when the key is not already present (bootstrap-safe). */
export function registerEndpointIfAbsent(key, url) {
    if (!endpoints.has(key)) {
        endpoints.set(key, url);
    }
}
/** Set or replace an endpoint URL (runtime configuration). */
export function setEndpoint(key, url) {
    ensureDefaults();
    endpoints.set(key, url);
}
export function getEndpoint(key) {
    ensureDefaults();
    const url = endpoints.get(key);
    if (!url) {
        throw new Error(`Endpoint "${String(key)}" is not registered`);
    }
    return url;
}
export function tryGetEndpoint(key) {
    ensureDefaults();
    return endpoints.get(key);
}
export function listEndpointKeys() {
    ensureDefaults();
    return [...endpoints.keys()];
}
export function endpointHosts() {
    ensureDefaults();
    const hosts = new Set();
    for (const url of endpoints.values()) {
        try {
            hosts.add(new URL(url).hostname);
        }
        catch {
            // skip malformed URLs
        }
    }
    return [...hosts];
}
const TILE_ENDPOINT_KEY_PREFIXES = ['basemap-', 'parcels-'];
function tileEndpointUrlHostname(url) {
    try {
        return new URL(url.replace('{s}', 'a')).hostname;
    }
    catch {
        return null;
    }
}
function cspHostFromTileHostname(hostname) {
    if (hostname.includes('openstreetmap.org')) {
        return 'https://*.tile.openstreetmap.org';
    }
    if (hostname.endsWith('.arcgisonline.com') || hostname === 'arcgisonline.com') {
        return 'https://*.arcgisonline.com';
    }
    return `https://${hostname}`;
}
/** Derive img-src CSP host entries from registered tile/imagery endpoints. */
export function cspImgSrcHosts() {
    ensureDefaults();
    const hosts = new Set();
    for (const key of endpoints.keys()) {
        const keyStr = String(key);
        if (!TILE_ENDPOINT_KEY_PREFIXES.some((prefix) => keyStr.startsWith(prefix))) {
            continue;
        }
        const url = endpoints.get(key);
        if (!url)
            continue;
        const hostname = tileEndpointUrlHostname(url);
        if (hostname) {
            hosts.add(cspHostFromTileHostname(hostname));
        }
    }
    return [...hosts].sort();
}
// ── Source manifests ───────────────────────────────
export function registerSourceManifest(manifest) {
    sourceManifests.set(manifest.id, manifest);
}
export function unregisterSourceManifest(id) {
    sourceManifests.delete(id);
}
export function getSourceManifest(id) {
    ensureDefaults();
    return sourceManifests.get(id);
}
export function listSourceManifests() {
    ensureDefaults();
    return [...sourceManifests.values()];
}
export function getSourceIdsByCapability(capability) {
    ensureDefaults();
    return [...sourceManifests.values()].filter((m) => m.capabilities.includes(capability)).map((m) => m.id);
}
export function coversPoint(bounds, lat, lng) {
    return lat >= bounds.south && lat <= bounds.north && lng >= bounds.west && lng <= bounds.east;
}
export function sourcesCoveringPoint(lat, lng) {
    ensureDefaults();
    return [...sourceManifests.values()].filter((m) => !m.coverage || coversPoint(m.coverage, lat, lng));
}
// ── Known locations ────────────────────────────────
export function registerKnownLocation(location) {
    knownLocations.set(location.id, location);
}
export function unregisterKnownLocation(id) {
    knownLocations.delete(id);
}
export function getKnownLocations() {
    ensureDefaults();
    return [...knownLocations.values()];
}
export function findKnownLocation(id) {
    ensureDefaults();
    return knownLocations.get(id);
}
// ── Map view defaults ──────────────────────────────
export function setMapViewDefaults(config) {
    mapViewDefaults = config;
}
/** Apply defaults only when map center has not been configured yet. */
export function applyMapViewDefaultsIfUnset(config) {
    if (mapViewDefaults.center[0] === 0 && mapViewDefaults.center[1] === 0) {
        mapViewDefaults = config;
    }
}
export function getMapViewDefaults() {
    ensureDefaults();
    return mapViewDefaults;
}
let mapViewResolver = null;
/** Override how the map resolves its initial view (geolocation, user prefs, etc.). */
export function setMapViewResolver(resolver) {
    mapViewResolver = resolver;
}
export function resolveMapViewDefaults() {
    ensureDefaults();
    return mapViewResolver ? mapViewResolver() : mapViewDefaults;
}
//# sourceMappingURL=manifest.js.map

try { register("fp-manifest", { rna: true, v: 1, kind: "petal" }); } catch (e) { /* */ }