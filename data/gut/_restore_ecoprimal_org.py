#!/usr/bin/env python3
"""Restore ecoPrimals org nucleus by transferring repos back from protoKarya."""
from __future__ import annotations

import json
import subprocess
import sys
import time

# Exact set moved out in HANDOFF_PROTOKARYA_UNIFY_GAIA_001 (+ 2 primals already on protoKarya)
RESTORE = [
    "hud",
    "squirrel",
    "toadStool",
    "nestgate.io",
    "biomeGate",
    "biomeOS",
    "whitePaper",
    "wateringHole",
    "songBird",
    "petalTongue",
    "nestGate",
    "sweetGrass",
    "skunkBat",
    "rhizoCrypt",
    "loamSpine",
    "coralReef",
    "bingoCube",
    "bearDog",
    "barraCuda",
    "swarmVine",
    "sourDough",
    "dromedary",
]

ORG_DESC = (
    "ecoPrimals nucleus — Rust primals, HUD, wateringHole, whitePaper. "
    "Organism monorepo: https://github.com/protoKarya/Gaia"
)


def gh(method: str, path: str, body: dict | None = None) -> tuple[int, str, str]:
    cmd = ["gh", "api", "-X", method, path]
    if body is not None:
        cmd.extend(["--input", "-"])
    r = subprocess.run(
        cmd,
        input=json.dumps(body) if body is not None else None,
        capture_output=True,
        text=True,
    )
    return r.returncode, r.stdout, r.stderr


def full_name(owner: str, name: str) -> str | None:
    code, out, _ = gh("GET", f"repos/{owner}/{name}")
    if code != 0:
        return None
    return json.loads(out)["full_name"]


def transfer(name: str) -> str:
    cur = full_name("protoKarya", name)
    if cur is None:
        return f"SKIP {name}: not on protoKarya"
    if cur.startswith("ecoPrimals/"):
        return f"OK {name}: already ecoPrimals"
    code, out, err = gh(
        "POST",
        f"repos/protoKarya/{name}/transfer",
        {"new_owner": "ecoPrimals"},
    )
    if code != 0:
        return f"FAIL {name}: {err.strip()[:300] or out.strip()[:300]}"
    # confirm redirect settle
    time.sleep(0.8)
    landed = full_name("ecoPrimals", name)
    return f"MOVED {name} → {landed or 'ecoPrimals/?'}"


def main() -> int:
    print("=== transferring nucleus back to ecoPrimals ===")
    results = []
    fails = 0
    for name in RESTORE:
        msg = transfer(name)
        print(msg, flush=True)
        results.append(msg)
        if msg.startswith("FAIL"):
            fails += 1

    print("=== patch org description ===")
    code, out, err = gh("PATCH", "orgs/ecoPrimals", {"description": ORG_DESC})
    if code != 0:
        print("DESC FAIL", err.strip()[:300] or out.strip()[:300])
        fails += 1
    else:
        print("DESC OK", json.loads(out).get("description"))

    print("=== ecoPrimals inventory ===")
    code, out, err = gh("GET", "orgs/ecoPrimals/repos?type=all&per_page=100")
    if code == 0:
        repos = json.loads(out)
        print("COUNT", len(repos))
        for x in sorted(repos, key=lambda z: z["name"].lower()):
            print(f"  {x['full_name']:40} arch={x['archived']} sizeKB={x['size']}")
    else:
        print("LIST FAIL", err.strip()[:300])
        fails += 1

    stamp = {
        "ts": time.strftime("%Y-%m-%dT%H:%M:%SZ", time.gmtime()),
        "action": "restore_ecoPrimals_from_protoKarya",
        "requested": RESTORE,
        "results": results,
        "fails": fails,
        "org_description": ORG_DESC,
    }
    path = r"N:\Gaia\data\gut\ecoprimal-restore-2026-12-09.json"
    with open(path, "w", encoding="utf-8") as f:
        json.dump(stamp, f, indent=2)
    print("STAMP", path)
    return 1 if fails else 0


if __name__ == "__main__":
    raise SystemExit(main())
