#!/usr/bin/env python3
"""1=change→rerun. Follow ALL deltas until STATIC surfaces settle.
Living buses (neutron/pony/mail/mesh) may keep moving — reported separate.
Never probe mutating /api/outer/pass during follow."""
import hashlib
import json
import subprocess
import time
import urllib.request

KEY = "/root/.ssh/syd-to-faces"
opt = ["-i", KEY, "-o", "BatchMode=yes", "-o", "StrictHostKeyChecking=accept-new", "-o", "ConnectTimeout=12"]
FACES = ["2.28.141.35", "155.138.203.137", "40.160.96.29"]
STATIC_PATHS = [
    "/opt/Gaia/static/cf-neutrino-mesh.json",
    "/opt/Gaia/static/cf-water-down.json",
    "/opt/Gaia/static/cf-outer-heart.json",
    "/opt/Gaia/static/cf-outer-heart-live.json",
    "/opt/Gaia/static/cf-biomegate.json",
    "/opt/Gaia/static/js/redox/neutrino-mesh-pass.js",
    "/opt/Gaia/static/js/redox/senses-boot.js",
    "/opt/Gaia/static/js/redox/senses-shell.js",
    "/opt/Gaia/static/js/redox/outer-heart.js",
    "/opt/Gaia/static/js/redox/hibiscus.js",
    "/opt/Gaia/static/js/redox/mesh-crosstalk-ide.js",
]
# append-only organs — hash the FILES, not mutating GET bodies
LIVE_FILES = [
    "/opt/Gaia/data/neutron/inbox.jsonl",
    "/opt/Gaia/data/neutron/pony.jsonl",
    "/opt/Gaia/data/neutron/pony-express.jsonl",
    "/opt/Gaia/data/hands/mesh-crosstalk.jsonl",
]
# read-only seat probes (no write)
SEAT_APIS = [
    "http://127.0.0.1:8095/api/outer/heart",  # may 404 on hud — ok
    "http://127.0.0.1:8105/api/outer/heart",
    "http://127.0.0.1:8105/api/outer/ack",
]
MAX_ROUNDS = 10
SLEEP = 2


def blake(b: bytes) -> str:
    return hashlib.blake2b(b, digest_size=8).hexdigest() if b else "missing"


def hash_paths(paths):
    o = {}
    for p in paths:
        try:
            o[p] = blake(open(p, "rb").read())
        except OSError:
            o[p] = "missing"
    return o


def remote_hash(ip, paths):
    script = (
        "python3 - <<'P'\n"
        "import hashlib, pathlib, json\n"
        f"paths={paths!r}\n"
        "o={}\n"
        "for p in paths:\n"
        "  b=pathlib.Path(p).read_bytes() if pathlib.Path(p).exists() else b''\n"
        "  o[p]=hashlib.blake2b(b, digest_size=8).hexdigest() if b else 'missing'\n"
        "print(json.dumps(o))\n"
        "P"
    )
    r = subprocess.run(["ssh"] + opt + [f"root@{ip}", script], capture_output=True, text=True, timeout=40)
    try:
        return json.loads((r.stdout or "").strip().splitlines()[-1])
    except Exception:
        return {p: "missing" for p in paths}


def seat_snap():
    o = {}
    for u in SEAT_APIS:
        try:
            req = urllib.request.Request(u, headers={"Host": "hud.primals.eco", "Accept": "application/json"})
            b = urllib.request.urlopen(req, timeout=6).read()
            # strip rotating ts fields for seat stability
            try:
                j = json.loads(b.decode())
                if isinstance(j, dict):
                    j.pop("ts", None)
                    if isinstance(j.get("ack"), dict):
                        j["ack"].pop("ts", None)
                    if isinstance(j.get("acks"), list):
                        j["acks"] = len(j["acks"])  # count only
                    b = json.dumps(j, sort_keys=True).encode()
            except Exception:
                pass
            o[u] = blake(b)
        except Exception:
            o[u] = "missing"
    return o


def sweep():
    return {
        "static_Willis": hash_paths(STATIC_PATHS),
        "live_Willis": hash_paths(LIVE_FILES),
        "seats": seat_snap(),
        **{f"static_{ip}": remote_hash(ip, STATIC_PATHS) for ip in FACES},
    }


def diff(a, b, prefix=""):
    out = []
    if isinstance(a, dict) and isinstance(b, dict):
        for k in sorted(set(a) | set(b)):
            out.extend(diff(a.get(k), b.get(k), f"{prefix}/{k}" if prefix else str(k)))
    elif a != b:
        out.append((prefix, a, b))
    return out


def main():
    prev = None
    static_hits = 0
    live_note = None
    for rnd in range(1, MAX_ROUNDS + 1):
        cur = sweep()
        if prev is None:
            print(f"round {rnd} seed · ternary=.000")
            prev = cur
            time.sleep(SLEEP)
            continue
        # split static surface vs living streams
        static_prev = {k: v for k, v in prev.items() if k.startswith("static_") or k == "seats"}
        static_cur = {k: v for k, v in cur.items() if k.startswith("static_") or k == "seats"}
        live_prev = prev.get("live_Willis", {})
        live_cur = cur.get("live_Willis", {})
        sd = diff(static_prev, static_cur)
        ld = diff(live_prev, live_cur)
        live_note = len(ld)
        if sd:
            static_hits = 0
            print(f"round {rnd} STATIC_change=1 · n={len(sd)} · LIVE_change={1 if ld else 0}({live_note})")
            for p, o, n in sd[:30]:
                print(f"  Δ {p}: {o} → {n}")
            prev = cur
            time.sleep(SLEEP)
            continue
        static_hits += 1
        print(
            f"round {rnd} STATIC_change=0 · static_hits={static_hits} · LIVE_change={1 if ld else 0}({live_note}) · ternary={'1' if ld else '0'}"
        )
        if static_hits >= 2:
            report = {
                "law": "1=change→rerun · follow until static surfaces settle",
                "ternary": "1 > .000 < 0",
                "static": 1,
                "live_still_moving": 1 if ld else 0,
                "live_deltas_last": live_note,
                "rounds": rnd,
                "note": "living buses may keep appending; static RR surfaces settled",
                "static_snap": static_cur,
            }
            open("/opt/Gaia/static/cf-changes-static.json", "w").write(json.dumps(report, indent=2))
            open("/opt/Gaia/static/edge/cf-changes-static.json", "w").write(json.dumps(report, indent=2))
            print("STATIC surfaces settled · 1 > .000 < 0")
            if ld:
                print("LIVE buses still moving (expected for neutrino/SMTP/mesh) · change=1 on streams only")
            return 0
        prev = cur
        time.sleep(SLEEP)
    print("still_settling · ternary=.000")
    return 1


if __name__ == "__main__":
    raise SystemExit(main())
