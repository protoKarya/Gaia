#!/usr/bin/env python3
import subprocess
from pathlib import Path

print("mouth", Path("/home/eastgate/.config/rustdesk/RustDesk2.toml").read_text())
print("id", subprocess.run(["rustdesk", "--get-id"], capture_output=True, text=True).stdout.strip())
subprocess.Popen(
    [
        "sudo", "-u", "eastgate", "-H", "env",
        "DISPLAY=:0", "XDG_RUNTIME_DIR=/run/user/1000",
        "/usr/share/rustdesk/rustdesk", "--connect", "132831540", "--password", "northgate",
    ],
    stdout=open("/tmp/rd-e2n8.log", "w"),
    stderr=subprocess.STDOUT,
)
print("launched")
