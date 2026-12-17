# Handoff — single-home redox (copy/paste for other agents)

**From:** local FORGE desk (LEFT / Development forge)  
**Date:** 2 December 2026  
**Law:** `ecoPrimals/wateringHole/foundations/SINGLE_HOME.md`

---

## Paste block for Willis / VPS / Gaia agents

```
SINGLE HOME REDOX — 2 Dec 2026 — for Willis / gate / Gaia agents

Visiting is not dual home. Older origin wins full history. Always learn from newer. One public face per living site. Paint is a lie, not a home.

THIS DESK (local ↔ GitHub) already did:
1. Law written: wateringHole/foundations/SINGLE_HOME.md (+ FORGE_MIRRORS, REPO_FAMILY_TREE, taxonomy).
2. sporePrint origin = protoKarya/sporePrint (Mar 2026).
   Face = https://protokarya.github.io/sporePrint/
   Zola base_url and GitHub homepage now name that face.
   sporeprint.primals.eco must NOT serve Gaia paint.
3. nestgate origin = ecoPrimals/nestgate.io.
   Face = https://ecoprimals.github.io/nestgate.io/
   FORGE taxonomy = https://ecoprimals.github.io/nestgate.io/forge/
   nestgate.io apex must NOT serve corona paint as a second body.
4. Detroit origin = defendDetroit/publicRecord. detroit repo is a pointer to that home.
5. Local FORGE living repos match GitHub living set (48). Fossils stay archived. seaFloor stays held.
6. Gaia runtime learned: protoKarya/Gaia/runtime/dromedary.toml now redirects
   sporeprint.primals.eco → Pages sporePrint
   nestgate.io / www.nestgate.io → Pages nestgate.io
   MCP/api/agent nestgate subdomains stay proxied.

YOUR JOB (Willis / CF / gate — not this desk):
A. Deploy / pull the dromedary.toml redirect change (or equivalent Caddy) so brand hostnames visit the single home instead of painting Gaia.
B. Do not add a Pages CNAME that orange-clouds through CF into a redirect loop (same class of bug that broke sporeprint custom domain before).
C. Willis FORGE mirror: pull GitHub; do not invent a second content origin. This desk owns local↔GitHub only.
D. When brand DNS can tell the truth, point hostnames at the origin face without a second body — until then redirects are the visit.

Homes to verify after your change:
- https://protokarya.github.io/sporePrint/          (must stay Zola docs)
- https://ecoprimals.github.io/nestgate.io/forge/   (must stay FORGE taxonomy)
- https://sporeprint.primals.eco/                   (must land on sporePrint home, not Gaia paint)
- https://nestgate.io/                              (must land on nestgate Pages, not corona paint)
- https://nestgate.io/forge                         (must land on FORGE taxonomy)

Do not force-push. Do not delete archived fossils.
Kenshi child published: sporeGarden/kenshi.reborn (96 commits; parent syntheticChemistry/ludoSpring).
protoKarya/kenshi.reborn redirects to that home.
```

---

## Short status for humans

| Site | Origin | Home now |
|------|--------|----------|
| sporePrint | `protoKarya/sporePrint` | https://protokarya.github.io/sporePrint/ |
| nestgate | `ecoPrimals/nestgate.io` | https://ecoprimals.github.io/nestgate.io/ |
| Detroit | `defendDetroit/publicRecord` | https://detroit.primals.eco |

Willis is another agent's forge mirror. This desk does not drive it.
