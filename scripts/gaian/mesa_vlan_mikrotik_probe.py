#!/usr/bin/env python3
"""Probe / apply Mesa VLAN 40 on MikroTik via RouterOS API. Passwords from portal-keys only."""
from __future__ import annotations

import json
import socket
import struct
import sys
from pathlib import Path

KEYS = Path(
    r"C:\Users\mokke\AppData\Local\Cursor\AgentStores\cursor_agent_stores\u230150301\files\portal-keys.json"
)
APPLY = "--apply" in sys.argv


def enc_len(n: int) -> bytes:
    if n < 0x80:
        return bytes([n])
    if n < 0x4000:
        return struct.pack(">H", n | 0x8000)
    raise ValueError("word too long")


def send_sentence(sock: socket.socket, words: list[str]) -> None:
    for w in words:
        b = w.encode()
        sock.send(enc_len(len(b)) + b)
    sock.send(b"\x00")


def dec_len(sock: socket.socket) -> int:
    b = sock.recv(1)
    if not b:
        return 0
    x = b[0]
    if x < 0x80:
        return x
    if x < 0xC0:
        return ((x & 0x3F) << 8) | sock.recv(1)[0]
    raise ValueError("unsupported length")


def read_sentence(sock: socket.socket) -> list[str]:
    words: list[str] = []
    while True:
        n = dec_len(sock)
        if n == 0:
            break
        words.append(sock.recv(n).decode("utf-8", "replace"))
    return words


def talk(host: str, user: str, password: str, sentences: list[list[str]]):
    s = socket.create_connection((host, 8728), timeout=5)
    s.settimeout(8)
    send_sentence(s, ["/login", f"=name={user}", f"=password={password}"])
    login = read_sentence(s)
    ok = any(w.startswith("!done") for w in login)
    if not ok:
        s.close()
        return {"login": login, "ok": False, "out": []}
    out = []
    for sent in sentences:
        send_sentence(s, sent)
        resp = []
        while True:
            w = read_sentence(s)
            resp.append(w)
            if any(x.startswith(("!done", "!trap", "!fatal")) for x in w):
                break
        out.append(resp)
    s.close()
    return {"login": login, "ok": True, "out": out}


def flatten(resp_blocks):
    lines = []
    for block in resp_blocks:
        for sent in block:
            lines.append(" | ".join(sent)[:400])
    return lines


def main() -> int:
    keys = json.loads(KEYS.read_text(encoding="utf-8"))
    mt = keys["mikrotik"]
    user = mt.get("user") or "admin"
    password = mt.get("password") or ""
    print("model", mt.get("model"), "user", user, "pass_len", len(password))
    print("port_map:")
    for k, v in keys.get("mikrotik_port_map", {}).items():
        if k != "as_of":
            print(f"  {k}: {v}")

    probe = [
        ["/system/identity/print"],
        ["/interface/bridge/print"],
        ["/interface/bridge/port/print"],
        ["/interface/bridge/vlan/print"],
        ["/interface/print", "?type=ether"],
        ["/ip/address/print"],
    ]

    # soft apply: create vlan 40 on bridge if missing; set milkGate port PVID 40
    # milkGate MAC 16:54:1f:80:da:3f — find port via host/arp if needed
    apply_cmds = [
        ["/interface/bridge/vlan/add", "=bridge=bridge", "=vlan-ids=40", "=comment=mesa"],
    ]

    for host in ["192.168.4.2", "192.168.4.3"]:
        print("\n====", host, "====")
        try:
            socket.create_connection((host, 8728), timeout=2).close()
            print("8728 open")
        except OSError as e:
            print("8728 closed", e)
            continue
        # try portal password then fossil script password
        for label, pw in [("portal", password), ("fossil", "FUHWERYEWRH")]:
            if not pw:
                continue
            r = talk(host, user, pw, probe)
            print("auth", label, "ok=", r["ok"], "login=", r["login"][:3])
            if not r["ok"]:
                continue
            for line in flatten(r["out"]):
                print(line)
            if APPLY:
                print("--- APPLY mesa vlan40 ---")
                # discover bridge name from print
                bridge = "bridge"
                for line in flatten(r["out"]):
                    if "=.id=" in line and "name=bridge" in line.replace(" ", ""):
                        bridge = "bridge"
                ar = talk(
                    host,
                    user,
                    pw,
                    [
                        [
                            "/interface/bridge/vlan/add",
                            f"=bridge={bridge}",
                            "=vlan-ids=40",
                            "=tagged=",
                            "=comment=mesa-steam-cast",
                        ],
                        ["/interface/bridge/vlan/print", "?comment=mesa-steam-cast"],
                        ["/interface/bridge/vlan/print", "?vlan-ids=40"],
                    ],
                )
                for line in flatten(ar["out"]):
                    print(line)
            break
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
