# Cursor 403 · “Access to private networks is forbidden”

**Stamp:** 2026-12-05  
**Symptom:** Override OpenAI Base URL `127.0.0.1:11434` (or any LAN IP) → **HTTP 403** from Cursor cloud.  
**Truth:** Gaia/water were fine locally. Cursor’s Override path is **proxied through Cursor’s servers**, which **refuse private IPs**.

## Fix (public mouth → still our silicon)

```
Cursor Override → https://….loca.lt/v1
                 → polaris fleet :11435
                 → biomeGate HEART :11434
```

```powershell
.\scripts\gaian\water_public_mouth.ps1
# or if tunnel already up:
# set runtime/gaia-openai-base.txt to https://YOUR.loca.lt/v1
# python scripts/gaian/gaian_cursor_wire_db.py
```

**Settings → Models → Override OpenAI Base URL** = that `https://…/v1`  
**Key** = `ollama`  
**Model** = `gaia-tissue-code:2026-12-05`  
**Reload Window**

## Not using Gaia before
Composer had fallen back to `default` / cloud; override pointed at blocked localhost. Now override = public tunnel; house seats = dated tissues.
