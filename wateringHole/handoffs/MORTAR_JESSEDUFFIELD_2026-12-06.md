# MORTAR — jesseduffield (lazygit summit)

**Desk:** 2026-12-06  
**Ledger:** [protocols/MORTAR_COOPERATIVE_INGEST.md](../protocols/MORTAR_COOPERATIVE_INGEST.md) · **coGen 46:** `whitePaper/coGen/TRUST_IS_COOPERATIVE_GENERATION.md`  
**User:** [jesseduffield](https://github.com/jesseduffield) — lazygit · lazydocker · horcrux · OK?  
**Law:** bricks = existing Rust primals + gaia-hud. Public TUIs = **mortar**, not new primals.

---

## What this summit is

Terminal UX that makes ops **lazy** (fast, keyboard, one pane) without inventing another daemon. Same cut test as DHH/Numinous: more living face, not more binary.

---

## Tier map (63 repos → few stones)

| Tier | Repo | Mortar for which brick |
|------|------|-------------------------|
| **A** | **lazygit** (~84k★) | Cascade / Willis git ops face — *use as tool*, don’t rewrite as `gaia-lazygit` |
| **A** | **lazydocker** (~53k★) | Tower / nucleus container ops on Willis — desk muscle, not a primal |
| **A** | **horcrux** (+ horcrux-ui) | Secret split · share-without-passcode patterns — kinship with rhizoCrypt / custody; **patterns + optional binary**, no new primal |
| **B** | **lazycli** (Rust) | Turn static CLI → TUI — pattern for wrapping existing primal CLIs (beardog/sourdough) without new daemons |
| **B** | **lazycore** | Shared lazy* guts — study if we ever wrap multiple lazy tools |
| **B** | **notes / wisdom** | Craft notes — read, don’t ingest as code |
| **C** | lazynpm, lazy_migrate, lazysession | Niche TUIs — optional desk install |
| **A — GUT ENGINE** | **ai-battlegrounds** | Spatial AI colosseum mortar — LAN train · local browser offline mesh · WAN UP via LARVAL (see `COLOSSEUM_GUT_ENGINE_LOCAL_FIRST_2026-12-06.md`) |
| **D — skip** | OK? language, openpray, forks, homebrew taps, theme noise | Not mortar for mesh mouths |

---

## How it sits with our bricks

```
[bricks]  nestgate · petalTongue · LARVAL · cascade scripts · rhizoCrypt …
    │
    ├── mortar: lazygit / lazydocker   → human+agent ops on Willis (install, don’t reinvent)
    ├── mortar: horcrux patterns       → fragment custody (rhizoCrypt-adjacent)
    ├── mortar: lazycli patterns       → TUI skin on existing primal CLIs
    └── still not: new "lazyPrimal"
```

**vs DHH trail:** DHH = deploy/monolith convention (Kamal/ONCE). Jesse = **operator TUI** for git/docker/secrets. Complementary mortar.

**vs Numinous:** Numinous = playable rooms on HUD. Jesse = make the *ops* of shipping those rooms lazy.

---

## Do / Don’t

**Do:** document Willis desk as `lazygit` + `lazydocker` as standard ops; study horcrux share model against our secret law; keep binaries out of nucleus packs unless a mouth truly needs them.  
**Don’t:** scaffold `gaia-lazygit` primal; melt Go trees into AGPL nucleus; chase OK? language.

**One-liner:** jesseduffield = lazy ops mortar for existing bricks — install the summit tools, steal TUI patterns, birth zero new primals.
