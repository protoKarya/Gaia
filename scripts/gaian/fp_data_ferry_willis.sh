#!/usr/bin/env bash
# fp_data_ferry_willis.sh — eastGate ferry · biomegate pulse → Willis thin data
# Runs on eastGate (has BatchMode SSH to Willis). Biomegate has no Willis key.
set -euo pipefail

BIOME_PULSE="${BIOME_PULSE:-http://192.168.4.114:8096/footprint/fp-pulse}"
WILLIS="${WILLIS:-root@170.64.190.68}"
WORK="${WORK:-/tmp/fp-data-ferry}"
TS=$(date -u +%Y-%m-%dT%H:%M:%SZ)

mkdir -p "$WORK"
curl -sf --max-time 120 "$BIOME_PULSE/stamp.json" -o "$WORK/stamp.json"
curl -sf --max-time 600 "$BIOME_PULSE/latest.tgz" -o "$WORK/latest.tgz"
test -s "$WORK/latest.tgz"
BYTES=$(wc -c < "$WORK/latest.tgz" | tr -d ' ')
echo "$TS ferry got bytes=$BYTES" >> /tmp/fp-data-ferry.log

scp -o BatchMode=yes -o ConnectTimeout=30 "$WORK/latest.tgz" "$WORK/stamp.json" "$WILLIS:/tmp/"
ssh -o BatchMode=yes -o ConnectTimeout=30 "$WILLIS" "bash -s" <<'REMOTE'
set -euo pipefail
DST=/opt/Gaia/thin-public/footprint
mkdir -p "$DST" /opt/Gaia/thin-public/fp-pulse
test -s /tmp/latest.tgz
# pulse DOWN onto WAN docroot data (website-close)
tar -xzf /tmp/latest.tgz -C "$DST"
cp -f /tmp/stamp.json /opt/Gaia/thin-public/fp-pulse/stamp.json
cp -f /tmp/latest.tgz /opt/Gaia/thin-public/fp-pulse/latest.tgz
# keep client mirror in sync if present
if [ -d /opt/Gaia/thin-public/thin/FootPrint/client ]; then
  mkdir -p /opt/Gaia/thin-public/thin/FootPrint/client
  tar -xzf /tmp/latest.tgz -C /opt/Gaia/thin-public/thin/FootPrint/client
fi
REALITY=$(find "$DST/data/reality" -type f 2>/dev/null | wc -l | tr -d ' ')
curl -sf -m 5 -o /dev/null "http://127.0.0.1:8097/footprint/data/reality/site-atlas.geojson"
curl -sf -m 5 -o /dev/null "http://127.0.0.1:8097/footprint/data/reality/lithosphere.json"
date -u +%Y-%m-%dT%H:%M:%SZ > /opt/Gaia/thin-public/fp-pulse/last-down.txt
echo "pulse-down ok reality=$REALITY" >> /tmp/fp-data-pulse-down.log
echo "WILLIS_DOWN_OK reality=$REALITY"
REMOTE

echo "$TS ferry done" >> /tmp/fp-data-ferry.log
