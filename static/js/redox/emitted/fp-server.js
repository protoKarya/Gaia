/* MEITOU protein · fp-server twin */
// SPDX-License-Identifier: AGPL-3.0-or-later
import express from 'express';
import { readdir, readFile, writeFile, unlink, mkdir, stat } from 'node:fs/promises';
import { join, dirname } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { createHash } from 'node:crypto';
import { parseCommandPayload } from './agent/protocol.js';
import { initAgentBridge, getShadowState, isBrowserConnected, sendCommand, sendAgentMessage, sendAgentAction, getUserMessages, } from './agent/server-bridge.js';
import { initPetalBridge } from './petal-bridge.js';
import { ALLOWED_HOSTS, CACHE_TTLS, USER_AGENT, JSON_BODY_LIMIT, SHUTDOWN_GRACE_MS, SERVER_PORT, PROJECTS_PATH, PROXY_PATH, CACHE_PATH, CAS_PATH, CAS_FAMILY, AGENT_PATH, HEALTH_PATH, AGENT_BRIDGE_PATH, APP_VERSION, CACHE_KEY_HASH_LENGTH, } from './constants.js';
import { createNeuralApiClient, isNeuralApiUnavailable, NeuralApiRpcError } from './neural-api.js';
import { cspImgSrcHosts } from './core/manifest.js';
import { registerOfflinePackRoutes } from './server/offline-pack-routes.js';
import { initEyesBridge, registerEyesHttp } from './server/eyes-bridge.js';
import { registerIntelligenceRoutes } from './server/intelligence.js';
const __dirname = dirname(fileURLToPath(import.meta.url));
const DEFAULT_ROOT = join(__dirname, '..');
function sanitizeProjectName(raw) {
    return raw.replace(/[^a-zA-Z0-9_-]/g, '_');
}
export async function createApp(options = {}) {
    const root = options.root ?? DEFAULT_ROOT;
    const projectsDir = options.projectsDir ?? process.env['FOOTPRINT_PROJECTS_DIR'] ?? join(root, 'projects');
    const cacheDir = options.cacheDir ?? process.env['FOOTPRINT_CACHE_DIR'] ?? join(root, 'cache');
    const app = express();
    app.use(express.json({ limit: JSON_BODY_LIMIT }));
    app.use(express.text({ limit: JSON_BODY_LIMIT, type: 'text/plain' }));
    const skipCsp = process.env['SKIP_CSP'] === '1';
    app.use((_req, res, next) => {
        if (!skipCsp) {
            const imgSrc = ["'self'", 'data:', 'blob:', ...cspImgSrcHosts()].join(' ');
            res.setHeader('Content-Security-Policy', [
                "default-src 'self'",
                "script-src 'self'",
                "style-src 'self' 'unsafe-inline'",
                `img-src ${imgSrc}`,
                "connect-src 'self' ws: wss:",
                "font-src 'self'",
                "frame-src 'none'",
                "object-src 'none'",
                "frame-ancestors 'none'",
            ].join('; '));
            res.setHeader('X-Frame-Options', 'DENY');
        }
        else {
            // Desktop tri-pane shell (file://) embeds three /footprint/ eyes as iframes
            res.setHeader('Content-Security-Policy', "frame-ancestors 'self' file: http://127.0.0.1:* http://localhost:* http://192.168.4.*:*");
        }
        res.setHeader('X-Content-Type-Options', 'nosniff');
        res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
        next();
    });
    // Vite base is `/footprint/` — assets + public must resolve under that prefix
    // as well as at repo root (Express static + SPA fallback).
    const clientDir = join(root, 'dist', 'client');
    const publicDir = join(root, 'public');
    app.use('/footprint', express.static(clientDir));
    app.use('/footprint', express.static(publicDir));
    app.use(express.static(publicDir));
    app.use(express.static(clientDir));
    await mkdir(projectsDir, { recursive: true });
    await mkdir(cacheDir, { recursive: true });
    app.get(PROJECTS_PATH, async (_req, res) => {
        try {
            const files = await readdir(projectsDir);
            const projects = files.filter((f) => f.endsWith('.json')).map((f) => f.replace('.json', ''));
            res.json(projects);
        }
        catch {
            res.status(500).json({ error: 'Failed to list projects' });
        }
    });
    app.get(`${PROJECTS_PATH}/:name`, async (req, res) => {
        try {
            const safeName = sanitizeProjectName(req.params.name ?? '');
            const filePath = join(projectsDir, `${safeName}.json`);
            const data = await readFile(filePath, 'utf-8');
            res.json(JSON.parse(data));
        }
        catch (err) {
            if (err instanceof Error && 'code' in err && err.code === 'ENOENT') {
                res.status(404).json({ error: 'Project not found' });
                return;
            }
            res.status(500).json({ error: 'Failed to load project' });
        }
    });
    app.post(`${PROJECTS_PATH}/:name`, async (req, res) => {
        try {
            const body = req.body;
            if (!body || typeof body !== 'object' || Array.isArray(body)) {
                res
                    .status(400)
                    .json({ error: 'Invalid project — must include name, savedAt, and layers' });
                return;
            }
            const rec = body;
            if (typeof rec['name'] !== 'string' || typeof rec['savedAt'] !== 'string' || typeof rec['layers'] !== 'object') {
                res
                    .status(400)
                    .json({ error: 'Invalid project — must include name, savedAt, and layers' });
                return;
            }
            const project = body;
            const safeName = sanitizeProjectName(req.params.name ?? '');
            const filePath = join(projectsDir, `${safeName}.json`);
            await writeFile(filePath, JSON.stringify(project, null, 2), 'utf-8');
            res.json({ saved: safeName });
        }
        catch {
            res.status(500).json({ error: 'Failed to save project' });
        }
    });
    app.delete(`${PROJECTS_PATH}/:name`, async (req, res) => {
        try {
            const safeName = sanitizeProjectName(req.params.name ?? '');
            const filePath = join(projectsDir, `${safeName}.json`);
            await unlink(filePath);
            res.json({ deleted: safeName });
        }
        catch (err) {
            if (err instanceof Error && 'code' in err && err.code === 'ENOENT') {
                res.status(404).json({ error: 'Project not found' });
                return;
            }
            res.status(500).json({ error: 'Failed to delete project' });
        }
    });
    function cacheKey(url, body) {
        return createHash('sha256')
            .update(url + body)
            .digest('hex')
            .slice(0, CACHE_KEY_HASH_LENGTH);
    }
    function ttlForUrl(url) {
        if (url.includes('overpass'))
            return CACHE_TTLS.overpass;
        if (url.includes('fema.gov'))
            return CACHE_TTLS.fema;
        if (url.includes('epqs.nationalmap.gov'))
            return CACHE_TTLS.elevation;
        if (url.includes('sdmdataaccess'))
            return CACHE_TTLS.soils;
        return CACHE_TTLS.default;
    }
    async function getCached(key, ttl) {
        try {
            const filePath = join(cacheDir, `${key}.json`);
            const info = await stat(filePath);
            if (Date.now() - info.mtimeMs > ttl)
                return null;
            const data = await readFile(filePath, 'utf-8');
            return JSON.parse(data);
        }
        catch {
            return null;
        }
    }
    async function setCache(key, data) {
        const filePath = join(cacheDir, `${key}.json`);
        await writeFile(filePath, JSON.stringify(data), 'utf-8');
    }
    function isHostAllowed(targetUrl) {
        try {
            const parsed = new URL(targetUrl);
            return ALLOWED_HOSTS.some((h) => parsed.hostname.endsWith(h));
        }
        catch {
            return false;
        }
    }
    async function handleProxyGet(req, res) {
        const targetUrl = req.query['url'];
        if (typeof targetUrl !== 'string' || targetUrl === '') {
            res.status(400).json({ error: 'Missing url parameter' });
            return;
        }
        if (!isHostAllowed(targetUrl)) {
            res.status(403).json({ error: 'Host not allowed' });
            return;
        }
        try {
            const key = cacheKey(targetUrl, '');
            const ttl = ttlForUrl(targetUrl);
            const cached = await getCached(key, ttl);
            if (cached !== null) {
                res.set('X-Cache', 'HIT');
                res.json(cached);
                return;
            }
            const resp = await fetch(targetUrl, {
                headers: { 'User-Agent': USER_AGENT },
            });
            if (!resp.ok) {
                res
                    .status(resp.status)
                    .json({ error: `Upstream ${String(resp.status)}: ${resp.statusText}` });
                return;
            }
            const ct = resp.headers.get('content-type') ?? '';
            if (!ct.includes('json') && !ct.includes('geojson')) {
                res.status(502).json({ error: `Upstream returned non-JSON content-type: ${ct}` });
                return;
            }
            const data = await resp.json();
            await setCache(key, data);
            res.set('X-Cache', 'MISS');
            res.json(data);
        }
        catch (err) {
            const message = err instanceof Error ? err.message : 'Unknown error';
            res.status(502).json({ error: 'Proxy request failed', detail: message });
        }
    }
    async function handleProxyPost(req, res) {
        const targetUrl = req.query['url'];
        if (typeof targetUrl !== 'string' || targetUrl === '') {
            res.status(400).json({ error: 'Missing url parameter' });
            return;
        }
        if (!isHostAllowed(targetUrl)) {
            res.status(403).json({ error: 'Host not allowed' });
            return;
        }
        try {
            const body = typeof req.body === 'string' ? req.body : JSON.stringify(req.body);
            const key = cacheKey(targetUrl, body);
            const ttl = ttlForUrl(targetUrl);
            const cached = await getCached(key, ttl);
            if (cached !== null) {
                res.set('X-Cache', 'HIT');
                res.json(cached);
                return;
            }
            const resp = await fetch(targetUrl, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/x-www-form-urlencoded',
                    'User-Agent': USER_AGENT,
                },
                body,
            });
            if (!resp.ok) {
                res
                    .status(resp.status)
                    .json({ error: `Upstream ${String(resp.status)}: ${resp.statusText}` });
                return;
            }
            const ct = resp.headers.get('content-type') ?? '';
            if (!ct.includes('json') && !ct.includes('geojson')) {
                res.status(502).json({ error: `Upstream returned non-JSON content-type: ${ct}` });
                return;
            }
            const data = await resp.json();
            await setCache(key, data);
            res.set('X-Cache', 'MISS');
            res.json(data);
        }
        catch (err) {
            const message = err instanceof Error ? err.message : 'Unknown error';
            res.status(502).json({ error: 'Proxy request failed', detail: message });
        }
    }
    app.get(PROXY_PATH, handleProxyGet);
    app.post(PROXY_PATH, handleProxyPost);
    app.delete(CACHE_PATH, async (_req, res) => {
        try {
            const files = await readdir(cacheDir);
            await Promise.all(files.map((f) => unlink(join(cacheDir, f))));
            res.json({ cleared: files.length });
        }
        catch {
            res.status(500).json({ error: 'Failed to clear cache' });
        }
    });
    const NESTGATE_URL = process.env['NESTGATE_URL'] ?? '';
    const neuralApi = createNeuralApiClient();
    function parseCasRoute(req) {
        const subPath = req.path.replace(new RegExp(`^${CAS_PATH}/?`), '');
        if (subPath === 'health' && req.method === 'GET') {
            return { type: 'health' };
        }
        if (subPath === 'store' && req.method === 'PUT') {
            const family = req.get('X-CAS-Family') ?? CAS_FAMILY;
            return { type: 'put', family, data: req.body };
        }
        const fetchMatch = /^fetch\/([a-f0-9]{64})$/.exec(subPath);
        if (fetchMatch && req.method === 'GET') {
            const family = req.get('X-CAS-Family') ?? CAS_FAMILY;
            return { type: 'get', family, hash: fetchMatch[1] ?? '' };
        }
        const indexMatch = /^index\/(.+)$/.exec(subPath);
        if (indexMatch && req.method === 'GET') {
            return { type: 'list', family: decodeURIComponent(indexMatch[1] ?? '') };
        }
        const segments = subPath.split('/').filter((segment) => segment.length > 0);
        if (segments.length === 1 && req.method === 'GET') {
            return { type: 'list', family: decodeURIComponent(segments[0] ?? '') };
        }
        if (segments.length === 2) {
            const family = decodeURIComponent(segments[0] ?? '');
            const hashOrKey = decodeURIComponent(segments[1] ?? '');
            if (req.method === 'GET') {
                return { type: 'get', family, hash: hashOrKey };
            }
            if (req.method === 'PUT') {
                return { type: 'put', family, data: req.body };
            }
        }
        return null;
    }
    async function handleCasViaNeuralApi(req, res) {
        const route = parseCasRoute(req);
        if (!route) {
            return false;
        }
        try {
            switch (route.type) {
                case 'health': {
                    const result = await neuralApi.healthCheck();
                    res.status(200).json(result ?? { status: 'ok' });
                    return true;
                }
                case 'put': {
                    const jsonData = JSON.stringify(route.data);
                    const content_base64 = Buffer.from(jsonData, 'utf8').toString('base64');
                    const result = await neuralApi.contentPut({
                        family: route.family,
                        content_base64,
                    });
                    res.status(200).json({
                        hash: result.hash,
                        size: result.size,
                        stored: result.stored,
                    });
                    return true;
                }
                case 'get': {
                    const result = await neuralApi.contentGet({
                        family: route.family,
                        hash: route.hash,
                    });
                    const decoded = Buffer.from(result.data, 'base64').toString('utf8');
                    try {
                        res.status(200).json(JSON.parse(decoded));
                    }
                    catch {
                        res.status(200).send(decoded);
                    }
                    return true;
                }
                case 'list': {
                    const result = await neuralApi.contentList({ family: route.family });
                    res.status(200).json(result);
                    return true;
                }
            }
        }
        catch (err) {
            if (isNeuralApiUnavailable(err)) {
                return false;
            }
            if (err instanceof NeuralApiRpcError) {
                res.status(502).json({ error: 'CAS Neural API error', detail: err.message });
                return true;
            }
            const message = err instanceof Error ? err.message : 'Unknown error';
            res.status(502).json({ error: 'CAS Neural API failed', detail: message });
            return true;
        }
    }
    async function handleCasViaHttp(req, res) {
        const casPath = req.path.replace(CAS_PATH, '/cas');
        const upstream = `${NESTGATE_URL}${casPath}`;
        const headers = { 'Content-Type': req.get('Content-Type') ?? 'application/json' };
        const casFamily = req.get('X-CAS-Family');
        const casName = req.get('X-CAS-Name');
        if (casFamily)
            headers['X-CAS-Family'] = casFamily;
        if (casName)
            headers['X-CAS-Name'] = casName;
        const fetchOpts = {
            method: req.method,
            headers,
        };
        if (req.method !== 'GET' && req.method !== 'HEAD') {
            fetchOpts.body = JSON.stringify(req.body);
        }
        const resp = await fetch(upstream, fetchOpts);
        const ct = resp.headers.get('content-type') ?? '';
        if (ct.includes('json')) {
            const data = await resp.json();
            res.status(resp.status).json(data);
        }
        else {
            const text = await resp.text();
            res.status(resp.status).type('text/plain').send(text);
        }
    }
    app.all(`${CAS_PATH}/{*path}`, async (req, res) => {
        const handledByNeural = await handleCasViaNeuralApi(req, res);
        if (handledByNeural) {
            return;
        }
        if (!NESTGATE_URL) {
            res.status(503).json({
                error: 'CAS not configured (Neural API unavailable and NESTGATE_URL not set)',
            });
            return;
        }
        try {
            await handleCasViaHttp(req, res);
        }
        catch (err) {
            const message = err instanceof Error ? err.message : 'Unknown error';
            res.status(502).json({ error: 'CAS proxy failed', detail: message });
        }
    });
    app.get(`${AGENT_PATH}/status`, (_req, res) => {
        const state = getShadowState();
        res.json({
            connected: isBrowserConnected(),
            entityCount: state.length,
            timestamp: Date.now(),
        });
    });
    app.get(`${AGENT_PATH}/state`, (_req, res) => {
        res.json({
            entities: getShadowState(),
            connected: isBrowserConnected(),
            timestamp: Date.now(),
        });
    });
    app.post(`${AGENT_PATH}/command`, async (req, res) => {
        const payload = parseCommandPayload(req.body);
        if (!payload) {
            res
                .status(400)
                .json({ error: 'Invalid command payload — must include a known "action" field' });
            return;
        }
        const result = await sendCommand(payload);
        const eid = payload.action === 'remove-entity' || payload.action === 'update-component' || payload.action === 'move-geometry'
            ? payload.entityId
            : undefined;
        sendAgentAction(`Executed ${payload.action}`, eid);
        if (result.ok) {
            res.json(result);
        }
        else {
            res.status(result.error === 'No browser connected' ? 503 : 500).json(result);
        }
    });
    app.get(`${AGENT_PATH}/messages`, (req, res) => {
        const flush = req.query['flush'] !== 'false';
        res.json({ messages: getUserMessages(flush) });
    });
    app.post(`${AGENT_PATH}/messages`, (req, res) => {
        const body = req.body;
        if (!body || typeof body !== 'object' || Array.isArray(body)) {
            res.status(400).json({ error: 'Missing "text" field' });
            return;
        }
        const text = body['text'];
        if (typeof text !== 'string' || text.length === 0) {
            res.status(400).json({ error: 'Missing "text" field' });
            return;
        }
        const delivered = sendAgentMessage(text);
        res.json({ delivered, timestamp: Date.now() });
    });
    app.get(HEALTH_PATH, (_req, res) => {
        res.json({
            status: 'ok',
            version: APP_VERSION,
            uptime: Math.floor(process.uptime()),
            agentConnected: isBrowserConnected(),
            timestamp: Date.now(),
        });
    });
    registerOfflinePackRoutes(app, cacheDir);
    registerEyesHttp(app);
    registerIntelligenceRoutes(app, join(root, 'data'));
    app.get('{*path}', (_req, res) => {
        res.sendFile(join(root, 'dist', 'client', 'index.html'), (err) => {
            if (err)
                res.sendFile(join(root, 'index.html'));
        });
    });
    return app;
}
export async function startServer(options = {}) {
    const app = await createApp(options);
    const port = options.port ?? (Number(process.env['PORT']) || SERVER_PORT);
    const server = app.listen(port);
    if (options.enableAgentBridge !== false) {
        initAgentBridge(server);
    }
    initPetalBridge(server);
    initEyesBridge(server);
    console.log(`FootPrint server running at http://localhost:${String(port)}`);
    console.log(`  Agent WebSocket: ws://localhost:${String(port)}${AGENT_BRIDGE_PATH}`);
    console.log(`  Eyes WebSocket:  ws://localhost:${String(port)}/ws/eyes`);
    console.log(`  Agent REST API:  http://localhost:${String(port)}${AGENT_PATH}/`);
    console.log(`  Health check:    http://localhost:${String(port)}${HEALTH_PATH}`);
    return server;
}
function isMainModule() {
    if (!process.argv[1])
        return false;
    return import.meta.url === pathToFileURL(process.argv[1]).href;
}
if (isMainModule()) {
    const server = await startServer();
    function shutdown() {
        console.log('Shutting down…');
        server.close(() => {
            process.exit(0);
        });
        setTimeout(() => {
            process.exit(1);
        }, SHUTDOWN_GRACE_MS);
    }
    process.on('SIGINT', shutdown);
    process.on('SIGTERM', shutdown);
}
//# sourceMappingURL=server.js.map