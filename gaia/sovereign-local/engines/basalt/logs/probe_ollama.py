from pathlib import Path
import json, time, urllib.request, subprocess

out = Path(r"N:\Gaia\gaia\sovereign-local\engines\basalt\logs")
out.mkdir(parents=True, exist_ok=True)

payloads = {
    "ready": {
        "model": "qwen3.6:35b-a3b",
        "messages": [{"role": "user", "content": "Reply with exactly one word: ready."}],
        "stream": False,
        "options": {"temperature": 0, "num_predict": 16},
    },
    "code": {
        "model": "qwen3.6:35b-a3b",
        "messages": [
            {
                "role": "user",
                "content": (
                    "Write a Python function fizzbuzz(n) that returns a list of "
                    "strings for 1..n using classic FizzBuzz rules. No explanation, code only."
                ),
            }
        ],
        "stream": False,
        "options": {"temperature": 0, "num_predict": 256},
    },
    "tool": {
        "model": "qwen3.6:35b-a3b",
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
        "stream": False,
        "options": {"temperature": 0, "num_predict": 256},
    },
    "json": {
        "model": "qwen3.6:35b-a3b",
        "messages": [
            {
                "role": "user",
                "content": "Return JSON with keys name and version for Gaia local AI. No markdown.",
            }
        ],
        "stream": False,
        "format": "json",
        "options": {"temperature": 0, "num_predict": 128},
    },
}


def gpu():
    return subprocess.check_output(
        [
            "nvidia-smi",
            "--query-gpu=memory.used,utilization.gpu,power.draw,temperature.gpu",
            "--format=csv,noheader",
        ],
        text=True,
    ).strip()


# cold load first via /api/chat ready
for name, body in payloads.items():
    data = json.dumps(body).encode("utf-8")
    request = urllib.request.Request(
        "http://127.0.0.1:11434/api/chat",
        data=data,
        headers={"Content-Type": "application/json"},
        method="POST",
    )
    g1 = gpu()
    t0 = time.perf_counter()
    try:
        with urllib.request.urlopen(request, timeout=600) as resp:
            raw = resp.read().decode("utf-8")
            status = resp.status
    except Exception as e:
        raw = json.dumps({"error": str(e)})
        status = "err"
    dt = (time.perf_counter() - t0) * 1000
    g2 = gpu()
    (out / f"ollama-resp-{name}.json").write_text(raw, encoding="utf-8")
    meta = {
        "engine": "ollama",
        "name": name,
        "wall_ms": round(dt, 1),
        "status": status,
        "gpu_before": g1,
        "gpu_after": g2,
    }
    try:
        j = json.loads(raw)
        msg = j.get("message") or {}
        meta.update(
            {
                "content": msg.get("content"),
                "tool_calls": msg.get("tool_calls"),
                "eval_count": j.get("eval_count"),
                "prompt_eval_count": j.get("prompt_eval_count"),
                "eval_duration_ns": j.get("eval_duration"),
                "prompt_eval_duration_ns": j.get("prompt_eval_duration"),
                "load_duration_ns": j.get("load_duration"),
                "total_duration_ns": j.get("total_duration"),
            }
        )
        if j.get("eval_count") and j.get("eval_duration"):
            meta["gen_tok_s"] = round(
                j["eval_count"] / (j["eval_duration"] / 1e9), 2
            )
        if j.get("prompt_eval_count") and j.get("prompt_eval_duration"):
            meta["pp_tok_s"] = round(
                j["prompt_eval_count"] / (j["prompt_eval_duration"] / 1e9), 2
            )
    except Exception as e:
        meta["parse_error"] = str(e)
    (out / f"ollama-meta-{name}.json").write_text(
        json.dumps(meta, indent=2), encoding="utf-8"
    )
    print(
        f"=== ollama {name} wall_ms={meta['wall_ms']} gen={meta.get('gen_tok_s')} pp={meta.get('pp_tok_s')} ==="
    )
    print(str(meta.get("content") or meta.get("tool_calls") or raw)[:800])
    print("gpu", g1, "->", g2)
