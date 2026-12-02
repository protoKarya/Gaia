#!/bin/sh
set -e
FACE="${1:?face}"
export PATH=/usr/bin:/bin:/usr/sbin:/sbin
id gaia >/dev/null 2>&1 || useradd -r -d /opt/Gaia -s /usr/sbin/nologin gaia
mkdir -p /opt/Gaia /var/lib/dromedary/certs /opt/Gaia/gardens/dromedary /usr/local/bin
if [ -f /tmp/willis-plasmid.tgz ]; then
  tar -C /opt/Gaia -xzf /tmp/willis-plasmid.tgz
  rm -f /tmp/willis-plasmid.tgz
fi
if [ -x /opt/Gaia/bin/gaia-hud ]; then
  install -m 755 /opt/Gaia/bin/gaia-hud /usr/local/bin/gaia-hud
fi
if [ -x /opt/Gaia/bin/dromedary ]; then
  install -m 755 /opt/Gaia/bin/dromedary /usr/local/bin/dromedary
fi
if [ -f /tmp/hud.primals.eco.crt ]; then
  mv /tmp/hud.primals.eco.crt /tmp/hud.primals.eco.key /var/lib/dromedary/certs/
  chmod 644 /var/lib/dromedary/certs/hud.primals.eco.crt
  chmod 600 /var/lib/dromedary/certs/hud.primals.eco.key
fi
chown -R gaia:gaia /opt/Gaia
cat >/etc/systemd/system/gaia-hud.service <<EOF
[Unit]
Description=gaia-hud living petalTongue (VPS loopback)
After=network-online.target
Wants=network-online.target
[Service]
Type=simple
User=gaia
Group=gaia
WorkingDirectory=/opt/Gaia
ExecStart=/usr/local/bin/gaia-hud --bind 127.0.0.1 --port 8095 --repo /opt/Gaia
Restart=always
RestartSec=1
TimeoutStopSec=2
Environment=RUST_LOG=info
Environment=GAIA_FACE=$FACE
[Install]
WantedBy=multi-user.target
EOF
cat >/etc/systemd/system/gaia-dromedary.service <<'EOF'
[Unit]
Description=dromedary public HUD door (VPS :80 HTTP + :443 TLS)
After=network-online.target gaia-hud.service
Wants=gaia-hud.service
[Service]
Type=simple
User=root
WorkingDirectory=/opt/Gaia/gardens/dromedary
ExecStart=/usr/local/bin/dromedary --config /opt/Gaia/runtime/dromedary.vps.toml
Restart=always
RestartSec=3
LimitNOFILE=65536
TasksMax=4096
Environment=RUST_LOG=dromedary=info
AmbientCapabilities=CAP_NET_BIND_SERVICE
CapabilityBoundingSet=CAP_NET_BIND_SERVICE
[Install]
WantedBy=multi-user.target
EOF
apt-get -qq update >/dev/null 2>&1 || true
DEBIAN_FRONTEND=noninteractive apt-get -qq install -y ufw curl ca-certificates >/dev/null 2>&1 || true
ufw --force reset >/dev/null 2>&1 || true
ufw default deny incoming >/dev/null 2>&1 || true
ufw default allow outgoing >/dev/null 2>&1 || true
ufw allow 22/tcp >/dev/null 2>&1 || true
ufw allow 80/tcp >/dev/null 2>&1 || true
ufw allow 443/tcp >/dev/null 2>&1 || true
ufw --force enable >/dev/null 2>&1 || true
systemctl daemon-reload
systemctl enable --now gaia-hud
sleep 1
systemctl enable --now gaia-dromedary
sleep 1
echo ACTIVE "$(systemctl is-active gaia-hud) $(systemctl is-active gaia-dromedary)"
curl -sS -o /dev/null -w 'local80=%{http_code}\n' --max-time 8 -H 'Host: hud.primals.eco' http://127.0.0.1/senses || true
curl -skS -o /dev/null -w 'local443=%{http_code}\n' --max-time 8 -H 'Host: hud.primals.eco' https://127.0.0.1/senses || true
curl -sS --max-time 4 http://127.0.0.1:8095/api/heart; echo
echo STAMPED "$FACE"
