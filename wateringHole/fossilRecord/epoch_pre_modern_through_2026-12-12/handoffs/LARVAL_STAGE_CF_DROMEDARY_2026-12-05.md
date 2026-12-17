# LARVAL stage · CF + dromedary · Laravel amalgamation · 2026-12-05

## Law

**LARVAL** = Laravel Rust `outerMembrane` = interface between **primals CORE** and **WAN / external systems**.
Amalgamate HERE. Never replace `gaia-hud` / dromedary. Never Laravel Cloud as HUD home.

## What we solved

| Piece | State |
|-------|-------|
| CF DNS `outer.primals.eco` | ORANGE A/AAAA → Willis · SSL **Full (strict)** · browser-trusted |
| LE certs | Issued + staged `/var/lib/dromedary/certs/outer.primals.eco.{crt,key}` (for multi-SNI later) |
| dromedary VPS | `dromedary.vps.toml` · `outer` → `:8105` BEFORE catch-all · `gaia-dromedary.service` live |
| dromedary local parity | `runtime/dromedary.toml` · same outer site stamped |
| outerMembrane | `:8105` · `outer-membrane.service` active · `/up` `/api/outer/*` 200 |
| `ai.primals.eco` / `water.primals.eco` | CF DNS added orange → Willis · 200 |
| triad mouths | `primals.eco` · `hud.primals.eco` · `nestgate.io` CF-RAY ORD 200 |

## Why orange (not grey)

dromedary currently loads **one** TLS cert (first hostname hit — Origin CA). Grey outer served Origin CA → Windows/browsers `SEC_E_UNTRUSTED_ROOT`.
Orange + Full(strict) = CF Universal SSL to humans · Origin CA to Willis. LE kept on disk for future multi-SNI.

## Catalogs

- `data/gut/larval-stage.json`
- `data/gut/outer-layers-sovereign.json` (LARVAL stamp)
- `data/seo.json` · `larval` + `outer.primals.eco`
- `FORGE/ecoPrimals/outerMembrane/OUTER_LAW.md`

## Verify

```
https://outer.primals.eco/up
https://outer.primals.eco/api/outer/law
https://outer.primals.eco/api/outer/layers
https://primals.eco/  https://hud.primals.eco/  https://nestgate.io/
https://water.primals.eco/  https://ai.primals.eco/
```

## One-liner

> LARVAL = Laravel outerMembrane between primals and WAN/external. CF weather + dromedary door. HUD stays sovereign.
