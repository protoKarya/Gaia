#!/usr/bin/env python3
"""Circle of Willis tend. Discover faces, stamp plasmid, never orange empty :443. Never print secrets."""
import json, os, socket, subprocess, time, urllib.request, urllib.error
from pathlib import Path

_old = socket.getaddrinfo
def v4_only(host, port, family=0, type=0, proto=0, flags=0):
    return [x for x in _old(host, port, socket.AF_INET, type, proto, flags)]
socket.getaddrinfo = v4_only

ROOT = Path("/opt/Gaia")
LIB = ROOT / "runtime" / "librarian"
KEY = Path("/root/.ssh/syd-to-faces")
LIVE = ROOT / "data" / "zk-public" / "willis-live.json"
STATE = Path("/var/lib/gaia/willis-faces.json")
KNOWN = {
    "golgiSydney": "170.64.190.68",
    "golgiHetzner": "2.28.141.35",
    "golgiVultrAtl": "155.138.203.137",
    "golgiVultr": "108.160.128.29",
    "golgiBody": "40.160.96.29",
}

def envtok(name):
    for fn in (f"{name}.env", name):
        p = LIB / fn
        if not p.is_file():
            continue
        for line in p.read_text(encoding="utf-8").splitlines():
            if "=" in line and not line.strip().startswith("#"):
                return line.split("=", 1)[1].strip().strip('"').strip("'")
    return None

def api(url, tok, method="GET", data=None):
    req = urllib.request.Request(url, data=None if data is None else json.dumps(data).encode(),
                                 headers={"Authorization": "Bearer " + tok, "Content-Type": "application/json"}, method=method)
    try:
        with urllib.request.urlopen(req, timeout=20) as r:
            return json.loads(r.read().decode() or "{}")
    except Exception:
        return {}

def ssh(ip, cmd, timeout=20):
    r = subprocess.run(["ssh", "-i", str(KEY), "-o", "BatchMode=yes", "-o", "IdentitiesOnly=yes",
                        "-o", "StrictHostKeyChecking=accept-new", "-o", "ConnectTimeout=8",
                        f"root@{ip}", cmd], capture_output=True, text=True, timeout=timeout)
    return r.returncode == 0, (r.stdout or "").strip()

def https_ok(ip):
    r = subprocess.run(["curl", "-skS", "-o", "/dev/null", "-w", "%{http_code}", "--max-time", "8",
                        "-H", "Host: hud.primals.eco", f"https://{ip}/senses"], capture_output=True, text=True, timeout=12)
    return (r.stdout or "").strip() == "200"

def stamp(label, ip):
    if ip == KNOWN.get("golgiSydney"):
        return True
    subprocess.run(["scp", "-i", str(KEY), "-o", "BatchMode=yes", "-o", "IdentitiesOnly=yes",
                    "-o", "StrictHostKeyChecking=accept-new", "-o", "ConnectTimeout=12",
                    str(ROOT / "primals/gaia-hud-rs/target/release/gaia-hud"),
                    str(ROOT / "gardens/dromedary/target/release/dromedary"),
                    str(ROOT / "static/js/redox/campfire-stories.js"),
                    f"root@{ip}:/tmp/"], capture_output=True, timeout=60)
    ok, _ = ssh(ip, (
        "mkdir -p /opt/Gaia/static/js/redox /opt/Gaia/primals/gaia-hud-rs/target/release "
        "/opt/Gaia/gardens/dromedary/target/release; "
        "cp -f /tmp/campfire-stories.js /opt/Gaia/static/js/redox/campfire-stories.js; "
        "systemctl stop gaia-hud || true; cp -f /tmp/gaia-hud /opt/Gaia/primals/gaia-hud-rs/target/release/gaia-hud; "
        "cp -f /tmp/gaia-hud /usr/local/bin/gaia-hud 2>/dev/null || true; systemctl start gaia-hud || true; "
        "systemctl stop gaia-dromedary || true; cp -f /tmp/dromedary /opt/Gaia/gardens/dromedary/target/release/dromedary; "
        "systemctl start gaia-dromedary || true; sleep 1; systemctl is-active gaia-hud; systemctl is-active gaia-dromedary"
    ), timeout=40)
    return ok

def write_live(live_labels, later):
    LIVE.parent.mkdir(parents=True, exist_ok=True)
    body = {
        "ok": True, "origin": "golgiSydney", "port": 443,
        "willis": "+".join({"golgiSydney": "SYD", "golgiHetzner": "FSN", "golgiVultrAtl": "ATL", "golgiVultr": "NRT", "golgiBody": "VA"}.get(x, x) for x in live_labels) or "none",
        "faces_live": len(live_labels), "faces_total": 5,
        "live": live_labels, "later": later,
        "later_when": "admit then extra A — never empty :443",
        "beat": "stale-if-error holds long-form while origin restarts",
        "gis": "no-store living instrument", "tend": "agent",
    }
    LIVE.write_text(json.dumps(body, separators=(",", ":")), encoding="utf-8")

def discover():
    found = dict(KNOWN)
    tok = envtok("vultr.api")
    if tok:
        for i in (api("https://api.vultr.com/v2/instances", tok).get("instances") or []):
            lab, ip, st = i.get("label") or "", i.get("main_ip") or "", i.get("status")
            if lab and ip and ip != "0.0.0.0" and st == "active":
                found[lab] = ip
    by_ip = {}
    for lab, ip in found.items():
        if ip in by_ip and by_ip[ip] in KNOWN:
            continue
        if ip in by_ip and lab not in KNOWN:
            continue
        by_ip[ip] = lab
    return {lab: ip for ip, lab in by_ip.items()}

def tend_once():
    if not KEY.is_file():
        print("NO_HOP_KEY")
        return
    STATE.parent.mkdir(parents=True, exist_ok=True)
    found = discover()
    live, later = [], []
    state = {}
    for label, ip in found.items():
        if label == "golgiSydney":
            live.append(label); state[label] = {"admit": True, "https": True}; continue
        ok, out = ssh(ip, "hostname; systemctl is-active gaia-hud || true")
        if not ok:
            later.append(label); state[label] = {"admit": False}; print("WAIT", label); continue
        if "active" not in out:
            stamp(label, ip)
        good = https_ok(ip)
        state[label] = {"admit": True, "https": good}
        if good:
            live.append(label)
            print("LIVE", label)
        else:
            later.append(label)
            print("ADMIT_NO_443", label)
    if "golgiBody" not in later and "golgiBody" not in live:
        later.append("golgiBody")
    write_live(live, [x for x in later if x not in live])
    STATE.write_text(json.dumps({"faces": {k: True for k in found}}, separators=(",", ":")), encoding="utf-8")
    share_mail([ip for lab, ip in found.items() if lab in live and lab != "golgiSydney"])


def share_mail(ips):
    """Every live face drinks the same mailbox. Metadata jsonl + public Maildir. Never sealed bag."""
    neu = ROOT / "data" / "neutron"
    if not neu.is_dir() or not ips:
        return
    files = [p for p in neu.glob("*.jsonl") if p.is_file()]
    if not files:
        return
    for ip in ips:
        subprocess.run(["ssh", "-i", str(KEY), "-o", "BatchMode=yes", "-o", "IdentitiesOnly=yes",
                        "-o", "StrictHostKeyChecking=accept-new", "-o", "ConnectTimeout=8",
                        f"root@{ip}", "mkdir -p /opt/Gaia/data/neutron /opt/Gaia/mail"],
                       capture_output=True, timeout=20)
        args = ["scp", "-i", str(KEY), "-o", "BatchMode=yes", "-o", "IdentitiesOnly=yes",
                "-o", "StrictHostKeyChecking=accept-new", "-o", "ConnectTimeout=12"] + [str(p) for p in files] + [f"root@{ip}:/opt/Gaia/data/neutron/"]
        subprocess.run(args, capture_output=True, timeout=40)

def main():
    delay = int(os.environ.get("WILLIS_TEND_S", "120"))
    while True:
        try:
            tend_once()
        except Exception as e:
            print("TEND_ERR", type(e).__name__)
        time.sleep(delay)

if __name__ == "__main__":
    if os.environ.get("WILLIS_ONCE") == "1":
        tend_once()
    else:
        main()
