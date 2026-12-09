# HANDOFF — Restore ecoPrimals nucleus from protoKarya
## 2026-12-09 · Northgate chair · Kevin: “we nukked the ecoPrimals/ org repos”

### Cause
`HANDOFF_PROTOKARYA_UNIFY_GAIA_001` transferred **20/20** live `ecoPrimals/*` → `protoKarya/*` and marked ecoPrimals an archived redirect fossil. Org listing collapsed to `.github` + archived `ecoPrimals.github.io` (`public_repos: 2`). User `ecoPrimal` stayed thin (profile + archived `ludoSpring`) — expected, not the nuke.

Repos were **not deleted** — GitHub transfer redirects still resolved `ecoPrimals/<name>` → `protoKarya/<name>`.

### Restore executed
Transferred back to **ecoPrimals** (22):

hud, squirrel, toadStool, nestgate.io, biomeGate, biomeOS, whitePaper, wateringHole, songBird, petalTongue, nestGate, sweetGrass, skunkBat, rhizoCrypt, loamSpine, coralReef, bingoCube, bearDog, barraCuda, swarmVine, **sourDough**, **dromedary**

Left on **protoKarya**: `Gaia` (organism monorepo) + other non-nucleus absorb-queue repos.

### Post-state
| Owner | Live | Note |
|---|---|---|
| ecoPrimals (org) | **24** | nucleus + `.github` + archived github.io |
| ecoPrimal (user) | 2 | profile README + archived ludoSpring |
| protoKarya | absorb / Gaia home | still holds `Gaia` |

- Org description reset to nucleus (not ARCHIVED).
- Org profile README rewritten: nucleus restored; Gaia stays protoKarya.
- Stamp: `data/gut/ecoprimal-restore-2026-12-09.json`

### Law now
| Seat | Role |
|---|---|
| **ecoPrimals** | Canonical **nucleus** (primals + hud + wateringHole + whitePaper + nestgate.io + biomeGate) |
| **protoKarya/Gaia** | Canonical **organism monorepo** |
| **ecoPrimal** (user) | Profile pointer only |

### Remotes
Prefer: `git@github.com:ecoPrimals/<primal>.git`  
Organism: `github.com/protoKarya/Gaia`  
Old `protoKarya/<primal>` URLs redirect after transfer.
