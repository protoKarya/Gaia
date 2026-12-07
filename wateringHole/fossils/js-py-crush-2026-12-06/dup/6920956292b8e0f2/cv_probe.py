#!/usr/bin/env python3
from urllib.request import Request, urlopen

def get(p):
    b = urlopen(Request("http://127.0.0.1:8095" + p, headers={"Host": "kevin.primals.eco"}), timeout=8).read().decode("utf-8", "replace")
    print(p, "len", len(b), "Sandia", "Sandia" in b, "compiler", "Select any living document" in b)
for p in ("/hire", "/resume", "/cv", "/"):
    get(p)
