#!/bin/bash
# Audit what biomegate lacks for self-build / Willis reach / redox install
set +e
REPO="${GAIA_REPO:-/opt/Gaia}"
echo "=== TOOLS ==="
for c in cargo rustc npm node python3 git curl scp rsync tar mise; do
  printf '%-8s ' "$c"
  if command -v "$c" >/dev/null 2>&1; then command -v "$c"; else echo MISSING; fi
done
echo "rustc: $(rustc --version 2>/dev/null || echo none)"
echo "cargo: $(cargo --version 2>/dev/null || echo none)"
echo "=== GAIA-HUD ==="
ls -la /usr/local/lib/gaia/bin/gaia-hud 2>/dev/null || echo NO_BIN
ls -la "$REPO/primals/gaia-hud-rs" 2>/dev/null | head -12
echo "src_count=$(ls "$REPO/primals/gaia-hud-rs/src" 2>/dev/null | wc -l)"
test -f "$REPO/primals/gaia-hud-rs/src/experiment_lab.rs" && echo HAS_EXP || echo NO_EXP
test -f "$REPO/primals/gaia-hud-rs/Cargo.toml" && echo HAS_CARGO_TOML || echo NO_CARGO_TOML
echo "=== NODE ==="
node -v 2>/dev/null || echo NO_NODE
npm -v 2>/dev/null || echo NO_NPM
echo "=== WILLIS REACH ==="
curl -sS -o /dev/null -w 'willis_thin8097:%{http_code} t:%{time_total}\n' --connect-timeout 6 http://170.64.190.68:8097/thin/INDEX.json
curl -sS -o /dev/null -w 'willis_https_hud:%{http_code}\n' --connect-timeout 8 https://hud.primals.eco/api/experiments
curl -sS -o /dev/null -w 'willis_thin_exp:%{http_code}\n' --connect-timeout 6 http://170.64.190.68:8097/thin/experiments/live-labs.json
echo "=== SSH KEYS ==="
ls -la /root/.ssh/*.pub /home/biomegate/.ssh/*.pub 2>/dev/null
echo "=== FOOTPRINT ==="
test -d "$REPO/gardens/proto/footPrint" && echo FP_DIR_OK || echo NO_FP
test -f "$REPO/gardens/proto/footPrint/package.json" && echo FP_PKG_OK || echo NO_FP_PKG
echo "=== GUT LIVE LABS ==="
ls -la "$REPO/data/gut/live-labs.json" "$REPO/data/gut/experiment-runs.jsonl" 2>/dev/null
echo "=== MISE EXISTING ==="
ls "$REPO/runtime/mise_en_place_biomegate" 2>/dev/null | head -30
ls "$REPO/runtime"/*willis* "$REPO/runtime"/pull_thin* 2>/dev/null
echo "=== AORTA HELPER ==="
ls "$REPO/runtime/aorta_cargo.sh" 2>/dev/null || echo NO_AORTA_HELPER
echo AUDIT_DONE
