# Agentic roll — VPS + Cloudflare into Gaia

You do **not** curl. You hand the agent a paste or an image. She extracts, admits, replies with fingerprints only.

## Mouth

| Face | Tool | Sees |
|---|---|---|
| TRANS agent | MCP `gaia_admit_roll` (loopback / token) | material in, fingerprints out |
| TRANS agent | MCP `gaia_roll` | handles + fp |
| CIS HUD | `/senses#membrane` | handles + fp, never a key field |

## What to hand her

- A Cloudflare **API Token** (scoped to `primals.eco` DNS Edit + Cache Purge + SSL Read), not the Global Key
- A DigitalOcean token (`dop_v1_…`) for one droplet
- Optional SSH private key block, or a whole roll of `handle=secret` lines
- Later: a screenshot of the token page — she OCRs, you never read it

## What she does

1. Classifies (`cf.dns` / `vps.do` / `vps.ssh`)
2. Writes `/opt/membrane/credentials/<handle>` mode 0600
3. Answers `{handle, fp, env}` — **never** echoes material
4. You delete the source tab / image. You are blind.

Old git-history tokens stay quarantined. Rotate, then hand her the **new** ones.
