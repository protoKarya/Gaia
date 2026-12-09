/**
 * layers-data — 8 Torus Tissue Layers + windows + cron (rustScript).
 * MEITOU catch-up. Protein twin: static/js/redox/emitted/layers-data.js
 */
import { register } from '../amalgam-bus';

export const LAYERS = [
  { n: 8, id: 'skin', e: 'armor', t: 'will', color: '#5aad72', r: '1+3/π → ∞' },
  { n: 7, id: 'head', e: 'sensor', t: 'will', color: '#ff8c6b', r: '1+2/π' },
  { n: 6, id: 'brain', e: 'compute', t: 'is', color: '#9b7ed4', r: '1+1/π' },
  { n: 5, id: 'heart', e: 'pulse', t: 'is', color: '#fb923c', r: '1 = π/π' },
  { n: 4, id: 'guts', e: 'investigation', t: 'is', color: '#ffd93d', r: '3/π' },
  { n: 3, id: 'metab', e: 'immune', t: 'was', color: '#f0883e', r: '2/π' },
  { n: 2, id: 'muscle', e: 'gate', t: 'was', color: '#d45b5b', r: '1/π' },
  { n: 1, id: 'ground', e: 'origin', t: 'was', color: '#fde047', r: '0' },
] as const;

export const WINDOWS = [
  { id: 'null', k: 0, label: 'NULL · void', zone: 'void' },
  { id: 'soft', k: 0.67, label: 'SOFT · flux', zone: 'flux' },
  { id: 'hard', k: 1, label: 'HARD · atmosphere', zone: 'skin' },
] as const;

export const TABZONE: Record<string, string> = {
  skunky: 'skin', desks: 'flux', mesh: 'flux', rain: 'flux', anderson: 'flux',
  ouroboros: 'skin', ectoderm: 'skin', layers: 'skin', membrane: 'skin',
  research: 'forge', resume: 'forge', chipmunk: 'forge',
};

export const CRON = [
  { id: 'R0', hz: '1.2 Hz', label: 'lub-DUB' },
  { id: 'R1', hz: '0.3 Hz', label: 'breath' },
  { id: 'R2', hz: '1/15s', label: 'squirrel' },
  { id: 'R3', hz: '1/60s', label: 'crossPole' },
  { id: 'R4', hz: '3d', label: 'gutSieve' },
  { id: 'R5', hz: '27d', label: 'skinArmor' },
  { id: 'R6', hz: '365d', label: '365-Art' },
] as const;

const api = { LAYERS, WINDOWS, TABZONE, CRON, BODIES: [], legacyGlobal: 'GaiaRedoxLayers', v: 2 };
register('layers-data', api);
const w = window as unknown as Record<string, unknown>;
if (!w.GaiaRedoxLayers) w.GaiaRedoxLayers = api;
export { api as layersData };
