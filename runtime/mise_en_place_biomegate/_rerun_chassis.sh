#!/bin/bash
set -euo pipefail
install -m 0755 /tmp/gaia_chassis_self_own.sh /opt/biomeOS/gaia/gaia_chassis_self_own.sh
systemctl start gaia-chassis-own.service
sleep 1
cat /var/lib/biomeos/gaia-chassis/status.json
echo
tail -50 /var/log/biomeos-gaia-chassis.log || true
echo
for p in /sys/class/hwmon/hwmon*/pwm[0-9]; do
  [ -e "$p" ] || continue
  echo "$p=$(cat "$p") enable=$(cat "${p}_enable" 2>/dev/null || echo n/a)"
done
