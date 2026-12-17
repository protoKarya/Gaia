# Single home

**Date:** 2 December 2026

Leaving the house to visit somewhere else is not dual home. Dual home is claiming two origins for the same living body. That ends here.

## Law

1. **One origin.** Each living site has one home. A second URL is a visit, a redirect, or a fossil — never a second origin.
2. **Older wins.** The older repo and its history stay the origin. Do not force-push a newer shallow tree over it.
3. **Always learn from newer.** Fixes, unpainted builds, Pages faces, and flattenings that appeared on the newer path are eaten into the older origin (config, content, verify). Then the newer path stops being a home.
4. **Paint is not a home.** Cloudflare or Gaia serving a different body under a brand hostname is a visit that lies. The origin is the repo that holds the history; the public face is whatever URL actually serves that repo until DNS tells the truth.

## Flattened this wave

| Site | Older origin | Single public face now | What was the lie |
|------|--------------|------------------------|------------------|
| sporePrint | `protoKarya/sporePrint` (Mar 2026) | `https://protokarya.github.io/sporePrint/` | `sporeprint.primals.eco` painted Gaia |
| nestgate.io | `ecoPrimals/nestgate.io` (Nov 2026) | `https://ecoprimals.github.io/nestgate.io/` | `nestgate.io` painted corona |
| Detroit record | `defendDetroit/publicRecord` (Sep 2026) | `https://detroit.primals.eco` / publicRecord | `defendDetroit/detroit` was a second face; now a pointer |

**Gate learned (this desk):** `protoKarya/Gaia/runtime/dromedary.toml` redirects brand hostnames to those faces. Willis / CF must deploy that (or equivalent) so visits stop lying. See `handoffs/SINGLE_HOME_REDOX_HANDOFF_2026-12-02.md`.

**Faces orthogonal:** one job per mouth — [FACE_ORTHOGONAL.md](FACE_ORTHOGONAL.md). sporePrint = science, kevin = ME, HUD = Earth, nestgate = tube.

**Anchor triad:** [ANCHOR_TRIAD.md](ANCHOR_TRIAD.md) — **D** (ecoPrimals · protoKarya · wateringHole) is deepest default for the shared push/record; **ABC** (mouths · deploy · particle) anchors IN to D and OUT to free-float HUD.

Willis remains another agent's forge mirror, not a second content origin for these sites.

## Not dual home

- `primals.eco` (Gaia organism) and free-float `hud.primals.eco` (Earth HUD) are related visits, different bodies.
- `ecoprimals.github.io/hud` is a **visit/bounce** to `hud.primals.eco` (ANCHOR_TRIAD · HUD out) — not a second Earth origin.
- Case flats once nested under Gaia were visitors; the case orgs are the homes.
- GitHub Pages for a repo that already is the origin is the face of that origin, not a second home — once `base_url` and homepage name it.
