from pathlib import Path
import json, time, urllib.request, subprocess

req = Path(r"N:\Gaia\gaia\sovereign-local\engines\basalt\logs\req")
out = Path(r"N:\Gaia\gaia\sovereign-local\engines\basalt\logs")
req.mkdir(parents=True, exist_ok=True)

payloads = {
    "ready": {
        "model": "qwen3.6",
        "messages": [{"role": "user", "content": "Reply with exactly one word: ready."}],
        "max_tokens": 16,
        "temperature": 0,
        "reasoning_effort": "none",
    },
    "code": {
        "model": "qwen3.6",
        "messages": [
            {
                "role": "user",
                "content": (
                    "Write a Python function fizzbuzz(n) that returns a list of "
                    "strings for 1..n using classic FizzBuzz rules. No explanation, code only."
                ),
            }
        ],
        "max_tokens": 256,
        "temperature": 0,
        "reasoning_effort": "none",
    },
    "tool": {
        "model": "qwen3.6",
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
    "json": {
        "model": "qwen3.6",
        "messages": [
            {
                "role": "user",
                "content": "Return JSON with keys name and version for Gaia local AI. No markdown.",
            }
        ],
        "max_tokens": 128,
        "temperature": 0,
        "reasoning_effort": "none",
        "response_format": {"type": "json_object"},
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


for name, body in payloads.items():
    (req / f"{name}.json").write_text(json.dumps(body), encoding="utf-8")
    data = json.dumps(body).encode("utf-8")
    request = urllib.request.Request(
        "http://127.0.0.1:18080/v1/chat/completions",
        data=data,
        headers={"Content-Type": "application/json"},
        method="POST",
    )
    g1 = gpu()
    t0 = time.perf_counter()
    try:
        with urllib.request.urlopen(request, timeout=180) as resp:
            raw = resp.read().decode("utf-8")
            status = resp.status
    except Exception as e:
        raw = json.dumps({"error": str(e)})
        status = "err"
    dt = (time.perf_counter() - t0) * 1000
    g2 = gpu()
    (out / f"resp-{name}.json").write_text(raw, encoding="utf-8")
    meta = {
        "name": name,
        "wall_ms": round(dt, 1),
        "status": status,
        "gpu_before": g1,
        "gpu_after": g2,
    }
    try:
        j = json.loads(raw)
        u = j.get("usage") or {}
        msg = ((j.get("choices") or [{}])[0].get("message") or {})
        meta.update(
            {
                "prompt_tokens": u.get("prompt_tokens"),
                "completion_tokens": u.get("completion_tokens"),
                "finish": ((j.get("choices") or [{}])[0].get("finish_reason")),
                "content": msg.get("content"),
                "tool_calls": msg.get("tool_calls"),
            }
        )
        if u.get("completion_tokens") and dt > 0:
            meta["gen_tok_s"] = round(u["completion_tokens"] / (dt / 1000), 2)
    except Exception as e:
        meta["parse_error"] = str(e)
    (out / f"meta-{name}.json").write_text(json.dumps(meta, indent=2), encoding="utf-8")
    print(
        f"=== {name} wall_ms={meta['wall_ms']} gen={meta.get('gen_tok_s')} finish={meta.get('finish')} ==="
    )
    print(str(meta.get("content") or meta.get("tool_calls") or raw)[:800])
    print("gpu", g1, "->", g2)
