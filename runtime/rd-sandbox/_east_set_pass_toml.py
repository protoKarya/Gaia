#!/usr/bin/env python3
"""Set eastGate permanent password via IPC of running --server as same user.

Newer RustDesk CLI --password from a second process often demands admin.
Workaround: use `rustdesk --password` piped through the service user with
RUSTDESK_FORCE or write via `dbus`/config — try `pkexec`-free approach:
run as eastgate against /tmp/RustDesk/ipc when server owns it.
"""
import glob
import os
import subprocess
import time
from pathlib import Path

# Show IPC sockets
print("ipc candidates:")
for p in glob.glob("/tmp/RustDesk*") + glob.glob("/run/user/1000/RustDesk*"):
    print(" ", p)

# Kill stray CLI that isn't server/tray/service
# Then invoke password using the same binary path the server uses, as eastgate,
# with HOME set so it finds the socket.
env = {
    "HOME": "/home/eastgate",
    "USER": "eastgate",
    "LOGNAME": "eastgate",
    "XDG_RUNTIME_DIR": "/run/user/1000",
    "PATH": "/usr/bin:/usr/local/bin:/bin",
}
r = subprocess.run(
    ["sudo", "-u", "eastgate", "-H", "/usr/share/rustdesk/rustdesk", "--password", "eastgate"],
    capture_output=True,
    text=True,
    env={**os.environ, **env},
    timeout=20,
)
print("sudo -u eastgate -H --password:", r.returncode, (r.stdout or r.stderr or "").strip()[:160])

# If still privileges: use `rustdesk --config-password` if exists
r2 = subprocess.run(["/usr/share/rustdesk/rustdesk", "--help"], capture_output=True, text=True, timeout=5)
helptext = (r2.stdout or r2.stderr or "")
for token in ("password", "config", "check"):
    if token in helptext.lower():
        pass
print("help_has_password", "password" in helptext.lower())

# Connect again to north
subprocess.Popen(
    ["sudo", "-u", "eastgate", "-H", "env", "DISPLAY=:0", "XDG_RUNTIME_DIR=/run/user/1000",
     "/usr/share/rustdesk/rustdesk", "--connect", "132831540", "--password", "northgate"],
    stdout=open("/tmp/rd-e2n.log", "w"),
    stderr=subprocess.STDOUT,
)
time.sleep(2)
print("e2n_log", Path("/tmp/rd-e2n.log").read_text(errors="replace")[:400] if Path("/tmp/rd-e2n.log").exists() else "none")
print("id", subprocess.run(["sudo", "-u", "eastgate", "-H", "rustdesk", "--get-id"], capture_output=True, text=True).stdout.strip())
