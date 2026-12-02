import json, urllib.request, urllib.error
from pathlib import Path

tok = None
for line in Path(r"C:\Users\mokke\Desktop\Gaia\runtime\librarian\hetzner.token.env").read_text(encoding="utf-8").splitlines():
    if line.startswith("HCLOUD_TOKEN="):
        tok = line.split("=", 1)[1].strip().strip('"')
hdr = {"Authorization": "Bearer " + tok, "Content-Type": "application/json"}

def post(path):
    req = urllib.request.Request(
        "https://api.hetzner.cloud/v1" + path, data=b"{}", headers=hdr, method="POST"
    )
    try:
        with urllib.request.urlopen(req, timeout=20) as r:
            j = json.loads(r.read().decode())
            act = j.get("action") or {}
            print(path, "->", r.status, "action", act.get("command"), act.get("status"))
    except urllib.error.HTTPError as e:
        print(path, "->", e.code, e.read().decode()[:240])

def get_server():
    req = urllib.request.Request("https://api.hetzner.cloud/v1/servers/169212887", headers=hdr)
    with urllib.request.urlopen(req, timeout=20) as r:
        s = json.loads(r.read().decode()).get("server") or {}
        print("status", s.get("status"), "rescue", s.get("rescue_enabled"))

get_server()
post("/servers/169212887/actions/disable_rescue")
post("/servers/169212887/actions/reboot")
get_server()
