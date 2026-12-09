#!/usr/bin/env python3
import json
import urllib.request

body = {
    "model": "gaia-tissue-code:2026-12-07",
    "messages": [{"role": "user", "content": "Reply with exactly: WATER_OK"}],
    "max_tokens": 24,
}
req = urllib.request.Request(
    "http://127.0.0.1:7780/v1/chat/completions",
    data=json.dumps(body).encode(),
    headers={"Content-Type": "application/json", "Authorization": "Bearer ollama"},
)
with urllib.request.urlopen(req, timeout=60) as r:
    d = json.loads(r.read().decode())
print(json.dumps({
    "model": d.get("model"),
    "content": ((d.get("choices") or [{}])[0].get("message") or {}).get("content"),
    "error": d.get("error"),
}, indent=2))
