/**
 * fp-gate-eye-spots — MEITOU RNA absorb · petal
 * Protein: emitted/fp-gate-eye-spots.js · run-it-back execute 027 · 2026-12-11
 * Golgi: cellMembrane/ ≡ golgiBody
 */
// @ts-nocheck
import { register } from "../amalgam-bus";

/** House 1 control — BR lock mid RED+GREEN (gis-br-lock). Interior triad orbits this. */
export const HOUSE1_BR = {
    lat: 42.68860425,
    lng: -84.5432722,
    name: '4422 Southgate · BR interior',
};
/** ~1.2 m in degrees at this latitude */
const M_LAT = 1 / 111_320;
const M_LON = 1 / (111_320 * Math.cos((HOUSE1_BR.lat * Math.PI) / 180));
const D = 1.2; // meters — mild interior offset
/** LAN2 / House 2 — CROSS target from House 1 RGB. */
export const LAN2_CROSS_TARGET = {
    id: 'lan2-h2',
    name: '641 Samantha · LAN2 · HINDBRAIN',
    lat: 42.688559690886436,
    lng: -84.54339419225548,
};
/**
 * INSIDE the house around BR:
 * - R Polaris sits SOUTH of BR (under Polaris → south)
 * - G eastGate sits EAST of BR
 * - B biomeGate sits WEST of BR
 */
export const GATE_EYE_SPOTS = {
    left: {
        gate: 'northGate/POLARIS',
        ip: '192.168.4.147',
        organ: 'HEART',
        rgb: 'R',
        color: '#e74c3c',
        cardinal: 'S',
        viewRotationDeg: 180, // South faces up — Polaris looks south
        lat: HOUSE1_BR.lat - D * M_LAT, // south
        lng: HOUSE1_BR.lng,
        zoom: 21,
        label: 'LEFT · R · POLARIS · S',
    },
    center: {
        gate: 'eastGate',
        ip: '192.168.4.248',
        organ: 'BRAIN',
        rgb: 'G',
        color: '#2ecc71',
        cardinal: 'E',
        viewRotationDeg: -90, // East faces up
        lat: HOUSE1_BR.lat,
        lng: HOUSE1_BR.lng + D * M_LON, // east
        zoom: 21,
        label: 'CENTER · G · eastGate · E',
    },
    right: {
        gate: 'biomeGate',
        ip: '192.168.4.114',
        organ: 'HEART',
        rgb: 'B',
        color: '#3498db',
        cardinal: 'W',
        viewRotationDeg: 90, // West faces up
        lat: HOUSE1_BR.lat,
        lng: HOUSE1_BR.lng - D * M_LON, // west
        zoom: 21,
        label: 'RIGHT · B · biomeGate · W',
    },
};
/** True map bearing (deg clockwise from north) for a cardinal. */
export function cardinalBearingDeg(cardinal) {
    switch (cardinal) {
        case 'N':
            return 0;
        case 'E':
            return 90;
        case 'S':
            return 180;
        case 'W':
            return 270;
    }
}
/** Meters along a cardinal from a seat — short directionality arrow. */
export function cardinalEndpoint(lat, lng, cardinal, meters = 4) {
    const dLat = meters * M_LAT;
    const dLon = meters * M_LON;
    switch (cardinal) {
        case 'N':
            return [lat + dLat, lng];
        case 'S':
            return [lat - dLat, lng];
        case 'E':
            return [lat, lng + dLon];
        case 'W':
            return [lat, lng - dLon];
    }
}
/** North tip above BR — derived: opposite Polaris south. */
export function findNorthMarker() {
    return {
        lat: HOUSE1_BR.lat + D * M_LAT * 2,
        lng: HOUSE1_BR.lng,
    };
}
/** Opposite cardinal (BACK vector). */
export function backCardinal(cardinal) {
    switch (cardinal) {
        case 'N':
            return 'S';
        case 'S':
            return 'N';
        case 'E':
            return 'W';
        case 'W':
            return 'E';
    }
}
/**
 * Overlay all 3 Pi-eyes as-is → BACK vectors form peace/birdfoot:
 *   R/Polaris face S → BACK N  (stem ↑ when north-aligned)
 *   G/eastGate face E → BACK W (left arm)
 *   B/biomeGate face W → BACK E (right arm)
 * Rotate until stem = MAP NORTH → that figure IS the shared compass.
 */
export function sharedCompassRays() {
    return Object.keys(GATE_EYE_SPOTS).map((role) => {
        const eye = GATE_EYE_SPOTS[role];
        const back = backCardinal(eye.cardinal);
        return {
            role,
            rgb: eye.rgb,
            color: eye.color,
            face: eye.cardinal,
            back,
            faceBearingDeg: cardinalBearingDeg(eye.cardinal),
            backBearingDeg: cardinalBearingDeg(back),
            viewRotationDeg: eye.viewRotationDeg,
            gate: eye.gate,
        };
    });
}
/** Angle between two bearings (smallest arc, deg). */
export function bearingDeltaDeg(a, b) {
    let d = Math.abs(a - b) % 360;
    if (d > 180)
        d = 360 - d;
    return d;
}
export function analyzeSharedCompass() {
    const rays = sharedCompassRays();
    const r = rays.find((x) => x.rgb === 'R');
    const g = rays.find((x) => x.rgb === 'G');
    const b = rays.find((x) => x.rgb === 'B');
    return {
        shape: 'peace-birdfoot',
        law: 'Overlay 3 eyes as-is · BACK vectors = peace/birdfoot · rotate until R-back stem = MAP NORTH · that is the shared compass',
        rays,
        faceAnglesDeg: {
            rg: bearingDeltaDeg(r.faceBearingDeg, g.faceBearingDeg),
            gb: bearingDeltaDeg(g.faceBearingDeg, b.faceBearingDeg),
            br: bearingDeltaDeg(b.faceBearingDeg, r.faceBearingDeg),
        },
        backAnglesDeg: {
            rg: bearingDeltaDeg(r.backBearingDeg, g.backBearingDeg),
            gb: bearingDeltaDeg(g.backBearingDeg, b.backBearingDeg),
            br: bearingDeltaDeg(b.backBearingDeg, r.backBearingDeg),
        },
        // R back is already N (0°) — no extra rotate needed when bearings are true map
        rotateToNorthDeg: (360 - (r.backBearingDeg % 360)) % 360,
        northStem: { rgb: 'R', back: 'N', bearingDeg: r.backBearingDeg },
    };
}
//# sourceMappingURL=gate-eye-spots.js.map

try { register("fp-gate-eye-spots", { rna: true, v: 1, kind: "petal" }); } catch (e) { /* */ }