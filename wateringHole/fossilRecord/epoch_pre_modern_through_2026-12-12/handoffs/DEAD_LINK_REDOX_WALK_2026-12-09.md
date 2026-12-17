# Dead-link walk · crown + faces · RESOLVED 2026-12-09

## Result

| Pass | Probed | Dead |
|---|---|---|
| First walk | 136 | **17** |
| After Pages `@/` publish | 135 | 15 |
| After entity shortcode | 145 | 8 |
| **Final (rewrite+seeds clean)** | **138** | **0** |

## Fixes shipped

1. **sporePrint content** — root `/science/` `/springs/`… → Zola `@/` (dual-home safe)
2. **entity shortcode** — `get_url` instead of hardcoded `/primals/` (was leaking off project Pages)
3. **Pages deploy** — `protoKarya/sporePrint` CI Zola 0.22.1 · `f852c7b` + `621cb06`
4. **Organism petals** — epitope/nest-layers/hypothesis → kebab Pages URLs; SHAPE AI → `/v1/models`
5. **chrome-wire** — rewrite bare `protokarya.github.io/{section}/` → `/sporePrint/{section}/`

## Prove

- `…/cogen/hud-gaia-reform/` · `…/epitope-sort-compression/` · `…/springs/hotspring/` → 200
- vision thermal entity hrefs → `/sporePrint/primals/{barracuda,coralreef,toadstool}`
- rewalk: **dead_n=0**

## Scripts

- `scripts/gaian/dead-link-walk-009.py`
- `scripts/gaian/sporeprint-abs-link-redox-009.py`
- `scripts/gaian/sporeprint-fix-at-links-009.py`
