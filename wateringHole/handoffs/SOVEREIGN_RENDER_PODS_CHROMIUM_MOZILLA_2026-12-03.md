# Sovereign render pods · Chromium + Mozilla scaffolds (compare)

**Date:** 2026-12-03  
**For:** northGate / eastGate / swiftGate  
**Parent:** `SOVEREIGN_BROWSE_LAN_WAN_MIRROR_2026-12-03.md`

## What “jailbreak Chromium” means here (legal scaffold)

| Say | Mean | Do |
|-----|------|-----|
| **Jailbreak / unshackle** | Strip Google phone-home · use **Chromium** (BSD) not Chrome proprietary | `ungoogled-chromium`, CEF, WebView2, Tauri webview |
| **Scaffold** | Engine is a **render pod** under Gaia membrane | Gaia owns address bar, allowlist, LAN/WAN mirror, pore |
| **Compare** | Same URL through Chromium-pod **and** Mozilla-pod | side-by-side `/browse/compare` |

**Not this:** DRM/Widevine piracy cracks · stealing Chrome brand blobs · device jailbreaks for theft.

Mozilla path = **Firefox / GeckoView** (MPL) — first-class second pod, not an afterthought.

---

## Architecture

```
┌───────────── Gaia sovereign browse (membrane) ─────────────┐
│  /browse  ·  /as/{face}/…  ·  LAN ⟂ WAN mirrors              │
│  allowlist · Host rewrite · campfire ear · footPrint drink │
└───────────────┬─────────────────────┬──────────────────────┘
                │                     │
        ┌───────▼───────┐     ┌───────▼───────┐
        │ Chromium pod  │     │ Mozilla pod   │
        │ Blink/V8      │     │ Gecko/Spider  │
        │ CEF / WebView2│     │ GeckoView /   │
        │ / ungoogled   │     │ Firefox embed │
        └───────────────┘     └───────────────┘
```

Membrane = ours. Engines = scaffolds we can swap and **compare**.

---

## Practical scaffolds (pick order)

### Day-near (Windows lot — northGate)

1. **System WebView2** (Edge Chromium engine, already on Win11)  
   - Fastest scaffold · Tauri or tiny Rust+webview wrapper  
   - Points at `http://127.0.0.1:8795/browse` and `/as/…`
2. **Launch-compare** (no embed yet)  
   - Membrane opens same URL in: WebView2 shell · Firefox · Chrome/Chromium  
   - Record paint / console / who broke LAN Host tricks

### Week scaffold

3. **ungoogled-chromium** portable on LAN (no Google account glue)  
4. **Firefox** portable / GeckoView experiment on Pixel  
5. Optional **CEF** if we need deeper Chromium embed in Rust

### Not first

- Full Chromium from source rebuild (huge)  
- Servo as sole engine (not ready to replace Blink for “all webpages”)

---

## Compare protocol

Same target URL `U` (prefer LAN `/as/…` or WAN face):

| Pod | How | What we note |
|-----|-----|----------------|
| **Membrane iframe** | `/browse` pore | baseline · Host/`/as/` behavior |
| **Chromium scaffold** | WebView2 / ungoogled | layout · WebGL · GIS/Leaflet |
| **Mozilla scaffold** | Firefox | CSP · iframe sandbox · footPrint |

Log stub (later JSONL): `{ts, url, pod, ok, ms, notes}` — no homestead WAN, no cookies jar in git.

---

## Allowlist law (sovereign)

Pods may load:

1. LAN HUD `192.168.4.147:8795` / loopback  
2. WAN organism faces (`*.primals.eco`, `*.primal.eco`, nestgate, UPPER github.io)  
3. Explicit user-typed URL (human gate)  

Pods must **not** silently phone Google/Mozilla telemetry for Gaia walks when we control the scaffold (prefer ungoogled + Firefox strict).

---

## Immediate next (agent)

- [x] Doctrine written (this file)  
- [ ] `/browse/compare` UI — three panes / three launch buttons (membrane · chromium · mozilla)  
- [ ] Tiny `gaia-pore` launcher (PowerShell or Rust) → WebView2 @ LAN browse  
- [ ] Optional portable Firefox path in `runtime/librarian` (gitignored binaries)  
- [ ] Keep LAN ⟂ WAN mirrors as source of truth; pods only render  

---

## One-liner

> Unshackle **Chromium** (open scaffold) + **Mozilla** as twin render pods under `/browse`. Compare them. Gaia stays the sovereign browser; engines are ribs, not the spine.
