#!/usr/bin/env python3
from pathlib import Path
import os, subprocess, time, re

mouth_body = (
    "rendezvous_server = 'syd.relay.primals.eco:21116'\n"
    "nat_type = 1\n"
    "serial = 0\n"
    "unlock_pin = ''\n"
    "trusted_devices = ''\n\n"
    "[options]\n"
    "custom-rendezvous-server = 'syd.relay.primals.eco'\n"
    "relay-server = 'relay.primals.eco'\n"
    "key = '_'\n"
    "verification-method = 'use-permanent-password'\n"
    "allow-remote-config-modification = 'Y'\n"
    "enable-lan-discovery = 'Y'\n"
    "direct-server = 'Y'\n"
)

subprocess.run(["systemctl", "stop", "rustdesk"], check=False)
time.sleep(1)
subprocess.run("pkill -9 -f /usr/share/rustdesk/rustdesk || true", shell=True)
time.sleep(1)

for p in [
    Path("/home/eastgate/.config/rustdesk/RustDesk2.toml"),
    Path("/root/.config/rustdesk/RustDesk2.toml"),
]:
    subprocess.run(["chattr", "-i", str(p)], check=False, capture_output=True)
    p.parent.mkdir(parents=True, exist_ok=True)
    p.write_text(mouth_body)
    if "eastgate" in str(p):
        os.chown(p, 1000, 1000)
    os.chmod(p, 0o600)

for ident in [
    Path("/home/eastgate/.config/rustdesk/RustDesk.toml"),
    Path("/root/.config/rustdesk/RustDesk.toml"),
]:
    if not ident.exists():
        continue
    try:
        t = ident.read_text()
        t = t.replace("key_confirmed = true", "key_confirmed = false")
        t = re.sub(r"(?s)\[keys_confirmed\][^\[]*", "[keys_confirmed]\n", t)
        ident.write_text(t)
    except Exception as e:
        print("ident", e)

# update enforce to keep key=_
Path("/usr/local/sbin/rustdesk-enforce-willis.sh").write_text(
    "#!/bin/sh\n"
    "python3 - <<'PY'\n"
    "from pathlib import Path\n"
    "import os, subprocess\n"
    "p = Path('/home/eastgate/.config/rustdesk/RustDesk2.toml')\n"
    "p.parent.mkdir(parents=True, exist_ok=True)\n"
    "subprocess.run(['chattr','-i',str(p)], check=False, capture_output=True)\n"
    "p.write_text(" + repr(mouth_body) + ")\n"
    "try: os.chown(p, 1000, 1000)\n"
    "except PermissionError: pass\n"
    "os.chmod(p, 0o600)\n"
    "print('enforce_ok')\n"
    "PY\n"
)
os.chmod("/usr/local/sbin/rustdesk-enforce-willis.sh", 0o755)

subprocess.run(["systemctl", "start", "rustdesk"], check=False)
time.sleep(2)
print("id", subprocess.run(["rustdesk", "--get-id"], capture_output=True, text=True).stdout.strip())
print(Path("/home/eastgate/.config/rustdesk/RustDesk2.toml").read_text())
subprocess.Popen(
    [
        "sudo", "-u", "eastgate", "-H", "env",
        "DISPLAY=:0", "XDG_RUNTIME_DIR=/run/user/1000",
        "/usr/share/rustdesk/rustdesk", "--connect", "132831540", "--password", "northgate",
    ],
    stdout=open("/tmp/rd-e2n5.log", "w"),
    stderr=subprocess.STDOUT,
)
print("east_connecting")
