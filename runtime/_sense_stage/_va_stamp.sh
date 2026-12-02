#!/bin/sh
set -e
export PATH=/usr/bin:/bin
KEY=/root/.ssh/syd-to-faces
HOST=40.160.96.29
ssh-keygen -R "$HOST" >/dev/null 2>&1 || true
ssh -i "$KEY" -o BatchMode=yes -o IdentitiesOnly=yes -o StrictHostKeyChecking=accept-new -o ConnectTimeout=15 root@$HOST "hostname"
mkdir -p /tmp/va-plasmid/bin /tmp/va-plasmid/runtime
cp -f /opt/Gaia/primals/gaia-hud-rs/target/release/gaia-hud /tmp/va-plasmid/bin/gaia-hud
cp -f /opt/Gaia/gardens/dromedary/target/release/dromedary /tmp/va-plasmid/bin/dromedary
cp -f /opt/Gaia/runtime/dromedary.vps.toml /tmp/va-plasmid/runtime/dromedary.vps.toml
cp -f /opt/Gaia/runtime/_willis_stamp_face.sh /tmp/va-plasmid/stamp.sh
tar -C /opt/Gaia -czf /tmp/va-static.tgz static data/zk-public
tar -C /var/lib/dromedary -czf /tmp/va-certs.tgz certs
tar -C /tmp/va-plasmid -czf /tmp/va-bin.tgz bin runtime stamp.sh
scp -i "$KEY" -o BatchMode=yes -o IdentitiesOnly=yes -o StrictHostKeyChecking=accept-new -o ConnectTimeout=20 \
  /tmp/va-bin.tgz /tmp/va-static.tgz /tmp/va-certs.tgz root@$HOST:/tmp/
ssh -i "$KEY" -o BatchMode=yes -o IdentitiesOnly=yes -o StrictHostKeyChecking=accept-new -o ConnectTimeout=20 root@$HOST \
  'set -e
   mkdir -p /opt/Gaia /var/lib/dromedary
   tar -C /tmp -xzf /tmp/va-bin.tgz
   mkdir -p /opt/Gaia/bin /opt/Gaia/runtime
   cp -f /tmp/bin/gaia-hud /tmp/bin/dromedary /opt/Gaia/bin/
   cp -f /tmp/runtime/dromedary.vps.toml /opt/Gaia/runtime/dromedary.vps.toml
   tar -C /opt/Gaia -xzf /tmp/va-static.tgz
   tar -C /var/lib/dromedary -xzf /tmp/va-certs.tgz
   chmod 755 /opt/Gaia/bin/gaia-hud /opt/Gaia/bin/dromedary
   chmod 600 /var/lib/dromedary/certs/*.key 2>/dev/null || true
   sh /tmp/stamp.sh golgiBody
   rm -f /tmp/va-bin.tgz /tmp/va-static.tgz /tmp/va-certs.tgz'
echo VA_STAMP_DONE
