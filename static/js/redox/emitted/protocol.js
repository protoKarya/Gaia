/* MEITOU protein · protocol twin */
// SPDX-License-Identifier: AGPL-3.0-or-later
/**
 * Agent bridge protocol — JSON-RPC 2.0 over WebSocket.
 *
 * Semantic method names follow domain.verb (wateringHole SEMANTIC_METHOD_NAMING_STANDARD v2.0):
 *   project.sync     notification  browser → server  full entity snapshot
 *   project.delta    notification  browser → server  incremental store change
 *   project.command  request       server → browser  execute a store command
 *   agent.message    notification  server → browser  agent text to user
 *   agent.action     notification  server → browser  agent action description
 *   agent.query      notification  browser → server  user text to agent queue
 *   agent.cancel     request       bidirectional     cancel in-flight agent work
 *   bridge.health    request       bidirectional     connection / bridge status
 */
import { ENTITY_KINDS } from '../core/entity.js';
/** Standard JSON-RPC 2.0 error codes. */
export const JSONRPC_PARSE_ERROR = -32700;
export const JSONRPC_INVALID_REQUEST = -32600;
export const JSONRPC_METHOD_NOT_FOUND = -32601;
export const JSONRPC_INVALID_PARAMS = -32602;
export const JSONRPC_INTERNAL_ERROR = -32603;
/** Application-specific error code for command execution failures. */
export const AGENT_COMMAND_ERROR = -32000;
// ── Semantic method names ─────────────────────────────────────────
export const AGENT_METHODS = {
    PROJECT_SYNC: 'project.sync',
    PROJECT_DELTA: 'project.delta',
    PROJECT_COMMAND: 'project.command',
    AGENT_MESSAGE: 'agent.message',
    AGENT_ACTION: 'agent.action',
    AGENT_QUERY: 'agent.query',
    AGENT_CANCEL: 'agent.cancel',
    BRIDGE_HEALTH: 'bridge.health',
};
const AGENT_METHOD_SET = new Set(Object.values(AGENT_METHODS));
// ── Frame builders ──────────────────────────────────────────────
export function jsonRpcNotify(method, params) {
    return params === undefined ? { jsonrpc: '2.0', method } : { jsonrpc: '2.0', method, params };
}
export function jsonRpcRequest(method, params, id) {
    return { jsonrpc: '2.0', method, params, id };
}
export function jsonRpcSuccess(id, result) {
    return { jsonrpc: '2.0', id, result };
}
export function jsonRpcError(id, code, message, data) {
    const error = data === undefined ? { code, message } : { code, message, data };
    return { jsonrpc: '2.0', id, error };
}
// ── Runtime validators ────────────────────────────────────────────
const COMMAND_ACTIONS = new Set([
    'add-entity',
    'remove-entity',
    'update-component',
    'move-geometry',
    'undo',
    'redo',
]);
const COMPONENT_KEY_SET = new Set([
    'geometry',
    'style',
    'meta',
    'layer',
    'dimension',
    'constraint',
    'elevation',
]);
const ENTITY_KIND_SET = new Set(ENTITY_KINDS);
function isRecord(v) {
    return typeof v === 'object' && v !== null && !Array.isArray(v);
}
function isSerializedEntity(v) {
    if (!isRecord(v))
        return false;
    return typeof v['id'] === 'string' && typeof v['kind'] === 'string' && ENTITY_KIND_SET.has(v['kind']);
}
function validateProjectSyncParams(params) {
    return isRecord(params) && Array.isArray(params['entities']) && params['entities'].every(isSerializedEntity);
}
function validateProjectDeltaParams(params) {
    if (!isRecord(params) || !isRecord(params['event']))
        return false;
    const ev = params['event'];
    if (typeof ev['entityId'] !== 'string')
        return false;
    const kind = ev['kind'];
    if (kind !== 'add' && kind !== 'remove' && kind !== 'update')
        return false;
    if (params['entity'] !== undefined && !isSerializedEntity(params['entity']))
        return false;
    return true;
}
function validateProjectCommandParams(params) {
    return isRecord(params) && isRecord(params['payload']) && validateCommandPayloadFields(params['payload']);
}
function validateAgentMessageParams(params) {
    return isRecord(params) && typeof params['text'] === 'string' && typeof params['timestamp'] === 'number';
}
function validateAgentActionParams(params) {
    return (isRecord(params) &&
        typeof params['description'] === 'string' &&
        typeof params['timestamp'] === 'number' &&
        (params['entityId'] === undefined || typeof params['entityId'] === 'string'));
}
function validateAgentQueryParams(params) {
    return isRecord(params) && typeof params['text'] === 'string' && typeof params['timestamp'] === 'number';
}
function validateAgentCancelParams(params) {
    if (!isRecord(params))
        return false;
    const requestId = params['requestId'];
    return requestId === undefined || typeof requestId === 'number';
}
function validateCommandPayloadFields(r) {
    const action = r['action'];
    if (typeof action !== 'string' || !COMMAND_ACTIONS.has(action))
        return false;
    switch (action) {
        case 'add-entity':
            return typeof r['kind'] === 'string' && ENTITY_KIND_SET.has(r['kind']);
        case 'remove-entity':
            return typeof r['entityId'] === 'string';
        case 'update-component':
            return (typeof r['entityId'] === 'string' &&
                typeof r['componentKey'] === 'string' &&
                COMPONENT_KEY_SET.has(r['componentKey']) &&
                r['value'] !== undefined);
        case 'move-geometry':
            return (typeof r['entityId'] === 'string' && typeof r['deltaLng'] === 'number' && typeof r['deltaLat'] === 'number');
        case 'undo':
        case 'redo':
            return true;
        default:
            return false;
    }
}
function hasValidJsonRpcVersion(raw) {
    return raw['jsonrpc'] === '2.0';
}
/**
 * Parse a JSON value as a JSON-RPC 2.0 frame (request, response, or notification).
 * Validates envelope shape only — use method-specific validators for params.
 */
export function parseJsonRpcFrame(raw) {
    if (!isRecord(raw) || !hasValidJsonRpcVersion(raw))
        return null;
    const hasId = 'id' in raw && typeof raw['id'] === 'number';
    const hasMethod = 'method' in raw && typeof raw['method'] === 'string';
    const hasResult = 'result' in raw;
    const hasError = 'error' in raw;
    if (hasId && hasMethod && !hasResult && !hasError) {
        return raw;
    }
    if (hasId && (hasResult || hasError) && !hasMethod) {
        if (hasError) {
            const err = raw['error'];
            if (!isRecord(err) || typeof err['code'] !== 'number' || typeof err['message'] !== 'string')
                return null;
        }
        return raw;
    }
    if (hasMethod && !hasId && !hasResult && !hasError) {
        return raw;
    }
    return null;
}
export function isJsonRpcRequest(frame) {
    return 'id' in frame && 'method' in frame && !('result' in frame) && !('error' in frame);
}
export function isJsonRpcResponse(frame) {
    return 'id' in frame && !('method' in frame) && ('result' in frame || 'error' in frame);
}
export function isJsonRpcNotification(frame) {
    return 'method' in frame && !('id' in frame) && !('result' in frame) && !('error' in frame);
}
export function isAgentMethod(method) {
    return AGENT_METHOD_SET.has(method);
}
export function parseProjectSyncParams(params) {
    return validateProjectSyncParams(params) ? params : null;
}
export function parseProjectDeltaParams(params) {
    return validateProjectDeltaParams(params) ? params : null;
}
export function parseProjectCommandParams(params) {
    return validateProjectCommandParams(params) ? params : null;
}
export function parseAgentMessageParams(params) {
    return validateAgentMessageParams(params) ? params : null;
}
export function parseAgentActionParams(params) {
    return validateAgentActionParams(params) ? params : null;
}
export function parseAgentQueryParams(params) {
    return validateAgentQueryParams(params) ? params : null;
}
export function parseAgentCancelParams(params) {
    return validateAgentCancelParams(params) ? params : null;
}
/**
 * Validate a command payload has a known action with required fields.
 * Returns the same object identity on success, null on invalid shape.
 */
export function parseCommandPayload(raw) {
    if (!isRecord(raw))
        return null;
    if (!validateCommandPayloadFields(raw))
        return null;
    return raw;
}
export function isValidCommandAction(action) {
    return COMMAND_ACTIONS.has(action);
}
/**
 * Map a JSON-RPC response to the REST-layer CommandResultMessage shape.
 */
export function commandResultFromResponse(id, response) {
    const idStr = String(id);
    if (response.error) {
        return { id: idStr, ok: false, error: response.error.message };
    }
    return { id: idStr, ok: true, data: response.result };
}
//# sourceMappingURL=protocol.js.map