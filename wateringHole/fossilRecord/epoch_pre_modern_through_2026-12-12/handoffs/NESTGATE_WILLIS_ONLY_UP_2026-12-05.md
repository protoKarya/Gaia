# nestgate.io UP · Willis-only DNS · 2026-12-05

## What was wrong

CF DNS for `nestgate.io` had **4 A + 3 AAAA peers**. Some paths flapped / felt “down” even when Willis was healthy.  
`/api/senses` also mislabeled the VPS as `gate: eastGate` (Linux default).

## Fix

1. **DNS** — drop non-Willis A/AAAA on apex / www / `*`; keep only `170.64.190.68` + Willis AAAA, orange, SSL Full(strict)
2. **Purge** nestgate CF cache
3. **`GAIA_GATE=Willis`** + `gate_name()` reads env / Willis stamp (no more false eastGate on syd VPS)

## Verify

```
https://nestgate.io/          → 200 Klein Face · living
https://nestgate.io/api/senses → gate Willis · ok true
https://nestgate.io/api/amoeba → living true
https://nestgate.io/reedit · /atlas → 200
```

## Note

`primals_alive` may still be low (LAN primals not on VPS). BODY HTML + bolus are UP; mesh quorum is separate from the mouth being online.
