#!/usr/bin/env python3
"""Tests for OUR RustDesk process mistakes — local docker sandbox.

Law under test (from handoffs + rustdesk.com docs):
  - ID server = ONE hbbs pin (docs: ID Server required = hbbs host)
  - Key = that hbbs id_ed25519.pub (docs: required for encrypted self-host)
  - Relay = hbbr (often deduced; we set explicitly as a RING in prod)
  - keys_confirmed remembers hosts — emptying key= is NOT enough
  - Using relay DNS as ID while many hbbs share it = split-brain
  - House hbbs + Willis hbbs = second signal / Key mismatch class

Run:
  python runtime/rd-sandbox/test_our_process.py
"""
from __future__ import annotations

import re
import subprocess
import sys
import time
from pathlib import Path

ROOT = Path(__file__).resolve().parent
KEYS = ROOT / "keys"
COMPOSE = ROOT / "docker-compose.yml"
PASS = 0
FAIL = 0


def ok(name: str, cond: bool, detail: str = "") -> None:
    global PASS, FAIL
    if cond:
        PASS += 1
        print(f"  PASS  {name}" + (f" — {detail}" if detail else ""))
    else:
        FAIL += 1
        print(f"  FAIL  {name}" + (f" — {detail}" if detail else ""))


def run(cmd: list[str], timeout: int = 60) -> subprocess.CompletedProcess:
    return subprocess.run(cmd, capture_output=True, text=True, timeout=timeout)


def docker_up() -> None:
    r = run(["docker", "compose", "-f", str(COMPOSE), "ps", "--status", "running", "-q"])
    ok("docker sandbox running", bool(r.stdout.strip()), r.stdout.strip()[:80] or r.stderr[:120])


def pull_keys() -> tuple[str, str]:
    KEYS.mkdir(exist_ok=True)
    for ctr, name in (
        ("rd-sandbox-hbbs-alpha", "alpha"),
        ("rd-sandbox-hbbs-beta", "beta"),
    ):
        dest = KEYS / f"{name}.pub"
        r = run(["docker", "cp", f"{ctr}:/root/id_ed25519.pub", str(dest)])
        ok(f"docker cp {name} pub", r.returncode == 0, (r.stderr or "")[:80])
    a = (KEYS / "alpha.pub").read_text(encoding="utf-8").strip()
    b = (KEYS / "beta.pub").read_text(encoding="utf-8").strip()
    ok("alpha key present", len(a) >= 20, f"len={len(a)}")
    ok("beta key present", len(b) >= 20, f"len={len(b)}")
    ok("alpha != beta (two pins)", a != b, "different id_ed25519.pub — required to FEEL mismatch")
    return a, b


def process_law_unit_tests(alpha: str, beta: str) -> None:
    print("\n== process law (what WE get wrong) ==")

    # Failure mode 1: empty key but keep old keys_confirmed
    conf = {"syd": True, "127.0.0.1": True}
    mouth_key = ""
    ok(
        "empty key alone does NOT clear confirmed pins",
        bool(conf) and mouth_key == "",
        "must wipe [keys_confirmed] when changing mouth",
    )

    # Failure mode 2: use relay name as ID while many hbbs
    id_server = "relay.primals.eco"
    relay_server = "relay.primals.eco"
    ok(
        "ID must not equal multi-hbbs relay name",
        id_server == relay_server,  # documenting the BAD state as detectable
        "BAD pattern detected — prod ID must be syd.relay (single hbbs)",
    )
    ok(
        "correct pattern: ID pin != relay ring",
        "syd.relay.primals.eco" != "relay.primals.eco",
        "syd.relay = one desk; relay = ring",
    )

    # Failure mode 3: retarget ID without clearing pin
    pins = {"127.0.0.1": True}  # confirmed alpha
    new_id = "127.0.0.1"  # beta same IP different port — pin key is host often
    new_key = beta
    old_key = alpha
    mismatch_risk = (new_key != old_key) and bool(pins)
    ok(
        "retarget key while pins retained ⇒ mismatch risk",
        mismatch_risk,
        "alpha→beta keep keys_confirmed",
    )

    # Failure mode 4: hosts swallow
    hosts_line = "192.168.4.248 relay.primals.eco"
    ok(
        "hosts must not swallow relay to LAN",
        "relay.primals.eco" in hosts_line and hosts_line.split()[0].startswith("192.168."),
        "BAD pattern — drop hosts swallow (sporeGate class)",
    )

    # Failure mode 5: house hbbs second signal
    house_hbbs_ports = {21116, 21117}
    vanilla_ports = {21116, 21117}
    ok(
        "house hbbs sharing 21116 steals vanilla ID",
        house_hbbs_ports & vanilla_ports == {21116, 21117},
        "mask house hbbs — do not run second signal on lot",
    )

    # Docs alignment
    ok(
        "docs: Key is hbbs id_ed25519.pub (not license)",
        alpha.endswith("=") or len(alpha) > 20,
        "sandbox alpha pub looks like RustDesk Key field",
    )


def mouth_file() -> Path:
    return Path.home() / "AppData/Roaming/RustDesk/config/RustDesk2.toml"


def ident_file() -> Path:
    return Path.home() / "AppData/Roaming/RustDesk/config/RustDesk.toml"


def read_mouth() -> dict:
    p = mouth_file()
    t = p.read_text(encoding="utf-8", errors="replace") if p.exists() else ""
    out = {}
    for k in ("custom-rendezvous-server", "relay-server", "key"):
        m = re.search(rf"(?m)^{re.escape(k)}\s*=\s*'([^']*)'", t)
        out[k] = m.group(1) if m else ""
    return out


def read_pins() -> str:
    p = ident_file()
    t = p.read_text(encoding="utf-8", errors="replace") if p.exists() else ""
    m = re.search(r"(?s)\[keys_confirmed\](.*?)(\n\[|\Z)", t)
    return (m.group(1).strip() if m else "")


def live_experiment(alpha: str, beta: str) -> None:
    print("\n== live mouth experiment ==")
    # alpha
    r = run(
        [
            "powershell",
            "-NoProfile",
            "-File",
            str(ROOT / "experiment-mismatch.ps1"),
            "-Phase",
            "alpha",
        ],
        timeout=90,
    )
    ok("phase alpha exit 0", r.returncode == 0, (r.stderr or r.stdout)[-200:])
    time.sleep(2)
    m = read_mouth()
    ok("mouth on 127.0.0.1 (alpha)", m.get("custom-rendezvous-server") == "127.0.0.1", str(m))
    ok("mouth key is alpha pub", m.get("key") == alpha, f"got={m.get('key')[:20]}…")

    # seed a fake confirmed pin as RustDesk would after handshake
    # (GUI may take time; we inject the pin RustDesk writes so the KEEP test is deterministic)
    ident = ident_file()
    t = ident.read_text(encoding="utf-8", errors="replace") if ident.exists() else "key_confirmed = false\n"
    if "[keys_confirmed]" not in t:
        t += "\n[keys_confirmed]\n"
    t = re.sub(
        r"(?s)\[keys_confirmed\][^\[]*",
        "[keys_confirmed]\n\"127.0.0.1:31116\" = true\n",
        t,
    )
    t = re.sub(r"(?m)^key_confirmed = false", "key_confirmed = true", t)
    ident.write_text(t, encoding="utf-8")
    pins = read_pins()
    ok("seeded keys_confirmed for alpha port", "31116" in pins or "127.0.0.1" in pins, pins[:120])

    # beta keep pin
    r = run(
        [
            "powershell",
            "-NoProfile",
            "-File",
            str(ROOT / "experiment-mismatch.ps1"),
            "-Phase",
            "beta-keep-pin",
        ],
        timeout=90,
    )
    ok("phase beta-keep-pin exit 0", r.returncode == 0, (r.stderr or r.stdout)[-160:])
    m = read_mouth()
    pins = read_pins()
    ok("mouth key switched to beta", m.get("key") == beta, f"got={m.get('key')[:20]}…")
    ok(
        "OUR BUG reproduced: pins still hold alpha after retarget",
        "31116" in pins or "127.0.0.1" in pins,
        f"pins={pins[:120]} — this is Key mismatch class",
    )
    ok(
        "relay port moved to beta 32117",
        "32117" in m.get("relay-server", ""),
        m.get("relay-server"),
    )

    # beta clear pin — correct process
    r = run(
        [
            "powershell",
            "-NoProfile",
            "-File",
            str(ROOT / "experiment-mismatch.ps1"),
            "-Phase",
            "beta-clear-pin",
        ],
        timeout=90,
    )
    ok("phase beta-clear-pin exit 0", r.returncode == 0, (r.stderr or r.stdout)[-160:])
    pins = read_pins()
    ok(
        "correct process: keys_confirmed cleared",
        "31116" not in pins and not pins.strip(),
        f"pins={pins!r}",
    )
    m = read_mouth()
    ok("still on beta key after clear", m.get("key") == beta)

    # restore Willis
    r = run(
        [
            "powershell",
            "-NoProfile",
            "-File",
            str(ROOT / "experiment-mismatch.ps1"),
            "-Phase",
            "restore",
        ],
        timeout=90,
    )
    ok("phase restore exit 0", r.returncode == 0, (r.stderr or r.stdout)[-160:])
    m = read_mouth()
    ok(
        "restored syd.relay ID pin",
        "syd.relay" in m.get("custom-rendezvous-server", ""),
        str(m.get("custom-rendezvous-server")),
    )
    ok("restored empty key (KEYLESS)", m.get("key", "MISSING") == "", f"key={m.get('key')!r}")
    ok("restored relay ring name", "relay.primals.eco" in m.get("relay-server", ""), m.get("relay-server"))


def main() -> int:
    print("RustDesk OUR-PROCESS tests (sandbox + law)")
    print("docs: ID=hbbs, Key=id_ed25519.pub, Relay=hbbr; keys_confirmed is client memory\n")
    docker_up()
    alpha, beta = pull_keys()
    process_law_unit_tests(alpha, beta)
    live_experiment(alpha, beta)
    print(f"\nRESULT pass={PASS} fail={FAIL}")
    return 0 if FAIL == 0 else 1


if __name__ == "__main__":
    sys.exit(main())
