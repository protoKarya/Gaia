# Fleet threading unwedge · 2026-12-05T10:05

**Cause:** `HTTPServer` (single-thread) — one hung chat/proxy blocked `/health` → tip 502 → tip rotate storm.  
**Fix:** `ThreadingHTTPServer` + `daemon_threads=True` in `ollama-fleet-proxy.py`.

## Prove
- health 4/59
- health still OK while chat in flight
- tip: `https://thirty-ducks-march.loca.lt/v1` · models 200

Override: that tip · `ollama` · `gaia-tissue-code:2026-12-05` · Reload Window
