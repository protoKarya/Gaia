#!/usr/bin/env python3
"""Stop rustdesk, write KEYLESS mouth, start — so process cannot rewrite key."""
import subprocess
import time
from pathlib import Path

USER2 = """rendezvous_server = 'syd.relay.primals.eco:21116'
nat_type = 1
serial = 0
unlock_pin = ''
trusted_devices = ''

[options]
custom-rendezvous-server = 'syd.relay.primals.eco'
relay-server = 'relay.primals.eco'
key = ''
local-ip-addr = '192.168.4.248'
direct-server = 'Y'
av1-test = 'N'
enable-lan-discovery = 'Y'
allow-remote-config-modification = 'Y'
verification-method = 'use-permanent-password'
codec-preference = 'vp9'
"""

print("stopping rustdesk")
subprocess.run(["systemctl", "stop", "rustdesk"], check=False)
subprocess.run(["pkill", "-x", "rustdesk"], check=False)
time.sleep(1)

for path, ip in [
    (Path("/home/eastgate/.config/rustdesk/RustDesk2.toml"), "192.168.4.248"),
    (Path("/root/.config/rustdesk/RustDesk2.toml"), "192.168.4.248"),
]:
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text(USER2.replace("192.168.4.248", ip))
    t = path.read_text()
    print(path, "key_line_ok", "key = ''" in t)

for path in [
    Path("/home/eastgate/.config/rustdesk/RustDesk.toml"),
    Path("/root/.config/rustdesk/RustDesk.toml"),
]:
    if not path.exists():
        continue
    t = path.read_text(errors="replace")
    if "[keys_confirmed]" in t:
        head, _, rest = t.partition("[keys_confirmed]")
        nxt = rest.find("\n[")
        tail = rest[nxt:] if nxt >= 0 else ""
        path.write_text(head.rstrip() + "\n\n[keys_confirmed]\n" + tail.lstrip("\n"))
    print("confirmed_cleared", path)

subprocess.run(["chown", "-R", "eastgate:eastgate", "/home/eastgate/.config/rustdesk"], check=False)
subprocess.run(["systemctl", "start", "rustdesk"], check=False)
time.sleep(2)
print("active", subprocess.run(["systemctl", "is-active", "rustdesk"], capture_output=True, text=True).stdout.strip())

# re-read after start — if process rewrote key, report
for path in [
    Path("/home/eastgate/.config/rustdesk/RustDesk2.toml"),
    Path("/root/.config/rustdesk/RustDesk2.toml"),
]:
    t = path.read_text()
    import re
    m = re.search(r"key\s*=\s*'([^']*)'", t)
    k = m.group(1) if m else "MISSING"
    print("AFTER_START", path, "key_len", len(k) if k != "MISSING" else -1)
