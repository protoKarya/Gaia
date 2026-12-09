#!/usr/bin/env bash
set -euo pipefail
echo '=== versions ==='
nvidia-smi --version 2>&1 || true
cat /proc/driver/nvidia/version 2>&1 || true
echo '=== query ==='
nvidia-smi -L 2>&1 || true
nvidia-smi -q 2>&1 | head -60 || true
echo '=== persistenced / fabric ==='
systemctl is-active nvidia-persistenced 2>&1 || true
lsmod | grep -E 'nouveau|nvidia'
echo '=== pci ==='
lspci -nnk -s 21:00.0
echo '=== journal NVRM ==='
journalctl -k -b --no-pager 2>/dev/null | grep -iE 'NVRM|nvidia|GPU has fallen|RmInitAdapter|50[0-9]0|blackwell|GB206' | tail -40 || true
echo '=== apt nvidia ==='
dpkg -l 'nvidia-*' 2>/dev/null | awk '/^ii/{print $2,$3}' | tail -30
echo '=== CUDA ==='
ls /usr/local/cuda*/version.json 2>/dev/null || true
which nvcc 2>/dev/null || true
