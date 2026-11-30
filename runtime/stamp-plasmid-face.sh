#!/bin/sh
# Stamp the same gaia-hud + dromedary plasmid onto a face that already admits this key.
# Run FROM golgiSydney as root: FACE=golgiBody HOST=x.x.x.x sh stamp-plasmid-face.sh
# Do not call this until SSH BatchMode works. Do not add Cloudflare A until :80 answers 200.
set -e
FACE="${FACE:?set FACE=golgiBody|golgiHetzner|golgiVultrAtl|golgiVultr}"
HOST="${HOST:?set HOST=public IPv4}"
KEY="${KEY:-/root/.ssh/id_ed25519_vps}"
ssh -i "$KEY" -o BatchMode=yes -o IdentitiesOnly=yes -o ConnectTimeout=8 root@"$HOST" "echo ADMITTED; hostname"
rsync -az --delete \
  --exclude '.git' --exclude 'target' --exclude 'node_modules' --exclude 'runtime/librarian' \
  --exclude 'publicRecord/.git' \
  /opt/Gaia/ root@"$HOST":/opt/Gaia/
scp -i "$KEY" /opt/Gaia/runtime/gaia-hud.vps.service root@"$HOST":/etc/systemd/system/gaia-hud.service
scp -i "$KEY" /opt/Gaia/runtime/dromedary.vps.toml root@"$HOST":/etc/dromedary.toml
ssh -i "$KEY" -o BatchMode=yes root@"$HOST" "sh -s" <<EOF
set -e
id gaia >/dev/null 2>&1 || useradd -r -d /opt/Gaia -s /usr/sbin/nologin gaia
mkdir -p /opt/Gaia /var/lib/dromedary/certs
chown -R gaia:gaia /opt/Gaia
sed -i "s/GAIA_FACE=.*/GAIA_FACE=$FACE/" /etc/systemd/system/gaia-hud.service
systemctl daemon-reload
systemctl enable --now gaia-hud
# dromedary binary rides with the rsync of gardens/dromedary target if present
if [ -x /opt/Gaia/gardens/dromedary/target/release/dromedary ]; then
  ln -sf /opt/Gaia/gardens/dromedary/target/release/dromedary /usr/local/bin/dromedary
  cat >/etc/systemd/system/gaia-dromedary.service <<'U'
[Unit]
Description=dromedary HTTP :80 to gaia-hud
After=network-online.target gaia-hud.service
Wants=network-online.target
[Service]
Type=simple
ExecStart=/usr/local/bin/dromedary --config /etc/dromedary.toml
Restart=always
RestartSec=1
[Install]
WantedBy=multi-user.target
U
  systemctl enable --now gaia-dromedary
fi
sleep 1
ss -lnt | grep -E ':80|:8095' || true
curl -sS -o /dev/null -w "local80:%{http_code}\\n" -H "Host: hud.primals.eco" http://127.0.0.1/senses || true
EOF
echo "STAMPED $FACE. Probe :80 then extra orange A. Not before."
