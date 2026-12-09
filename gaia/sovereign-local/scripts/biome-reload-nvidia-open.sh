#!/usr/bin/env bash
set -euo pipefail
echo '=== packages ==='
dpkg -l | grep -E 'nvidia-driver-580' || true
echo '=== modinfo ==='
modinfo nvidia | egrep '^(filename|version|license|name):' | head || true
echo '=== stop display/ollama ==='
sudo systemctl stop ollama || true
sudo systemctl stop gdm3 || sudo systemctl stop gdm || true
sleep 1
echo '=== rmmod ==='
sudo rmmod nvidia_uvm nvidia_drm nvidia_modeset nvidia 2>&1 || true
sleep 1
echo '=== modprobe ==='
sudo modprobe nvidia
sudo modprobe nvidia_uvm
sudo modprobe nvidia_drm || true
echo '=== smi ==='
nvidia-smi -L 2>&1 || true
nvidia-smi 2>&1 | head -25 || true
echo '=== journal ==='
journalctl -k -b --no-pager | grep -iE 'NVRM|open kernel|RmInit' | tail -15 || true
sudo systemctl start ollama || true
