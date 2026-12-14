#!/usr/bin/env python3
"""Basalt inference games — qwen4 PCIe tip smoke + play."""
from __future__ import annotations

import json
import time
import urllib.request
from pathlib import Path

TIP = "http://127.0.0.1:18080/v1/chat/completions"
MODEL = "qwen4"
OUT = Path(__file__).with_name("basalt-inference-games.json")


def chat(name: str, body: dict) -> dict:
    body = {**body, "model": MODEL}
    data = json.dumps(body).encode()
    req = urllib.request.Request(
        TIP,
        data=data,
        headers={"Content-Type": "application/json"},
        method="POST",
    )
    t0 = time.perf_counter()
    with urllib.request.urlopen(req, timeout=180) as r:
        raw = r.read()
    wall = time.perf_counter() - t0
    resp = json.loads(raw)
    msg = resp["choices"][0]["message"]
    content = msg.get("content") or ""
    tools = msg.get("tool_calls") or []
    usage = resp.get("usage") or {}
    timings = resp.get("timings") or {}
    tg = usage.get("completion_tokens") or 0
    gen = (tg / wall) if wall > 0 and tg else None
    return {
        "game": name,
        "ok": True,
        "wall_s": round(wall, 3),
        "content": content[:600],
        "tool_calls": tools,
        "finish": resp["choices"][0].get("finish_reason"),
        "usage": usage,
        "timings": timings,
        "gen_tok_s_wall": round(gen, 1) if gen else None,
        "server_tok_s": timings.get("predicted_per_second"),
    }


GAMES = [
    (
        "sprint_ready",
        {
            "messages": [{"role": "user", "content": "Reply with exactly: ready"}],
            "max_tokens": 16,
            "temperature": 0,
            "reasoning_effort": "none",
        },
    ),
    (
        "code_fizzbuzz",
        {
            "messages": [
                {
                    "role": "user",
                    "content": (
                        "Write a Python function fizzbuzz(n) that returns a list of "
                        "strings for 1..n using classic FizzBuzz rules. Code only."
                    ),
                }
            ],
            "max_tokens": 220,
            "temperature": 0,
            "reasoning_effort": "none",
        },
    ),
    (
        "tool_weather",
        {
            "messages": [
                {
                    "role": "user",
                    "content": "What is the weather in Detroit in celsius? Use the tool.",
                }
            ],
            "tools": [
                {
                    "type": "function",
                    "function": {
                        "name": "get_weather",
                        "description": "Get weather for a city",
                        "parameters": {
                            "type": "object",
                            "properties": {
                                "city": {"type": "string"},
                                "unit": {
                                    "type": "string",
                                    "enum": ["celsius", "fahrenheit"],
                                },
                            },
                            "required": ["city"],
                        },
                    },
                }
            ],
            "tool_choice": "auto",
            "max_tokens": 256,
            "temperature": 0,
            "reasoning_effort": "none",
        },
    ),
    (
        "json_gaia",
        {
            "messages": [
                {
                    "role": "user",
                    "content": 'Return JSON {"name":"Gaia","version":"1.0"} exactly. No markdown.',
                }
            ],
            "max_tokens": 64,
            "temperature": 0,
            "reasoning_effort": "none",
            "response_format": {"type": "json_object"},
        },
    ),
    (
        "riddle_pcie",
        {
            "messages": [
                {
                    "role": "user",
                    "content": (
                        "One short riddle whose answer is PCIe. "
                        "Then on the next line write ANSWER: PCIe"
                    ),
                }
            ],
            "max_tokens": 120,
            "temperature": 0.4,
            "reasoning_effort": "none",
        },
    ),
    (
        "speed_burst",
        {
            "messages": [
                {
                    "role": "user",
                    "content": (
                        "List 30 short unique nouns about mycelium networks, "
                        "comma-separated, no numbering."
                    ),
                }
            ],
            "max_tokens": 220,
            "temperature": 0.3,
            "reasoning_effort": "none",
        },
    ),
    (
        "judge_basalt",
        {
            "messages": [
                {
                    "role": "user",
                    "content": (
                        "In exactly 3 terse lines, score Basalt on a 5090 for "
                        "(1) decode speed (2) tool calling (3) gaming VRAM handoff. "
                        "Format: SPEED: / TOOLS: / GAME:"
                    ),
                }
            ],
            "max_tokens": 80,
            "temperature": 0.2,
            "reasoning_effort": "none",
        },
    ),
]


def main() -> None:
    results = []
    print(f"=== BASALT INFERENCE GAMES · {MODEL} ===")
    for name, body in GAMES:
        try:
            row = chat(name, body)
            # soft pass marks
            if name == "sprint_ready":
                row["pass"] = "ready" in (row["content"] or "").lower()
            elif name == "code_fizzbuzz":
                c = row["content"] or ""
                row["pass"] = "def fizzbuzz" in c and ("Fizz" in c or "3" in c)
            elif name == "tool_weather":
                row["pass"] = bool(row["tool_calls"])
            elif name == "json_gaia":
                try:
                    obj = json.loads(row["content"] or "{}")
                    row["pass"] = obj.get("name") == "Gaia"
                except Exception:
                    row["pass"] = False
            elif name == "riddle_pcie":
                row["pass"] = "PCIe" in (row["content"] or "")
            else:
                row["pass"] = bool(row["content"])
            mark = "PASS" if row["pass"] else "FAIL"
            print(
                f"[{mark}] {name:14} wall={row['wall_s']:.2f}s "
                f"server={row.get('server_tok_s')} tok/s "
                f"wall_gen={row.get('gen_tok_s_wall')} "
                f"tok={row['usage'].get('completion_tokens')}"
            )
            preview = (row["content"] or str(row["tool_calls"]))[:100].replace("\n", " ")
            print(f"       {preview}")
            results.append(row)
        except Exception as e:
            print(f"[FAIL] {name}: {e}")
            results.append({"game": name, "ok": False, "pass": False, "error": str(e)})

    passed = sum(1 for r in results if r.get("pass"))
    board = {
        "ok": passed == len(results),
        "organ": "basalt-inference-games",
        "model": MODEL,
        "tip": TIP,
        "passed": passed,
        "total": len(results),
        "results": results,
    }
    OUT.write_text(json.dumps(board, indent=2), encoding="utf-8")
    gut = Path(r"N:\Gaia\data\gut\basalt-inference-games.json")
    gut.write_text(json.dumps(board, indent=2), encoding="utf-8")
    print(f"=== {passed}/{len(results)} PASS → {gut}")


if __name__ == "__main__":
    main()
