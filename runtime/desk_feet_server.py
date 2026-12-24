#!/usr/bin/env python3
"""Desk mouth for the chair. Feet, Detroit, HUD, and the local seat board."""
from __future__ import annotations

import http.client
import mimetypes
import socket
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import unquote, urlparse

ROOT = Path(r"N:\Gaia")
HUD = ("127.0.0.1", 8095)
BIND = ("127.0.0.1", 8097)

LEFT_FOOT = ROOT / "hud" / "site" / "public" / "left-foot"
RIGHT_FOOT = ROOT / "hud" / "site" / "public" / "right-foot"
FOOTPRINT = ROOT / "gardens" / "proto" / "footPrint" / "dist" / "client"
STATIC = ROOT / "static"
DATA = ROOT / "data"
HUD_PUBLIC = ROOT / "hud" / "site" / "public"


def safe_join(root: Path, rel: str) -> Path | None:
    rel = rel.lstrip("/").replace("\\", "/")
    if not rel or ".." in rel.split("/"):
        return None
    path = (root / rel).resolve()
    try:
        path.relative_to(root.resolve())
    except ValueError:
        return None
    return path


DESK_HTML = """<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><title>desk · this chair</title>
<style>
body{margin:0;background:#0a0c0f;color:#e4e4e7;font:15px/1.45 ui-monospace,monospace}
main{max-width:42rem;margin:2rem auto;padding:0 1rem}
a{color:#86efac} h1{font-size:1.2rem} li{margin:.35rem 0}
.ok{color:#86efac} .down{color:#fca5a5}
</style></head><body><main>
<h1>UNIFIED DESK · this chair</h1>
<p>One mouth for the local seats. Lower Willis is the window. This page is the board.</p>
<ul>
<li><a href="/desk/">desk board</a></li>
<li><a href="/left-foot/">left foot · corpus GIS</a></li>
<li><a href="/footprint/?view=globe">right foot · globe GIS</a></li>
<li><a href="/detroit/">detroit · public record</a></li>
<li><a href="/senses">HUD · senses</a></li>
<li><a href="http://127.0.0.1:3142/">lower willis · editor</a></li>
</ul>
<p>SEATS</p>
<ul>
{seats}
</ul>
</main></body></html>
"""


def _listen(port: int) -> bool:
    sock = socket.socket()
    sock.settimeout(0.3)
    try:
        sock.connect(("127.0.0.1", port))
        return True
    except OSError:
        return False
    finally:
        sock.close()


def desk_page() -> bytes:
    rows = [
        ("lower willis · editor", 3142),
        ("HUD · paint", 8095),
        ("desk mouth", 8097),
        ("ATOMIC · mouth", 7780),
        ("chair ollama", 11434),
    ]
    items = []
    for name, port in rows:
        live = _listen(port)
        mark = "ok" if live else "down"
        word = "here" if live else "absent"
        items.append(f'<li class="{mark}">{name} · {word}</li>')
    easel = ROOT / "paintings"
    n = len(list(easel.glob("*"))) if easel.is_dir() else 0
    items.append(f'<li class="ok">easel · {n} paintings</li>')
    detroit = ROOT / "publicRecord" / "site" / "public" / "index.html"
    items.append(
        '<li class="ok">detroit · rebuilt pages on this nest</li>'
        if detroit.is_file()
        else '<li class="down">detroit · public pages absent</li>'
    )
    return DESK_HTML.replace("{seats}", "\n".join(items)).encode("utf-8")


def file_for(path: str) -> Path | None:
    clean = unquote(path.split("?", 1)[0])
    if clean in ("/left-foot", "/left-foot/"):
        cand = LEFT_FOOT / "index.html"
        return cand if cand.is_file() else None
    if clean.startswith("/left-foot/"):
        return _existing(safe_join(LEFT_FOOT, clean[len("/left-foot/") :]))
    if clean.startswith("/right-foot/"):
        return _existing(safe_join(RIGHT_FOOT, clean[len("/right-foot/") :]))
    if clean in ("/footprint", "/footprint/"):
        cand = FOOTPRINT / "index.html"
        return cand if cand.is_file() else None
    if clean.startswith("/footprint/"):
        return _existing(safe_join(FOOTPRINT, clean[len("/footprint/") :]))
    if clean.startswith("/static/"):
        return _existing(safe_join(STATIC, clean[len("/static/") :]))
    if clean.startswith("/data/"):
        hit = _existing(safe_join(DATA, clean[len("/data/") :]))
        if hit:
            return hit
        return _existing(safe_join(HUD_PUBLIC / "data", clean[len("/data/") :]))
    if clean.startswith("/js/"):
        return _existing(safe_join(HUD_PUBLIC, clean.lstrip("/")))
    return None


def _existing(path: Path | None) -> Path | None:
    if path is None:
        return None
    if path.is_file():
        return path
    index = path / "index.html"
    if index.is_file():
        return index
    return None


class Handler(BaseHTTPRequestHandler):
    protocol_version = "HTTP/1.1"

    def log_message(self, fmt: str, *args) -> None:
        return

    def do_GET(self) -> None:
        self._dispatch()

    def do_HEAD(self) -> None:
        self._dispatch(head=True)

    def _dispatch(self, head: bool = False) -> None:
        parsed = urlparse(self.path)
        clean = unquote(parsed.path.split("?", 1)[0])
        if clean in ("/desk", "/desk/"):
            data = desk_page()
            self.send_response(200)
            self.send_header("Content-Type", "text/html; charset=utf-8")
            self.send_header("Content-Length", str(len(data)))
            self.send_header("Cache-Control", "no-store")
            self.end_headers()
            if not head:
                self.wfile.write(data)
            return
        if clean in ("/detroit", "/publicrecord", "/publicRecord"):
            loc = "/as/detroit.primals.eco/"
            if parsed.query:
                loc += "?" + parsed.query
            self.send_response(302)
            self.send_header("Location", loc)
            self.send_header("Cache-Control", "no-store")
            self.send_header("Content-Length", "0")
            self.end_headers()
            return
        if clean.startswith("/detroit/") or clean.startswith("/publicrecord/") or clean.startswith("/publicRecord/"):
            tail = clean.split("/", 2)[-1]
            loc = "/as/detroit.primals.eco/" + tail
            if parsed.query:
                loc += "?" + parsed.query
            self.send_response(302)
            self.send_header("Location", loc)
            self.send_header("Cache-Control", "no-store")
            self.send_header("Content-Length", "0")
            self.end_headers()
            return
        if clean in ("/right-foot", "/right-foot/"):
            loc = "/footprint/?view=globe"
            if parsed.query:
                loc += "&" + parsed.query
            self.send_response(302)
            self.send_header("Location", loc)
            self.send_header("Cache-Control", "no-store")
            self.send_header("Content-Length", "0")
            self.end_headers()
            return
        local = file_for(parsed.path)
        if local is not None:
            data = local.read_bytes()
            ctype = mimetypes.guess_type(str(local))[0] or "application/octet-stream"
            if local.suffix.lower() in {".html", ".htm"}:
                ctype = "text/html; charset=utf-8"
            elif local.suffix.lower() == ".js":
                ctype = "application/javascript; charset=utf-8"
            elif local.suffix.lower() == ".json":
                ctype = "application/json; charset=utf-8"
            elif local.suffix.lower() == ".css":
                ctype = "text/css; charset=utf-8"
            self.send_response(200)
            self.send_header("Content-Type", ctype)
            self.send_header("Content-Length", str(len(data)))
            self.send_header("Cache-Control", "no-store")
            self.end_headers()
            if not head:
                self.wfile.write(data)
            return
        self._proxy(head=head)

    def _proxy(self, head: bool = False) -> None:
        try:
            conn = http.client.HTTPConnection(HUD[0], HUD[1], timeout=20)
            headers = {k: v for k, v in self.headers.items() if k.lower() != "host"}
            headers["Host"] = "127.0.0.1:8095"
            conn.request("HEAD" if head else "GET", self.path, headers=headers)
            resp = conn.getresponse()
            body = b"" if head else resp.read()
            self.send_response(resp.status)
            for key, val in resp.getheaders():
                if key.lower() in {"transfer-encoding", "connection", "content-length"}:
                    continue
                self.send_header(key, val)
            payload = body if not head else b""
            self.send_header("Content-Length", str(len(payload) if not head else int(resp.getheader("Content-Length") or 0)))
            self.end_headers()
            if not head:
                self.wfile.write(payload)
            conn.close()
        except OSError:
            msg = b"desk feet: HUD :8095 is down\n"
            self.send_response(502)
            self.send_header("Content-Type", "text/plain; charset=utf-8")
            self.send_header("Content-Length", str(len(msg)))
            self.end_headers()
            if not head:
                self.wfile.write(msg)


def main() -> None:
    httpd = ThreadingHTTPServer(BIND, Handler)
    print(
        f"desk LIVE board http://{BIND[0]}:{BIND[1]}/desk/  "
        f"left http://{BIND[0]}:{BIND[1]}/left-foot/  "
        f"right http://{BIND[0]}:{BIND[1]}/footprint/?view=globe  "
        f"detroit http://{BIND[0]}:{BIND[1]}/detroit/",
        flush=True,
    )
    httpd.serve_forever()


if __name__ == "__main__":
    main()
