#!/usr/bin/env python3
"""Pin relay DNS to Willis KEYLESS on eastGate + force mouth + connect north."""
import subprocess
import time
from pathlib import Path

hosts = Path("/etc/hosts")
t = hosts.read_text()
block = (
    "\n# RustDesk KEYLESS open relay — pin to Willis only\n"
    "170.64.190.68 syd.relay.primals.eco\n"
    "170.64.190.68 relay.primals.eco\n"
)
if "syd.relay.primals.eco" not in t:
    hosts.write_text(t.rstrip() + block)
    print("hosts_pinned")
else:
    # ensure IPs are Willis
    lines = []
    for line in t.splitlines():
        if "syd.relay.primals.eco" in line or (
            "relay.primals.eco" in line and "syd." not in line and not line.strip().startswith("#")
        ):
            continue
        lines.append(line)
    hosts.write_text("\n".join(lines).rstrip() + block)
    print("hosts_rewritten")

subprocess.run(["/usr/local/sbin/rustdesk-enforce-willis.sh"], check=False)
subprocess.run(["systemctl", "restart", "rustdesk"], check=False)
time.sleep(2)
print("active", subprocess.run(["systemctl", "is-active", "rustdesk"], capture_output=True, text=True).stdout.strip())
print("id", subprocess.run(["rustdesk", "--get-id"], capture_output=True, text=True).stdout.strip())

# resolve check
import socket
for name in ("syd.relay.primals.eco", "relay.primals.eco"):
    try:
        print("dns", name, socket.gethostbyname(name))
    except Exception as e:
        print("dns", name, e)

# connect to north
subprocess.Popen(
    [
        "sudo", "-u", "eastgate", "-H", "env",
        "DISPLAY=:0", "XDG_RUNTIME_DIR=/run/user/1000",
        "/usr/share/rustdesk/rustdesk", "--connect", "132831540", "--password", "northgate",
    ],
    stdout=open("/tmp/rd-e2n2.log", "w"),
    stderr=subprocess.STDOUT,
)
print("east_connecting_to_north")
