#!/usr/bin/env python3
"""eastGate Neutrino SMTP door, reopened on Willis. One mailbox. No homestead paths. No IP logs."""
import email as email_mod
import email.utils
import hashlib
import json
import socket
import ssl
import threading
import time
from pathlib import Path

ROOT = Path("/opt/Gaia")
MAIL_ROOT = ROOT / "mail"
PONY_ROOT = ROOT / "data" / "neutron"
LOCAL_DOMAINS = ["primals.eco", "primal.eco", "gaia.primals.eco", "nestgate.io"]
HOSTNAME = "mail.primals.eco"
CERTS = [
    ("/var/lib/dromedary/certs/hud.primals.eco.crt", "/var/lib/dromedary/certs/hud.primals.eco.key"),
    ("/opt/Gaia/certs/gaia-server.pem", "/opt/Gaia/certs/gaia-server-key.pem"),
]


def tls_ctx():
    ctx = ssl.SSLContext(ssl.PROTOCOL_TLS_SERVER)
    ctx.minimum_version = ssl.TLSVersion.TLSv1_2
    for crt, key in CERTS:
        try:
            ctx.load_cert_chain(crt, key)
            return ctx
        except Exception:
            continue
    return None


class Session:
    def __init__(self, conn, tls_on=False):
        self.conn, self.mail_from, self.rcpt_to, self.tls_active = conn, "", [], tls_on

    def send(self, msg):
        self.conn.sendall((msg + "\r\n").encode())

    def recv_line(self):
        data = b""
        while not data.endswith(b"\r\n"):
            chunk = self.conn.recv(1)
            if not chunk:
                return None
            data += chunk
        return data.decode("utf-8", "replace").rstrip("\r\n")

    def handle(self):
        ctx = TLS
        self.send("220 %s ESMTP Gaia Neutrino Willis" % HOSTNAME)
        while True:
            line = self.recv_line()
            if line is None:
                break
            cmd = line.strip().upper()
            if cmd.startswith("EHLO") or cmd.startswith("HELO"):
                self.send("250-%s" % HOSTNAME)
                self.send("250-SIZE 26214400")
                self.send("250-8BITMIME")
                if ctx and not self.tls_active:
                    self.send("250-STARTTLS")
                self.send("250 OK")
            elif cmd == "STARTTLS" and ctx and not self.tls_active:
                self.send("220 Ready to start TLS")
                try:
                    self.conn = ctx.wrap_socket(self.conn, server_side=True)
                    self.tls_active = True
                    self.mail_from, self.rcpt_to = "", []
                except ssl.SSLError:
                    break
            elif cmd.startswith("MAIL FROM:"):
                self.mail_from = line.strip()[10:].strip().strip("<>")
                self.send("250 OK")
            elif cmd.startswith("RCPT TO:"):
                addr = line.strip()[8:].strip().strip("<>")
                domain = addr.split("@")[-1].lower() if "@" in addr else ""
                if domain not in LOCAL_DOMAINS:
                    self.send("550 Relay denied")
                    continue
                self.rcpt_to.append(addr)
                self.send("250 OK")
            elif cmd == "DATA":
                if not self.rcpt_to:
                    self.send("503 Need RCPT TO")
                    continue
                self.send("354 Start mail")
                lines = []
                while True:
                    d = self.recv_line()
                    if d is None or d == ".":
                        break
                    lines.append(d)
                deliver(self.mail_from, self.rcpt_to, "\r\n".join(lines), self.tls_active)
                self.send("250 OK")
                self.mail_from, self.rcpt_to = "", []
            elif cmd == "QUIT":
                self.send("221 %s" % HOSTNAME)
                break
            elif cmd == "RSET":
                self.mail_from, self.rcpt_to = "", []
                self.send("250 OK")
            elif cmd == "NOOP":
                self.send("250 OK")
            elif cmd == "VRFY":
                self.send("252 Cannot VRFY")
            else:
                self.send("500 Command not recognized")
        try:
            self.conn.close()
        except Exception:
            pass


def deliver(mail_from, rcpts, body, tls):
    raw = ("Received: by %s; %s\r\n" % (HOSTNAME, email.utils.formatdate()) + body).encode("utf-8", "replace")
    for rcpt in rcpts:
        maildir = MAIL_ROOT / rcpt.replace("@", "_at_")
        for sub in ("new", "cur", "tmp"):
            (maildir / sub).mkdir(parents=True, exist_ok=True)
        fname = "%d.%x@%s" % (int(time.time()), id(body) & 0xFFFFFFFF, HOSTNAME)
        tmp, new = maildir / "tmp" / fname, maildir / "new" / fname
        tmp.write_bytes(raw)
        tmp.rename(new)
        pony(mail_from, rcpt, body, tls, len(raw))


def pony(mail_from, rcpt, body, tls, size):
    PONY_ROOT.mkdir(parents=True, exist_ok=True)
    hands = ROOT / "data" / "hands"
    hands.mkdir(parents=True, exist_ok=True)
    ts = time.strftime("%Y-%m-%dT%H:%M:%SZ", time.gmtime())
    epoch = int(time.time())
    h = hashlib.blake2b(body.encode("utf-8", "replace"), digest_size=16).hexdigest()
    msg = email_mod.message_from_string(body)
    subject = str(msg.get("Subject", "(no subject)"))
    text = ""
    if msg.is_multipart():
        for part in msg.walk():
            if part.get_content_type() == "text/plain":
                p = part.get_payload(decode=True)
                if p:
                    text = p.decode("utf-8", "replace")
                break
    else:
        p = msg.get_payload(decode=True)
        if p:
            text = p.decode("utf-8", "replace")
    snippet = (text[:500] if text else "[%d bytes]" % size)
    low = (subject + " " + snippet).lower()
    kind = "smtp"
    if "water" in low:
        kind = "water"
    elif "mesh" in low:
        kind = "mesh"
    elif "agent" in low:
        kind = "agent"
    elif "gate" in low:
        kind = "gate"
    meta = {"ts": ts, "type": "mail-delivery", "from": mail_from, "to": rcpt, "tls": tls, "size": size, "blake2b": h, "pass": kind}
    pony_e = {
        "ts": ts,
        "author": mail_from,
        "channel": "pony-express",
        "source": "smtp",
        "subject": subject,
        "to": rcpt,
        "body": snippet,
        "blake2b": h,
        "from_gate": "Willis",
        "agent": "neutrino-smtp",
        "pass": kind,
    }
    mesh = {
        "ts": epoch,
        "from_gate": "Willis",
        "agent": "neutrino-smtp",
        "to_gate": "all-gates",
        "topic": "smtp-" + kind,
        "msg": "%s · %s" % (subject, snippet[:180]),
    }
    for name, obj in (("mail-log.jsonl", meta), ("pony-express.jsonl", pony_e), ("inbox.jsonl", pony_e), ("pony.jsonl", pony_e)):
        with open(PONY_ROOT / name, "a", encoding="utf-8") as f:
            f.write(json.dumps(obj) + "\n")
    with open(hands / "mesh-crosstalk.jsonl", "a", encoding="utf-8") as f:
        f.write(json.dumps(mesh) + "\n")


def listen(port, wrap=False):
    srv = socket.socket(socket.AF_INET, socket.SOCK_STREAM)
    srv.setsockopt(socket.SOL_SOCKET, socket.SO_REUSEADDR, 1)
    try:
        srv.bind(("0.0.0.0", port))
        srv.listen(8)
    except OSError as e:
        print("bind", port, type(e).__name__)
        return
    print("neutrino", port, "tls" if TLS else "plain")
    while True:
        conn, _addr = srv.accept()
        if wrap and TLS:
            try:
                conn = TLS.wrap_socket(conn, server_side=True)
                threading.Thread(target=Session(conn, True).handle, daemon=True).start()
            except ssl.SSLError:
                conn.close()
            continue
        threading.Thread(target=Session(conn).handle, daemon=True).start()


TLS = None


def main():
    global TLS
    TLS = tls_ctx()
    MAIL_ROOT.mkdir(parents=True, exist_ok=True)
    PONY_ROOT.mkdir(parents=True, exist_ok=True)
    threading.Thread(target=listen, args=(2525,), daemon=True).start()
    threading.Thread(target=listen, args=(25,), daemon=True).start()
    threading.Thread(target=listen, args=(587,), daemon=True).start()
    if TLS:
        threading.Thread(target=listen, args=(465, True), daemon=True).start()
    print("Willis neutrino door · one mailbox · 2525 inner · 25/587/465 if bound")
    while True:
        time.sleep(3600)


if __name__ == "__main__":
    main()
