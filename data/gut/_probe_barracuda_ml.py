import json
import socket


def rpc(method, params=None, port=7793):
    req = {"jsonrpc": "2.0", "id": 1, "method": method, "params": params or {}}
    s = socket.create_connection(("127.0.0.1", port), timeout=5)
    s.sendall((json.dumps(req) + "\n").encode())
    buf = b""
    while b"\n" not in buf and len(buf) < 2_000_000:
        chunk = s.recv(65536)
        if not chunk:
            break
        buf += chunk
    s.close()
    line = buf.split(b"\n", 1)[0]
    return json.loads(line.decode())


for m in ("identity.get", "capabilities.list"):
    try:
        r = rpc(m)
        print("===", m, "===")
        print(json.dumps(r, indent=2)[:3000])
    except Exception as e:
        print(m, "FAIL", e)

try:
    r = rpc("capabilities.list")
    result = r.get("result") or {}
    methods = result.get("methods") if isinstance(result, dict) else result
    names = []
    if isinstance(methods, list):
        for x in methods:
            if isinstance(x, str):
                names.append(x)
            elif isinstance(x, dict):
                names.append(x.get("name") or x.get("method") or str(x))
    elif isinstance(methods, dict):
        names = list(methods.keys())
    else:
        print("unexpected methods type", type(methods))
        if isinstance(result, dict):
            print("result keys", list(result.keys())[:40])
    keys = ("ml.", "attention", "tensor.", "activation", "linalg.matmul", "flash", "softmax")
    ml = [n for n in names if any(k in str(n).lower() for k in keys)]
    print("MLISH", len(ml), "of", len(names))
    for n in sorted(map(str, ml))[:100]:
        print(" ", n)
except Exception as e:
    print("cap FAIL", e)
