#!/usr/bin/env python3
"""Open eastGate RustDesk direct path + ensure mouth KEYLESS on syd.relay."""
import re
import subprocess
import time
from pathlib import Path

def run(cmd):
    return subprocess.run(cmd, capture_output=True, text=True)

print("=== firewall 21115-21119 ===")
# ufw if present
r = run(["bash", "-lc", "command -v ufw && ufw status || true"])
print(r.stdout or r.stderr)
for p in (21115, 21116, 21117, 21118, 21119):
    run(["bash", "-lc", f"ufw allow {p}/tcp || true"])
    run(["bash", "-lc", f"iptables -C INPUT -p tcp --dport {p} -j ACCEPT 2>/dev/null || iptables -I INPUT -p tcp --dport {p} -j ACCEPT"])
print("ports allowed (best-effort)")

print("=== enforce KEYLESS + restart ===")
run(["/usr/local/sbin/rustdesk-enforce-willis.sh"])
run(["systemctl", "restart", "rustdesk"])
time.sleep(3)
print("active", run(["systemctl", "is-active", "rustdesk"]).stdout.strip())
print("id", run(["rustdesk", "--get-id"]).stdout.strip())

print("=== listen after restart ===")
r = run(["ss", "-ltn"])
hits = [ln for ln in r.stdout.splitlines() if "2111" in ln]
print("\n".join(hits) if hits else "NO_2111x_LISTEN")

print("=== mouth ===")
t = Path("/home/eastgate/.config/rustdesk/RustDesk2.toml").read_text()
m = re.search(r"key\s*=\s*'([^']*)'", t)
print("key_len", len(m.group(1)) if m else -1)
for line in t.splitlines():
    if any(x in line for x in ("rendezvous", "relay-server", "direct-server", "local-ip")):
        print(line.strip())

# permanent password = gate name (speak-friend)
r = run(["sudo", "-u", "eastgate", "rustdesk", "--password", "eastgate"])
print("password_inject", r.returncode, (r.stdout or r.stderr or "").strip()[:80])
