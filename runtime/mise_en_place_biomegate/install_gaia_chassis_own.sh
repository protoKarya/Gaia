#!/bin/bash
set -euo pipefail
# Install Gaia chassis self-own on biomegate (IT87 PWM).

install -d /opt/biomeOS/gaia /var/lib/biomeos/gaia-chassis /etc/modules-load.d
install -m 0755 /tmp/gaia_chassis_self_own.sh /opt/biomeOS/gaia/gaia_chassis_self_own.sh

# Persist it87 across reboot
echo it87 >/etc/modules-load.d/gaia-it87.conf
modprobe it87 || true

cat >/etc/systemd/system/gaia-chassis-own.service <<'EOF'
[Unit]
Description=Gaia chassis fan self-own (IT87 quiet plane)
After=multi-user.target

[Service]
Type=oneshot
Environment=GAIA_CHASSIS_QUIET_PCT=28
ExecStart=/opt/biomeOS/gaia/gaia_chassis_self_own.sh
EOF

cat >/etc/systemd/system/gaia-chassis-own.timer <<'EOF'
[Unit]
Description=Gaia chassis fan self-own every 5 minutes

[Timer]
OnBootSec=1min
OnUnitActiveSec=5min
AccuracySec=30s
Unit=gaia-chassis-own.service

[Install]
WantedBy=timers.target
EOF

systemctl daemon-reload
systemctl enable --now gaia-chassis-own.timer
systemctl start gaia-chassis-own.service
systemctl status gaia-chassis-own.timer --no-pager || true
cat /var/lib/biomeos/gaia-chassis/status.json || true
echo '--- pwm now ---'
for p in /sys/class/hwmon/hwmon*/pwm[0-9]; do
  [ -e "$p" ] || continue
  echo "$p=$(cat "$p") enable=$(cat ${p}_enable 2>/dev/null || echo n/a)"
done
