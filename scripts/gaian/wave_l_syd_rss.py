#!/usr/bin/env python3
"""Wave L P2 — Syd / local dromedary RSS probe (best-effort; SSH optional)."""
from __future__ import annotations

import json
import os
import subprocess
import time
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
OUT = ROOT / "data" / "gut" / "wave-l-syd-rss.json"


def local_rss_kb() -> dict:
    """Desk-side: any dromedary / gaia-hud process RSS if present (Windows)."""
    out = {"gaia-hud": None, "dromedary": None, "platform": os.name}
    try:
        if os.name == "nt":
            ps = (
                "Get-Process gaia-hud,dromedary -ErrorAction SilentlyContinue | "
                "Select-Object Name,Id,WorkingSet64 | ConvertTo-Json -Compress"
            )
            r = subprocess.run(
                ["powershell", "-NoProfile", "-Command", ps],
                capture_output=True,
                text=True,
                timeout=15,
            )
            if r.returncode == 0 and r.stdout.strip():
                data = json.loads(r.stdout)
                if isinstance(data, dict):
                    data = [data]
                for row in data:
                    name = str(row.get("Name", "")).lower()
                    ws = int(row.get("WorkingSet64") or 0)
                    kb = round(ws / 1024)
                    if "gaia-hud" in name:
                        out["gaia-hud"] = {"rss_kb": kb, "pid": row.get("Id")}
                    if "dromedary" in name:
                        out["dromedary"] = {"rss_kb": kb, "pid": row.get("Id")}
        else:
            for name in ("gaia-hud", "dromedary"):
                r = subprocess.run(["pgrep", "-a", name], capture_output=True, text=True, timeout=5)
                out[name] = {"pgrep": r.stdout.strip() or None}
    except Exception as e:
        out["error"] = str(e)
    return out


def ssh_syd() -> dict:
    """Optional: ssh willis/syd for systemctl + RSS. Never invents success."""
    host = os.environ.get("GAIA_SYD_SSH", "willis")
    script = (
        "echo HOST=$(hostname); "
        "systemctl is-active gaia-dromedary 2>/dev/null || true; "
        "systemctl show gaia-dromedary -p MemoryCurrent -p NRestarts 2>/dev/null || true; "
        "ps -o pid,rss,cmd -C dromedary 2>/dev/null || ps aux | grep -E '[d]romedary|[g]aia-hud' | head -10"
    )
    try:
        r = subprocess.run(
            ["ssh", "-o", "BatchMode=yes", "-o", "ConnectTimeout=8", host, script],
            capture_output=True,
            text=True,
            timeout=25,
        )
        return {
            "host": host,
            "ok": r.returncode == 0,
            "stdout": r.stdout[-4000:],
            "stderr": r.stderr[-1000:],
            "rc": r.returncode,
        }
    except FileNotFoundError:
        return {"ok": False, "blocked_by": "ssh_not_on_path", "next_action": "run from seat with ssh · or set GAIA_SYD_SSH"}
    except Exception as e:
        return {"ok": False, "error": str(e), "blocked_by": "ssh_failed"}


def main() -> int:
    local = local_rss_kb()
    remote = ssh_syd()
    rec = {
        "ok": True,
        "organ": "wave-l-syd-rss",
        "ts": time.strftime("%Y-%m-%dT%H:%M:%SZ", time.gmtime()),
        "law": "measure Syd dromedary RSS · thin-mouth claim needs numbers",
        "desk": local,
        "syd_ssh": remote,
        "next_action": (
            "if ssh fails: Kevin from seat with willis key · "
            "if MemoryCurrent high: inspect dromedary peers/routes (HOLD_7D peer already 1)"
        ),
    }
    OUT.write_text(json.dumps(rec, indent=2), encoding="utf-8")
    print(json.dumps({"ok": True, "desk": local, "syd_ok": remote.get("ok"), "out": str(OUT)}, indent=2))
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
