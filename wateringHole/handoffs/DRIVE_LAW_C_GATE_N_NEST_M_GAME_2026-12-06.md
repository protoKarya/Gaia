# Drive law · C gate · N nest · M game — 2026-12-06

## Law

| Letter | Role | Owns |
|--------|------|------|
| **C:** | **Gate** | OS · boot · thin runtime · NOT the cathedral yard |
| **N:** | **Nest** (label `nest`) | **All primals / Gaia / Cursor heavy state / warehouse** |
| **M:** | **Game** | Play libraries only |

**Cut:** if it is DEV and lives on C, it is clogging the gate.

## What clogged C (found)

Cursor `AppData\Roaming\Cursor` ≈ **138 GB**, almost all from:

| File | Size | What |
|------|------|------|
| `…\globalStorage\state.vscdb` | **~26 GB** | Live Cursor global SQLite (chat/composer/workspace index) — **KEEP while Cursor open** |
| `state.vscdb.bak-*` ×4 on C | **~101 GB** | Full copies made during Gaian Cursor state surgery (local-only / picker / tissue / reconnect) |

### What is `state.vscdb.bak-local-only-120947`?

A **timestamped full backup** of Cursor’s `state.vscdb` taken when we ran the **local-only** Cursor override / tissue wiring scripts (Dec 5 ~12:09).  
VS Code / Cursor store UI + chat + agent memory in one SQLite file. Ours bloated to ~25 GB, so **each “safety bak” was another 25 GB clone**. Not a second Cursor install — duplicate snapshots of the same DB. Safe to delete once you still have the live `state.vscdb`.

Same pattern flooded **N:\gaia-cursor-bak** (~24× ~25 GB ≈ **601 GB** of `state.vscdb.gaian-hybrid-*.bak`).

## Crush executed this desk

| Action | Freed |
|--------|-------|
| Delete 4× `state.vscdb.bak*` on C `globalStorage` | **~100.8 GB** → C free **~29 → ~130 GB** |
| Delete all `state.vscdb*` copies under `N:\gaia-cursor-bak` | **~601 GB** nest reclaim |

Live `state.vscdb` (~26 GB) still on C until we junction Cursor User data → N (requires Cursor quit).

## Policy going forward

1. **Never** full-copy `state.vscdb` to C for “bak”. If bak needed: one file on `N:\gaia-cursor-bak\`, keep **max 1**, or use sparse/checksum only.  
2. Patch Gaian Cursor scripts: bak → N only · rotate 1 · refuse if target on C.  
3. Move **Gaia tree** → `N:\Gaia` (or `N:\primals\Gaia`) · leave Desktop shortcut/junction.  
4. After Cursor quit: move `AppData\Roaming\Cursor\User` → `N:\cursor-user` · junction back (optional; shrinks C by ~27 GB+).  
5. M: stays games — no depot / no rust targets.

## Next (not done this pass)

- [ ] Quit Cursor → VACUUM or relocate live `state.vscdb` (26 GB still on gate)  
- [ ] `robocopy` Desktop\Gaia → N:\Gaia · verify · junction  
- [ ] Harden `scripts/gaian/*` bak paths  

**One-liner:** C is the gate. N is the nest. Those AppData “chunks” were full clones of one obese Cursor SQLite — crushed on C and N.
