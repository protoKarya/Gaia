# USE BIOMEGATE · now

**Stamp:** 2026-12-05  
**Path:** Cursor BYOK → `http://127.0.0.1:11435/v1` → fleet priority 0 → **`http://192.168.4.114:11434`**  
**Model:** `gaia-tissue-code:2026-12-05` (also `gaia-tissue-heart:2026-12-05`)  
**Key:** `ollama`

## In Cursor Models UI
1. OpenAI-compatible / override base = `http://127.0.0.1:11435/v1`
2. Pick **`gaia-tissue-code:2026-12-05`** for composer / chat seats you want on the heart
3. Ultra models = BIG BROTHER only when you choose them

## Prove
```powershell
.\scripts\gaian\water_fleet_enmesh.ps1
curl http://127.0.0.1:11435/v1/models
```
Dogfood gut: `data/gut/use-biomegate.json`
