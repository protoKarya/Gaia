# Dromedary mesh — layers co-mingle

**Date:** 2 December 2026  
**Siblings:** [FACE_ORTHOGONAL.md](FACE_ORTHOGONAL.md) · [SINGLE_HOME.md](SINGLE_HOME.md) · [REPO_FAMILY_TREE.md](REPO_FAMILY_TREE.md)

Faces stay orthogonal (one job each). **Dromedaries co-mingle.** Each org layer runs (or will run) a gate peer that knows the other peers and can hand a visitor or an agent across without painting a second body.

## Law

1. **Orthogonal ≠ isolated.** A mouth does one job. The mesh lets mouths interact.
2. **One dromedary role per layer.** Not four copies of Gaia paint — four peers with clear ownership.
3. **Interact by route, not by nest.** Cross-layer traffic is redirect or proxy to the owning home. Never embed another face’s body under this hostname.
4. **FROM is required. TO is required.** A handoff without a source is not a mesh visit — it is a leak. Every cross-mouth jump stamps `?from={mouth}` on the destination.
5. **Learn into older.** Mesh config lives in `protoKarya/Gaia/runtime/` (deploy) and is mirrored into `ecoPrimals/songBird/ingested/dromedary/` (primal). Layer fragments live in this wateringHole desk.

## Layer peers

| Layer | Org | Dromedary role | Owns |
|-------|-----|----------------|------|
| Primal | `ecoPrimals` | capability gate | nestgate tube, hud Earth instruments desk |
| Spring | `syntheticChemistry` | validation door | science proofs that feed sporePrint |
| Garden | `sporeGarden` | growth door | footPrint / tideGlass / kenshi.reborn products |
| Deploy | `protoKarya` | organism gate (living `dromedary.toml`) | Gaia, sporePrint Pages redirects, kevin/hud hostnames |
| Record | `defendDetroit` + `amicusContra` | evidence door | detroit / tuebor / publicRecord |

## Four mouths — FROM and TO

| Mouth | Reach | Declare FROM | Go TO |
|-------|-------|--------------|-------|
| ME | `kevin.primals.eco` | `/from/me` | `/from/{src}/to/me` |
| Science | Pages sporePrint | `/from/science` | `/from/{src}/to/science` |
| Earth | `hud.primals.eco` | `/from/earth` | `/from/{src}/to/earth` |
| Tube | Pages nestgate | `/from/tube` | `/from/{src}/to/tube` |

**Grammar**

```
/from/{me|science|earth|tube}/to/{me|science|earth|tube}
→  {destination home}?from={src}
```

Bare `/to/{dst}` still works as a deploy-edge shortcut and stamps `?from=edge`. Prefer an explicit FROM.

Agents and humans use the same paths. CIS JSON peers may also hit `mcp.nestgate.io` — tube stays the agent membrane; they still carry FROM.

## Co-mingle rules

- Deploy peer is the public TLS edge today (`Gaia/runtime/dromedary.toml`).
- Other layer peers advertise the same `/from/*/to/*` map.
- Config fragments: `wateringHole/foundations/dromedary-layers/*.toml`.
- Runtime mesh table: `Gaia/runtime/dromedary-mesh.toml`.

## Not dual home

Redirecting `/from/earth/to/science` to Pages is a visit **with provenance**. Hosting a second sporePrint under hud is dual home. Mesh forbids the second.
