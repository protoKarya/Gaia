# CLUTCH thymus LEFT + Zola color leak · 2026-12-06

## Bug
1. **CLUTCH · thymus** floated mid-paper / wrong column — Zola `body{display:flex}` + white `--bg` fought paint grid.
2. **Color pattern leak** — `sn-paint-lock` forced `background:#fff` on html/body; Zola `/css/main.css` `:root --bg:#fff` painted the chrome.

## Fix (v97)
- `#sn-left-rail` docks **INDEX + CLUTCH thymus** on the **LEFT**; `#sn-corpus` is paper SELF on the right.
- Paint-lock: dark chrome (`#0a0c0f`), `display:grid !important`, paper vars scoped inside `#sn-corpus`.
- Keep Zola `main.css` for paper cards; hide theme-toggle / bottom-tabs / skip-link inside corpus.
- `strip_foreign_css` keeps Gaia + `main.css`/`phi.css` only.

## Files
- `primals/gaia-hud-rs/src/corpus_paint.rs`
- `primals/gaia-hud-rs/src/zola_hugo_live.rs`
- `runtime/_sense_stage/corpus_paint.rs` + `zola_hugo_live.rs` (mirror)
- `static/css/corpus-paint.css`

## Deploy
- Syd (`golgiSydney` / Willis): rebuilt `gaia-hud`, restarted; CSS synced.
- Verify: `bodyBg rgb(10,12,15)`, rail `left:0`, clutch inside rail, corpus `left:~330`.
