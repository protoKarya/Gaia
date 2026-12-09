#!/usr/bin/env bash
# fp_data_pulse_up.sh — biomegate owns FootPrint JSON · pack pulse for Willis WAN
# Law: biomegate absorbs → pulses UP · Willis mirrors → pulses DOWN to footprint.primals.eco
set -euo pipefail

WWW="${WWW:-/opt/Gaia/footprint-www/footprint}"
DATA="${DATA:-$WWW/data}"
PULSE="${PULSE:-$WWW/fp-pulse}"
STAMP="$PULSE/stamp.json"
TGZ="$PULSE/latest.tgz"
GATE="${GATE_NAME:-biomegate}"
TS=$(date -u +%Y-%m-%dT%H:%M:%SZ)

mkdir -p "$PULSE" "$DATA/reality"

# Optional absorb from east CAD mouth (LAN) into owner www — best-effort, never fail pulse
EAST_DATA="${EAST_DATA:-http://192.168.4.248:3002/data}"
absorb_one() {
  local rel="$1"
  local out="$DATA/$rel"
  mkdir -p "$(dirname "$out")"
  curl -sf --max-time 20 "$EAST_DATA/$rel" -o "$out.tmp" && mv -f "$out.tmp" "$out" || rm -f "$out.tmp"
}
# Core faces the website needs near CF/thin
for rel in \
  reality/site-atlas.geojson \
  reality/lithosphere.json \
  reality/gate-body.geojson \
  reality/street-ground-home.geojson \
  reality/lan-illuminate.geojson \
  reality/kevin-me.geojson \
  footprint-canonical.json
 do
  absorb_one "$rel" || true
done

# Pack whole data tree for Willis (closer to website)
rm -f "$TGZ"
tar -C "$WWW" -czf "$TGZ" data
BYTES=$(wc -c < "$TGZ" | tr -d ' ')
COUNT=$(find "$DATA/reality" -type f 2>/dev/null | wc -l | tr -d ' ')
SHA=$(sha256sum "$TGZ" | awk '{print $1}')

python3 - "$STAMP" "$GATE" "$TS" "$BYTES" "$COUNT" "$SHA" <<'PY'
import json, sys
from pathlib import Path
path, gate, ts, bytes_, count, sha = sys.argv[1:7]
Path(path).write_text(json.dumps({
  "gate": gate,
  "role": "fp-data-pulse-up",
  "fold": "TRANS_UP",
  "ts": ts,
  "bytes": int(bytes_),
  "reality_files": int(count),
  "sha256": sha,
  "tarball": "latest.tgz",
  "law": "biomegate absorbs · pulses UP · Willis mirrors · website drinks thin",
}, indent=2) + "\n")
print("pulse-up", gate, "reality", count, "bytes", bytes_)
PY

# Publish under static mouth so east ferry can curl LAN
# http://192.168.4.114:8096/footprint/fp-pulse/latest.tgz
ln -sfn "$TGZ" "$PULSE/fp-data-latest.tgz" 2>/dev/null || true
echo "$TS pulse-up ok reality=$COUNT bytes=$BYTES" >> /tmp/fp-data-pulse-up.log
