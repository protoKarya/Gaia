#!/usr/bin/env python3
"""ITERATION_005: automatic failover between two compatible Fleet providers."""
from __future__ import annotations

import json
import time
import urllib.error
import urllib.request
from pathlib import Path

FLEET = "http://127.0.0.1:11435"
GATES = Path(r"N:\Gaia\data\local-ai\fleet-gates.json")
RESULTS = Path(__file__).resolve().parents[1] / "results"
MODEL = "llama3.2:3b"  # present on polarisLocal AND eastGate


def generate(prompt: str, timeout=90) -> dict:
    body = json.dumps(
        {
            "model": MODEL,
            "prompt": prompt,
            "stream": False,
            "options": {"num_predict": 16, "temperature": 0},
        }
    ).encode()
    req = urllib.request.Request(
        f"{FLEET}/api/generate",
        data=body,
        method="POST",
        headers={"Content-Type": "application/json"},
    )
    with urllib.request.urlopen(req, timeout=timeout) as r:
        return json.loads(r.read().decode())


def load_gates() -> dict:
    return json.loads(GATES.read_text(encoding="utf-8"))


def save_gates(doc: dict) -> None:
    GATES.write_text(json.dumps(doc, indent=2) + "\n", encoding="utf-8")


def wait_reload(sec=35):
    time.sleep(sec)


def main():
    backup = GATES.read_text(encoding="utf-8")
    out = {
        "stamp": "failover-multiprovider-005",
        "when": time.strftime("%Y-%m-%dT%H:%M:%SZ", time.gmtime()),
        "model": MODEL,
        "ok": False,
    }
    try:
        # Baseline — expect polarisLocal (prio 0) when both up
        r0 = generate("Reply exactly: BASE_OK")
        out["baseline"] = {
            "response": (r0.get("response") or "")[:80],
            "eval_count": r0.get("eval_count"),
            "total_duration": r0.get("total_duration"),
        }

        # Disable polarisLocal only — eastGate should take over
        doc = load_gates()
        doc["gates"]["polarisLocal"]["url"] = "http://127.0.0.1:19998"
        doc["gates"]["polarisLocal"]["role"] = "CHAIR_PILOT_DISABLED_TEST"
        save_gates(doc)
        wait_reload()
        r1 = generate("Reply exactly: FAILOVER_EAST")
        out["after_disable_polaris"] = {
            "response": (r1.get("response") or "")[:120],
            "error": r1.get("error"),
            "eval_count": r1.get("eval_count"),
            "ok": bool(r1.get("response")) and not r1.get("error"),
        }

        # Restore polaris
        GATES.write_text(backup, encoding="utf-8")
        # re-apply chair roles if backup lacked them
        doc2 = load_gates()
        doc2.setdefault("law", {})
        doc2["gates"]["polarisLocal"]["role"] = "CHAIR_PILOT"
        doc2["gates"]["eastGate"]["role"] = "EXECUTION_SEAT"
        save_gates(doc2)
        wait_reload()
        r2 = generate("Reply exactly: RESTORED")
        out["after_restore"] = {
            "response": (r2.get("response") or "")[:80],
            "eval_count": r2.get("eval_count"),
            "ok": bool(r2.get("response")),
        }

        out["ok"] = bool(out["after_disable_polaris"].get("ok")) and bool(
            out["after_restore"].get("ok")
        )
        out["claim"] = (
            "automatic migration to second compatible provider"
            if out["ok"]
            else "FAILED — see after_disable_polaris"
        )
    except Exception as e:
        out["error"] = str(e)
        GATES.write_text(backup, encoding="utf-8")
    path = RESULTS / "failover-multiprovider-005.json"
    path.write_text(json.dumps(out, indent=2) + "\n", encoding="utf-8")
    print(json.dumps(out, indent=2))
    print(f"wrote {path}")
    return 0 if out.get("ok") else 1


if __name__ == "__main__":
    raise SystemExit(main())
