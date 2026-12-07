#!/usr/bin/env bash
# fp_data_pulse_down.sh — Willis · apply staged tarball onto thin FootPrint data (website-close)
# Normally invoked by east ferry after biomegate pulse-up. Can also run if /tmp/latest.tgz already staged.
set -euo pipefail

DST="${DST:-/opt/Gaia/thin-public/footprint}"
TGZ="${TGZ:-/tmp/latest.tgz}"
STAMP_IN="${STAMP_IN:-/tmp/stamp.json}"
PULSE="${PULSE:-/opt/Gaia/thin-public/fp-pulse}"

test -s "$TGZ"
mkdir -p "$DST" "$PULSE"
tar -xzf "$TGZ" -C "$DST"
if [ -f "$STAMP_IN" ]; then cp -f "$STAMP_IN" "$PULSE/stamp.json"; fi
cp -f "$TGZ" "$PULSE/latest.tgz"
if [ -d /opt/Gaia/thin-public/thin/FootPrint/client ]; then
  tar -xzf "$TGZ" -C /opt/Gaia/thin-public/thin/FootPrint/client
fi
REALITY=$(find "$DST/data/reality" -type f 2>/dev/null | wc -l | tr -d ' ')
date -u +%Y-%m-%dT%H:%M:%SZ | tee "$PULSE/last-down.txt"
echo "pulse-down reality=$REALITY fold=TRANS_DOWN_to_website"
