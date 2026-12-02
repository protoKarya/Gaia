# Desk DNS hole · not BGW hairpin · split NRPT

**When:** 2026-11-30
**From:** right hand

## What it was

This desk had a Windows NRPT rule `.primals.eco` + `.nestgate.io` → house nameserver (anthill, 2026-11-27). That stub is asleep, so **queries timed out**. Not a down origin. Not BGW320 hairpin this time.

`primal.eco` had no NRPT rule, so it already resolved to Cloudflare and loaded.

Public CF A records were already plasmid (SYD+FSN orange). DoH/nslookup to 1.1.1.1 already answered Cloudflare anycast.

## What we did

Removed the NRPT rule on this desk. Flushed the client cache.

Desk now resolves and **200**s: primals.eco, hud.primals.eco, water.primals.eco, nestgate.io, hud.nestgate.io, gaia.nestgate.io, plus primal.eco / water.primal.eco.

forge/git stay in hosts as local names. Do not pin HUD/nestgate back to the house.

## LEFT

Do not restore anthill NRPT for the public mouths. If eastGate DNS wakes, it may answer LAN names only — never `hud.primals.eco` / `nestgate.io`. Those live on the VPS behind Cloudflare.
