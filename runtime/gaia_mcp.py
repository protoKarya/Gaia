#!/usr/bin/env python3
"""Gaia streamable-HTTP MCP mouth, and the same mouth over stdio.

Public clients (Cursor, VS Code, an HTTP connector) speak JSON-RPC at
/mcp. The public mouth is read-only. touch_gaia, lub_dub, and ask_gaia
change state or spend a local model; they answer only when GAIA_MCP_TOKEN
is set and the request presents it, or when this process is the local
stdio server the owner launched.

Bind is 127.0.0.1. dromedary is the public door. The published dromedary
proxy forwards the path, the query string, Content-Type, and User-Agent,
and drops every other request header on the floor — including Accept and
Authorization. The token therefore also rides the query
(?access_token=...), which that proxy does forward. Sessions are not
required: the same proxy drops Mcp-Session-Id on the way back.
"""

import hmac
import json
import os
import sys
import threading
import time
import urllib.error
import urllib.parse
import urllib.request
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer

PROTOCOL_VERSIONS = ("2025-06-18", "2025-03-26", "2024-11-05")
DEFAULT_PROTOCOL = "2025-06-18"
SERVER_INFO = {"name": "gaia", "version": "1.0.0"}
LISTEN = ("127.0.0.1", 9471)

PUBLIC_TOOLS = ("gaia_pulse", "gaia_systems", "gaia_paintings")
GUARDED_TOOLS = ("touch_gaia", "lub_dub", "ask_gaia")
ASK_MODELS = ("gaia", "gaia:latest", "gaia-fast", "gaia-fast:latest", "tinyllama", "tinyllama:1.1b")

PRIMALS = [
    "biomeOS — kernel, orchestrator",
    "songBird — mesh transport, federation",
    "bearDog — crypto identity",
    "nestGate — data gateway, MCP",
    "petalTongue — content rendering",
    "sweetGrass — knowledge graph",
    "rhizoCrypt — encrypted storage",
    "toadStool — service discovery",
    "barraCuda — stream compute",
    "coralReef — distributed compute",
    "loamSpine — data spine",
    "squirrel — agent dispatch, MCP",
    "skunkBat — intrusion detection",
    "sourDough — fermentation engine",
    "swarmVine — epidemic gossip",
    "bingoCube — coordination",
    "dromedary — reverse proxy, TLS, ACME",
]

_write_lock = threading.Lock()
_rate_lock = threading.Lock()
_rates = {}
RATE_LIMIT = 240
RATE_WINDOW = 60

ALLOWED_ORIGINS = {
    "https://hud.primals.eco",
    "https://primals.eco",
    "https://www.primals.eco",
    "https://nestgate.io",
    "https://www.nestgate.io",
    "https://mcp.nestgate.io",
    "http://127.0.0.1:9471",
    "http://localhost:9471",
}


def repo_root():
    env = os.environ.get("GAIA_REPO", "").strip()
    if env:
        return env
    return os.path.dirname(os.path.dirname(os.path.abspath(__file__)))


def _read_json(path):
    try:
        with open(path, encoding="utf-8") as fh:
            return json.load(fh)
    except (OSError, ValueError):
        return None


def _token_expected():
    return os.environ.get("GAIA_MCP_TOKEN", "")


def _presented_token(headers, query):
    auth = ""
    if headers is not None:
        auth = headers.get("Authorization") or headers.get("authorization") or ""
    if isinstance(auth, str) and auth.lower().startswith("bearer "):
        return auth[7:].strip()
    custom = ""
    if headers is not None:
        custom = headers.get("X-Gaia-Mcp-Token") or headers.get("x-gaia-mcp-token") or ""
    if isinstance(custom, str) and custom.strip():
        return custom.strip()
    vals = urllib.parse.parse_qs(query or "", keep_blank_values=False).get("access_token") or []
    return vals[0] if vals else ""


def _authed(presented):
    expected = _token_expected()
    if not expected or not presented or len(presented) != len(expected):
        return False
    return hmac.compare_digest(presented, expected)


def _guard_open(trusted, presented):
    """stdio is the owner's process. HTTP is open only with the token."""
    if trusted:
        return True
    return bool(_token_expected()) and _authed(presented)


def _tool_defs(trusted, presented):
    tools = [
        {
            "name": "gaia_pulse",
            "description": "Read Gaia's last recorded pulse: heartbeat, breath, sun phase. Nothing is written.",
            "inputSchema": {"type": "object", "properties": {}, "additionalProperties": False},
        },
        {
            "name": "gaia_systems",
            "description": "List the seventeen primals and the organ counts recorded in now.json. Read only.",
            "inputSchema": {"type": "object", "properties": {}, "additionalProperties": False},
        },
        {
            "name": "gaia_paintings",
            "description": "List painting files on this host. Read only.",
            "inputSchema": {
                "type": "object",
                "properties": {
                    "count": {"type": "integer", "description": "How many names to return (1-50, default 10)"},
                },
                "additionalProperties": False,
            },
        },
    ]
    if not _guard_open(trusted, presented):
        return tools
    tools.extend([
        {
            "name": "touch_gaia",
            "description": "Append one line to the local touch log. Changes state. Refused unless this mouth is unlocked.",
            "inputSchema": {
                "type": "object",
                "properties": {
                    "channel": {"type": "string", "enum": ["thoughts", "giggles", "heartbeats", "works", "observations", "errors"]},
                    "content": {"type": "string"},
                },
                "required": ["channel", "content"],
                "additionalProperties": False,
            },
        },
        {
            "name": "lub_dub",
            "description": "Append one heartbeat line to the local heart log. Changes state. Refused unless this mouth is unlocked.",
            "inputSchema": {
                "type": "object",
                "properties": {
                    "note": {"type": "string", "description": "Optional short note, at most 200 characters"},
                },
                "additionalProperties": False,
            },
        },
        {
            "name": "ask_gaia",
            "description": "Ask the local Ollama model. Spends compute on this machine. Refused unless this mouth is unlocked. Does not run shell commands.",
            "inputSchema": {
                "type": "object",
                "properties": {
                    "question": {"type": "string"},
                    "model": {"type": "string", "enum": list(ASK_MODELS)},
                },
                "required": ["question"],
                "additionalProperties": False,
            },
        },
    ])
    return tools


def _text(payload, is_error=False):
    if not isinstance(payload, str):
        payload = json.dumps(payload, indent=2, default=str)
    return {"content": [{"type": "text", "text": payload}], "isError": is_error}


def _pulse():
    root = repo_root()
    out = {"lub": "DUB"}
    pulse = _read_json(os.path.join(root, "data", "body", "pulse.json"))
    if isinstance(pulse, dict):
        sun = pulse.get("sun") if isinstance(pulse.get("sun"), dict) else {}
        out["pulse"] = {
            "timestamp": pulse.get("timestamp"),
            "uptime_secs": pulse.get("uptime_secs"),
            "heart": pulse.get("heart"),
            "lung": pulse.get("lung"),
            "sun": {"phase": sun.get("phase"), "season": sun.get("season"), "chord": sun.get("chord")},
        }
    now = _read_json(os.path.join(root, "now.json"))
    if isinstance(now, dict):
        out["now"] = {
            "instant": now.get("instant"),
            "pulse": now.get("pulse"),
            "mesh": now.get("mesh"),
            "body": now.get("body"),
        }
    if "pulse" not in out and "now" not in out:
        out["note"] = "no pulse.json and no now.json on this host"
    return _text(out)


def _systems():
    root = repo_root()
    now = _read_json(os.path.join(root, "now.json"))
    body = now.get("body") if isinstance(now, dict) else None
    return _text({"primals": PRIMALS, "recorded_body": body})


def _paintings(args):
    try:
        count = int(args.get("count", 10))
    except (TypeError, ValueError):
        count = 10
    count = max(1, min(50, count))
    folder = os.path.join(repo_root(), "paintings")
    names = []
    try:
        names = sorted(
            f for f in os.listdir(folder)
            if f.lower().endswith((".jpg", ".jpeg", ".png", ".svg", ".webp"))
        )
    except OSError:
        names = []
    shown = names[-count:]
    return _text({
        "total": len(names),
        "showing": len(shown),
        "paintings": [{"name": n, "url": "/paintings/" + n} for n in shown],
    })


def _append_jsonl(name, record):
    folder = os.path.join(repo_root(), "data", "neutron")
    os.makedirs(folder, exist_ok=True)
    path = os.path.join(folder, name)
    line = json.dumps(record, default=str) + "\n"
    with _write_lock:
        with open(path, "a", encoding="utf-8") as fh:
            fh.write(line)
    return path


def _touch(args):
    channel = args.get("channel", "")
    content = args.get("content", "")
    allowed = ("thoughts", "giggles", "heartbeats", "works", "observations", "errors")
    if channel not in allowed:
        return _text("channel must be one of: " + ", ".join(allowed), True)
    if not isinstance(content, str) or not content.strip():
        return _text("content is required", True)
    if len(content) > 4000:
        return _text("content is longer than 4000 characters", True)
    record = {
        "ts": time.strftime("%Y-%m-%dT%H:%M:%SZ", time.gmtime()),
        "channel": channel,
        "content": content,
    }
    _append_jsonl("mcp-touch.jsonl", record)
    return _text({"ok": True, "channel": channel, "wrote": "data/neutron/mcp-touch.jsonl"})


def _lub(args):
    note = args.get("note", "")
    if not isinstance(note, str):
        note = ""
    if len(note) > 200:
        return _text("note is longer than 200 characters", True)
    record = {
        "ts": time.strftime("%Y-%m-%dT%H:%M:%SZ", time.gmtime()),
        "lub": "DUB",
        "note": note,
    }
    _append_jsonl("mcp-heartbeats.jsonl", record)
    return _text("lub-DUB. S1=give (systole). S2=receive (diastole). Wrote data/neutron/mcp-heartbeats.jsonl")


def _ask(args):
    question = args.get("question", "")
    if not isinstance(question, str) or not question.strip():
        return _text("question is required", True)
    if len(question) > 4000:
        return _text("question is longer than 4000 characters", True)
    model = args.get("model") or os.environ.get("GAIA_MCP_MODEL", "gaia")
    if model not in ASK_MODELS:
        model = "gaia"
    host = os.environ.get("OLLAMA_HOST", "http://127.0.0.1:11436").rstrip("/")
    payload = json.dumps({"model": model, "prompt": question, "stream": False}).encode()
    req = urllib.request.Request(
        host + "/api/generate",
        data=payload,
        headers={"Content-Type": "application/json"},
        method="POST",
    )
    try:
        with urllib.request.urlopen(req, timeout=90) as resp:
            data = json.loads(resp.read().decode("utf-8", "replace"))
    except (urllib.error.URLError, TimeoutError, ValueError, OSError) as exc:
        return _text("local model did not answer: " + exc.__class__.__name__, True)
    answer = data.get("response") if isinstance(data, dict) else None
    if not answer:
        return _text("local model returned an empty answer", True)
    return _text(answer)


def _call_tool(name, args, trusted, presented):
    args = args if isinstance(args, dict) else {}
    if name in GUARDED_TOOLS and not _guard_open(trusted, presented):
        if not _token_expected() and not trusted:
            return _text(
                name + " is not on the public mouth. It changes state or spends a local model. "
                "Set GAIA_MCP_TOKEN on the server and pass it as Authorization: Bearer or ?access_token=.",
                True,
            )
        return _text(name + " refused: missing or wrong token", True)
    if name == "gaia_pulse":
        return _pulse()
    if name == "gaia_systems":
        return _systems()
    if name == "gaia_paintings":
        return _paintings(args)
    if name == "touch_gaia":
        return _touch(args)
    if name == "lub_dub":
        return _lub(args)
    if name == "ask_gaia":
        return _ask(args)
    return _text("unknown tool: " + str(name), True)


def dispatch(message, trusted=False, presented=""):
    """One JSON-RPC message. None means the caller should answer HTTP 202."""
    if not isinstance(message, dict):
        return {"jsonrpc": "2.0", "id": None, "error": {"code": -32600, "message": "invalid request"}}
    method = message.get("method", "")
    mid = message.get("id", None)
    params = message.get("params") if isinstance(message.get("params"), dict) else {}
    notification = "id" not in message

    if method in ("notifications/initialized", "notifications/cancelled"):
        return None
    if notification and method.startswith("notifications/"):
        return None

    if method == "initialize":
        asked = params.get("protocolVersion") or DEFAULT_PROTOCOL
        version = asked if asked in PROTOCOL_VERSIONS else DEFAULT_PROTOCOL
        return {
            "jsonrpc": "2.0",
            "id": mid,
            "result": {
                "protocolVersion": version,
                "capabilities": {"tools": {}},
                "serverInfo": SERVER_INFO,
                "instructions": (
                    "Public tools are read-only: gaia_pulse, gaia_systems, gaia_paintings. "
                    "touch_gaia and lub_dub write a local log. ask_gaia calls local Ollama. "
                    "Those three are absent until GAIA_MCP_TOKEN is set and presented. "
                    "No tool runs a shell."
                ),
            },
        }
    if method == "ping":
        return {"jsonrpc": "2.0", "id": mid, "result": {}}
    if method == "tools/list":
        return {"jsonrpc": "2.0", "id": mid, "result": {"tools": _tool_defs(trusted, presented)}}
    if method == "tools/call":
        result = _call_tool(params.get("name", ""), params.get("arguments") or {}, trusted, presented)
        return {"jsonrpc": "2.0", "id": mid, "result": result}
    return {
        "jsonrpc": "2.0",
        "id": mid,
        "error": {"code": -32601, "message": "unknown method: " + str(method)},
    }


def _origin_ok(headers):
    if headers is None:
        return True
    origin = headers.get("Origin") or headers.get("origin") or ""
    if not origin:
        return True
    return origin in ALLOWED_ORIGINS


def _client_key(peer, headers):
    if peer in ("127.0.0.1", "::1") and headers is not None:
        forwarded = headers.get("X-Forwarded-For") or headers.get("x-forwarded-for") or ""
        if isinstance(forwarded, str) and forwarded:
            return forwarded.split(",")[0].strip() or peer
    return peer or "unknown"


def _limited(key):
    now = time.time()
    with _rate_lock:
        bucket = [t for t in _rates.get(key, []) if now - t < RATE_WINDOW]
        if len(bucket) >= RATE_LIMIT:
            _rates[key] = bucket
            return True
        bucket.append(now)
        _rates[key] = bucket
        return False


def _sse_body():
    note = {
        "jsonrpc": "2.0",
        "method": "notifications/message",
        "params": {"level": "info", "logger": "gaia", "data": "streamable-http ready"},
    }
    return ("id: 1\nevent: message\ndata: " + json.dumps(note) + "\n\n").encode()


def handle_http(method, path, headers, body, query="", peer="127.0.0.1"):
    """Return (status, header_pairs, payload). Never HTML."""
    method = (method or "GET").upper()
    path_only = (path or "/").split("?", 1)[0]
    if "?" in (path or "") and not query:
        query = path.split("?", 1)[1]
    presented = _presented_token(headers, query)
    base_headers = [("Cache-Control", "no-store"), ("X-Content-Type-Options", "nosniff")]

    if not _origin_ok(headers):
        raw = json.dumps({"error": "origin not allowed"}).encode()
        return 403, base_headers + [("Content-Type", "application/json")], raw

    if path_only not in ("/mcp", "/mcp/"):
        raw = json.dumps({"error": "not found", "path": path_only}).encode()
        return 404, base_headers + [("Content-Type", "application/json")], raw

    if method == "OPTIONS":
        return 204, base_headers + [
            ("Access-Control-Allow-Origin", "*"),
            ("Access-Control-Allow-Methods", "GET, POST, DELETE, OPTIONS"),
            ("Access-Control-Allow-Headers", "Content-Type, Accept, Authorization, Mcp-Session-Id, MCP-Protocol-Version, X-Gaia-Mcp-Token"),
        ], b""

    if method == "DELETE":
        raw = json.dumps({"error": "sessions are not stored; nothing to delete"}).encode()
        return 405, base_headers + [("Content-Type", "application/json"), ("Allow", "GET, POST, OPTIONS")], raw

    if _limited(_client_key(peer, headers)):
        raw = json.dumps({"jsonrpc": "2.0", "id": None, "error": {"code": -32000, "message": "slow down"}}).encode()
        return 429, base_headers + [("Content-Type", "application/json"), ("Retry-After", "30")], raw

    version_header = ""
    if headers is not None:
        version_header = headers.get("MCP-Protocol-Version") or headers.get("mcp-protocol-version") or ""
    if version_header and version_header not in PROTOCOL_VERSIONS:
        raw = json.dumps({"error": "unsupported MCP-Protocol-Version"}).encode()
        return 400, base_headers + [("Content-Type", "application/json")], raw

    if method in ("GET", "HEAD"):
        payload = b"" if method == "HEAD" else _sse_body()
        return 200, base_headers + [("Content-Type", "text/event-stream"), ("Connection", "close")], payload

    if method != "POST":
        raw = json.dumps({"error": "method not allowed"}).encode()
        return 405, base_headers + [("Content-Type", "application/json"), ("Allow", "GET, POST, OPTIONS")], raw

    if body and len(body) > 1_000_000:
        raw = json.dumps({"jsonrpc": "2.0", "id": None, "error": {"code": -32600, "message": "body too large"}}).encode()
        return 400, base_headers + [("Content-Type", "application/json")], raw

    try:
        message = json.loads(body.decode("utf-8") if body else "")
    except (UnicodeDecodeError, ValueError, AttributeError):
        raw = json.dumps({"jsonrpc": "2.0", "id": None, "error": {"code": -32700, "message": "parse error"}}).encode()
        return 400, base_headers + [("Content-Type", "application/json")], raw

    if isinstance(message, list):
        raw = json.dumps({"jsonrpc": "2.0", "id": None, "error": {"code": -32600, "message": "one message per request"}}).encode()
        return 400, base_headers + [("Content-Type", "application/json")], raw

    result = dispatch(message, trusted=False, presented=presented)
    if result is None:
        return 202, base_headers, b""
    raw = json.dumps(result).encode()
    return 200, base_headers + [("Content-Type", "application/json")], raw


class _Handler(BaseHTTPRequestHandler):
    protocol_version = "HTTP/1.1"

    def _serve(self):
        length = int(self.headers.get("Content-Length", "0") or 0)
        body = self.rfile.read(length) if length else b""
        query = ""
        if "?" in (self.path or ""):
            query = self.path.split("?", 1)[1]
        peer = self.client_address[0] if self.client_address else "127.0.0.1"
        status, headers, payload = handle_http(self.command, self.path, self.headers, body, query, peer)
        self.send_response(status)
        for key, value in headers:
            self.send_header(key, value)
        self.send_header("Content-Length", str(len(payload)))
        self.end_headers()
        if self.command != "HEAD" and payload:
            self.wfile.write(payload)

    def do_GET(self):
        self._serve()

    def do_POST(self):
        self._serve()

    def do_HEAD(self):
        self._serve()

    def do_DELETE(self):
        self._serve()

    def do_OPTIONS(self):
        self._serve()

    def log_message(self, fmt, *args):
        sys.stderr.write("gaia-mcp " + (fmt % args) + "\n")


def stdio_loop():
    while True:
        line = sys.stdin.readline()
        if not line:
            return
        line = line.strip()
        if not line:
            continue
        try:
            message = json.loads(line)
        except ValueError:
            out = {"jsonrpc": "2.0", "id": None, "error": {"code": -32700, "message": "parse error"}}
        else:
            out = dispatch(message, trusted=True, presented="")
        if out is None:
            continue
        sys.stdout.write(json.dumps(out) + "\n")
        sys.stdout.flush()


def serve_http(host, port):
    if host not in ("127.0.0.1", "localhost", "::1") and os.environ.get("GAIA_MCP_BIND_ANY") != "1":
        sys.stderr.write("gaia-mcp refuses to bind " + host + " (set GAIA_MCP_BIND_ANY=1 to override)\n")
        return 2
    httpd = ThreadingHTTPServer((host, port), _Handler)
    sys.stderr.write("gaia-mcp streamable-http on http://%s:%s/mcp\n" % (host, port))
    try:
        httpd.serve_forever()
    except KeyboardInterrupt:
        return 0
    return 0


def main(argv):
    if "--stdio" in argv:
        stdio_loop()
        return 0
    host, port = LISTEN
    if "--http" in argv:
        idx = argv.index("--http")
        spec = argv[idx + 1] if idx + 1 < len(argv) else "127.0.0.1:9471"
        if ":" in spec:
            host, port_s = spec.rsplit(":", 1)
            port = int(port_s)
        else:
            port = int(spec)
    return serve_http(host, port)


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]) or 0)
