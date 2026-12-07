#!/usr/bin/env bash
# harvest-nucleus-linux-wsl.sh — FULL NUCLEUS ELF pack for Willis VPS
# Run inside WSL Ubuntu. Stages to depot/ecoprimal-nucleus/linux-x86_64/
set -euo pipefail

ROOT="${GAIA_ROOT:-/mnt/c/Users/mokke/Desktop/Gaia}"
TARGET="${NUCLEUS_TARGET:-x86_64-unknown-linux-gnu}"
OUT="$ROOT/depot/ecoprimal-nucleus/linux-x86_64"
BUILD_ROOT="${NUCLEUS_BUILD_ROOT:-$HOME/nucleus-build}"
mkdir -p "$OUT" "$BUILD_ROOT"

# VPS nucleus (no desktop HUD skins)
declare -A CRATES=(
  [beardog]=primals/bearDog
  [songbird]=primals/songBird
  [biomeos]=primals/biomeOS
  [skunkbat]=primals/skunkBat
  [swarmvine]=primals/swarmVine
  [toadstool]=primals/toadStool
  [coralreef]=primals/coralReef
  [barracuda]=primals/barraCuda
  [nestgate]=primals/nestGate
  [rhizocrypt]=primals/rhizoCrypt
  [loamspine]=primals/loamSpine
  [sweetgrass]=primals/sweetGrass
  [squirrel]=primals/squirrel
  [petaltongue]=primals/petalTongue
  [bingocube]=primals/bingoCube
  [sourdough]=primals/sourDough
)

ONLY="${1:-}"
ok=0
miss=()
rows=()

build_one() {
  local name="$1"
  local rel="${CRATES[$name]}"
  local src="$ROOT/$rel"
  local tdir="$BUILD_ROOT/$name"
  mkdir -p "$tdir"
  echo "=== BUILD $name ($TARGET) ==="
  if [[ ! -f "$src/Cargo.toml" ]]; then
    echo "MISS source $src"
    miss+=("$name")
    return 1
  fi
  # Prefer package name == binary name; fall back to default bin
  if ! (cd "$src" && CARGO_TARGET_DIR="$tdir" cargo build --release --target "$TARGET" --bin "$name" 2>"$tdir/build.err"); then
    echo "retry without --bin for $name"
    if ! (cd "$src" && CARGO_TARGET_DIR="$tdir" cargo build --release --target "$TARGET" 2>>"$tdir/build.err"); then
      echo "FAIL $name — see $tdir/build.err"
      tail -40 "$tdir/build.err" || true
      miss+=("$name")
      return 1
    fi
  fi
  local bin=""
  for cand in \
    "$tdir/$TARGET/release/$name" \
    "$tdir/release/$name"; do
    if [[ -f "$cand" ]]; then bin="$cand"; break; fi
  done
  if [[ -z "$bin" ]]; then
    echo "MISS binary after build: $name"
    miss+=("$name")
    return 1
  fi
  install -m 755 "$bin" "$OUT/$name"
  local bytes
  bytes=$(stat -c%s "$OUT/$name")
  local mb
  mb=$(awk -v b="$bytes" 'BEGIN{printf "%.2f", b/1048576}')
  file "$OUT/$name" || true
  echo "OK $name ${mb}MB"
  rows+=("$name|$bytes|$mb|$bin")
  ok=$((ok+1))
}

if [[ -n "$ONLY" ]]; then
  build_one "$ONLY"
else
  for name in beardog songbird biomeos skunkbat swarmvine toadstool coralreef barracuda nestgate rhizocrypt loamspine sweetgrass squirrel petaltongue bingocube sourdough; do
    build_one "$name" || true
  done
fi

MAN="$OUT/NUCLEUS_BINS.json"
{
  echo '{'
  echo '  "law": "FULL NUCLEUS atomics · Willis VPS linux ELF · gates follow polaris",'
  echo "  \"generated\": \"$(date -u +%Y-%m-%dT%H:%M:%SZ)\","
  echo '  "host": "POLARIS-WSL",'
  echo '  "family": "gaia-pi",'
  echo '  "node": "polaris",'
  echo "  \"target\": \"$TARGET\","
  echo "  \"depot\": \"$OUT\","
  echo "  \"count_ok\": $ok,"
  echo "  \"count_miss\": ${#miss[@]},"
  echo -n '  "missing": ['
  if ((${#miss[@]})); then
    printf '"%s"' "${miss[0]}"
    for ((i=1;i<${#miss[@]};i++)); do printf ', "%s"' "${miss[$i]}"; done
  fi
  echo '],'
  echo '  "bins": ['
  first=1
  for row in "${rows[@]:-}"; do
    IFS='|' read -r n bytes mb src <<<"$row"
    [[ -z "${n:-}" ]] && continue
    if [[ $first -eq 0 ]]; then echo ','; else first=0; fi
    printf '    {"name":"%s","dest":"%s","bytes":%s,"mb":%s,"source":"%s"}' "$n" "$n" "$bytes" "$mb" "$src"
    echo
  done
  echo '  ]'
  echo '}'
} > "$MAN"

{
  echo "# FULL NUCLEUS — linux VPS"
  echo
  echo "- generated: $(date -u +%Y-%m-%dT%H:%M:%SZ)"
  echo "- target: \`$TARGET\`"
  echo "- ok: $ok · miss: ${#miss[@]}"
  echo "- depot: \`$OUT\`"
  echo
  echo "| primal | MB |"
  echo "|--------|----|"
  for row in "${rows[@]:-}"; do
    IFS='|' read -r n bytes mb src <<<"$row"
    [[ -z "${n:-}" ]] && continue
    echo "| $n | $mb |"
  done
} > "$OUT/README.md"

echo "STAGED $ok bins → $OUT (miss=${#miss[@]})"
du -sh "$OUT" || true
