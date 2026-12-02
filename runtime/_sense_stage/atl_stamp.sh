#!/bin/sh
set -e
export PATH=/usr/bin:/bin
KEY=/root/.ssh/syd-to-faces
HOST=155.138.203.137
scp -i "$KEY" -o BatchMode=yes -o IdentitiesOnly=yes -o StrictHostKeyChecking=accept-new -o ConnectTimeout=15 \
  /opt/Gaia/primals/gaia-hud-rs/target/release/gaia-hud \
  /opt/Gaia/gardens/dromedary/target/release/dromedary \
  /opt/Gaia/static/js/redox/campfire-stories.js \
  /opt/Gaia/static/js/redox/vine-gossip-deck.js \
  root@$HOST:/tmp/
ssh -i "$KEY" -o BatchMode=yes -o IdentitiesOnly=yes -o StrictHostKeyChecking=accept-new -o ConnectTimeout=15 root@$HOST \
  'mkdir -p /opt/Gaia/static/js/redox /opt/Gaia/primals/gaia-hud-rs/target/release /opt/Gaia/gardens/dromedary/target/release;
   cp -f /tmp/campfire-stories.js /opt/Gaia/static/js/redox/campfire-stories.js;
   cp -f /tmp/vine-gossip-deck.js /opt/Gaia/static/js/redox/vine-gossip-deck.js;
   systemctl stop gaia-hud || true;
   cp -f /tmp/gaia-hud /opt/Gaia/primals/gaia-hud-rs/target/release/gaia-hud;
   cp -f /tmp/gaia-hud /usr/local/bin/gaia-hud 2>/dev/null || true;
   chmod +x /opt/Gaia/primals/gaia-hud-rs/target/release/gaia-hud;
   systemctl start gaia-hud;
   systemctl stop gaia-dromedary || true;
   cp -f /tmp/dromedary /opt/Gaia/gardens/dromedary/target/release/dromedary;
   chmod +x /opt/Gaia/gardens/dromedary/target/release/dromedary;
   systemctl start gaia-dromedary;
   sleep 1;
   systemctl is-active gaia-hud;
   systemctl is-active gaia-dromedary;
   python3 -c "from urllib.request import Request,urlopen; r=Request(\"http://127.0.0.1:8095/api/campfire\", headers={\"Host\":\"hud.primals.eco\"}); print(urlopen(r,timeout=8).read()[:280].decode())"'
echo ATL_STAMP_DONE
