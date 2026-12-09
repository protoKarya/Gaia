#!/usr/bin/env python3
import json
import subprocess

NAMES = [
    "barraCuda", "toadStool", "coralReef", "songBird", "bearDog", "nestGate",
    "biomeOS", "squirrel", "petalTongue", "sweetGrass", "rhizoCrypt", "loamSpine",
    "skunkBat", "sourDough", "swarmVine", "bingoCube", "dromedary", "wateringHole",
    "hud", "whitePaper", "biomeGate", "Gaia", "nestgate.io",
]


def check(owner: str, name: str):
    r = subprocess.run(
        ["gh", "api", f"repos/{owner}/{name}"],
        capture_output=True,
        text=True,
    )
    if r.returncode != 0:
        return None
    j = json.loads(r.stdout)
    return {
        "full": j["full_name"],
        "size": j["size"],
        "arch": j["archived"],
        "priv": j["private"],
        "fork": j["fork"],
    }


for n in NAMES:
    e = check("ecoPrimals", n)
    p = check("protoKarya", n)
    print(f"{n:16} eco={e} proto={p}")
