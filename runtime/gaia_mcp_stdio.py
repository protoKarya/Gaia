#!/usr/bin/env python3
"""gaia_mcp_stdio.py — local stdio MCP shim to HUD. No shell. <80L."""
import json, sys, urllib.request

HUDS = ("http://127.0.0.1:8795/mcp", "http://127.0.0.1:8095/mcp")
HDR = {"Content-Type": "application/json", "Accept": "application/json, text/event-stream", "X-Gaia-Face": "trans"}

def read_msg():
    headers = {}
    while True:
        line = sys.stdin.buffer.readline()
        if not line:
            return None
        if line in (b"\r\n", b"\n"):
            break
        if b":" in line:
            k, v = line.decode("utf-8", "replace").split(":", 1)
            headers[k.strip().lower()] = v.strip()
    n = int(headers.get("content-length", "0") or 0)
    if n <= 0:
        return None
    return json.loads(sys.stdin.buffer.read(n))

def write_msg(obj):
    raw = json.dumps(obj, separators=(",", ":")).encode()
    sys.stdout.buffer.write(f"Content-Length: {len(raw)}\r\n\r\n".encode() + raw)
    sys.stdout.flush()

def post(obj):
    raw = json.dumps(obj).encode()
    for u in HUDS:
        try:
            req = urllib.request.Request(u, data=raw, headers=HDR, method="POST")
            with urllib.request.urlopen(req, timeout=45) as r:
                return json.loads(r.read().decode())
        except Exception:
            continue
    return {"jsonrpc": "2.0", "id": obj.get("id"), "error": {"code": -32000, "message": "hud mcp offline"}}

def main():
    while True:
        msg = read_msg()
        if msg is None:
            break
        write_msg(post(msg))

if __name__ == "__main__":
    main()
