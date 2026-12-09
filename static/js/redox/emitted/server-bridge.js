/* MEITOU protein · server-bridge twin */
// SPDX-License-Identifier: AGPL-3.0-or-later
/**
 * Server-side WebSocket bridge.
 *
 * Responsibilities:
 * - Maintain a shadow copy of the browser's entity store (serialized JSON)
 * - Forward agent commands from the REST API to the connected browser client
 * - Queue messages between AI agent and browser user
 * - Track connection status
 */
import { WebSocketServer, WebSocket } from 'ws';
import { AGENT_METHODS, JSONRPC_METHOD_NOT_FOUND, commandResultFromResponse, isAgentMethod, isJsonRpcNotification, isJsonRpcRequest, isJsonRpcResponse, jsonRpcError, jsonRpcRequest, jsonRpcSuccess, parseAgentQueryParams, parseJsonRpcFrame, parseProjectDeltaParams, parseProjectSyncParams, } from './protocol.js';
import { AGENT_COMMAND_TIMEOUT_MS, AGENT_BRIDGE_PATH } from '../constants.js';
// ── Shadow state ────────────────────────────────────────────────
let shadowEntities = [];
let browserConnected = false;
export function getShadowState() {
    return shadowEntities;
}
export function isBrowserConnected() {
    return browserConnected;
}
const userMessages = [];
export function getUserMessages(flush) {
    const copy = [...userMessages];
    if (flush)
        userMessages.length = 0;
    return copy;
}
const pendingCommands = new Map();
let commandSeq = 0;
function nextCommandId() {
    return ++commandSeq;
}
// ── WebSocket server ────────────────────────────────────────────
let wss = null;
let activeClient = null;
function sendFrame(ws, frame) {
    ws.send(JSON.stringify(frame));
}
export function initAgentBridge(httpServer) {
    // perMessageDeflate OFF — Electron iframe WS was dying with RSV1 must be clear
    wss = new WebSocketServer({ noServer: true, perMessageDeflate: false });
    httpServer.on('upgrade', (req, socket, head) => {
        const url = new URL(req.url ?? '/', `http://${req.headers.host ?? 'localhost'}`);
        if (url.pathname !== AGENT_BRIDGE_PATH)
            return;
        // Require ?agent=1 so stray floating eyes cannot steal the bridge
        if (url.searchParams.get('agent') !== '1') {
            socket.write('HTTP/1.1 403 Forbidden\r\nConnection: close\r\n\r\n');
            socket.destroy();
            return;
        }
        wss?.handleUpgrade(req, socket, head, (ws) => {
            wss?.emit('connection', ws, req);
        });
    });
    wss.on('connection', (ws) => {
        // One agent eye only — kick prior client (stops pane/browser thrash)
        if (activeClient && activeClient !== ws && activeClient.readyState === WebSocket.OPEN) {
            try {
                activeClient.close(1000, 'superseded');
            }
            catch {
                /* ignore */
            }
        }
        activeClient = ws;
        browserConnected = true;
        console.log('[agent-bridge] Browser connected');
        ws.on('message', (raw) => {
            try {
                const parsed = JSON.parse(typeof raw === 'string' ? raw : raw.toString());
                const frame = parseJsonRpcFrame(parsed);
                if (!frame) {
                    console.error('[agent-bridge] Invalid JSON-RPC frame from browser');
                    return;
                }
                handleBrowserFrame(ws, frame);
            }
            catch {
                console.error('[agent-bridge] Failed to parse message from browser');
            }
        });
        ws.on('close', () => {
            if (activeClient === ws) {
                activeClient = null;
                browserConnected = false;
                console.log('[agent-bridge] Browser disconnected');
            }
        });
        ws.on('error', (err) => {
            console.error('[agent-bridge] WebSocket error:', err.message);
        });
    });
}
function handleBrowserFrame(ws, frame) {
    if (!frame)
        return;
    if (isJsonRpcResponse(frame)) {
        handleCommandResponse(frame);
        return;
    }
    if (isJsonRpcRequest(frame)) {
        handleBrowserRequest(ws, frame);
        return;
    }
    if (isJsonRpcNotification(frame)) {
        handleBrowserNotification(frame);
    }
}
function handleBrowserRequest(ws, req) {
    if (req.method === AGENT_METHODS.BRIDGE_HEALTH) {
        sendFrame(ws, jsonRpcSuccess(req.id, {
            connected: browserConnected,
            entityCount: shadowEntities.length,
            timestamp: Date.now(),
        }));
        return;
    }
    if (req.method === AGENT_METHODS.AGENT_CANCEL) {
        sendFrame(ws, jsonRpcSuccess(req.id, { cancelled: true }));
        return;
    }
    if (!isAgentMethod(req.method)) {
        sendFrame(ws, jsonRpcError(req.id, JSONRPC_METHOD_NOT_FOUND, `Method not found: ${req.method}`));
        return;
    }
    sendFrame(ws, jsonRpcError(req.id, JSONRPC_METHOD_NOT_FOUND, `Method not supported on server: ${req.method}`));
}
function handleBrowserNotification(notif) {
    switch (notif.method) {
        case AGENT_METHODS.PROJECT_SYNC: {
            const params = parseProjectSyncParams(notif.params);
            if (params)
                shadowEntities = [...params.entities];
            break;
        }
        case AGENT_METHODS.PROJECT_DELTA: {
            const params = parseProjectDeltaParams(notif.params);
            if (params)
                applyStateDelta(params);
            break;
        }
        case AGENT_METHODS.AGENT_QUERY: {
            const params = parseAgentQueryParams(notif.params);
            if (params)
                userMessages.push({ text: params.text, timestamp: params.timestamp });
            break;
        }
        default:
            break;
    }
}
function applyStateDelta(params) {
    const { event, entity } = params;
    switch (event.kind) {
        case 'add':
            if (entity) {
                shadowEntities = shadowEntities.filter((e) => e.id !== event.entityId);
                shadowEntities.push(entity);
            }
            break;
        case 'remove':
            shadowEntities = shadowEntities.filter((e) => e.id !== event.entityId);
            break;
        case 'update':
            if (entity) {
                shadowEntities = shadowEntities.map((e) => (e.id === event.entityId ? entity : e));
            }
            break;
    }
}
function handleCommandResponse(response) {
    const resolve = pendingCommands.get(response.id);
    if (resolve) {
        pendingCommands.delete(response.id);
        resolve(commandResultFromResponse(response.id, response));
    }
}
// ── Public API for REST layer ───────────────────────────────────
export async function sendCommand(payload) {
    if (activeClient?.readyState !== WebSocket.OPEN) {
        return { id: '', ok: false, error: 'No browser connected' };
    }
    const client = activeClient;
    const id = nextCommandId();
    return new Promise((resolve) => {
        const timer = setTimeout(() => {
            pendingCommands.delete(id);
            resolve({ id: String(id), ok: false, error: 'Command timed out' });
        }, AGENT_COMMAND_TIMEOUT_MS);
        pendingCommands.set(id, (result) => {
            clearTimeout(timer);
            resolve(result);
        });
        sendFrame(client, jsonRpcRequest(AGENT_METHODS.PROJECT_COMMAND, { payload }, id));
    });
}
export function sendAgentMessage(text) {
    const timestamp = Date.now();
    if (activeClient?.readyState === WebSocket.OPEN) {
        sendFrame(activeClient, {
            jsonrpc: '2.0',
            method: AGENT_METHODS.AGENT_MESSAGE,
            params: { text, timestamp },
        });
        return true;
    }
    return false;
}
export function sendAgentAction(description, entityId) {
    const timestamp = Date.now();
    if (activeClient?.readyState === WebSocket.OPEN) {
        sendFrame(activeClient, {
            jsonrpc: '2.0',
            method: AGENT_METHODS.AGENT_ACTION,
            params: { description, entityId, timestamp },
        });
        return true;
    }
    return false;
}
/** @internal Reset module state — for tests only. */
export function resetAgentBridgeForTests() {
    shadowEntities = [];
    browserConnected = false;
    userMessages.length = 0;
    pendingCommands.clear();
    commandSeq = 0;
    if (activeClient) {
        activeClient.close();
        activeClient = null;
    }
    if (wss) {
        wss.close();
        wss = null;
    }
}
//# sourceMappingURL=server-bridge.js.map