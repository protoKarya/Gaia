#!/usr/bin/env python3
"""Re-rescue FSN with the northgate-to-golgiBody pubkey. Never print token."""
from pathlib import Path
import json, os, urllib.request, urllib.error, time

VAULT = Path(r"C:\Users\mokke\Desktop\Gaia\runtime\librarian")
PUB = Path(os.path.expandvars(r"%USERPROFILE%\.ssh\id_ed25519_vps.pub")).read_text(encoding="utf-8").strip()
NEEDLE = PUB.split()[1]
SERVER = 169212887

def token():
    for line in (VAULT / "hetzner.token.env").read_text(encoding="utf-8").splitlines():
        if line.startswith("HCLOUD_TOKEN="):
            return line.split("=", 1)[1].strip().strip('"')
    raise SystemExit("no token")

def api(method, path, body=None):
    data = None if body is None else json.dumps(body).encode()
    req = urllib.request.Request(
        "https://api.hetzner.cloud/v1" + path, data=data, method=method,
        headers={"Authorization": f"Bearer {token()}", "Content-Type": "application/json"},
    )
    try:
        with urllib.request.urlopen(req, timeout=30) as r:
            return json.loads(r.read().decode() or "{}")
    except urllib.error.HTTPError as e:
        raise SystemExit(f"HTTP {e.code} {path} {e.read().decode(errors='replace')[:300]}")

def wait_status(want, tries=24):
    for i in range(tries):
        st = (api("GET", f"/servers/{SERVER}").get("server") or {}).get("status")
        print("status", st)
        if st == want:
            return
        time.sleep(5)
    raise SystemExit("timeout waiting " + want)

def main():
    keys = api("GET", "/ssh_keys").get("ssh_keys") or []
    kid = None
    for k in keys:
        if NEEDLE in (k.get("public_key") or ""):
            kid = k["id"]; print("have key", k.get("name"), kid); break
    if kid is None:
        created = api("POST", "/ssh_keys", {"name": "northgate-to-golgiBody", "public_key": PUB})
        kid = (created.get("ssh_key") or {}).get("id")
        print("created key", kid)
    wait_status("running")
    print("enable_rescue", (api("POST", f"/servers/{SERVER}/actions/enable_rescue", {"type": "linux64", "ssh_keys": [kid]}).get("action") or {}).get("status"))
    print("reboot", (api("POST", f"/servers/{SERVER}/actions/reboot").get("action") or {}).get("command"))

if __name__ == "__main__":
    main()
