#!/usr/bin/env python3
"""Sing pollen into IndexNow + sitemap pings. Traffic now. No secrets."""
import json, ssl, urllib.request, urllib.error, urllib.parse

CTX = ssl.create_default_context()
SITES = [
    ("detroit.primals.eco", "de552b8179f84854854cd2e02788a130"),
    ("sporeprint.primals.eco", "0CB4A351F4F113D99E0E1970B2AA29A6"),
    ("hud.primals.eco", "dc933adf625c4dea96d5ed21dc6b399b"),
    ("primals.eco", "dc933adf625c4dea96d5ed21dc6b399b"),
    ("hypothesis.primals.eco", "dc933adf625c4dea96d5ed21dc6b399b"),
    ("cogen.primals.eco", "dc933adf625c4dea96d5ed21dc6b399b"),
    ("gorilla.primals.eco", "dc933adf625c4dea96d5ed21dc6b399b"),
    ("kevin.primals.eco", "dc933adf625c4dea96d5ed21dc6b399b"),
    ("nestgate.io", "b8e41c0a7d2f4e9c8a1b6d5f3c2e0a79"),
]

def fetch(url, data=None, headers=None, timeout=20):
    req = urllib.request.Request(url, data=data, headers=headers or {"User-Agent": "GaiaPollinate/1"})
    try:
        with urllib.request.urlopen(req, timeout=timeout, context=CTX) as r:
            body = r.read()[:400]
            return r.status, body.decode("utf-8", "replace")
    except urllib.error.HTTPError as e:
        return e.code, e.read()[:200].decode("utf-8", "replace")
    except Exception as e:
        return 0, type(e).__name__ + " " + str(e)[:120]

def locs(host):
    urls = []
    try:
        req = urllib.request.Request(
            "http://127.0.0.1:8095/sitemap.xml",
            headers={"Host": host, "User-Agent": "GaiaPollinate/1"},
        )
        with urllib.request.urlopen(req, timeout=12) as r:
            body = r.read().decode("utf-8", "replace")
        for part in body.split("<loc>"):
            if "</loc>" in part:
                u = part.split("</loc>", 1)[0].strip()
                if u.startswith("https://"):
                    urls.append(u)
    except Exception:
        pass
    prefix = f"https://{host}"
    urls = [u for u in urls if u.startswith(prefix + "/") or u.rstrip("/") == prefix]
    if not urls:
        urls = [f"https://{host}/"]
    return urls[:80]

def main():
    for host, key in SITES:
        key_url = f"https://{host}/{key}.txt"
        alt = f"https://{host}/indexnow-key.txt"
        c1, b1 = fetch(key_url)
        c2, _ = fetch(alt)
        print(f"KEY {host} {key[:8]}… {key_url} -> {c1}  indexnow-key.txt -> {c2} body={b1.strip()[:40]}")
        urls = locs(host)
        payload = json.dumps({
            "host": host,
            "key": key,
            "keyLocation": key_url,
            "urlList": urls,
        }).encode()
        code, body = fetch(
            "https://api.indexnow.org/indexnow",
            data=payload,
            headers={"Content-Type": "application/json; charset=utf-8", "User-Agent": "GaiaPollinate/1"},
        )
        print(f"INDEXNOW {host} n={len(urls)} -> {code} {body[:80]}")
        sm = urllib.parse.quote(f"https://{host}/sitemap.xml", safe="")
        g, gb = fetch(f"https://www.google.com/ping?sitemap={sm}")
        b, bb = fetch(f"https://www.bing.com/ping?sitemap={sm}")
        print(f"PING google={g} bing={b} {host}")

if __name__ == "__main__":
    main()
