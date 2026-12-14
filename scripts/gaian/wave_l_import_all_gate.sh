#!/usr/bin/env bash
# Wave L P0 — blocking import-all / regression gate (deterministic).
set -euo pipefail
ROOT="$(cd "$(dirname "$0")/../.." && pwd)"
cd "$ROOT"

echo "=== wave_l_boot_selfcheck ==="
python3 scripts/gaian/wave_l_boot_selfcheck.py

echo "=== FASTQ harvest + fixtures + ≥20% coverage (P1) ==="
python3 scripts/gaian/wave_l_fastq_harvest.py
python3 scripts/gaian/wave_l_fastq_build_fixtures.py
python3 scripts/gaian/wave_l_fastq_capped_e2e.py
python3 scripts/gaian/wave_l_fastq_coverage20.py

echo "=== redox petal emit (Wave L faces) ==="
(
  cd static/rustscript
  for p in lithium-lab experiments-desk tideglass-redox hud-command-palette chrome-wire; do
    node scripts/emit-one.mjs "$p"
  done
)

echo "=== LiTHIUM isolation negatives ==="
if [[ -f protoKarya/LiTHIUM/scripts/isolation_negative_tests.py ]]; then
  python3 protoKarya/LiTHIUM/scripts/isolation_negative_tests.py
else
  echo "FAIL isolation script missing"; exit 1
fi

echo "=== gaia-hud cargo check ==="
(
  cd primals/gaia-hud-rs
  cargo check --quiet
)

echo "=== consumer compat (optional live) ==="
set +e
python3 scripts/gaian/wave_l_consumer_compat.py
rc=$?
set -e
if [[ $rc -eq 2 ]]; then
  echo "WARN HUD down — compat skipped (boot+isolation+cargo still required)"
elif [[ $rc -ne 0 ]]; then
  exit "$rc"
fi

echo "WAVE_L_IMPORT_ALL_GATE ok"
