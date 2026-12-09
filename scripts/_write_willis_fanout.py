from pathlib import Path

# Fan-out ELF bins + gaia-*.service units from SYD to other Willis faces.
# Uses SYD as hop with its existing face keys when present; otherwise desk key.

content = r'''#!/usr/bin/env bash
set -euo pipefail
BINDIR=/home/gaia/tower/bin
UNITDIR=/etc/systemd/system
# Faces from org-bone (exclude SYD self)
FACES=(
  "golgiHetzner:2.28.141.35"
  "golgiVultrAtl:64.177.48.170"
  "golgiBody:40.160.96.29"
  "golgiVultr:202.182.107.135"
)

KEY_CANDIDATES=(
  /root/.ssh/id_ed25519_vps
  /root/.ssh/syd-to-faces
  /root/.ssh/id_ed25519
  /home/gaia/.ssh/id_ed25519
)

pick_key() {
  for k in "${KEY_CANDIDATES[@]}"; do
    [ -f "$k" ] && { echo "$k"; return 0; }
  done
  return 1
}

KEY=$(pick_key) || { echo "NO SSH KEY for fan-out"; exit 1; }
SSH=(ssh -i "$KEY" -o BatchMode=yes -o IdentitiesOnly=yes -o StrictHostKeyChecking=accept-new -o ConnectTimeout=12)
SCP=(scp -i "$KEY" -o BatchMode=yes -o IdentitiesOnly=yes -o StrictHostKeyChecking=accept-new -o ConnectTimeout=12)

BINS=()
for f in "$BINDIR"/*; do
  [ -x "$f" ] || continue
  BINS+=("$f")
done

UNITS=()
for u in "$UNITDIR"/gaia-*.service "$UNITDIR"/gaia-nucleus.target; do
  [ -f "$u" ] || continue
  UNITS+=("$u")
done

echo "key=$KEY bins=${#BINS[@]} units=${#UNITS[@]}"

for face in "${FACES[@]}"; do
  name="${face%%:*}"
  ip="${face##*:}"
  echo "===== FANOUT $name ($ip) ====="
  if ! "${SSH[@]}" "root@$ip" "mkdir -p /home/gaia/tower/bin /home/gaia/tower/run; id gaia >/dev/null 2>&1 || useradd -m -s /bin/bash gaia; chown -R gaia:gaia /home/gaia/tower"; then
    echo "SKIP $name — ssh failed"
    continue
  fi
  "${SCP[@]}" "${BINS[@]}" "root@$ip:/home/gaia/tower/bin/"
  "${SSH[@]}" "root@$ip" "chown gaia:gaia /home/gaia/tower/bin/*; chmod 755 /home/gaia/tower/bin/*"
  if [ ${#UNITS[@]} -gt 0 ]; then
    "${SCP[@]}" "${UNITS[@]}" "root@$ip:/etc/systemd/system/"
  fi
  # seed env if missing
  "${SSH[@]}" "root@$ip" "bash -s" <<REMOTE
set -e
if [ ! -f /home/gaia/tower/run/tower.env ]; then
  cat >/home/gaia/tower/run/tower.env <<EOF
FAMILY_ID=mitoBeacon
NODE_ID=${name}
BEARDOG_FAMILY_ID=mitoBeacon
BEARDOG_NODE_ID=${name}
SONGBIRD_FAMILY_ID=mitoBeacon
HOME=/home/gaia/tower/run
XDG_RUNTIME_DIR=/home/gaia/tower/run
TMPDIR=/home/gaia/tower/run
SECURITY_PROVIDER_SOCKET=/home/gaia/tower/run/beardog.sock
CRYPTO_PROVIDER_SOCKET=/home/gaia/tower/run/beardog.sock
BEARDOG_SOCKET=/home/gaia/tower/run/beardog.sock
EOF
  chown gaia:gaia /home/gaia/tower/run/tower.env
fi
systemctl daemon-reload
systemctl enable gaia-nucleus.target >/dev/null 2>&1 || true
for s in /etc/systemd/system/gaia-*.service; do
  b=\$(basename "\$s")
  systemctl enable "\$b" >/dev/null 2>&1 || true
done
# start core + sock primals if bins exist
for n in beardog songbird skunkbat swarmvine rhizocrypt loamspine sweetgrass bingocube sourdough squirrel coralreef barracuda toadstool biomeos nestgate petaltongue; do
  if [ -x /home/gaia/tower/bin/\$n ] && [ -f /etc/systemd/system/gaia-\$n.service ]; then
    systemctl restart gaia-\$n.service || true
  fi
done
ls -lh /home/gaia/tower/bin | head -30
systemctl list-units 'gaia-*' --no-pager | head -40
REMOTE
done

echo "FANOUT DONE"
'''

out = Path(__file__).with_name("_remote_willis_fanout.sh")
out.write_bytes(content.encode("utf-8"))
print(f"wrote {out} ({out.stat().st_size} bytes)")
