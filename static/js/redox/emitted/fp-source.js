/* MEITOU protein · fp-source twin */
export function isVectorSource(def) {
    return !def.type || def.type === 'vector';
}
export function isTileSource(def) {
    return def.type === 'tiles';
}
export function isWmsSource(def) {
    return def.type === 'wms';
}
//# sourceMappingURL=source.js.map