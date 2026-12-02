#!/usr/bin/env python3
import re
import subprocess
import time
from pathlib import Path

def run(cmd, timeout=20):
    return subprocess.run(cmd, capture_output=True, text=True, timeout=timeout)

# wait for seat
for i in range(10):
    r = run(["systemctl", "is-active", "rustdesk-willis-seat"])
    st = (r.stdout or "").strip()
    print("seat", st)
    if st == "active":
        break
    time.sleep(1)

r = run(["systemctl", "is-active", "rustdesk"])
print("rustdesk", (r.stdout or "").strip())
r = run(["rustdesk", "--get-id"])
print("id", (r.stdout or r.stderr or "").strip())

r = run(["ps", "e", "-u", "root"])
for line in r.stdout.splitlines():
    if "rustdesk --server" in line:
        m = re.search(r"DISPLAY=([^\s]+)", line)
        print("server_DISPLAY", m.group(1) if m else "MISSING")
    if "Xvfb :99" in line:
        print("xvfb_ok")

# inject password from env file if present
envp = Path("/tmp/rd.pass.env")
if envp.exists():
    for line in envp.read_text().splitlines():
        if line.startswith("RD_PASS="):
            pw = line.split("=", 1)[1].strip().strip('"').strip("'")
            r = run(["rustdesk", "--password", pw])
            print("password_inject", r.returncode, (r.stdout or r.stderr or "").strip()[:120])
            envp.unlink(missing_ok=True)
            break
else:
    print("no_pass_file")

# listen ports
r = run(["ss", "-ltn"])
for line in r.stdout.splitlines():
    if "2111" in line or ":99" in line:
        print("listen", line.strip())
