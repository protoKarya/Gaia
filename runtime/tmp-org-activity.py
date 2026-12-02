#!/usr/bin/env python3
"""Commit activity + divergence across Gaia orgs. No secrets. No LAN."""
import json, subprocess, collections

ORGS = [
    "ecoPrimals",
    "syntheticChemistry",
    "protoKarya",
    "amicusContra",
    "defendDetroit",
    "sporeGarden",
]

def gh(args):
    p = subprocess.run(["gh"] + args, capture_output=True, text=True)
    if p.returncode != 0:
        raise SystemExit(p.stderr or p.stdout)
    return p.stdout

rows = []
by_name = collections.defaultdict(list)
for org in ORGS:
    data = json.loads(gh(["repo", "list", org, "--limit", "200", "--json", "name,pushedAt,updatedAt,isFork,description,url"]))
    for r in data:
        rec = {
            "org": org,
            "name": r["name"],
            "pushed": r.get("pushedAt") or "",
            "fork": bool(r.get("isFork")),
            "desc": (r.get("description") or "")[:80],
            "url": r.get("url") or "",
        }
        rows.append(rec)
        by_name[r["name"].lower()].append(rec)

print("COUNTS")
for org in ORGS:
    print(f"  {org:22} {sum(1 for r in rows if r['org']==org)}")

print("\nDIVERGENCE (same name in 2+ orgs)")
for name, copies in sorted(by_name.items()):
    if len(copies) < 2:
        continue
    print(f"  {name}")
    for c in sorted(copies, key=lambda x: x["pushed"], reverse=True):
        print(f"    {c['pushed'][:10]}  {c['org']}/{c['name']}  fork={c['fork']}")

print("\nLATEST PUSH PER ORG")
for org in ORGS:
    own = [r for r in rows if r["org"] == org]
    own.sort(key=lambda x: x["pushed"], reverse=True)
    print(f"  {org}")
    for r in own[:8]:
        print(f"    {r['pushed'][:10]}  {r['name']}")

# SHA heads for overlapping names
print("\nHEAD SHAS FOR OVERLAPS")
for name, copies in sorted(by_name.items()):
    if len(copies) < 2:
        continue
    for c in copies:
        try:
            meta = json.loads(gh(["api", f"repos/{c['org']}/{c['name']}", "--jq", "{default:.default_branch,sha:.default_branch}"]))
            br = json.loads(gh(["api", f"repos/{c['org']}/{c['name']}"]))["default_branch"]
            commit = json.loads(gh(["api", f"repos/{c['org']}/{c['name']}/commits/{br}"]))
            sha = commit["sha"][:10]
            msg = (commit["commit"]["message"] or "").split("\n")[0][:50]
            print(f"    {sha}  {c['org']}/{c['name']}  {msg}")
        except Exception as e:
            print(f"    ERR {c['org']}/{c['name']} {e}")
