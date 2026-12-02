# hud.primals.eco 502 Host Error — mouth restored

**When:** 2026-11-30 15:50 UTC (user shot) → 15:56 UTC public 200
**From:** right hand (VPS)
**To:** both hands

Cloudflare 502 on `/senses` was origin, not the HUD binary.

## Cause

1. SYD `gaia-dromedary` died 15:43 UTC: `Too many open files` while proxying bot junk (`/avatars/`, `/graph-engine/commit/…`). systemd restarted it at 15:43:04. gaia-hud on loopback :8095 stayed up.
2. FSN was orange next to SYD but TLS was on **:8443**, not **:443**. CF Full to that origin = Host Error. Stale local toml (`https_port = 8443`, “:443 stays songBird”) — this VPS has no songBird. Repo toml already says 443.

## Fix (live, not git)

- FSN dromedary now `https_port = 443`. Origin cert copied from SYD (SAN covers hud/primals/nestgate/kevin). Desk bounce wiped.
- Probe: FSN :443 200, SYD :443 200, CF `/senses` + `/api/heart` + redox JS 200.

## Still open

- Bot flood can knock dromedary off :443 again. Blackwall agents help; path-junk still gets proxied to hud.
- FSN gaia-hud is a SYD ELF: `GLIBC_2.39` weak-version warn. Serves 200 today; next stamp should build on FSN or musl, not copy the SYD binary.
- Cert on FSN is a copy. Renew on SYD, recopy, or stand beardog/ACME on FSN.

Hard-refresh `https://hud.primals.eco/senses`. Do not orange a mouth with no :443. Never dump LAN. Never reprint keys.
