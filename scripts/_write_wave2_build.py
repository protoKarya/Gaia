from pathlib import Path

content = r'''#!/usr/bin/env bash
set -uo pipefail
export PATH=/root/.cargo/bin:$PATH
export RUSTUP_AUTO_INSTALL=0
export CARGO_TERM_COLOR=never
SRC=/home/gaia/nucleus-src/primals
BINDIR=/home/gaia/tower/bin
mkdir -p "$BINDIR" /home/gaia/nucleus-build

build_one() {
  local dir="$1" bin="$2"
  echo "===== BUILD $dir / $bin ====="
  cd "$SRC/$dir" || { echo "MISS src $dir"; return 1; }
  local tdir="/home/gaia/nucleus-build/$bin"
  mkdir -p "$tdir"
  if ! CARGO_TARGET_DIR="$tdir" cargo build --release --bin "$bin" >"/tmp/build-$bin.log" 2>&1; then
    echo "retry default for $bin"
    if ! CARGO_TARGET_DIR="$tdir" cargo build --release >>"/tmp/build-$bin.log" 2>&1; then
      echo "FAIL $bin"; tail -50 "/tmp/build-$bin.log"; return 1
    fi
  fi
  local out="$tdir/release/$bin"
  if [ ! -f "$out" ]; then
    out=$(find "$tdir/release" -maxdepth 1 -type f -name "$bin" 2>/dev/null | head -1)
  fi
  if [ -z "$out" ] || [ ! -f "$out" ]; then
    echo "NO BIN $bin"; tail -30 "/tmp/build-$bin.log"; return 1
  fi
  install -m 755 "$out" "$BINDIR/$bin"
  file "$BINDIR/$bin"
  ls -lh "$BINDIR/$bin"
}

build_one nestGate nestgate || true
build_one coralReef coralreef || true
build_one barraCuda barracuda || true
build_one toadStool toadstool || true
build_one petalTongue petaltongue || true
build_one biomeOS biomeos || true

echo "===== TOWER BIN FINAL ====="
ls -lh "$BINDIR"
du -sh "$BINDIR"
'''

out = Path(__file__).with_name("_remote_wave2_build.sh")
out.write_bytes(content.encode("utf-8"))
print(f"wrote {out} ({out.stat().st_size} bytes)")
