#!/usr/bin/env python3
"""Loopback GIS /ext sidecar. Public GIS hosts only. Bind 127.0.0.1. Never dump LAN."""
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import parse_qs, urlparse
from urllib.request import Request, urlopen
from urllib.error import HTTPError, URLError
import hashlib
import json
import os

BIND = "127.0.0.1"
PORT = 3002
CACHE = Path(os.environ.get("GAIA_GIS_CACHE", "/opt/Gaia/runtime/gis-cache"))
UA = "FootPrint-HomePlanner/2.0 (Gaia GIS mouth)"
ALLOW = (
    "overpass-api.de",
    "nominatim.openstreetmap.org",
    "hazards.fema.gov",
    "epqs.nationalmap.gov",
    "sdmdataaccess.sc.egov.usda.gov",
    "gisagocss.state.mi.us",
    "gisp.mcgi.state.mi.us",
    "gis2.cityofeastlansing.com",
    "services1.arcgis.com",
    "services2.arcgis.com",
    "server.arcgisonline.com",
    "tiles.arcgis.com",
    "openstreetmap.org",
)


def allowed(url: str) -> bool:
    try:
        host = urlparse(url).hostname or ""
    except Exception:
        return False
    if not host or host.startswith("127.") or host == "localhost":
        return False
    if host.startswith(("10.", "192.168.", "172.")):
        return False
    return any(host == h or host.endswith("." + h) for h in ALLOW)


def cache_path(url: str, body: str) -> Path:
    h = hashlib.sha256((url + "\n" + body).encode()).hexdigest()[:16]
    return CACHE / (h + ".json")


def fetch(url, body, method):
    req = Request(url, data=body, method=method, headers={"User-Agent": UA})
    if body is not None:
        req.add_header("Content-Type", "text/plain")
    try:
        with urlopen(req, timeout=40) as r:
            raw = r.read()
            return r.status, raw
    except HTTPError as e:
        return e.code, e.read() or b'{"error":"upstream"}'
    except URLError as e:
        return 502, json.dumps({"error": "upstream", "detail": type(e.reason).__name__}).encode()


class H(BaseHTTPRequestHandler):
    protocol_version = "HTTP/1.0"

    def log_message(self, fmt, *args):
        sys_stderr = __import__("sys").stderr
        sys_stderr.write("gis-ext " + (fmt % args) + "\n")

    def _send(self, code: int, body: bytes, cache="MISS"):
        self.send_response(code)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("X-Cache", cache)
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        self.wfile.write(body)

    def _ext(self, method: str, body: bytes):
        qs = parse_qs(urlparse(self.path).query)
        url = (qs.get("src") or qs.get("u") or qs.get("url") or [""])[0]
        up_body = body if body else None
        up_method = method
        if body:
            try:
                doc = json.loads(body.decode("utf-8"))
                if isinstance(doc, dict):
                    url = str(doc.get("src") or doc.get("url") or url)
                    inner = doc.get("body")
                    if inner is None:
                        up_body = None
                        up_method = "GET"
                    else:
                        up_body = inner.encode() if isinstance(inner, str) else inner
                        up_method = "POST"
            except Exception:
                pass
        if not url:
            return self._send(400, b'{"error":"Missing url parameter"}')
        if not allowed(url):
            return self._send(403, b'{"error":"Host not allowed"}')
        CACHE.mkdir(parents=True, exist_ok=True)
        key = cache_path(url, (up_body or b"").decode("utf-8", "replace"))
        if key.is_file() and key.stat().st_size > 2:
            return self._send(200, key.read_bytes(), "HIT")
        code, raw = fetch(url, up_body, up_method)
        if 200 <= code < 300 and raw[:1] in (b"{", b"["):
            try:
                key.write_bytes(raw)
            except OSError:
                pass
        self._send(code, raw)

    def do_GET(self):
        path = urlparse(self.path).path
        if path in ("/health", "/api/health"):
            return self._send(200, b'{"ok":true,"organ":"gis-ext","bind":"loopback"}')
        if path == "/ext":
            return self._ext("GET", b"")
        self._send(404, b'{"error":"not gis-ext"}')

    def do_POST(self):
        n = int(self.headers.get("Content-Length") or 0)
        body = self.rfile.read(min(n, 2_000_000))
        if urlparse(self.path).path == "/ext":
            return self._ext("POST", body)
        self._send(404, b'{"error":"not gis-ext"}')


if __name__ == "__main__":
    CACHE.mkdir(parents=True, exist_ok=True)
    httpd = ThreadingHTTPServer((BIND, PORT), H)
    print("gis-ext loopback", BIND, PORT, flush=True)
    httpd.serve_forever()
