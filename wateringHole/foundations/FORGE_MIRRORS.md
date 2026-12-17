# Three FORGEs

**Date:** 2 December 2026

There are three mirrors of the same org tree. This team owns the first two. Willis is another agent's gate.

| Mirror | Where | Who |
|--------|-------|-----|
| **Local** | `C:\Development\FORGE\<org>\<repo>` | This desk. The working copy. |
| **GitHub** | `github.com/<org>/<repo>` | Self-mirror of local. Living set matches. Fossils stay archived. |
| **Willis (VPS)** | The gate forge on Willis | Another agent. Do not drive that tree from this desk. |

```
local FORGE  ──push──►  GitHub FORGE
                              │
                         (Willis pulls / another agent)
                              ▼
                         Willis FORGE
```

## Shape

Every mirror uses the same folders:

```
FORGE/
  ecoPrimals/            primals + desk + nestgate.io face
  syntheticChemistry/    one spring per repo
  sporeGarden/           growth bench
  protoKarya/            later evolution and deploy
  defendDetroit/         Detroit record
  amicusContra/          case shelf
```

## GitHub match, 2 December 2026

Living repos on GitHub for those six orgs match the local living folders one-for-one (48 repos). Org `.github` profile repos stay on GitHub only. Archived fossils stay archived. The one open held exception is `protoKarya/seaFloor` — still the only copy of that gate map; it is not cloned into the local forge on purpose.

## Willis

Willis belongs to another agent. This desk mirrors local ↔ GitHub. Do not pretend a push here updated Willis. Handoffs that name Willis go through wateringHole; they do not rewrite that forge from here.

## nestgate.io face

One home: **https://ecoprimals.github.io/nestgate.io/** (FORGE taxonomy at `/forge/`).

The hostname `nestgate.io` is a visit: gate redirect to Pages home (`ecoprimals.github.io/nestgate.io`). Not a second origin. See [SINGLE_HOME.md](SINGLE_HOME.md) and `protoKarya/Gaia/runtime/dromedary.toml`.
