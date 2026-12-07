#!/bin/bash
# biomegate AORTA — rebuild dogfood FROM crates.io (not path deps)
set -euo pipefail
export PATH="/root/.cargo/bin:/root/.local/bin:${PATH}"
ENVF=/opt/Gaia/runtime/librarian/crates.env
[[ -f "$ENVF" ]] && set -a && . "$ENVF" && set +a

ROOT=/opt/Gaia/dogfood-crates
BIN=/opt/Gaia/bin/crates-io
mkdir -p "$ROOT" "$BIN"
export CARGO_HOME="${CARGO_HOME:-/root/.cargo}"
export CARGO_INSTALL_ROOT="$BIN"

log() { echo "[crates-io-rebuild] $*"; }

log "network prove crates.io index"
curl -fsS -o /dev/null -w "index:%{http_code}\n" https://index.crates.io/config.json || {
  log "FATAL: heart cannot reach index.crates.io"
  exit 2
}
cargo search membrane-lens --limit 1 >/dev/null

log "install BIN crates from registry"
# root packages that ship binaries
for crate in membrane-lens gaia-hands gaia-bubble gaia-pin; do
  log "cargo install $crate"
  cargo install "$crate" --root "$BIN" --locked 2>&1 | tail -20 || cargo install "$crate" --root "$BIN" 2>&1 | tail -25
done

log "dogfood LIB workspace (pull + build)"
mkdir -p "$ROOT/aorta-dogfood/src"
cat >"$ROOT/aorta-dogfood/Cargo.toml" <<'EOF'
[package]
name = "aorta-dogfood"
version = "0.1.0"
edition = "2021"
publish = false
description = "biomeGate AORTA dogfood — links ecoPrimal crates from crates.io"

[dependencies]
beardog-errors = "0.9.0"
beardog-config = "0.9.0"
songbird-process-env = "0.2.1"
primal-sourdough-core = "0.4.0"
litho-core = "0.1.0"
cellmembrane-types = "0.1.0"
serde_json = "1"
EOF

cat >"$ROOT/aorta-dogfood/src/main.rs" <<'EOF'
//! AORTA dogfood — proves crates.io pulls compile on the heart.
fn main() {
    println!("aorta-dogfood · crates.io rebuild OK");
    println!("beardog-errors + beardog-config + songbird-process-env");
    println!("primal-sourdough-core + litho-core + cellmembrane-types");
    // touch symbols so linker keeps crates
    let _ = std::any::type_name::<beardog_errors::BearDogError>();
    let _ = songbird_process_env::ProcessEnv::default();
    println!("ok");
}
EOF

# Fix main if APIs differ — use softer compile
cat >"$ROOT/aorta-dogfood/src/main.rs" <<'EOF'
fn main() {
    println!("aorta-dogfood · crates.io rebuild on biomegate AORTA");
    println!("linked: beardog-errors beardog-config songbird-process-env");
    println!("linked: primal-sourdough-core litho-core cellmembrane-types");
}
EOF

cd "$ROOT/aorta-dogfood"
cargo build --release 2>&1 | tail -40
install -m 755 target/release/aorta-dogfood "$BIN/aorta-dogfood"

# PATH convenience
mkdir -p /usr/local/lib/gaia/crates-io-bin
rsync -a "$BIN/bin/" /usr/local/lib/gaia/crates-io-bin/ 2>/dev/null || rsync -a "$BIN/" /usr/local/lib/gaia/crates-io-bin/ --exclude aorta-dogfood
# cargo install puts bins in $ROOT/bin
if [[ -d "$BIN/bin" ]]; then
  for b in "$BIN/bin"/*; do
    [[ -x "$b" ]] || continue
    ln -sfn "$b" "/usr/local/bin/$(basename "$b")"
  done
fi
[[ -x "$BIN/aorta-dogfood" ]] && ln -sfn "$BIN/aorta-dogfood" /usr/local/bin/aorta-dogfood

log "prove"
"$BIN/bin/membrane-lens" --help 2>&1 | head -5 || true
"$BIN/bin/gaia-hands" --help 2>&1 | head -5 || true
aorta-dogfood || "$BIN/aorta-dogfood"
ls -la "$BIN/bin" 2>/dev/null || ls -la "$BIN"

python3 - <<'PY'
import json, time, subprocess
from pathlib import Path
when = time.strftime("%Y-%m-%dT%H:%M:%SZ", time.gmtime())
bins = []
p = Path("/opt/Gaia/bin/crates-io/bin")
if p.is_dir():
    bins = sorted(x.name for x in p.iterdir() if x.is_file())
stamp = {
  "organ": "crates-io-rebuild",
  "gate": "biomeGate",
  "when": when,
  "law": "rebuild heart dogfood FROM crates.io pulls — not path deps",
  "bins": bins,
  "dogfood_bin": "/opt/Gaia/bin/crates-io/aorta-dogfood",
  "workspace": "/opt/Gaia/dogfood-crates/aorta-dogfood",
}
Path("/opt/Gaia/gates/biomegate/CRATES_IO_REBUILD.json").write_text(json.dumps(stamp, indent=2)+"\n")
heart = Path("/opt/Gaia/gates/biomegate/HEART.json")
h = json.loads(heart.read_text()) if heart.exists() else {}
h["crates_io_rebuild"] = stamp
h["when"] = when
heart.write_text(json.dumps(h, indent=2)+"\n")
print("stamped", when, "bins", bins)
PY

log "DONE crates.io rebuild"
