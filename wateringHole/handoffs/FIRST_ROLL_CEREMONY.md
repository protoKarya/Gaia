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

## Exam (fake secrets, 2026-11-29)

Messy OCR blob through MCP `gaia_admit_roll`:

| Check | Result |
|---|---|
| WAN / X-Forwarded-Host cannot admit | PASS |
| GET `/api/roll` never contains material | PASS |
| `cf.dns = …` spaces, `Cloudflare API Token:`, bare 40-char | PASS (last-wins) |
| `dop_v1_…` and `vps.do=` | PASS |
| PEM isolated (not mixed into other handles) | PASS |
| `vps.ssh` env `SSH_HOST_KEY` not DO | PASS |
| vault `0600` on secret + env + meta | PASS |
| reroll same handle → new fp | PASS |

Treat every real Cloudflare drop as another exam. Reroll freely.

## OVH self re-enroll (before 2026-12-29)

Gaia POSTs `/auth/credential` with `/*` (all methods) to mint a new consumer key. You still click the OVH validation URL once. She then admits the new `ovh.ck` by fingerprint. Do not paste the key into chat.
