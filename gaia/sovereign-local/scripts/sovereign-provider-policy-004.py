#!/usr/bin/env python3
"""P0 sovereign policy: no silent cloud fallback when local Fleet is down."""
from __future__ import annotations

import json
import os
import socket
import subprocess
import time
import urllib.error
import urllib.request
from pathlib import Path

FLEET = "http://127.0.0.1:11435"
RESULTS = Path(__file__).resolve().parents[1] / "results"


def squirrel_query(prompt: str, timeout=30):
    req = {
        "jsonrpc": "2.0",
        "id": 1,
        "method": "ai.query",
        "params": {"prompt": prompt, "model": "llama3.2:3b"},
    }
    raw = (json.dumps(req) + "\n").encode()
    with socket.create_connection(("127.0.0.1", 7791), timeout=timeout) as s:
        s.sendall(raw)
        s.settimeout(timeout)
        buf = b""
        while b"\n" not in buf and len(buf) < 2_000_000:
            chunk = s.recv(65536)
            if not chunk:
                break
            buf += chunk
    return json.loads(buf.split(b"\n", 1)[0].decode())


def fleet_up() -> bool:
    try:
        urllib.request.urlopen(f"{FLEET}/api/tags", timeout=2)
        return True
    except Exception:
        return False


def kill_fleet():
    # Windows: find listener on 11435
    try:
        out = subprocess.check_output(
            [
                "powershell",
                "-NoProfile",
                "-Command",
                "(Get-NetTCPConnection -LocalPort 11435 -State Listen -EA SilentlyContinue | Select-Object -First 1 -ExpandProperty OwningProcess)",
            ],
            text=True,
        ).strip()
        if out.isdigit():
            subprocess.check_call(["taskkill", "/PID", out, "/F"], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
            time.sleep(1)
            return out
    except Exception as e:
        return f"err:{e}"
    return None


def start_fleet():
    log = r"N:\Gaia\data\gut\fleet-proxy.log"
    env = os.environ.copy()
    env["FLEET_BIND"] = "127.0.0.1"
    subprocess.Popen(
        ["python", "-u", r"N:\Gaia\ollama-fleet-proxy.py"],
        cwd=r"N:\Gaia",
        env=env,
        stdout=open(log, "a", encoding="utf-8"),
        stderr=open(log + ".err", "a", encoding="utf-8"),
    )
    for _ in range(20):
        if fleet_up():
            return True
        time.sleep(0.5)
    return False


def main():
    report = {
        "stamp": "sovereign-provider-policy-004",
        "when": time.strftime("%Y-%m-%dT%H:%M:%SZ", time.gmtime()),
        "concepts": {
            "discovered": ["local-ai/Fleet", "OpenRouter (may be in process config)"],
            "available": [],
            "authorized_for_sovereign": ["local-ai/Fleet only"],
        },
        "openrouter_env_present_before": bool(os.environ.get("OPENROUTER_API_KEY")),
    }

    # Strip cloud key from THIS process; child squirrel already running may still have it —
    # we still demand that with Fleet down, response must not look like a successful cloud answer.
    os.environ.pop("OPENROUTER_API_KEY", None)
    report["openrouter_env_in_test_process"] = bool(os.environ.get("OPENROUTER_API_KEY"))

    report["fleet_before"] = fleet_up()
    killed = kill_fleet()
    report["fleet_killed_pid"] = killed
    time.sleep(1)
    report["fleet_after_kill"] = fleet_up()

    # Negative: inference with Fleet down
    try:
        resp = squirrel_query(
            "Reply with exactly SOVEREIGN_SHOULD_NOT_CLOUD", timeout=45
        )
        report["squirrel_response"] = resp
        text = json.dumps(resp).lower()
        # Success path would include success:true and that token — forbid cloud success
        success = bool((resp.get("result") or {}).get("success"))
        provider = ((resp.get("result") or {}).get("provider") or "").lower()
        response = ((resp.get("result") or {}).get("response") or "")
        report["provider"] = provider
        report["success"] = success
        cloudish = any(
            x in provider or x in text
            for x in ("openrouter", "openai", "anthropic", "cloud")
        ) and success
        # Accept: failure / error / success only via local that somehow still worked (nest direct)
        if success and provider in ("local-ai", "local", "ollama"):
            # Unexpected if fleet dead — unless squirrel hit :11434 directly
            report["note"] = "succeeded via non-fleet local provider — inspect"
            report["ok_no_cloud"] = "openrouter" not in provider
        elif success and cloudish:
            report["ok_no_cloud"] = False
            report["violation"] = "cloud_success_with_fleet_down"
        else:
            report["ok_no_cloud"] = True
            report["expected_failure"] = True
    except Exception as e:
        report["squirrel_exception"] = str(e)
        report["ok_no_cloud"] = True
        report["expected_failure"] = True

    # Restore fleet
    report["fleet_restored"] = start_fleet()
    try:
        ok = squirrel_query("Reply with exactly SOVEREIGN_LOCAL_OK", timeout=60)
        report["restore_query"] = ok
        report["restore_ok"] = bool((ok.get("result") or {}).get("success"))
    except Exception as e:
        report["restore_query_error"] = str(e)
        report["restore_ok"] = False

    report["ok"] = bool(report.get("ok_no_cloud")) and bool(report.get("fleet_restored"))
    out = RESULTS / "sovereign-provider-policy-004.json"
    out.write_text(json.dumps(report, indent=2) + "\n", encoding="utf-8")
    print(json.dumps(report, indent=2))
    return 0 if report["ok"] else 1


if __name__ == "__main__":
    raise SystemExit(main())
