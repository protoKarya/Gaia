# HANDOFF · petalTongue = HUD GUI/render · 2026-12-11

**Law:** Redox ALL HUD faces into **petalTongue** as GUI/render. WASM when live. Lean **NODE ATOMIC** `:7780`. SELF FootPrint ≠ Earth globe.

## Stack

```text
browser HUD
  → petal-tongue-hud.js (router)
    → GaiaPtHost (gaia-pt-host.js)
      → petal_tongue_wasm (WebGL / SVG bindings)   [preferred]
      → GaiaSelfFootPrint SVG grammar             [fallback]
    → ATOMIC http://127.0.0.1:7780/v1             [lean compose]
```

## Soak next

1. `wasm-pack build primals/petalTongue/crates/petal-tongue-wasm --target web -d static/wasm`
2. Serve `/static/wasm/petal_tongue_wasm.js` (+ `_bg.wasm`) on HUD
3. Expand SELF binding channels beyond gauge/bar (graph of nestgate nodes)

## Prove

```text
https://hud.primals.eco/   → PT chip on desk · #pt-hud-badge on L1
curl -sS http://127.0.0.1:7780/v1/models   # ATOMIC when local
```
