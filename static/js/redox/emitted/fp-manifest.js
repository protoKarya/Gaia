/* MEITOU protein · emitted from RNA petals/fp-manifest.ts · do not hand-edit */
"use strict";
(() => {
  // shim:amalgam-shim
  function register(id, api) {
    const w = window;
    if (!w.GaiaAmalgam || !w.GaiaAmalgam.register) {
      console.warn("[emit] GaiaAmalgam missing for", id);
      return { ok: false, err: "no-bus" };
    }
    api.rna = true;
    api.emit = true;
    return w.GaiaAmalgam.register(id, api);
  }

  // src/petals/fp-manifest.ts
  function endpointKey(raw) {
    return raw;
  }
  var endpoints = /* @__PURE__ */ new Map();
  var sourceManifests = /* @__PURE__ */ new Map();
  var knownLocations = /* @__PURE__ */ new Map();
  var mapViewDefaults = {
    center: [0, 0],
    zoom: 18
  };
  var defaultsInitialized = false;
  var defaultsInitializer = null;
  function setManifestDefaultsInitializer(initializer) {
    defaultsInitializer = initializer;
  }
  function ensureDefaults() {
    if (defaultsInitialized)
      return;
    defaultsInitialized = true;
    defaultsInitializer?.();
  }
  function clearManifestRegistry() {
    endpoints.clear();
    sourceManifests.clear();
    knownLocations.clear();
    mapViewDefaults = { center: [0, 0], zoom: 18 };
    defaultsInitialized = false;
  }
  function registerEndpoint(key, url) {
    endpoints.set(key, url);
  }
  function registerEndpointIfAbsent(key, url) {
    if (!endpoints.has(key)) {
      endpoints.set(key, url);
    }
  }
  function setEndpoint(key, url) {
    ensureDefaults();
    endpoints.set(key, url);
  }
  function getEndpoint(key) {
    ensureDefaults();
    const url = endpoints.get(key);
    if (!url) {
      throw new Error(`Endpoint "${String(key)}" is not registered`);
    }
    return url;
  }
  function tryGetEndpoint(key) {
    ensureDefaults();
    return endpoints.get(key);
  }
  function listEndpointKeys() {
    ensureDefaults();
    return [...endpoints.keys()];
  }
  function endpointHosts() {
    ensureDefaults();
    const hosts = /* @__PURE__ */ new Set();
    for (const url of endpoints.values()) {
      try {
        hosts.add(new URL(url).hostname);
      } catch {
      }
    }
    return [...hosts];
  }
  var TILE_ENDPOINT_KEY_PREFIXES = ["basemap-", "parcels-"];
  function tileEndpointUrlHostname(url) {
    try {
      return new URL(url.replace("{s}", "a")).hostname;
    } catch {
      return null;
    }
  }
  function cspHostFromTileHostname(hostname) {
    if (hostname.includes("openstreetmap.org")) {
      return "https://*.tile.openstreetmap.org";
    }
    if (hostname.endsWith(".arcgisonline.com") || hostname === "arcgisonline.com") {
      return "https://*.arcgisonline.com";
    }
    return `https://${hostname}`;
  }
  function cspImgSrcHosts() {
    ensureDefaults();
    const hosts = /* @__PURE__ */ new Set();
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
  function registerSourceManifest(manifest) {
    sourceManifests.set(manifest.id, manifest);
  }
  function unregisterSourceManifest(id) {
    sourceManifests.delete(id);
  }
  function getSourceManifest(id) {
    ensureDefaults();
    return sourceManifests.get(id);
  }
  function listSourceManifests() {
    ensureDefaults();
    return [...sourceManifests.values()];
  }
  function getSourceIdsByCapability(capability) {
    ensureDefaults();
    return [...sourceManifests.values()].filter((m) => m.capabilities.includes(capability)).map((m) => m.id);
  }
  function coversPoint(bounds, lat, lng) {
    return lat >= bounds.south && lat <= bounds.north && lng >= bounds.west && lng <= bounds.east;
  }
  function sourcesCoveringPoint(lat, lng) {
    ensureDefaults();
    return [...sourceManifests.values()].filter((m) => !m.coverage || coversPoint(m.coverage, lat, lng));
  }
  function registerKnownLocation(location) {
    knownLocations.set(location.id, location);
  }
  function unregisterKnownLocation(id) {
    knownLocations.delete(id);
  }
  function getKnownLocations() {
    ensureDefaults();
    return [...knownLocations.values()];
  }
  function findKnownLocation(id) {
    ensureDefaults();
    return knownLocations.get(id);
  }
  function setMapViewDefaults(config) {
    mapViewDefaults = config;
  }
  function applyMapViewDefaultsIfUnset(config) {
    if (mapViewDefaults.center[0] === 0 && mapViewDefaults.center[1] === 0) {
      mapViewDefaults = config;
    }
  }
  function getMapViewDefaults() {
    ensureDefaults();
    return mapViewDefaults;
  }
  var mapViewResolver = null;
  function setMapViewResolver(resolver) {
    mapViewResolver = resolver;
  }
  function resolveMapViewDefaults() {
    ensureDefaults();
    return mapViewResolver ? mapViewResolver() : mapViewDefaults;
  }
  try {
    register("fp-manifest", { rna: true, v: 1, kind: "petal" });
  } catch (e) {
  }
})();
