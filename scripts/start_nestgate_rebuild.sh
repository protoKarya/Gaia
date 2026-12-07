#!/usr/bin/env bash
set -uo pipefail
export PATH=/root/.cargo/bin:$PATH
export RUSTUP_AUTO_INSTALL=0
echo START
cARGO_TARGET_DIR=/home/gaia/nucleus-build/nestgate cargo build --release --bin nestgate --manifest-path /home/gaia/nucleus-src/primals/nestGate/Cargo.toml > /tmp/build-nestgate2.log 2>&1
ec=$?
if [ $ec -eq 0 ]; then
  install -m 755 /home/gaia/nucleus-build/nestgate/release/nestgate /home/gaia/tower/bin/nestgate
  echo NESTGATE_OK
else
  echo NESTGATE_FAIL
  tail -60 /tmp/build-nestgate2.log
  exit $ec
fi
