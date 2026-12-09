# GitHub orgs · deep dive · dedup / junk / absorb · 2026-12-08

**Scope:** all 6 Owner orgs under `ecoPrimal` · **83 repos** · **29 already archived** · **54 live**  
**Data:** `data/gut/github-orgs-deep.json`  
**Intent:** note redundancy for later dedup; junk to clean; **protoKarya → absorb into right homes**

---

## Scoreboard

| Org | Live | Archived | Health |
|---|---|---|---|
| ecoPrimals | 21 | 1 | Strong nucleus; a few face mirrors + thin primal |
| syntheticChemistry | 12 | 0 | Cleanest org — keep as springs shelf |
| sporeGarden | 5 | 0 | Right product shelf; tiny `dromedary` needs flesh or absorb |
| **protoKarya** | **9** | **20** | Dumping ground — most work already archived; live set still absorbable |
| defendDetroit | 3 | 0 | Evidence heavy; `detroit` thin twin of `publicRecord` |
| amicusContra | 4 | 8 | Mostly empty stubs archived; clutch/lansing archived while sites may still be live |

---

## 1) ecoPrimals — nucleus (keep)

### Keep as canonical
All primal repos: `biomeOS`, `songBird`, `bearDog`, `nestGate`, `petalTongue`, `barraCuda`, `coralReef`, `squirrel`, `rhizoCrypt`, `toadStool`, `loamSpine`, `skunkBat`, `bingoCube`, `sweetGrass`, (+ `swarmVine` if real).

Docs / faces: `wateringHole`, `whitePaper`, `hud` (primals.eco), `biomeGate` (`.114` genome).

### Redundancy / later dedup
| Item | Issue | Later action |
|---|---|---|
| `hud` vs `nestgate.io` vs local `N:\Gaia` / eastGate | Multiple faces for same organism skin | One CANONICAL face law: WAN = eastGate/Willis; GH Pages = trailing shadow only |
| `ecoPrimals.github.io` **archived** vs `protoKarya/Gaia` homepage → same Pages URL | Double organism landing | Point Pages at one repo; keep archive |
| `swarmVine` | Live, no description, tiny (162KB) | Confirm real primal vs stub → desc or archive |
| Primal GH sizes (bearDog 654MB, songBird 377MB) | Likely binaries/artifacts in git | Later: LFS / plasmidBin-only; not org-move |

### Junk
- `ecoPrimals.github.io` already archived — leave fossil, don’t resurrect.

---

## 2) syntheticChemistry — springs (keep almost as-is)

Cleanest family member. Springs are real Rust validation arenas.

### Keep
`hotSpring`, `wetSpring`, `healthSpring`, `airSpring`, `groundSpring`, `neuralSpring`, `ludoSpring`, `primalSpring`, `ionChannel`, `benchScale`, `agentReagents`.

### Mild redundancy
| Item | Note |
|---|---|
| `ludoSpring` ↔ `sporeGarden/kenshi.reborn` | Product descendant — OK if kenshi CANONICAL says lineage from ludoSpring |
| `primalSpring` ↔ `protoKarya/cellMembrane` / NUCLEUS | Composition arena vs deploy membrane — different jobs; don’t merge blindly |
| `benchScale` + `agentReagents` | Adjacent VM tooling — optional later mono-tooling repo, low priority |

### Junk
None urgent. Org profile `.github` is fine.

---

## 3) sporeGarden — products (canonical shelf)

### Keep / grow here
| Repo | Role |
|---|---|
| `footPrint` | **CANONICAL GIS** — already law: amalgamate here; proto Forgejo archived |
| `tideGlass` | GPS / field science product |
| `kenshi.reborn` | Game product line from ludoSpring |
| `dromedary` | Named FootPrint WAN mouth — but **tiny (35KB)** vs living eastGate/Willis dromedary |

### Absorb **into** sporeGarden later
| From | Into | Why |
|---|---|---|
| `protoKarya/dromedary` (archived) | `sporeGarden/dromedary` | Already archived twin — delete/redirect description only |
| Product fossils: `helixVision`, `blueFish`, `lithoSpore`, `initioChem` (proto archived) | sporeGarden **or** leave archived + pointer | Product shelf belongs here if revived |
| `protoKarya/sporePrint` | **sporeGarden/sporePrint** (new) or ecoPrimals | Science site is a product/face — wrong long-term in protoKarya |

### Junk / thin
- `dromedary` GH may be stub while metal has real binary — either push real tree or mark mirror-of-metal.

---

## 4) protoKarya — ABSORB MAP (main cleanup)

**20/29 already archived.** Remaining **9 live** are the absorb queue.

### Live → suggested home

| Live repo | Size | Absorb / keep | Target |
|---|---|---|---|
| **Gaia** | ~2.1GB | **Special** — organism monorepo / Pages | Prefer: treat `N:\Gaia` + eastGate as truth; GH = trailing shadow. Don’t duplicate primals inside it forever. Later: slim to face-only or archive after ecoPrimals/hud owns landing |
| **amoeba** | 88MB | Keep as product **or** move | sporeGarden (user-facing remote access) **or** ecoPrimals if it’s a primal-shaped daemon |
| **sporePrint** | 50MB | **Absorb** | sporeGarden (product site) **or** ecoPrimals (science face). Homepage today is `protokarya.github.io/sporePrint` — wrong org branding long-term (`sporeprint.primals.eco`) |
| **sourDough** | 6.6MB | **Absorb** | **ecoPrimals/sourDough** — substrate primitives for primals |
| **cellMembrane** | 3.4MB | **Absorb** | **ecoPrimals/cellMembrane** — deploy/NUCLEUS membrane |
| **rustChip** | 1.3MB | **Absorb** | ecoPrimals (next to toadStool/coralReef) **or** syntheticChemistry if science-first |
| **metalForge** | 32KB | **Absorb** or flesh | ecoPrimals (hardware topology) — README already bounds vs cellMembrane/primalSpring |
| **seaFloor** | 6KB | **Junk** | Archive now — empty myth stub |
| **.github** | 1KB | Keep until org emptied | Org profile |

### Already archived (don’t revive — pointer / delete later)

Dump / eaten / stubs:
- `ecoPrimals` (746MB!) — “not a repo; use ecoPrimals org”
- `deploy-fabric` (624MB) — fabric dump fossil
- `gaia-mcp` — eaten into HUD MCP
- `dromedary`, `cursorIDE`, `pns-amoeba`, `octoPus`, `atlasHugged`, `coralForge` (0KB)
- Product placeholders: `helixVision`, `blueFish`, `initioChem`, `lithoSpore`, `projectNUCLEUS`, `projectFOUNDATION`, `inkFish`, `signal`, `hypothesis`, `alexandria`, `esotericWebb`

**Later junk pass:** after absorb, protoKarya either (a) becomes thin “apps only” (amoeba + maybe Gaia face) or (b) transfers remaining and org goes dormant.

### ProtoKarya absorb order (suggested)

1. Archive `seaFloor` (junk)  
2. Transfer/mirror `sourDough` + `cellMembrane` → ecoPrimals  
3. Decide `sporePrint` home → sporeGarden (preferred) + fix homepage to sporeprint.primals.eco  
4. Place `rustChip` + `metalForge`  
5. Slim or shadow-law `Gaia` vs `ecoPrimals/hud`  
6. `amoeba` last (large, distinct product)

---

## 5) defendDetroit — evidence

| Repo | Size | Note |
|---|---|---|
| **publicRecord** | 314MB | **Canonical** heavy evidence · detroit.primals.eco |
| **tuebor** | 22MB | Statewide archive — OK sibling; needs description |
| **detroit** | 74KB | **Redundant thin twin** — same homepage as publicRecord |

### Later dedup
- Fold `detroit` → redirect README to `publicRecord` then archive  
- Ensure tuebor doesn’t duplicate publicRecord pages (cross-link, don’t copy)

### Not junk
publicRecord must stay distributed (investigation under-threat narrative).

---

## 6) amicusContra — justice membrane (messy)

### Live
| Repo | Note |
|---|---|
| `bluegate-tenancy` | Case files public copy — keep |
| `guerillaGorilla` | Methodology meta — keep; first deploy = detroit |
| `lansingPride` | Thin/no README — clarify or archive |
| `mi7-brief` | Tiny (14KB) — keep if intentional public stub |

### Archived (many empty)
`clutch`, `lansing`, `defendDetroit` (0KB stub), `tuebor-local`, `briefs`, `poison-pill`, `scyBorg`, `talos` (several **size 0**)

### Redundancy
| Issue | Later |
|---|---|
| `amicusContra/clutch` **archived** but clutch.primals.eco still a face | Find living tree (Willis/eastGate/Gaia) → one CANONICAL GH home or accept metal-only |
| `amicusContra/defendDetroit` empty archived vs real `defendDetroit` org | Delete empty stub when safe |
| `tuebor-local` archived vs `defendDetroit/tuebor` | Local was private-ish; public stays in defendDetroit |
| Empty: briefs/poison-pill/scyBorg/talos | **Junk** — delete or keep forever-archived fossils |

---

## Cross-org collision table

| Name | Orgs | Law |
|---|---|---|
| `dromedary` | sporeGarden live · protoKarya archived | **sporeGarden wins** |
| `footPrint` | sporeGarden CANONICAL · proto Forgejo archived | **sporeGarden wins** (already stamped 2026-12-07) |
| `.github` | all orgs | Keep per-org profiles |
| organism landing | ecoPrimals.github.io archived · protoKarya/Gaia · ecoPrimals/hud | **hud/primals.eco canonical WAN**; GH Pages shadow |
| detroit face | publicRecord + detroit | **publicRecord canonical** |

---

## Junk shortlist (safe later)

1. protoKarya/`seaFloor` — archive  
2. defendDetroit/`detroit` — archive after redirect  
3. amicusContra empty archived stubs — delete when policy allows  
4. protoKarya archived mega-dumps (`ecoPrimals`, `deploy-fabric`) — keep fossil **or** replace with single REDIRECT.md repo to save GH noise (careful: history)  
5. ecoPrimals/`swarmVine` — describe or archive  
6. Fix missing descriptions: amicusContra live thins, defendDetroit/tuebor, protoKarya leftovers

---

## Do **not** merge casually

- Justice evidence (`publicRecord`) ≠ primals nucleus  
- Springs ≠ products (validation vs shippable)  
- `amoeba` ≠ RustDesk upstream ethics — keep attribution  
- `Gaia` 2GB may hold unique organism state — inventory before slim

---

## One-liner

**syntheticChemistry is clean; ecoPrimals is nucleus; sporeGarden is product shelf; protoKarya is the absorb queue; defendDetroit needs a thin-twin trim; amicusContra needs empty-stub cleanup and a clutch CANONICAL decision.**

*lub-DUB · audit only · no transfers executed this stamp*
