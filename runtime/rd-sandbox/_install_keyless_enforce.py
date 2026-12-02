#!/usr/bin/env python3
from pathlib import Path
import subprocess
import time
import re

SCRIPT = r"""#!/bin/sh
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
toml=/home/eastgate/.config/rustdesk/RustDesk.toml
if [ -f "$toml" ]; then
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
"""

dest = Path("/usr/local/sbin/rustdesk-enforce-willis.sh")
dest.write_bytes(SCRIPT.replace("\r\n", "\n").encode("utf-8"))
dest.chmod(0o755)
print("installed", dest, "bytes", dest.stat().st_size)

r = subprocess.run(["bash", "-n", str(dest)], capture_output=True, text=True)
print("syntax", r.returncode, r.stderr.strip())
r = subprocess.run([str(dest)], capture_output=True, text=True)
print("enforce", r.returncode)

subprocess.run(["systemctl", "restart", "rustdesk"], check=False)
time.sleep(2)
print("active", subprocess.run(["systemctl", "is-active", "rustdesk"], capture_output=True, text=True).stdout.strip())

t = Path("/home/eastgate/.config/rustdesk/RustDesk2.toml").read_text()
m = re.search(r"key\s*=\s*'([^']*)'", t)
print("east_key_len", len(m.group(1)) if m else -1)
for line in t.splitlines():
    if "rendezvous" in line or "relay-server" in line or line.startswith("key"):
        print(line if not line.startswith("key") else ("key = ''" if m and m.group(1) == "" else "key=(nonempty)"))
