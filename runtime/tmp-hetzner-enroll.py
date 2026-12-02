#!/usr/bin/env python3
"""Enable Hetzner rescue with northgate-to-golgiBody pubkey. Never print token."""
from pathlib import Path
import json, os, time, urllib.request, urllib.error

VAULT = Path(r"C:\Users\mokke\Desktop\Gaia\runtime\librarian")
PUB = Path(os.path.expandvars(r"%USERPROFILE%\.ssh\id_ed25519_vps.pub")).read_text(encoding="utf-8").strip()
SERVER = 169212887

def token():
    for line in (VAULT / "hetzner.token.env").read_text(encoding="utf-8").splitlines():
        if line.startswith("HCLOUD_TOKEN="):
            return line.split("=", 1)[1].strip().strip('"')
    raise SystemExit("no token")

def api(method, path, body=None):
    data = None if body is None else json.dumps(body).encode()
    req = urllib.request.Request(
        "https://api.hetzner.cloud/v1" + path,
        data=data,
        method=method,
        headers={"Authorization": f"Bearer {token()}", "Content-Type": "application/json"},
    )
    try:
        with urllib.request.urlopen(req, timeout=30) as r:
            return json.loads(r.read().decode() or "{}")
    except urllib.error.HTTPError as e:
        err = e.read().decode(errors="replace")[:400]
        raise SystemExit(f"HTTP {e.code} {path} {err}")

def main():
    keys = api("GET", "/ssh_keys").get("ssh_keys") or []
    kid = None
    for k in keys:
        if "northgate-to-golgiBody" in (k.get("name") or "") or (k.get("public_key") or "").startswith(PUB.split()[0] + " " + PUB.split()[1][:24]):
            kid = k["id"]
            print("ssh_key existing", k.get("name"), kid)
            break
    if kid is None:
        created = api("POST", "/ssh_keys", {"name": "northgate-to-golgiBody", "public_key": PUB})
        kid = (created.get("ssh_key") or {}).get("id")
        print("ssh_key created", kid)
    srv = api("GET", f"/servers/{SERVER}").get("server") or {}
    print("server", srv.get("name"), srv.get("status"), ((srv.get("public_net") or {}).get("ipv4") or {}).get("ip"),
          (srv.get("datacenter") or {}).get("name"))
    res = api("POST", f"/servers/{SERVER}/actions/enable_rescue", {"type": "linux64", "ssh_keys": [kid]})
    rootpw = ((res.get("root_password") and "set") or "key-only")
    print("rescue", (res.get("action") or {}).get("status"), "pw", rootpw)
    reb = api("POST", f"/servers/{SERVER}/actions/reboot", {"type": "hardware"})
    print("reboot", (reb.get("action") or {}).get("status"), (reb.get("action") or {}).get("command"))

if __name__ == "__main__":
    main()
