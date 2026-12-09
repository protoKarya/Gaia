#!/usr/bin/env python3
"""Qwen3.6 warm metrics + progressive context (ITERATION_005)."""
from __future__ import annotations

import json
import subprocess
import time
import urllib.request
from pathlib import Path

OLLAMA = "http://127.0.0.1:11434"
FLEET = "http://127.0.0.1:11435"
MODEL = "qwen3.6:35b-a3b"
RESULTS = Path(__file__).resolve().parents[1] / "results"


def post(url: str, body: dict, timeout=600) -> dict:
    req = urllib.request.Request(
        url,
        data=json.dumps(body).encode(),
        method="POST",
        headers={"Content-Type": "application/json"},
    )
    with urllib.request.urlopen(req, timeout=timeout) as r:
        return json.loads(r.read().decode())


def nvidia():
    try:
        out = subprocess.check_output(
            [
                "nvidia-smi",
                "--query-gpu=utilization.gpu,memory.used,memory.total",
                "--format=csv,noheader,nounits",
            ],
            text=True,
        ).strip()
        u, used, total = [x.strip() for x in out.split(",")]
        return {"util_pct": int(u), "mem_used_mib": int(used), "mem_total_mib": int(total)}
    except Exception as e:
        return {"error": str(e)}


def gen(base: str, num_ctx: int, prompt: str) -> dict:
    t0 = time.time()
    d = post(
        f"{base}/api/generate",
        {
            "model": MODEL,
            "prompt": prompt,
            "stream": False,
            "think": False,
            "options": {"num_predict": 32, "temperature": 0, "num_ctx": num_ctx},
        },
    )
    wall = time.time() - t0
    return {
        "response": (d.get("response") or "")[:120],
        "load_duration": d.get("load_duration"),
        "prompt_eval_count": d.get("prompt_eval_count"),
        "prompt_eval_duration": d.get("prompt_eval_duration"),
        "eval_count": d.get("eval_count"),
        "eval_duration": d.get("eval_duration"),
        "total_duration": d.get("total_duration"),
        "wall_s": round(wall, 3),
        "error": d.get("error"),
    }


def main():
    show = post(f"{OLLAMA}/api/show", {"name": MODEL})
    ps = json.loads(urllib.request.urlopen(f"{OLLAMA}/api/ps", timeout=5).read())
    report = {
        "stamp": "qwen36-bench-005",
        "when": time.strftime("%Y-%m-%dT%H:%M:%SZ", time.gmtime()),
        "model": MODEL,
        "details": (show.get("details") or {}),
        "capabilities": show.get("capabilities"),
        "ps_before": ps,
        "gpu_before": nvidia(),
        "contexts": {},
    }
    for ctx in (8192, 16384, 32768):
        report["contexts"][str(ctx)] = {
            "local": gen(OLLAMA, ctx, f"ctx={ctx}. Reply exactly: CTX_{ctx}_OK"),
            "gpu_after": nvidia(),
        }
        time.sleep(0.5)
    # Fleet + provider identity via squirrel-style local generate through fleet
    report["fleet"] = gen(FLEET, 8192, "Reply exactly: FLEET_QWEN36_OK")
    report["gpu_after_all"] = nvidia()
    report["ps_after"] = json.loads(
        urllib.request.urlopen(f"{OLLAMA}/api/ps", timeout=5).read()
    )
    # derive tok/s warm
    for ctx, block in report["contexts"].items():
        loc = block["local"]
        if loc.get("eval_count") and loc.get("eval_duration"):
            loc["tok_per_s"] = round(
                loc["eval_count"] / (loc["eval_duration"] / 1e9), 2
            )
    path = RESULTS / "qwen36-bench-005.json"
    path.write_text(json.dumps(report, indent=2) + "\n", encoding="utf-8")
    print(json.dumps(report, indent=2)[:2500])
    print(f"wrote {path}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
