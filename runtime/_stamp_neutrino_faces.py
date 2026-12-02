#!/usr/bin/env python3
"""Stamp cf-neutrino-mesh.json to RR square faces via syd-to-faces."""
import subprocess

KEY = "/root/.ssh/syd-to-faces"
SRC = "/opt/Gaia/static/cf-neutrino-mesh.json"
FACES = ["2.28.141.35", "155.138.203.137", "40.160.96.29"]
opt = [
    "-i",
    KEY,
    "-o",
    "BatchMode=yes",
    "-o",
    "StrictHostKeyChecking=accept-new",
    "-o",
    "ConnectTimeout=14",
]


def run(cmd):
    r = subprocess.run(cmd, capture_output=True, text=True, timeout=60)
    print(" ".join(cmd[-2:]), r.returncode, (r.stdout or r.stderr or "")[:120].replace("\n", " "))
    return r.returncode == 0


for ip in FACES:
    host = f"root@{ip}"
    if not run(["scp"] + opt + [SRC, f"{host}:/tmp/cf-neutrino-mesh.json"]):
        continue
    run(
        ["ssh"]
        + opt
        + [
            host,
            "mkdir -p /opt/Gaia/static/edge && cp /tmp/cf-neutrino-mesh.json /opt/Gaia/static/ && cp /tmp/cf-neutrino-mesh.json /opt/Gaia/static/edge/ && echo stamped",
        ]
    )

import ssl
import urllib.request

ctx = ssl.create_default_context()
req = urllib.request.Request(
    "https://hud.primals.eco/static/cf-neutrino-mesh.json",
    headers={"Accept": "*/*", "User-Agent": "gaia-pass"},
)
try:
    b = urllib.request.urlopen(req, timeout=12, context=ctx).read().decode()
    print("WAN", "cf-neutrino-mesh" in b or "WATER" in b, b[:100].replace("\n", " "))
except Exception as e:
    print("WAN", type(e).__name__, str(e)[:120])
