#!/bin/sh
# Public VPS admit + :80 plasmid. No LAN. No secrets.
set -e
echo FLEET_PROBE
for row in "golgiSydney:170.64.190.68" "golgiHetzner:2.28.141.35" "golgiBody:40.160.96.29" "golgiVultrAtl:64.177.48.170" "golgiVultr:202.182.107.135"
do
  face=${row%%:*}
  ip=${row##*:}
  echo "=== $face ==="
  ssh -o BatchMode=yes -o IdentitiesOnly=yes -o StrictHostKeyChecking=accept-new -o ConnectTimeout=8 -i /root/.ssh/id_ed25519_vps root@"$ip" "hostname; systemctl is-active gaia-hud 2>/dev/null; systemctl is-active gaia-dromedary 2>/dev/null; ss -lnt | awk '/:80 |:8095 /{print}'; curl -sS -o /dev/null -w 'hud80:%{http_code}\n' -H 'Host: hud.primals.eco' http://127.0.0.1/senses; curl -sS -o /dev/null -w 'det80:%{http_code}\n' -H 'Host: detroit.primals.eco' http://127.0.0.1/" && echo ADMITTED "$face" || echo NO_ADMIT "$face"
done
