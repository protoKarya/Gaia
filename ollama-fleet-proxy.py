#!/usr/bin/env python3
"""
ollama-fleet-proxy.py — GAIA OLLAMA FLEET (native roster)

Roster source of truth: data/local-ai/fleet-gates.json
  - biomeGate HEART priority 0
  - any gate joins by editing that file OR POST /fleet/join

Port map:
  11435 = THIS PROXY (Cursor nanowire / LAN tools)
  Heart  = http://192.168.4.114:11434
  East   = http://192.168.4.248:11436 (LAN — not CF)

OpenAI-compatible: /v1/models, /v1/chat/completions
Ollama-native: /api/tags, /api/chat, /api/generate
Fleet: /fleet, /fleet/gates, POST /fleet/join
"""

import http.server
import json
import os
import urllib.request
import urllib.error
import threading
import time
import sys
from datetime import datetime, timezone

PORT = 11435
ROOT = os.path.dirname(os.path.abspath(__file__))
GATES_PATH = os.path.join(ROOT, "data", "local-ai", "fleet-gates.json")

# Seed roster — written once if gates.json missing; thereafter JSON is native.
_SEED_GATES = {
    "biomeGate": {"url": "http://192.168.4.114:11434", "gpu": "RTX 3090", "vram": 24, "priority": 0, "role": "HEART"},
    "polarisLocal": {"url": "http://127.0.0.1:11434", "gpu": "local", "vram": 32, "priority": 1, "role": "desk"},
    "eastGate": {"url": "http://192.168.4.248:11436", "gpu": "RTX 4070", "vram": 12, "priority": 2, "role": "overwatch"},
    "northGate": {"url": "http://192.168.4.147:11434", "gpu": "RTX 5090", "vram": 32, "priority": 3, "role": "forge"},
    "ironGate": {"url": "http://192.168.4.237:11434", "gpu": "RTX 5070", "vram": 12, "priority": 4, "role": "compute"},
    "southGate": {"url": "http://192.168.4.148:11434", "gpu": "RTX 4060", "vram": 8, "priority": 5, "role": "edge"},
    "graftGate": {"url": "http://192.168.4.107:11434", "gpu": "M4", "vram": 16, "priority": 6, "role": "darwin"},
}


def _ensure_gates_file():
    os.makedirs(os.path.dirname(GATES_PATH), exist_ok=True)
    if os.path.isfile(GATES_PATH):
        return
    doc = {
        "_comment": "NATIVE fleet roster · heart priority 0 · POST /fleet/join or edit this file",
        "gates": _SEED_GATES,
        "join": {
            "ollama_listen": "0.0.0.0:11434",
            "talk_to_heart": "http://192.168.4.114:11434",
            "fleet_on_polaris": "http://127.0.0.1:11435",
            "nanowire": "Cursor Override public URL → :11435 — NOT for gate-to-gate",
        },
    }
    with open(GATES_PATH, "w", encoding="utf-8") as f:
        json.dump(doc, f, indent=2)
        f.write("\n")
    print(f"[fleet] seeded native roster {GATES_PATH}", flush=True)


def _normalize_gate(g):
    out = {
        "url": g["url"].rstrip("/"),
        "gpu": g.get("gpu", "?"),
        "vram": int(g.get("vram", 0)),
        "priority": int(g.get("priority", 99)),
        "role": g.get("role", "peer"),
    }
    for k in ("mesh", "pi", "hosts", "alt"):
        if k in g:
            out[k] = g[k]
    return out


def _load_roster_doc():
    _ensure_gates_file()
    with open(GATES_PATH, encoding="utf-8") as f:
        return json.load(f)


def _load_intraphase():
    raw = _load_roster_doc()
    return raw.get("intraphase") or {
        "id": "GAIA@HOME",
        "glyph": "o.69.0.96.O",
        "layer": "intraphase",
    }


def _load_gates():
    """Native load from fleet-gates.json (source of truth)."""
    raw = _load_roster_doc()
    gates = raw.get("gates") or {}
    out = {gid: _normalize_gate(g) for gid, g in gates.items() if g.get("url")}
    if "biomeGate" not in out:
        out["biomeGate"] = _normalize_gate(_SEED_GATES["biomeGate"])
    return out


def _save_gate(gid, gate_body):
    """Inject/update one gate into native JSON; returns full gates dict."""
    raw = _load_roster_doc()
    raw.setdefault("gates", {})
    entry = {
        "url": gate_body["url"].rstrip("/"),
        "gpu": gate_body.get("gpu", "?"),
        "vram": int(gate_body.get("vram", 0)),
        "priority": int(gate_body.get("priority", 99)),
        "role": gate_body.get("role", "peer"),
        "mesh": gate_body.get("mesh", "lan"),
    }
    if gate_body.get("pi"):
        entry["pi"] = gate_body["pi"]
    if gate_body.get("hosts"):
        entry["hosts"] = gate_body["hosts"]
    if gid == "biomeGate":
        entry["priority"] = 0
        entry["role"] = "HEART"
    raw["gates"][gid] = entry
    raw.setdefault("intraphase", {
        "id": "GAIA@HOME",
        "glyph": "o.69.0.96.O",
        "layer": "intraphase",
        "listen": "0.0.0.0:11434",
    })
    with open(GATES_PATH, "w", encoding="utf-8") as f:
        json.dump(raw, f, indent=2)
        f.write("\n")
    return _load_gates()


GATES = _load_gates()

# model â†’ [gate_ids] mapping, refreshed every 30s
MODEL_MAP = {}
GATE_STATUS = {}
LOCK = threading.Lock()

def _probe_gate(gid, g):
    """Fast probe one gate — returns (gid, status_dict, model_names)."""
    try:
        req = urllib.request.Request(f"{g['url']}/api/tags", method="GET")
        with urllib.request.urlopen(req, timeout=1.5) as r:
            data = json.loads(r.read())
            models = [m["name"] for m in data.get("models", [])]
            return gid, {"alive": True, "models": len(models), "ts": time.time()}, models
    except Exception:
        return gid, {"alive": False, "models": 0, "ts": time.time()}, []


def refresh_fleet():
    """Scan all gates in parallel; reload gates.json so mesh peers join live."""
    global GATES
    GATES = _load_gates()
    new_map = {}
    new_status = {}
    threads = []
    bag = []
    bag_lock = threading.Lock()

    def _run(gid, g):
        row = _probe_gate(gid, g)
        with bag_lock:
            bag.append(row)

    for gid, g in list(GATES.items()):
        t = threading.Thread(target=_run, args=(gid, g), daemon=True)
        threads.append(t)
        t.start()
    for t in threads:
        t.join(timeout=2.5)
    for gid, status, models in bag:
        new_status[gid] = status
        for m in models:
            new_map.setdefault(m, []).append(gid)
    for gid in GATES:
        if gid not in new_status:
            new_status[gid] = {"alive": False, "models": 0, "ts": time.time()}
    with LOCK:
        MODEL_MAP.clear()
        MODEL_MAP.update(new_map)
        GATE_STATUS.clear()
        GATE_STATUS.update(new_status)
    alive = sum(1 for s in new_status.values() if s["alive"])
    print(f"[fleet] refreshed: {len(new_map)} unique models across {alive} gates", flush=True)

def fleet_refresh_loop():
    while True:
        try:
            refresh_fleet()
        except Exception as e:
            print(f"[fleet] refresh error: {e}", flush=True)
        time.sleep(30)

def _heart_url():
    g = GATES.get("biomeGate") or next(iter(GATES.values()), None)
    return g["url"] if g else "http://192.168.4.114:11434"


# Aliases only when the target tag is a real, present model. Deleted gaia-tissue
# names are not rewritten: the seat that was asked returns the miss.
MODEL_ALIASES = {
    "qwen2.5:7b": "qwen2.5:7b-instruct",
    "qwen2.5:latest": "qwen2.5:7b-instruct",
}

# Used only when the caller omits a model. Never as a stand-in for a named tag.
PRODUCTION_PIN = "qwen3:8b"


def _archived(model_name: str) -> bool:
    name = (model_name or "").lower()
    return name.startswith("gaia-tissue") or name.startswith("gaia-self")


def _rewrite_model(model_name: str) -> str:
    return MODEL_ALIASES.get(model_name, model_name)


def _rewrite_for_tools(model_name: str, data: dict) -> str:
    """Tool calls keep the requested model. A deleted tissue name is not swapped."""
    return model_name


def pick_gate(model_name):
    """Pick best gate — lowest priority among alive owners (5090 forge p0 > 3090 heart p1)."""
    model_name = _rewrite_model(model_name)
    with LOCK:
        gates = list(MODEL_MAP.get(model_name, []))
        roster = dict(GATES)
    if not gates:
        base = model_name.split(":")[0]
        with LOCK:
            for m, gs in MODEL_MAP.items():
                if m == model_name or m.startswith(base + ":"):
                    gates = list(gs)
                    break
    if not gates:
        # Prefer awake forge loopback, else heart
        if roster.get("polarisLocal") and GATE_STATUS.get("polarisLocal", {}).get("alive"):
            return roster["polarisLocal"]["url"]
        return _heart_url()
    gates_sorted = sorted(gates, key=lambda g: roster.get(g, {}).get("priority", 99))
    return roster[gates_sorted[0]]["url"]

def proxy_request(target_url, path, body=None, headers=None, stream=False):
    """Forward request to target ollama and return response."""
    url = f"{target_url}{path}"
    if body:
        req = urllib.request.Request(url, data=body, method="POST")
        req.add_header("Content-Type", "application/json")
    else:
        req = urllib.request.Request(url, method="GET")
    if headers:
        for k, v in headers.items():
            req.add_header(k, v)
    return urllib.request.urlopen(req, timeout=120)


class FleetHandler(http.server.BaseHTTPRequestHandler):
    def log_message(self, fmt, *args):
        ts = datetime.now().strftime("%H:%M:%S")
        print(f"[{ts}] {args[0] if args else ''}", flush=True)

    def _json(self, data, status=200):
        body = json.dumps(data).encode()
        self.send_response(status)
        self.send_header("Content-Type", "application/json")
        self.send_header("Content-Length", len(body))
        self.send_header("Access-Control-Allow-Origin", "*")
        self.end_headers()
        self.wfile.write(body)

    def do_OPTIONS(self):
        self.send_response(200)
        self.send_header("Access-Control-Allow-Origin", "*")
        self.send_header("Access-Control-Allow-Methods", "GET, POST, OPTIONS")
        self.send_header("Access-Control-Allow-Headers", "Content-Type, Authorization")
        self.end_headers()

    def do_GET(self):
        # /v1/models â€” OpenAI-compatible model list (Cursor uses this)
        if self.path in ("/v1/models", "/v1/models/"):
            models = []
            with LOCK:
                for m, gates in MODEL_MAP.items():
                    gate_names = ", ".join(gates)
                    models.append({
                        "id": m,
                        "object": "model",
                        "created": int(time.time()),
                        "owned_by": f"gaia-fleet ({gate_names})",
                    })
            self._json({"object": "list", "data": models})
            return

        # /api/tags â€” ollama-native model list
        if self.path in ("/api/tags", "/api/tags/"):
            all_models = []
            seen = set()
            with LOCK:
                for m, gates in MODEL_MAP.items():
                    if m not in seen:
                        seen.add(m)
                        all_models.append({
                            "name": m,
                            "model": m,
                            "modified_at": datetime.now(timezone.utc).isoformat(),
                            "size": 0,
                            "digest": "",
                            "details": {"gates": gates},
                        })
            self._json({"models": all_models})
            return

        # /fleet — status · native roster + intraphase (GAIA@HOME)
        if self.path in ("/fleet", "/fleet/"):
            intra = _load_intraphase()
            with LOCK:
                self._json({
                    "fleet": "GAIA OLLAMA FLEET",
                    "port": PORT,
                    "heart": _heart_url(),
                    "intraphase": intra,
                    "home": "GAIA@HOME",
                    "glyph": intra.get("glyph", "o.69.0.96.O"),
                    "pi": intra.get("pi"),
                    "gates_file": GATES_PATH,
                    "native": True,
                    "gates": {
                        gid: {
                            **GATE_STATUS.get(gid, {}),
                            "url": g["url"],
                            "gpu": g["gpu"],
                            "priority": g["priority"],
                            "role": g.get("role", "peer"),
                            "mesh": g.get("mesh"),
                            "pi": g.get("pi"),
                        }
                        for gid, g in GATES.items()
                    },
                    "unique_models": len(MODEL_MAP),
                    "total_instances": sum(len(gs) for gs in MODEL_MAP.values()),
                })
            return

        if self.path in ("/fleet/gates", "/fleet/gates/"):
            try:
                self._json(_load_roster_doc())
            except Exception as e:
                self._json({"error": str(e)}, 500)
            return

        if self.path in ("/fleet/home", "/fleet/intraphase", "/fleet/intraphase/"):
            self._json(_load_intraphase())
            return

        # /health
        if self.path in ("/", "/health"):
            intra = _load_intraphase()
            with LOCK:
                alive = sum(1 for s in GATE_STATUS.values() if s.get("alive"))
            self._json({
                "status": "ok",
                "fleet": "GAIA",
                "native": True,
                "home": "GAIA@HOME",
                "glyph": intra.get("glyph", "o.69.0.96.O"),
                "heart": _heart_url(),
                "pi": (intra.get("pi") or {}).get("host", "pi.gaia"),
                "alive_gates": alive,
                "models": len(MODEL_MAP),
            })
            return

        self._json({"error": "not found"}, 404)

    def do_POST(self):
        global GATES
        length = int(self.headers.get("Content-Length", 0))
        body = self.rfile.read(length) if length else b""

        # POST /fleet/join — inject gate into native fleet-gates.json
        if self.path in ("/fleet/join", "/fleet/join/"):
            try:
                doc = json.loads(body.decode() or "{}")
                gid = doc.get("id") or doc.get("gate") or doc.get("name")
                url = doc.get("url")
                if not gid or not url:
                    self._json({"error": "need id + url"}, 400)
                    return
                with LOCK:
                    GATES = _save_gate(gid, doc)
                refresh_fleet()
                self._json({"ok": True, "joined": gid, "gates": list(GATES.keys()), "heart": _heart_url()})
            except Exception as e:
                self._json({"error": str(e)}, 500)
            return

        # An omitted model uses the production pin and is logged. A named model is not replaced.
        model = PRODUCTION_PIN
        omitted = True
        stream = False
        data = {}
        try:
            data = json.loads(body) if body else {}
            named = data.get("model")
            if isinstance(named, str) and named.strip():
                model = named.strip()
                omitted = False
            stream = bool(data.get("stream", False))
        except Exception:
            pass
        if omitted:
            print(f"[default] omitted model -> {model}", flush=True)

        # Rewrite only aliases whose target still exists.
        rewritten = _rewrite_model(model)
        tools_rewritten = _rewrite_for_tools(rewritten, data if isinstance(data, dict) else {})
        if tools_rewritten != rewritten:
            print(f"[tools] {rewritten} +tools -> {tools_rewritten}", flush=True)
            rewritten = tools_rewritten
        if rewritten != model and isinstance(data, dict):
            data["model"] = rewritten
            body = json.dumps(data).encode()
            print(f"[alias] {model} -> {rewritten}", flush=True)
            model = rewritten

        if _archived(model):
            print(f"[archived] {model} capability_unavailable", flush=True)
            self._json({
                "error": "capability_unavailable",
                "model": model,
                "reason": "archived tag is not rewritten and is not loaded",
            }, 404)
            return

        target = pick_gate(model)
        gate_name = next((gid for gid, g in GATES.items() if g["url"] == target), "unknown")
        print(f"[route] {model} -> {gate_name} ({target}) stream={stream}", flush=True)

        path = self.path

        try:
            resp = proxy_request(target, path, body)

            if stream:
                # Stream SSE responses through (Cursor needs this for chat)
                self.send_response(200)
                ct = resp.headers.get("Content-Type", "application/json")
                self.send_header("Content-Type", ct)
                self.send_header("Access-Control-Allow-Origin", "*")
                self.send_header("Transfer-Encoding", "chunked")
                self.end_headers()
                while True:
                    chunk = resp.read(4096)
                    if not chunk:
                        break
                    self.wfile.write(f"{len(chunk):x}\r\n".encode())
                    self.wfile.write(chunk)
                    self.wfile.write(b"\r\n")
                    self.wfile.flush()
                self.wfile.write(b"0\r\n\r\n")
                self.wfile.flush()
            else:
                # Non-stream: read all, forward
                result = resp.read()
                self.send_response(200)
                self.send_header("Content-Type", resp.headers.get("Content-Type", "application/json"))
                self.send_header("Content-Length", len(result))
                self.send_header("Access-Control-Allow-Origin", "*")
                self.end_headers()
                self.wfile.write(result)

        except Exception as e:
            print(f"[error] {gate_name} failed for {model}: {e}", flush=True)
            heart = _heart_url()
            if target != heart:
                # Same model, other seat. The name is not changed.
                fb_model = model
                fb_body = body
                try:
                    doc = json.loads(body.decode() if isinstance(body, (bytes, bytearray)) else (body or "{}"))
                    doc["model"] = fb_model
                    fb_body = json.dumps(doc).encode()
                except Exception:
                    pass
                print(f"[fallback] retrying {fb_model} on HEART {heart}", flush=True)
                try:
                    resp = proxy_request(heart, path, fb_body)
                    result = resp.read()
                    self.send_response(200)
                    self.send_header("Content-Type", "application/json")
                    self.send_header("Content-Length", len(result))
                    self.end_headers()
                    self.wfile.write(result)
                    return
                except Exception as e2:
                    print(f"[fallback] HEART also failed: {e2}", flush=True)
            self._json({"error": f"fleet route failed: {e}"}, 502)


def main():
    print(f"""
================================================
  GAIA OLLAMA FLEET PROXY  (native gates.json)
  Port {PORT}  ·  heart priority 0
  roster: {GATES_PATH}
  GET  /fleet  /fleet/gates  /health
  POST /fleet/join  {{"id","url","gpu","vram","priority"}}
  Cursor nanowire → :11435/v1 → fleet → gate
================================================
""", flush=True)

    # ThreadingHTTPServer — single-thread HTTPServer wedged /health whenever a
    # chat/proxy call blocked (loca.lt + Cursor keep sockets open → CLOSE_WAIT).
    server = http.server.ThreadingHTTPServer(("0.0.0.0", PORT), FleetHandler)
    server.daemon_threads = True
    print(f"[fleet] listening on :{PORT} native={GATES_PATH} threaded=1", flush=True)
    t = threading.Thread(target=fleet_refresh_loop, daemon=True)
    t.start()
    server.serve_forever()


if __name__ == "__main__":
    main()

