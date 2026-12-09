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
- Path: Comfy upload → I2I → output
- Evidence: `results/gallery-remake-007.json`
- Deposit: `paintings/remakes/124-…remake-007.png`

### Batch 124–127 (EXECUTED)
- Script: `scripts/gallery-remake-batch-007.py`
- Evidence: `results/gallery-remake-batch-007.json` · **4/4 OK**
- Deposits: `paintings/remakes/124…127-*.remake-007.png`
- Synced to eastGate `/opt/Gaia/paintings/remakes/`
- Serve: **`http://192.168.4.248:8443/paintings/remakes/…` = 200** · `:8080` still 404 (different root)

### WAN / CF lag — FIXED
See `HANDOFF_CF_ORIGIN_REMAKE_FIX_007.md` · Willis origin + CF purge · remakes full PNG on `hud.primals.eco`.

**Not yet:** full 336 batch · WebUI↔Comfy · video ladder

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
