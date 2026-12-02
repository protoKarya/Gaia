# Repo family tree

**Purpose:** The org and repo placement another team clones in order to work beside this one.
**Date:** 2 December 2026
**Sibling:** `PRIMAL_SPRING_GARDEN_TAXONOMY.md` is the layer model (primal, spring, garden). This file is where those layers sit as git repos.

Pull this repo first. The tree below is the setup.

```
FORGE/
  ecoPrimals/            one primal, one repo, plus the shared desk
  syntheticChemistry/    one spring, one repo
  protoKarya/            the first cell: organism, GIS, deploy, the Kenshi child
  defendDetroit/         the Detroit record
  amicusContra/          the case shelf
  sporeGarden/           org profile only
  ecoPrimal/             the personal shelf, including the reduced ludoSpring catalog
```

On this machine the root is `C:\Development\FORGE`. Another machine uses the same shape: one folder named for the GitHub org, and the repo inside it. The Desktop is not this tree.

```
git clone git@github.com:ecoPrimals/wateringHole.git FORGE/ecoPrimals/wateringHole
```

Then clone the living repos in the lists below into `FORGE/<org>/<repo>`. Do not clone a repo that this file marks as ingested or held.

---

## Lineage that matters

```
syntheticChemistry/ludoSpring
        └── protoKarya/kenshi.reborn
```

`syntheticChemistry/ludoSpring` is the parent. The local Kenshi history is 96 commits and opens at the ludoSpring inception. `protoKarya/kenshi.reborn` is the child name on GitHub. That GitHub repo is public and still empty. The 96 commits have not been published. Clone the parent for the science. Do not treat the empty child as the desk.

`ecoPrimal/ludoSpring` is a different shelf: the reduced public catalog. It is not the parent and it is not the child. The full desktop history must not be pushed onto it.

---

## protoKarya — clone these

| Repo | What it is |
|------|------------|
| `Gaia` | The organism |
| `footPrint` | GIS. Live at footprint.primals.eco |
| `amoeba` | The RustDesk gift |
| `cellMembrane` | Deploy layer. Also holds the ingested deploy bodies |
| `sporePrint` | The public science site. Also holds the card catalog |
| `sourDough` | Shared crates |
| `metalForge` | Bare metal |
| `tideGlass` | Field GPS |
| `.github` | Org profile |

`kenshi.reborn` is the child named above. The GitHub repo is empty.

### Already inside a parent

These protoKarya repos still exist. Their bodies were copied into the parent under `ingested/<name>/` on 2 December 2026. Clone the parent. Do not also clone the extra.

| Extra | Parent |
|-------|--------|
| `inkFish`, `esotericWebb`, `atlasHugged` | `syntheticChemistry/ludoSpring` |
| `initioChem` | `syntheticChemistry/hotSpring` |
| `helixVision`, `blueFish` | `syntheticChemistry/wetSpring` |
| `projectNUCLEUS`, `octoPus`, `pns-amoeba` | `protoKarya/cellMembrane` |
| `hypothesis`, `projectFOUNDATION` | `ecoPrimals/whitePaper` |
| `lithoSpore` | `ecoPrimals/loamSpine` |
| `dromedary` | `ecoPrimals/songBird` |
| `cursorIDE` | `ecoPrimals/squirrel` |
| `signal` | `ecoPrimals/skunkBat` |
| `gaia-mcp` | `ecoPrimals/hud` |
| `alexandria` | `protoKarya/sporePrint` |

### Held, not copied

| Repo | Why it is not in a parent |
|------|---------------------------|
| `ecoPrimals` | A snapshot of the organism. The living copy is `protoKarya/Gaia` plus the split org repos |
| `deploy-fabric` | An older snapshot of the same organism |
| `seaFloor` | A gate map that names places. It was left as the only copy |

---

## ecoPrimals — clone these

One repo per primal, plus the desk the teams share.

| Repo | What it is |
|------|------------|
| `wateringHole` | This repo. Specs, handoffs, and this tree |
| `hud` | The live face. Also holds `ingested/gaia-mcp` |
| `whitePaper` | The papers. Also holds `ingested/hypothesis` and `ingested/projectFOUNDATION` |
| `biomeOS` | Orchestration |
| `bearDog` | Cryptography |
| `songBird` | Network and TLS. Also holds `ingested/dromedary` |
| `nestGate` | Content-addressed storage |
| `toadStool` | Compute dispatch |
| `barraCuda` | GPU math |
| `coralReef` | Shader compilation |
| `squirrel` | AI coordination. Also holds `ingested/cursorIDE` |
| `petalTongue` | Visualization |
| `skunkBat` | Network defense. Also holds `ingested/signal` |
| `loamSpine` | Lineage and GuideStone. Also holds `ingested/lithoSpore` |
| `rhizoCrypt` | DAG provenance |
| `sweetGrass` | Attribution |
| `bingoCube` | Entropy |
| `swarmVine` | Gossip |
| `nestgate.io` | The gate face on GitHub Pages |
| `ecoPrimals.github.io` | The public organism page |
| `.github` | Org profile |

`Gaia`, `bearDog`, `songBird`, and `hud` are the large clones.

---

## syntheticChemistry — clone these

One repo per spring.

| Repo | What it is |
|------|------------|
| `ludoSpring` | Game science. Parent of `kenshi.reborn`. Holds `ingested/inkFish`, `ingested/esotericWebb`, `ingested/atlasHugged` |
| `hotSpring` | Computational physics. Holds `ingested/initioChem` |
| `wetSpring` | Metagenomics and analytical chemistry. Holds `ingested/helixVision` and `ingested/blueFish` |
| `neuralSpring` | ML primitives |
| `healthSpring` | PK/PD and biosignal validation |
| `groundSpring` | Measurement and geochemistry |
| `airSpring` | Precision agriculture |
| `primalSpring` | Composition patterns across springs |
| `coralForge` | Structure prediction. The repo is a shell; the related product body is `helixVision` inside `wetSpring` |
| `benchScale` | VM orchestration |
| `agentReagents` | VM image builder |
| `rustChip` | Neuromorphic computing. This one is a fork |
| `ionChannel` | Cross-spring data flow |
| `.github` | Org profile |

---

## The other orgs

| Org | Clone | Leave |
|-----|-------|-------|
| `defendDetroit` | `publicRecord`, `tuebor`, `detroit` | |
| `amicusContra` | `mi7-brief`, `bluegate-tenancy`, `clutch`, `lansing`, `tuebor-local`, `guerillaGorilla`, `lansingPride` | `defendDetroit`, `talos`, `scyBorg`, `poison-pill`, `briefs` are empty names. The Detroit record is the `defendDetroit` org |
| `sporeGarden` | `.github` only | The products that used to be described as sporeGarden are the ingested bodies above |
| `ecoPrimal` | `ludoSpring` only if the reduced catalog is the shelf you want | `TormentNexus` and `brainchip_devhub` are forks. `ecoPrimal` is the profile README |

---

## How a second team comes up beside this one

1. Clone `ecoPrimals/wateringHole` and read this file.
2. Make `FORGE/` and one directory per org.
3. Clone the living repos into `FORGE/<org>/<repo>`.
4. Read an ingested body from the parent. Do not clone the extra protoKarya repo as a second copy.
5. For the Kenshi line, clone `syntheticChemistry/ludoSpring`. The child repo `protoKarya/kenshi.reborn` is the name, and the history is not on GitHub yet.
6. Do not push the full ludoSpring history onto `ecoPrimal/ludoSpring`.
7. Do not clone `protoKarya/ecoPrimals`, `protoKarya/deploy-fabric`, or `protoKarya/seaFloor` in order to set up.

The May 2026 membrane list (`operations/REPO_MEMBRANE_BOUNDARY.md`) still places gardens in a sporeGarden org. That placement is older than this tree. This file is the placement to clone.
