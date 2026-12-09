# HANDOFF — Gallery remake + media redox · 007
## 2026-12-08 · Northgate chair · EXECUTED

### Media mouths (this pass)
| Mouth | Status |
|---|---|
| Comfy `:8188` | **booted** · RTX 5090 |
| Ollama / Fleet | hold green |
| Open WebUI / Qdrant / SearXNG | hold |

### Gallery remake smoke
- Source: `paintings/124-gallery-engagement-engine.jpg`
- Path: Comfy upload → I2I (`i2i-realisticvision-512.json`) → output
- Elapsed: **~22.3s** · 1280×720
- Evidence: `gaia/sovereign-local/results/gallery-remake-007.json`
- Deposit: `paintings/remakes/124-gallery-engagement-engine.remake-007.png`
- Script: `gaia/sovereign-local/scripts/gallery-remake-smoke-007.py`

**Not yet:** HUD/WAN absorb of remakes · batch remake of 336 · video ladder

### primal.eco
- DNS → Cloudflare (A + AAAA)
- **IPv4 `curl -4` → 200** (earlier default path timed out — likely IPv6 flake)
- `dromedary.toml` intends redirect → `https://primals.eco`
- LAN Host `primal.eco` on eastGate `:8080` serves HTML 200
- Next: confirm CF/origin actually 301/302 to primals.eco; prefer IPv4 health checks

### Next redox
1. Batch remake queue (gallery-named stills first: 124–127)
2. Wire remakes into `/paintings/remakes/` on gate static
3. WebUI ↔ Comfy chat→image (Kevin admin)
4. Sound: productize piper/whisper into a nest mouth
5. Video: still hold Wan/LTX
