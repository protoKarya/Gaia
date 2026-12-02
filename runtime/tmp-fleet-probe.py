#!/usr/bin/env python3
"""Probe fleet admit gates. Prints statuses only. Never prints secrets or LAN."""
import json, os, socket, subprocess, urllib.request, urllib.error
from pathlib import Path

HOME = Path.home()
KEY = HOME / ".ssh" / "id_ed25519_vps"
VAULT = Path(r"C:\Users\mokke\Desktop\Gaia\runtime\librarian")
FACES = [
    ("golgiBody", "ovh", "40.160.96.29"),
    ("golgiHetzner", "hetzner", "2.28.141.35"),
    ("golgiVultrAtl", "vultr", "64.177.48.170"),
    ("golgiVultr", "vultr", "202.182.107.135"),
    ("golgiSydney", "digitalocean", "170.64.190.68"),
]

def load_env(name):
    p = VAULT / name
    if not p.exists():
        return {}
    out = {}
    for line in p.read_text(encoding="utf-8", errors="replace").splitlines():
        if "=" in line and not line.strip().startswith("#"):
            k, v = line.split("=", 1)
            out[k.strip()] = v.strip().strip('"').strip("'")
    return out

def tcp22(ip, timeout=4):
    s = socket.socket()
    s.settimeout(timeout)
    try:
        s.connect((ip, 22))
        banner = s.recv(80).decode("latin1", "replace").strip().splitlines()[0][:40]
        s.close()
        return "open", banner
    except Exception as e:
        return "closed", type(e).__name__

def ssh(ip):
    cmd = [
        "ssh", "-i", str(KEY), "-o", "BatchMode=yes", "-o", "IdentitiesOnly=yes",
        "-o", "ConnectTimeout=6", "-o", "StrictHostKeyChecking=accept-new",
        f"root@{ip}", "echo PLASMID; hostname; ss -lnt | awk '$4 ~ /:80$|:8095$/' || netstat -lnt 2>/dev/null | grep -E ':80|:8095' || true",
    ]
    try:
        r = subprocess.run(cmd, capture_output=True, text=True, timeout=12)
        err = (r.stderr or "").lower()
        if "permission denied" in err:
            return "denied", "northgate key not enrolled"
        if "connection timed out" in err or "timed out" in err:
            return "timeout", "ssh timeout"
        if "host key" in err and "changed" in err:
            return "hostkey-changed", "do not loop rescue"
        if r.returncode == 0 and "PLASMID" in (r.stdout or ""):
            return "in", " ".join((r.stdout or "").split())
        return f"exit{r.returncode}", (r.stderr or r.stdout or "")[:120].replace("\n", " ")
    except Exception as e:
        return "error", type(e).__name__

def http_json(url, headers):
    req = urllib.request.Request(url, headers=headers)
    try:
        with urllib.request.urlopen(req, timeout=12) as r:
            return r.status, json.loads(r.read().decode())
    except urllib.error.HTTPError as e:
        body = e.read().decode("utf-8", "replace")[:80]
        return e.code, {"error": body}
    except Exception as e:
        return 0, {"error": type(e).__name__}

print("=== :22 and northgate key ===")
for name, prov, ip in FACES:
    port, banner = tcp22(ip)
    st, detail = ssh(ip) if port == "open" else ("skip", banner)
    print(f"{name:16} {prov:12} :22={port:6} ssh={st:16} {detail}")

print("\n=== Vultr API (status only) ===")
v = load_env("vultr.api.env")
vk = v.get("VULTR_API_KEY") or ""
print(f"handle=vultr.api present={bool(vk)} len={len(vk)}")
if vk:
    code, body = http_json("https://api.vultr.com/v2/account", {"Authorization": f"Bearer {vk}"})
    print(f"GET /v2/account -> {code}")
    if code != 200:
        print("needs fresh Vultr token")

print("\n=== Hetzner API (names only) ===")
h = load_env("hetzner.token.env")
hk = h.get("HCLOUD_TOKEN") or ""
print(f"handle=hetzner.token present={bool(hk)} len={len(hk)}")
if hk:
    hdr = {"Authorization": f"Bearer {hk}"}
    code, body = http_json("https://api.hetzner.cloud/v1/servers", hdr)
    print(f"GET /v1/servers -> {code}")
    if code == 200:
        for s in body.get("servers", []):
            print(f"  server id={s.get('id')} name={s.get('name')} status={s.get('status')} rescue={s.get('rescue_enabled')}")
    code, body = http_json("https://api.hetzner.cloud/v1/ssh_keys", hdr)
    print(f"GET /v1/ssh_keys -> {code}")
    if code == 200:
        for k in body.get("ssh_keys", []):
            fp = (k.get("fingerprint") or "")[:24]
            print(f"  ssh_key id={k.get('id')} name={k.get('name')} fp={fp}")

print("\n=== OVH ===")
ovh = list(VAULT.glob("*ovh*")) + list(VAULT.glob("*.ck"))
print("ovh.ck in vault:", bool(ovh), "files", [p.name for p in ovh])

print("\n=== desk keys ===")
print("id_ed25519_vps", KEY.exists(), "beardog", (HOME/".ssh"/"beardog").exists(), "golgiEntry", (HOME/".ssh"/"golgiEntry").exists())
print("LAW: no extra orange A until :80 plasmid is on the face")
