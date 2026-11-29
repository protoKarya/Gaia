# First roll ceremony — VPS + Cloudflare into Gaia

**Do not paste keys in Cursor, Discord, email, or https://hud.primals.eco.**
WAN HUD is CIS. The librarian is inner membrane (loopback). After admit, you go blind.

## What Gaia needs (scoped, not god-keys)

| Handle | Make this | Scope |
|---|---|---|
| `cf.dns` | Cloudflare **API Token** (not Global Key) | Zone = `primals.eco` · DNS Edit · Cache Purge · SSL Read |
| `vps.do` | DigitalOcean **personal token** | Write · one region · droplets only |
| `vps.ssh` | new ed25519 (optional) | host key for the periplasm VPS |

Old tokens that ever lived in git are **quarantined**. Rotate them first.

## First set (you help her once)

1. Cloudflare → My Profile → API Tokens → Create Token → Edit zone DNS → restrict to `primals.eco` → copy **once**.
2. SSH to **eastGate** (the forge). Do **not** use the WAN HUD.
3. Admit from loopback:

```bash
curl -sS -X POST http://127.0.0.1:8095/api/roll \
  -H 'content-type: application/json' \
  --data-binary '{"handle":"cf.dns","kind":"cloudflare","material":"PASTE_ONCE"}'
```

You should get `{"ok":true,"admitted":{"handle":"cf.dns","fp":"...","env":"CF_API_TOKEN"}}`.
The `fp` is a fingerprint. The token is **not** in the reply.

4. Repeat for `vps.do` / `vps.ssh`.
5. Confirm: `curl -sS http://127.0.0.1:8095/api/roll` shows `admitted:true` + `fp`.
6. Close the dashboard tab. Delete the note. Scroll the terminal clear. You are now blind.

A whole **roll** (many lines) later:

```bash
curl -sS -X POST http://127.0.0.1:8095/api/roll \
  -H 'content-type: application/json' \
  --data-binary '{"roll":"cf.dns=...\nvps.do=...\n"}'
```

## Later (image or paste, you stay blind)

- On the **inner desk** (`http://127.0.0.1:8095/senses#membrane`) paste the blob or drop a screenshot/text export.
- Gaia extracts `handle=secret` lines, admits, wipes the field.
- HUD HARD window never shows forge material. Fingerprints only.

## Where it lives

- Secret: `/opt/membrane/credentials/<handle>` mode `0600` (or `runtime/librarian/` if that dir is missing)
- Env sibling: `<handle>.env` → `CF_API_TOKEN=` / `DIGITALOCEAN_TOKEN=` for cellMembrane
- Git / WAN / `/api/orgs`: handles only
