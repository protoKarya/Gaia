# HANDOFF · bingoCube bag of holding · static QR id every page · 023 · 2026-12-11

**Law:** Absorb mobile L-eye bingoCube QR so **any and all pages/rooms** carry a **static bingoCube QR id** for rapid navigation inside the bag of holding.

---

## Id

```text
canonicalize(URL) → FNV-1a → bingoCube [x,y,z]∈1..5 + 8-hex
pair URL = canon?eye=left&bc=hex&bag=1&dev=grapheneGate
```

Same hash as `stereo-chiasm.bingoHashCoords` — QR coords stay stable for a room.

---

## Landed

| Artifact | Path |
|---|---|
| Petal | `static/js/redox/emitted/bingo-bag.js` |
| Wire | `chrome-wire.js` loads bag on every face |
| Senses | `senses-boot` + living_shells script list |
| Gut | `data/gut/bingo-bag.json` |

**UX:** chip bottom-right · click / **Alt+B** · Copy / Open L eye · recent bag list.

---

## Prove

```
https://kevin.primals.eco/   → chip with [x,y,z]·hex
https://hud.primals.eco/senses#eye
https://nestgate.io/
Alt+B → bag modal · scan from grapheneGate
```
