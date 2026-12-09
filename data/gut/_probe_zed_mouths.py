#!/usr/bin/env python3
import json
import urllib.error
import urllib.request

def try_req(label, url, body=None):
    data = None if body is None else json.dumps(body).encode()
    req = urllib.request.Request(
        url,
        data=data,
        method="GET" if body is None else "POST",
        headers={
            "Content-Type": "application/json",
            "Authorization": "Bearer ollama",
        },
    )
    try:
        with urllib.request.urlopen(req, timeout=45) as r:
            raw = r.read().decode()
            d = json.loads(raw) if raw else {}
            if body is None:
                n = len(d.get("data") or d.get("models") or [])
                print(f"{label} OK status models={n}")
            else:
                content = ""
                if "message" in d:
                    content = (d["message"] or {}).get("content") or ""
                elif d.get("choices"):
                    content = ((d["choices"][0].get("message") or {}).get("content")) or ""
                err = d.get("error")
                print(f"{label} OK content={repr(content)[:120]} error={err}")
    except Exception as e:
        print(f"{label} FAIL {type(e).__name__}: {e}")


try_req("ATOMIC /v1/models", "http://127.0.0.1:7780/v1/models")
try_req(
    "ATOMIC /v1/chat hermes",
    "http://127.0.0.1:7780/v1/chat/completions",
    {
        "model": "hermes4:14b",
        "messages": [{"role": "user", "content": "Reply: ZED_OK"}],
        "max_tokens": 16,
    },
)
try_req(
    "Polaris /api/chat hermes",
    "http://127.0.0.1:11434/api/chat",
    {
        "model": "hermes4:14b",
        "messages": [{"role": "user", "content": "Reply: ZED_OK"}],
        "stream": False,
    },
)
try_req(
    "Polaris /v1/chat hermes",
    "http://127.0.0.1:11434/v1/chat/completions",
    {
        "model": "hermes4:14b",
        "messages": [{"role": "user", "content": "Reply: ZED_OK"}],
        "max_tokens": 16,
    },
)
