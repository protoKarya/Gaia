#!/usr/bin/env bash
# Run ON eastGate — open streams to real biomeGate .114
set -euo pipefail
SSH=(ssh -o BatchMode=yes -o ConnectTimeout=8 -o ClearAllForwardings=yes -o ProxyCommand=none biomegate@192.168.4.114)

echo '=== HW stamp ==='
"${SSH[@]}" 'hostname; nproc; free -h | head -2; ip -4 -br addr; lspci -nn | grep -iE "nvidia|vga|3d|brain|akida" || true; nvidia-smi -L 2>&1 || true; ls -la /dev/akida* 2>&1 || true; lsmod | grep -i akida || true; systemctl is-active ollama || true'

if [[ -f "$HOME/polaris-chair.pub" ]]; then
  echo '=== enroll polaris pubkey ==='
  PUB=$(tr -d "\r\n" < "$HOME/polaris-chair.pub")
  "${SSH[@]}" "mkdir -p ~/.ssh && chmod 700 ~/.ssh && touch ~/.ssh/authorized_keys && chmod 600 ~/.ssh/authorized_keys && (grep -qF '$PUB' ~/.ssh/authorized_keys || echo '$PUB chair-polaris' >> ~/.ssh/authorized_keys) && echo ENROLLED && wc -l ~/.ssh/authorized_keys"
fi
