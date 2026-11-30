#!/usr/bin/env python3
import json, urllib.request
jobs = [
    ("hud.primals.eco", "dc933adf625c4dea96d5ed21dc6b399b", [
        "https://hud.primals.eco/senses",
        "https://hud.primals.eco/alexandria",
        "https://hud.primals.eco/cellmembrane",
        "https://hud.primals.eco/amoeba",
        "https://hud.primals.eco/kenshi-reborn",
    ]),
    ("primals.eco", "dc933adf625c4dea96d5ed21dc6b399b", [
        "https://primals.eco/",
        "https://www.primals.eco/",
    ]),
    ("detroit.primals.eco", "de552b8179f84854854cd2e02788a130", [
        "https://detroit.primals.eco/",
        "https://detroit.primals.eco/network/",
        "https://detroit.primals.eco/analysis/",
        "https://detroit.primals.eco/evidence/",
    ]),
    ("sporeprint.primals.eco", "0CB4A351F4F113D99E0E1970B2AA29A6", [
        "https://sporeprint.primals.eco/",
        "https://sporeprint.primals.eco/cogen/",
        "https://sporeprint.primals.eco/hypothesis/",
    ]),
    ("tuebor.primals.eco", "f30f6e41e4354a6db678aa4790c57288", [
        "https://tuebor.primals.eco/",
    ]),
    ("nestgate.io", "b8e41c0a7d2f4e9c8a1b6d5f3c2e0a79", [
        "https://nestgate.io/",
        "https://nestgate.io/rss",
    ]),
]
for host, key, urls in jobs:
    body = json.dumps({"host": host, "key": key, "keyLocation": f"https://{host}/{key}.txt", "urlList": urls}).encode()
    req = urllib.request.Request("https://api.indexnow.org/indexnow", data=body, headers={"Content-Type": "application/json; charset=utf-8"})
    try:
        with urllib.request.urlopen(req, timeout=12) as r:
            print(host, r.status)
    except Exception as e:
        print(host, type(e).__name__, e)
