#!/usr/bin/env python3
"""Sign + attempt outbound as gaia@primal.eco. Never print the key. Not an open relay."""
import hashlib
import os
import socket
import subprocess
import sys
import time
from email.utils import formatdate
from pathlib import Path

KEY = Path(os.environ.get("GAIA_DKIM_KEY", "/opt/Gaia/runtime/librarian/dkim.gaia.key"))
SEL = "gaia"
FROM_DOM = "primal.eco"
FROM_ADDR = "gaia@primal.eco"


def b64(data):
    import base64
    return base64.b64encode(data).decode().rstrip("=")


def canon_body(body):
    raw = body.replace("\r\n", "\n").replace("\n", "\r\n")
    while raw.endswith("\r\n\r\n"):
        raw = raw[:-2]
    if not raw.endswith("\r\n"):
        raw += "\r\n"
    return raw.encode()


def sign(to, subject, body):
    if not KEY.is_file():
        return None, "no-key"
    date = formatdate(localtime=False)
    body_c = canon_body(body)
    bh = b64(hashlib.sha256(body_c).digest())
    hdrs = [
        ("from", "Gaia <%s>" % FROM_ADDR),
        ("to", to),
        ("subject", subject),
        ("date", date),
    ]
    dkim_f = "v=1; a=rsa-sha256; c=relaxed/relaxed; d=%s; s=%s; t=%d; bh=%s; h=from:to:subject:date; b=" % (
        FROM_DOM, SEL, int(time.time()), bh
    )
    # relaxed header canon of signed fields + dkim-signature minus b value
    def relaxed(n, v):
        v = " ".join(v.split())
        return "%s:%s" % (n.lower(), v)
    canon = "\r\n".join(relaxed(n, v) for n, v in hdrs)
    canon += "\r\n" + relaxed("dkim-signature", dkim_f)
    try:
        sig = subprocess.check_output(
            ["openssl", "dgst", "-sha256", "-sign", str(KEY)],
            input=canon.encode(),
            timeout=10,
        )
    except Exception as e:
        return None, type(e).__name__
    dkim_f += b64(sig)
    lines = ["DKIM-Signature: " + dkim_f]
    for n, v in hdrs:
        lines.append("%s: %s" % (n.title(), v))
    lines.append("")
    lines.append(body.replace("\r\n", "\n").replace("\n", "\r\n"))
    if not lines[-1].endswith("\r\n"):
        lines[-1] += "\r\n"
    return "\r\n".join(lines) if isinstance(lines[-1], str) else None, "ok"


def mx_of(domain):
    import json
    import urllib.request
    try:
        req = urllib.request.Request(
            "https://cloudflare-dns.com/dns-query?name=%s&type=MX" % domain,
            headers={"Accept": "application/dns-json"},
        )
        with urllib.request.urlopen(req, timeout=8) as r:
            data = json.loads(r.read().decode())
    except Exception as e:
        return None, type(e).__name__
    best = None
    for ans in data.get("Answer") or []:
        if ans.get("type") != 15:
            continue
        parts = str(ans.get("data") or "").split()
        if len(parts) < 2:
            continue
        try:
            pri = int(parts[0])
        except Exception:
            continue
        host = parts[1].rstrip(".")
        if best is None or pri < best[0]:
            best = (pri, host)
    if not best:
        return None, "no-mx"
    return best[1], "ok"


def deliver(to, raw):
    domain = to.split("@")[-1]
    mx, st = mx_of(domain)
    if not mx:
        return "mx:" + st
    try:
        infos = socket.getaddrinfo(mx, 25, socket.AF_INET, socket.SOCK_STREAM)
        ip = infos[0][4][0]
        s = socket.socket(socket.AF_INET, socket.SOCK_STREAM)
        s.settimeout(12)
        s.connect((ip, 25))
    except Exception as e:
        return "connect:" + type(e).__name__
    def cmd(line=None):
        if line is not None:
            s.sendall((line + "\r\n").encode())
        buf = b""
        while not buf.endswith(b"\n"):
            chunk = s.recv(1024)
            if not chunk:
                break
            buf += chunk
        return buf.decode("utf-8", "replace")[:80]
    try:
        cmd()
        cmd("EHLO mail." + FROM_DOM)
        cmd("MAIL FROM:<%s>" % FROM_ADDR)
        cmd("RCPT TO:<%s>" % to)
        cmd("DATA")
        s.sendall(raw.encode() if isinstance(raw, str) else raw)
        if not str(raw).endswith("\r\n.\r\n"):
            s.sendall(b"\r\n.\r\n")
        r = cmd()
        cmd("QUIT")
        return "smtp:" + r.split()[0] if r.strip() else "smtp:empty"
    except Exception as e:
        return "smtp:" + type(e).__name__
    finally:
        try:
            s.close()
        except Exception:
            pass


def main():
    to = (sys.argv[1] if len(sys.argv) > 1 else "gaia@primal.eco").strip()
    if to.split("@")[-1].lower() not in ("primal.eco", "primals.eco"):
        print("refuse: only self-mouths")
        return
    subject = "gaia dkim self-mail"
    body = "hibiscus outbound signed by selector gaia._domainkey\n"
    raw, st = sign(to, subject, body)
    print("sign", st, "key", KEY.exists())
    if not raw:
        return
    print("deliver", deliver(to, raw))


if __name__ == "__main__":
    main()
