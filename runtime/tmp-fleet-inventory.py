#!/usr/bin/env python3
"""List public fleet identity only. Never print tokens."""
from pathlib import Path
import json, os, urllib.request

VAULT = Path(r"C:\Users\mokke\Desktop\Gaia\runtime\librarian")

def load_env(p):
    env = {}
    raw = Path(p).read_text(encoding="utf-8", errors="replace")
    for line in raw.splitlines():
        line = line.strip()
        if not line or line.startswith("#") or "=" not in line:
            continue
        k, v = line.split("=", 1)
        env[k.strip()] = v.strip().strip('"').strip("'")
    return env

def get(url, headers):
    req = urllib.request.Request(url, headers=headers)
    with urllib.request.urlopen(req, timeout=20) as r:
        return json.loads(r.read().decode())

def main():
    vu = load_env(VAULT / "vultr.api.env")
    hz = load_env(VAULT / "hetzner.token.env")
    cf = load_env(VAULT / "cf.dns.env")

    print("==== vultr instances ====")
    try:
        d = get("https://api.vultr.com/v2/instances", {"Authorization": f"Bearer {vu['VULTR_API_KEY']}"})
        for i in d.get("instances") or []:
            print(f"  {i.get('label')}|{i.get('id')}|{i.get('region')}|{i.get('main_ip')}|{i.get('status')}|{i.get('os')}")
        if not d.get("instances"):
            print("  (none)")
    except Exception as e:
        print("  vultr_err", type(e).__name__, str(e)[:80])

    print("==== hetzner servers ====")
    try:
        d = get("https://api.hetzner.cloud/v1/servers", {"Authorization": f"Bearer {hz['HCLOUD_TOKEN']}"})
        for s in d.get("servers") or []:
            pub = ((s.get("public_net") or {}).get("ipv4") or {}).get("ip")
            print(f"  {s.get('name')}|{s.get('id')}|{(s.get('datacenter') or {}).get('name')}|{pub}|{s.get('status')}")
        if not d.get("servers"):
            print("  (none)")
    except Exception as e:
        print("  hetzner_err", type(e).__name__, str(e)[:80])

    print("==== cf zones + orange A ====")
    try:
        tok = cf["CF_API_TOKEN"]
        hdr = {"Authorization": f"Bearer {tok}", "Content-Type": "application/json"}
        zones = get("https://api.cloudflare.com/client/v4/zones?per_page=50", hdr)
        for z in zones.get("result") or []:
            print(f"  ZONE {z.get('name')}|{z.get('id')[:8]}…|{z.get('status')}|plan={(z.get('plan') or {}).get('legacy_id')}")
            recs = get(f"https://api.cloudflare.com/client/v4/zones/{z['id']}/dns_records?type=A&per_page=100", hdr)
            for r in recs.get("result") or []:
                prox = "orange" if r.get("proxied") else "grey"
                print(f"    A {r.get('name')} -> {r.get('content')} {prox}")
    except Exception as e:
        print("  cf_err", type(e).__name__, str(e)[:120])

if __name__ == "__main__":
    main()
