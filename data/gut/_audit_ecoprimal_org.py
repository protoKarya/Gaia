#!/usr/bin/env python3
import json
import subprocess
import sys


def gh_json(args: list[str]):
    r = subprocess.run(["gh", "api", *args], capture_output=True, text=True)
    if r.returncode != 0:
        print("FAIL", " ".join(args), r.stderr[:400], file=sys.stderr)
        return None
    return json.loads(r.stdout)


def main() -> int:
    org = gh_json(["orgs/ecoPrimals"])
    print("ORG", json.dumps({
        "login": org.get("login"),
        "description": org.get("description"),
        "updated_at": org.get("updated_at"),
        "public_repos": org.get("public_repos"),
        "total_private_repos": org.get("total_private_repos"),
    }, indent=2))

    repos = gh_json(["orgs/ecoPrimals/repos?type=all&per_page=100"]) or []
    print("COUNT", len(repos))
    for x in sorted(repos, key=lambda z: z["name"].lower()):
        print(
            f"{x['name']:24} priv={x['private']} arch={x['archived']} "
            f"sizeKB={x['size']} pushed={x.get('pushed_at')}"
        )

    events = gh_json(["orgs/ecoPrimals/events?per_page=30"]) or []
    print("EVENTS", len(events))
    for e in events[:20]:
        repo = (e.get("repo") or {}).get("name")
        action = (e.get("payload") or {}).get("action")
        print(e.get("type"), e.get("created_at"), repo, action)

    # Expected nucleus set
    expected = {
        "barraCuda", "toadStool", "coralReef", "songBird", "bearDog", "nestGate",
        "biomeOS", "squirrel", "petalTongue", "sweetGrass", "rhizoCrypt", "loamSpine",
        "skunkBat", "sourDough", "swarmVine", "bingoCube", "dromedary", "wateringHole",
        "hud", "whitePaper", "biomeGate", ".github", "ecoPrimals.github.io", "nestgate.io",
    }
    have = {x["name"] for x in repos}
    missing = sorted(expected - have)
    extra = sorted(have - expected)
    print("MISSING_EXPECTED", missing)
    print("EXTRA", extra)
    return 0 if not missing else 1


if __name__ == "__main__":
    raise SystemExit(main())
