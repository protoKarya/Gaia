#!/bin/sh
# KEYLESS open relay — anyone can use syd/relay for NAT. No client Key.
cfg=/home/eastgate/.config/rustdesk/RustDesk2.toml
mkdir -p /home/eastgate/.config/rustdesk
cat > "$cfg" <<'TOML'
rendezvous_server = 'syd.relay.primals.eco:21116'
nat_type = 1
serial = 0
unlock_pin = ''
trusted_devices = ''

[options]
custom-rendezvous-server = 'syd.relay.primals.eco'
relay-server = 'relay.primals.eco'
key = ''
enable-lan-discovery = 'Y'
direct-server = 'Y'
allow-remote-config-modification = 'Y'
verification-method = 'use-permanent-password'
local-ip-addr = '192.168.4.248'
codec-preference = 'vp9'
TOML
chown eastgate:eastgate "$cfg"
chmod 600 "$cfg"
# wipe confirmed pins so old keyed syd pin cannot stick
toml=/home/eastgate/.config/rustdesk/RustDesk.toml
if [ -f "$toml" ]; then
  # keep file; clear keys_confirmed section via temp python
  python3 - <<'PY'
from pathlib import Path
p = Path("/home/eastgate/.config/rustdesk/RustDesk.toml")
t = p.read_text(errors="replace")
if "[keys_confirmed]" in t:
    head, _, rest = t.partition("[keys_confirmed]")
    nxt = rest.find("\n[")
    tail = rest[nxt:] if nxt >= 0 else ""
    p.write_text(head.rstrip() + "\n\n[keys_confirmed]\n" + tail.lstrip("\n"))
PY
  chown eastgate:eastgate "$toml"
fi
exit 0
