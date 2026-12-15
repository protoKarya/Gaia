"""Build a public reading supplement from pinned sporePrint metadata. No source code runs."""
import argparse
import hashlib
import io
import json
from pathlib import Path
import re
import subprocess
import tomllib
import zipfile

PIN = "9347be57e21ffbcd7df47df8df815d400b72a0b2"
ORIGIN = "https://protokarya.github.io/sporePrint/"
# These are reviewed reading lists. Their order also defines the suggested next works.
SHELVES = {
    "Water and soil": {
        "lab/notebooks": "001- 002- 004- 006- 007- 008- 009- 017- 018- 019- 021- 023- 031- 033- 034- 035- 049- 050- 051- 081- exp-022- exp-023- exp-024- exp-029- soil-anderson-geometry 05-soil-",
        "science": "06-notill- 08-npu-",
        "data": "agriculture environmental",
        "lab": "airspring-validation-summary",
        "lab/spores": "airspring-agricultural-meteorology",
    },
    "Physics and materials": {
        "lab/notebooks": "01-semf- 02-yukawa- 03-sarkas- 04-ttm- 05-physics- 05-stanton- 07-quenched- 08-dynamical- 09-abelian- 10-spectral- 11-gradient- 12-plasma- exp-008- exp-009- exp-012- exp-018- exp-020- exp-021-",
        "science": "07-sovereign- 10-dynamical- 134-the-iron- 40-energy- 46-inverse-",
        "data": "nuclear-physics analytical-chemistry",
        "lab": "hotspring-validation-summary hotspring-phase-b-evidence",
        "lab/spores": "hotspring-compchem-guidestone",
    },
    "Measurement and uncertainty": {
        "lab/notebooks": "05-measurement- exp-001- exp-002- exp-003- exp-005- exp-007- exp-013- exp-015- exp-019- exp-025- exp-026- exp-027- exp-028-",
        "lab": "groundspring-validation-summary",
        "guidestone": "cross-substrate-validation verification-protocol",
        "science": "69-the-chain- 70-falsification-",
    },
    "Computing and simulation": {
        "science": "14-sovereign- 15-precision- 19-games- 24-all- 25-self- 26-neuromorphic- 27-nature- 28-primal- 29-heterogeneous- 64-boundary- 137-the-rust-",
        "lab/notebooks": "01-composition- 02-benchmark- 05-primal- 06-surrogate- paper-015-",
        "lab": "neuralspring-validation-summary primalspring-validation-summary nestgate-validation-summary biomeos-validation-summary",
        "lab/spores": "neuralspring-ml-surrogates",
        "lab/springs": "airspring groundspring hotspring ludospring neuralspring primalspring",
    },
    "Games and perception": {
        "science": "11-bingocube- 17-game- 18-rpgpt- 53-focal- 54-zoom- 55-rotation- 58-tufte- 63-constants- 75-membrane- 76-the-mirror- 88-geodesic- 89-klein- 94-the-blink- 129-the-arena 130-the-voice 136-the-compound-",
        "lab/spores": "ludospring-game-science",
        "architecture": "ecosystem-visualization",
    },
    "Provenance and publication": {
        "architecture": "composition-patterns composition-pipeline ecosystem-architecture evidence-snapshot foundation-connection guidestone-publication renvois-knowledge-topology",
        "guidestone": "deployable-artifact-standard deployment-artifacts lithospore-artifact",
        "lab": "lithospore provenance-pipeline",
        "science": "21-sovereign- 35-process- cross-spring-evidence-map",
        "methodology": "knowledge-commons-targets sovereign-publication",
        "data": "provenance",
    },
    "Thesis": {"thesis": "00- 01- 02- 03- 04- 05- 06- 07- 08- 09- 10- 11- 12- 13- 14- 15- 16- references"},
    "Essays": {"philosophy": "discovery-is-local fossil-lineage sovereign-science the-entrusted-earth the-first-tool the-human-search the-knowledge-numeric the-lossy-channel the-mobility-edge the-orthogonal-synthesis the-whale-fall"},
}
KINDS = {"lab/notebooks":"Notebook", "lab/spores":"Gallery", "lab/springs":"Spring",
         "thesis":"Thesis", "science":"Paper", "lab":"Lab report", "guidestone":"Guide",
         "architecture":"Architecture", "methodology":"Method", "data":"Data catalog", "philosophy":"Essay"}


def build(repo):
    raw = subprocess.check_output(["git","-C",str(repo),"archive","--format=zip",PIN,"content"])
    pages = {}
    with zipfile.ZipFile(io.BytesIO(raw)) as archive:
        for name in sorted(archive.namelist()):
            if not name.endswith(".md") or name.endswith("_index.md"):
                continue
            folder, stem = name[8:-3].rsplit("/",1) if "/" in name[8:] else ("","")
            if folder not in KINDS:
                continue
            source = archive.read(name)
            if not source.startswith(b"+++"):
                continue
            page = tomllib.loads(source.decode("utf8").split("+++",2)[1])
            if page.get("draft") or page.get("render") is False:
                continue
            slug = page.get("slug",stem.lower().replace("_","-"))
            if not re.fullmatch("[a-z0-9-]+",slug):
                continue
            key = folder+"/"+slug
            if key in pages:
                raise ValueError("duplicate slug "+key)
            pages[key] = page
    works = {}
    for topic, folders in SHELVES.items():
        for folder, prefixes in folders.items():
            for prefix in prefixes.split():
                keys = [k for k in pages if k.rsplit("/",1)[0]==folder and
                        (k.startswith(folder+"/"+prefix) if prefix.endswith("-") else k==folder+"/"+prefix)]
                if not keys:
                    raise ValueError("unresolved selector "+folder+"/"+prefix)
                for key in keys:
                    if key in works:
                        raise ValueError("duplicate entry "+key)
                    page = pages[key]
                    scope = " ".join(page.get("description","").split())
                    works[key] = dict(id="sp-"+hashlib.sha256(key.encode()).hexdigest()[:16],
                        title=page["title"].strip(), href=ORIGIN+key+"/", kind=KINDS[folder],
                        topic=topic, scope=scope if len(scope)<=320 else scope[:317].rsplit(" ",1)[0]+"…")
    return dict(revision=PIN,works=list(works.values()))


if __name__=="__main__":
    parser=argparse.ArgumentParser()
    parser.add_argument("repo",type=Path)
    parser.add_argument("output",type=Path)
    args=parser.parse_args()
    catalog=build(args.repo)
    args.output.write_bytes((json.dumps(catalog,ensure_ascii=False,separators=(",",":"))+"\n").encode())
    print(len(catalog["works"]), "titles")
