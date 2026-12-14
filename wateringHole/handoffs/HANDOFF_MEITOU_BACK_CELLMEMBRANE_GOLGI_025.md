# HANDOFF · run it back · JS/redox → TS/primals · cellMembrane=golgi · 025 · 2026-12-11

**Law:** Ship **TypeScript · Rust · primals**. Emitted JS is **protein only**.  
**Seat:** `cellMembrane/` **IS** golgiBody (periplasm + outer membrane).

---

## MEITOU back (this wave)

| Layer | Path | Role |
|---|---|---|
| RNA | `static/rustscript/src/petals/bingo-bag.ts` | bag of holding |
| RNA | `static/rustscript/src/petals/object-membrane.ts` | cell↔cell membrane push |
| RNA | `chrome-wire.ts` · `senses-boot.ts` | ensure bag + object-membrane |
| Protein | `static/js/redox/emitted/{bingo-bag,object-membrane}.js` | emit-one / meitou |
| DNA seat | `cellMembrane/` ≡ golgiBody `40.160.96.29` | Pure Rust membrane primal |
| Gut | `data/gut/cellmembrane-golgi.json` | seat stamp |

```bash
cd static/rustscript
node scripts/emit-one.mjs bingo-bag
node scripts/emit-one.mjs object-membrane
node scripts/emit-one.mjs chrome-wire
node scripts/emit-one.mjs senses-boot
```

---

## cellMembrane = golgiBody

Already in `membrane.toml`:

```text
cellMembrane IS the golgi — Pure Rust primal
[membrane.layers.periplasm] host = golgiBody · 40.160.96.29
```

HUD tissue (object membranes + bag rooms) drinks through this outer membrane.  
Do not invent a second golgi. Repo = seat.

---

## Continue absorb (ordered)

1. Any new petal → **TS first** → `emit-one` → Willis stamp  
2. Hand-edit of `emitted/*.js` = temporary protein only · fold back same day  
3. Jelly list still open: `gaia-globe-core` + FOOTPRINT_JS_JELLY Wave D  
4. Primals absorb: keep DNA in Rust crates; cellMembrane types already hold membrane domain

---

## Prove

```
Test-Path N:\Gaia\static\rustscript\src\petals\bingo-bag.ts
Test-Path N:\Gaia\static\rustscript\src\petals\object-membrane.ts
Select-String -Path N:\Gaia\cellMembrane\membrane.toml -Pattern 'golgiBody|alias'
https://hud.primals.eco/static/js/redox/emitted/object-membrane.js
```
