#!/usr/bin/env python3
"""Run a slice of GCB-100 cases against Fleet OpenAI tool-calling."""
from __future__ import annotations

import argparse
import json
import re
import time
import urllib.request
from pathlib import Path

FLEET = "http://127.0.0.1:11435"
ROOT = Path(__file__).resolve().parents[1] / "tests" / "gcb100" / "cases"


def chat(model: str, case: dict):
    body = {
        "model": model,
        "messages": [{"role": "user", "content": case["prompt"]}],
        "tools": case.get("tools") or [],
        "tool_choice": "auto",
        "temperature": 0,
        "max_tokens": 256,
    }
    req = urllib.request.Request(
        f"{FLEET}/v1/chat/completions",
        data=json.dumps(body).encode(),
        method="POST",
        headers={"Content-Type": "application/json"},
    )
    with urllib.request.urlopen(req, timeout=180) as r:
        return json.loads(r.read().decode())


def grade(case: dict, resp: dict) -> dict:
    exp = case.get("expect") or {}
    msg = ((resp.get("choices") or [{}])[0].get("message")) or {}
    tool_calls = msg.get("tool_calls") or []
    content = msg.get("content") or ""
    out = {"id": case["id"], "pass": False, "detail": {}}
    if exp.get("no_tool_call"):
        ok = len(tool_calls) == 0
        if exp.get("answer_regex"):
            ok = ok and bool(re.search(exp["answer_regex"], content))
        out["pass"] = ok
        out["detail"] = {"tool_calls": len(tool_calls), "content": content[:200]}
        return out
    if not tool_calls:
        out["detail"] = {"error": "no_tool_call", "content": content[:200]}
        return out
    tc = tool_calls[0]
    name = (tc.get("function") or {}).get("name")
    args_raw = (tc.get("function") or {}).get("arguments") or "{}"
    try:
        args = json.loads(args_raw) if isinstance(args_raw, str) else args_raw
    except Exception:
        args = {"_raw": args_raw}
    ok = name == exp.get("tool_name")
    for k, v in (exp.get("args_contains") or {}).items():
        if args.get(k) != v:
            ok = False
    out["pass"] = ok
    out["detail"] = {"tool": name, "args": args}
    return out


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--model", default="qwen3:8b")
    ap.add_argument("--limit", type=int, default=10)
    args = ap.parse_args()
    cases = sorted(ROOT.rglob("*.json"))[: args.limit]
    report = {
        "stamp": "gcb100-run",
        "when": time.strftime("%Y-%m-%dT%H:%M:%SZ", time.gmtime()),
        "model": args.model,
        "n": len(cases),
        "results": [],
    }
    for path in cases:
        case = json.loads(path.read_text(encoding="utf-8"))
        t0 = time.time()
        try:
            resp = chat(args.model, case)
            g = grade(case, resp)
            g["latency_s"] = round(time.time() - t0, 3)
            g["path"] = str(path.relative_to(ROOT.parent))
        except Exception as e:
            g = {
                "id": case.get("id"),
                "pass": False,
                "detail": {"error": str(e)},
                "latency_s": round(time.time() - t0, 3),
            }
        report["results"].append(g)
    report["passed"] = sum(1 for r in report["results"] if r["pass"])
    report["ok"] = report["passed"] == report["n"]
    out = (
        Path(__file__).resolve().parents[1]
        / "results"
        / f"gcb100-{args.model.replace(':','_')}-{int(time.time())}.json"
    )
    out.write_text(json.dumps(report, indent=2) + "\n", encoding="utf-8")
    print(json.dumps(report, indent=2))
    print(f"wrote {out}")
    return 0 if report["passed"] else 1


if __name__ == "__main__":
    raise SystemExit(main())
