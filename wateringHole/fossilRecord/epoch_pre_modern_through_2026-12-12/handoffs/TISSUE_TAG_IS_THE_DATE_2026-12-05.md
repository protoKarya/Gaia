# Tissue tag = the DATE · never `:latest`

**Stamp:** 2026-12-05 · polaris  
**Law:** `gaia-tissue-<role>:YYYY-MM-DD` — the date *is* the version.

## Why
`:latest` lies. It moves under you. Mesh between gates needs a pin.

## Done on polaris
All `gaia-tissue-*:latest` retagged from `modified_at` and `:latest` deleted:

| Model | Tag |
|---|---|
| code, cortex, reason, forge, gut, dream, heart, oracle, fast, triage, math, general | `2026-11-13` |
| hands | `2026-11-16` |

Cursor default → `gaia-tissue-code:2026-11-13`  
Helper / self-provider / tissue-live / protocol updated.

## Create next tissue
```powershell
$d = Get-Date -Format 'yyyy-MM-dd'
ollama create "gaia-tissue-code:$d" -f Modelfile
# do NOT also tag :latest
```

## Retag helper
`runtime/_tissue_tag_date.ps1`

## Protocol
`wateringHole/protocols/LOCAL_AI_SELF_PROVIDER_STANDARD.md` § Tag law
