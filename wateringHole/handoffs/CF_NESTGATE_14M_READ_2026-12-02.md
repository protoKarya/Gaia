# CF nestgate.io · 14.86M read · 2026-12-02

**Dashboard:** nestgate.io · Last 24h · Total requests **14.86M** · Cache hit **0.30%** · Workers **2**

## Are we ingesting into Gaia?

**Yes (snapshot pulse) as of later 2026-12-02.**

- Script: `runtime/_cf_nestgate_ingest.ps1`
- Artifact: `static/cf-nestgate.json` (also `cf-edge.json`)
- Outer: `GET /api/outer/cf` on Willis `:8105`
- HUD door: senses **CF edge ↗** → `/static/cf-nestgate.json`
- Token stays in `runtime/librarian/cf.dns.env` — never in the JSON

Still not a cron/skunky timer — **run the script to refresh**.

## Is 14M a lot?

**Yes — for humans. No — as “14M visitors.”**

| Signal (2026-12-01 day group) | Value | Read |
|------------------------------|-------|------|
| Requests | ~3.09M | flood |
| **Uniques** | **760** | tiny audience |
| **Page views** | **~2.0k** | real-ish browses |
| Cached | ~0.02% | almost everything origin/edge-miss |
| **HTTP 502** | **~3.04M (~98%)** | broken origin / retry storm |
| Content-Type `txt` | ~3.05M | not HTML pages |
| Country | ~99.7% **US** | datacenter/bot skew |

So: **high request volume, low unique humans.** Classic scanner + **502 retry storm**, not a conference keynote crowd.

## What / how / why (GraphQL adaptive + 1d maps)

**What**
- Dominant host: **`www.nestgate.io`**
- Dominant paths in samples: **`/`** and **`/livewire/update`** → mostly **502**
- Also present: normal Gaia crumbs (`/static/js/redox/*`, `/resume`, `hud.` / `out.` / `api.` hosts) in small counts
- Scanner litter: `/.env`, `/.env.production`, `/backend/.env`, `/gcp.json`, `/horizon`, `/cart`

**How**
- Automated clients (`ipClass` mostly `noRecord`), not browsers reading HTML
- Cache almost unused → every hit costs origin/edge path
- Workers barely involved (2 invocations) → not Worker fan-out; plain proxied HTTP volume

**Why**
- Something still answering (or CF still accepting) **`www` + Livewire** while origin returns **502**, and clients/bots **retry**
- Plus internet-wide secret-file scans (every site gets these)

## Next redox (optional)

1. Fix or grey-cloud / disable broken **`www.nestgate.io`** Livewire origin (stop the 502 magnet)
2. Managed Rules (banner: not deployed) + bot fight for `/.env*`
3. Ingest: cron → CF GraphQL → `outerMembrane` `/api/outer/cf` or senses skunky pulse (uniques / 502 ratio / top path)
