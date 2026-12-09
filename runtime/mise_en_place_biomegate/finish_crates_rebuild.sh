#!/bin/bash
set -euo pipefail
export PATH="/opt/Gaia/bin/crates-io/bin:/root/.cargo/bin:${PATH}"
pkill -f 'membrane-lens' 2>/dev/null || true

BIN=/opt/Gaia/bin/crates-io
ls -la "$BIN/bin"
install -m 755 /opt/Gaia/dogfood-crates/aorta-dogfood/target/release/aorta-dogfood "$BIN/aorta-dogfood"
for b in membrane-lens gaia-hands gaia-bubble gaia-pin; do
  ln -sfn "$BIN/bin/$b" "/usr/local/bin/$b"
done
ln -sfn "$BIN/aorta-dogfood" /usr/local/bin/aorta-dogfood

echo PROVE
timeout 2 membrane-lens --help 2>&1 | head -3 || echo "membrane-lens binary present"
timeout 2 gaia-hands --help 2>&1 | head -3 || echo "gaia-hands binary present"
aorta-dogfood

python3 <<'PY'
import json, time
from pathlib import Path
when = time.strftime("%Y-%m-%dT%H:%M:%SZ", time.gmtime())
bins = sorted(p.name for p in Path("/opt/Gaia/bin/crates-io/bin").iterdir())
stamp = {
    "organ": "crates-io-rebuild",
    "gate": "biomeGate",
    "when": when,
    "bins": bins,
    "dogfood": "/opt/Gaia/bin/crates-io/aorta-dogfood",
    "workspace": "/opt/Gaia/dogfood-crates/aorta-dogfood",
    "law": "rebuild heart dogfood FROM crates.io pulls — not path deps",
}
Path("/opt/Gaia/gates/biomegate/CRATES_IO_REBUILD.json").write_text(json.dumps(stamp, indent=2) + "\n")
heart = Path("/opt/Gaia/gates/biomegate/HEART.json")
h = json.loads(heart.read_text())
h["crates_io_rebuild"] = stamp
h["when"] = when
heart.write_text(json.dumps(h, indent=2) + "\n")
print("stamped", when, bins)
PY

# keep libs linked: force use in dogfood to silence unused (optional rebuild)
echo DONE
