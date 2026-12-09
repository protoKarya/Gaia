#!/usr/bin/env bash
set -euo pipefail
PUB="$1"
ssh -o BatchMode=yes -o ConnectTimeout=8 biomegate@192.168.4.114 bash -s <<REMOTE
set -e
mkdir -p ~/.ssh
chmod 700 ~/.ssh
touch ~/.ssh/authorized_keys
chmod 600 ~/.ssh/authorized_keys
if ! grep -qF 'chair-polaris' ~/.ssh/authorized_keys 2>/dev/null; then
  echo '${PUB} chair-polaris' >> ~/.ssh/authorized_keys
  echo enrolled
else
  echo already
fi
hostname
nproc
free -g | head -2
grep -m1 'model name' /proc/cpuinfo
nvidia-smi -L || true
ls /dev/akida* 2>/dev/null || echo 'no /dev/akida*'
lspci -nn | grep -i brainchip || true
REMOTE
