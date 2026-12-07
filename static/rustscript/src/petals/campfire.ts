/**
 * campfire — ternary 1 > .000 < 0 seat law (rustScript).
 * MEITOU catch-up. Protein twin: static/js/redox/emitted/campfire-stories.js
 */
import { register } from '../amalgam-bus';

export const TERN = '1 > .000 < 0' as const;

export type TernSeat = 'true' | 'pi' | 'false';

export function seatOf(returns: number): TernSeat {
  const r = Number(returns) || 0;
  if (r >= 1) return 'true';
  return 'pi'; // first-seat / no return yet = π-range, NOT false-zero
}

export function returnTri(n: number): string {
  return seatOf(n) === 'true'
    ? '<span class="tri tri-true" title="TRUE return">↺1</span>'
    : '<span class="tri tri-pi" title="π-range · not false">.000</span>';
}

const api = { TERN, seatOf, returnTri, tern: TERN, legacyGlobal: 'GaiaCampfire', v: 4 };
register('campfire', api);
const w = window as unknown as Record<string, unknown>;
if (!w.GaiaCampfire) w.GaiaCampfire = api;
export { api as campfire };
