#!/usr/bin/env python3
"""
Fill Kenshi map from Kenshi Wiki + cross-triangulate celestial bodies.
Ganymede stays anchored in real Jovian orbit (Wikipedia/JPL SMA · AU).
Source: https://kenshi.fandom.com/wiki/Kenshi_Wiki (CC BY-SA labels/blurbs).
"""
from __future__ import annotations

import json
import math
import re
from datetime import datetime, timezone
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
PLATE = ROOT / "gardens" / "proto" / "footPrint" / "public" / "data" / "game" / "kenshi-plate.json"
WORLD = ROOT / "data" / "reality" / "kenshi-world.geojson"
PHYS = ROOT / "data" / "reality" / "jovian-phys.json"
OUT_WIKI = ROOT / "data" / "reality" / "kenshi-wiki-fill.geojson"
OUT_TRI = ROOT / "data" / "reality" / "kenshi-celestial-tri.geojson"
OUT_WORLD = WORLD
PUBLIC_REALITY = ROOT / "gardens" / "proto" / "footPrint" / "public" / "data" / "reality"

WIKI = "https://kenshi.fandom.com/wiki"
AU_KM = 149597870.7

# Day face on Ganymede (Leaflet-safe)
DAY = {"west": 171.0, "east": 179.5, "south": 25.5, "north": 34.5}
ZX_MAX, ZY_MAX = 45.0, 55.0

# Faction → celestial body for cross-triangulation (Kenshi sky = Jovian moons)
FACTION_SKY = {
    "Holy Nation": "io",
    "Holy Nation Outlaws": "io",
    "Shek Kingdom": "europa",
    "United Cities": "callisto",
    "Tech Hunters": "amalthea",
    "Machinists": "amalthea",
    "The Swamp": "himalia",
    "Swampers": "himalia",
    "Western Hive": "europa",
    "Southern Hive": "europa",
    "Skeletons": "callisto",
    "Cannibals": "amalthea",
    "Anti Slavers": "ganymede",
    "Mongrel": "europa",
    "Traders Guild": "callisto",
    "Flotsam Ninjas": "io",
    "Deadcat": "amalthea",
    "Second Empire": "callisto",
}

# Wiki major towns — blurbs distilled from Major_Towns page
WIKI_MAJORS = {
    "Bad Teeth": {
        "faction": "Holy Nation",
        "region": "Okran's Pride / Skinner's Roam pass",
        "blurb": "Fortress city guarding the mountain pass between Okran's Pride and Skinner's Roam.",
        "zx": 18.0,
        "zy": 29.0,
    },
    "Blister Hill": {
        "faction": "Holy Nation",
        "region": "Holy Nation capital",
        "blurb": "Capital of the Holy Nation and seat of Holy Lord Phoenix.",
        "zx": 17.0,
        "zy": 27.0,
    },
    "Stack": {
        "faction": "Holy Nation",
        "region": "Edge of Holy Nation",
        "blurb": "Large town on the edge of Holy Nation territory near Western Hive and The Hub.",
        "zx": 19.0,
        "zy": 30.0,
    },
    "Admag": {
        "faction": "Shek Kingdom",
        "region": "Stenn Desert",
        "blurb": "Shek capital and home of the Stone Golem, northern Stenn Desert.",
        "zx": 17.0,
        "zy": 36.0,
    },
    "Squin": {
        "faction": "Shek Kingdom",
        "region": "Border Zone",
        "blurb": "Town nestled in a narrow canyon in the western Border Zone.",
        "zx": 18.0,
        "zy": 35.0,
    },
    "Drifter's Last": {
        "faction": "United Cities",
        "region": "The Hook",
        "blurb": "Large UC town in The Hook with surrounding farms.",
        "zx": 12.0,
        "zy": 42.0,
    },
    "Catun": {
        "faction": "United Cities",
        "region": "Bonefields",
        "blurb": "City in Bonefields; Catun Scrapmasters weapons shop.",
        "zx": 22.0,
        "zy": 38.0,
    },
    "Clownsteady": {
        "faction": "United Cities",
        "region": "The Hook",
        "blurb": "Compact UC town in the southwest Hook.",
        "zx": 10.0,
        "zy": 44.0,
    },
    "Bark": {
        "faction": "United Cities",
        "region": "The Great Desert",
        "blurb": "Coastal UC city in The Great Desert.",
        "zx": 30.0,
        "zy": 28.0,
    },
    "Brink": {
        "faction": "United Cities",
        "region": "Stormgap Coast",
        "blurb": "City on the western side of Stormgap Coast.",
        "zx": 28.0,
        "zy": 24.0,
    },
    "Sho-Battai": {
        "faction": "United Cities",
        "region": "The Great Desert",
        "blurb": "UC city in the central Great Desert.",
        "zx": 32.0,
        "zy": 30.0,
    },
    "Stoat": {
        "faction": "United Cities",
        "region": "The Great Desert",
        "blurb": "UC city in the south-western Great Desert.",
        "zx": 27.0,
        "zy": 33.0,
    },
    "Heft": {
        "faction": "United Cities",
        "region": "The Great Desert",
        "blurb": "Capital of the United Cities; home of Emperor Tengu.",
        "zx": 28.0,
        "zy": 34.0,
    },
    "Heng": {
        "faction": "United Cities",
        "region": "Heng",
        "blurb": "Fortified trading city on a rocky plateau south of the Great Desert.",
        "zx": 30.0,
        "zy": 35.0,
    },
    "Black Scratch": {
        "faction": "Tech Hunters",
        "region": "The Outlands",
        "blurb": "Home of the Great Library at the base of an ancient tower.",
        "zx": 35.0,
        "zy": 40.0,
    },
    "Flats Lagoon": {
        "faction": "Tech Hunters",
        "region": "Flats Lagoon",
        "blurb": "Tech Hunter fortress on an abandoned offshore platform.",
        "zx": 24.0,
        "zy": 28.0,
    },
    "Mourn": {
        "faction": "Tech Hunters",
        "region": "Bonefields",
        "blurb": "Ruined former UC mining town; Great White Gorillo in the central ruin.",
        "zx": 23.0,
        "zy": 39.0,
    },
    "World's End": {
        "faction": "Tech Hunters",
        "region": "Northern Holy Nation mountains",
        "blurb": "University of Machinists high in the northern mountains.",
        "zx": 25.0,
        "zy": 22.0,
    },
    "The Hub": {
        "faction": "Holy Nation Outlaws",
        "region": "Border Zone",
        "blurb": "Ruin-town of Holy Nation Outlaws; start for Wanderer / Retired Soldier.",
        "zx": 20.0,
        "zy": 32.5,
    },
    "Mongrel": {
        "faction": "Mongrel",
        "region": "Fog Islands",
        "blurb": "Sole Mongrel city in the Fog Islands, guarded against Fogmen.",
        "zx": 21.0,
        "zy": 26.0,
    },
    "Shark": {
        "faction": "The Swamp",
        "region": "The Swamp",
        "blurb": "Swamp capital; Hounds lead five gangs.",
        "zx": 22.0,
        "zy": 40.0,
    },
    "Spring": {
        "faction": "Anti Slavers",
        "region": "Stobe's Gamble",
        "blurb": "Major town in Stobe's Gamble; home of the Anti Slavers.",
        "zx": 26.0,
        "zy": 36.0,
    },
    "Black Desert City": {
        "faction": "Skeletons",
        "region": "Deadlands",
        "blurb": "Skeleton city in acid Deadlands; Robotics Shop and Scraphouse.",
        "zx": 22.0,
        "zy": 30.0,
    },
    "Rebirth": {
        "faction": "Holy Nation",
        "region": "Rebirth",
        "blurb": "Holy Nation slave camp — mark zero for many starts.",
        "zx": 15.0,
        "zy": 28.0,
    },
    "Last Stand": {
        "faction": "Shek Kingdom",
        "region": "Stenn Desert",
        "blurb": "Shek Kingdom holdout.",
        "zx": 16.0,
        "zy": 37.0,
    },
    "Cannibal Capital": {
        "faction": "Cannibals",
        "region": "Cannibal Plains",
        "blurb": "Largest Cannibal location; fallen home of Deadcat.",
        "zx": 14.0,
        "zy": 18.0,
    },
    "Cat-Lon's Exile": {
        "faction": "Second Empire",
        "region": "Ashlands",
        "blurb": "Ruin holdout of Cat-Lon and the Second Empire.",
        "zx": 38.0,
        "zy": 48.0,
    },
}

# Zones (spawn areas) — approximate centers for fill
ZONE_CENTERS = {
    "Border Zone": (20, 33),
    "Okran's Pride": (17, 28),
    "Skinner's Roam": (19, 31),
    "Stenn Desert": (16, 36),
    "The Great Desert": (30, 30),
    "The Hook": (11, 43),
    "Bonefields": (22, 38),
    "Fog Islands": (21, 26),
    "The Swamp": (22, 40),
    "Deadlands": (22, 30),
    "Ashlands": (38, 48),
    "Cannibal Plains": (14, 18),
    "Vain": (12, 34),
    "Dreg": (10, 32),
    "Shem": (24, 34),
    "Stobe's Gamble": (26, 36),
    "Stobe's Garden": (28, 38),
    "The Outlands": (35, 40),
    "Flats Lagoon": (24, 28),
    "Stormgap Coast": (28, 24),
    "Heng": (30, 35),
    "Rebirth": (15, 28),
    "Hidden Forest": (18, 22),
    "Floodlands": (14, 24),
    "Spider Plains": (8, 40),
    "Shun": (9, 45),
    "Venge": (34, 42),
    "The Black Desert": (22, 30),
    "Leviathan Coast": (32, 18),
    "Northern Coast": (26, 16),
    "Arm of Okran": (16, 26),
    "Okran's Valley": (15, 27),
    "Sinkuun": (28, 20),
    "Howler Maze": (31, 33),
    "The Pits": (36, 44),
    "Purple Sands": (34, 28),
    "Grey Desert": (33, 36),
    "Burning Forest": (16, 34),
    "The Shrieking Forest": (18, 36),
    "Gut": (20, 42),
    "Arach": (6, 38),
    "Iron Valleys": (14, 20),
    "Watcher's Rim": (36, 22),
    "Wend": (20, 20),
    "Greenbeach": (30, 40),
    "The Crags": (29, 39),
    "The Crater": (8, 46),
    "The Eye": (33, 29),
    "The Grid": (37, 46),
    "Sonorous Dark": (36, 50),
    "High Bonefields": (24, 40),
    "South Wetlands": (10, 48),
    "Fishman Island": (20, 48),
    "Forbidden Isle": (22, 14),
    "Darkfinger": (18, 16),
    "Spine Canyon": (19, 17),
    "Bast": (27, 18),
    "Skimsands": (29, 26),
    "Sniper Valley": (25, 32),
    "Royal Valley": (24, 46),
    "Greyshelf": (38, 36),
    "Obedience": (16, 30),
    "Okran's Gulf": (15, 25),
    "Cheaters Run": (12, 28),
    "Berserker Country": (15, 38),
    "The Iron Trail": (12, 16),
    "The Unwanted Zone": (40, 40),
    "Islands of None": (42, 42),
    "None Coast": (40, 30),
    "Raptor Island": (26, 48),
    "Sonorous Junk Reef": (34, 52),
    "Purple Sands": (34, 28),
}


def wiki_slug(name: str) -> str:
    s = name.replace(" ", "_").replace("'", "%27")
    return f"{WIKI}/{s}"


def zone_to_lonlat(zx: float, zy: float) -> tuple[float, float]:
    lon = DAY["west"] + (zx / ZX_MAX) * (DAY["east"] - DAY["west"])
    lat = DAY["south"] + (zy / ZY_MAX) * (DAY["north"] - DAY["south"])
    return lon, lat


def slug_id(name: str) -> str:
    return re.sub(r"[^a-z0-9]+", "-", name.lower()).strip("-")


def main() -> None:
    plate = json.loads(PLATE.read_text(encoding="utf-8"))
    world = json.loads(WORLD.read_text(encoding="utf-8"))
    phys = json.loads(PHYS.read_text(encoding="utf-8"))
    ts = datetime.now(timezone.utc).isoformat()

    # Existing town zx/zy from world
    known: dict[str, dict] = {}
    for f in world["features"]:
        p = f.get("properties") or {}
        if p.get("kind") == "kenshi-town" and p.get("name"):
            known[str(p["name"])] = {
                "zx": p.get("zx"),
                "zy": p.get("zy"),
                "faction": p.get("faction"),
                "lonlat": f["geometry"]["coordinates"],
            }

    # Orrery moon seats from phys map scale
    jlon = float(phys["map_scale"]["jupiter_lon"])
    jlat = float(phys["map_scale"]["jupiter_lat"])
    g_r = float(phys["map_scale"]["ganymede_map_radius_deg"])
    gan = next(m for m in phys["moons"] if m["id"] == "ganymede")
    gan_sma = float(gan["semi_major_km"])
    callisto = next(m for m in phys["moons"] if m["id"] == "callisto")

    def moon_lonlat(mid: str) -> tuple[float, float, dict]:
        m = next(x for x in phys["moons"] if x["id"] == mid)
        sma = float(m["semi_major_km"])
        if m["group"] == "irregular":
            callisto_r = g_r * (float(callisto["semi_major_km"]) / gan_sma)
            ratio = sma / float(callisto["semi_major_km"])
            r = callisto_r + math.log10(max(ratio, 1.0)) * 6.0
        else:
            r = g_r * (sma / gan_sma)
        incl = float(m.get("inclination_deg") or 0)
        lat = jlat + math.sin(math.radians(incl * 8.0)) * (r * 0.08)
        return jlon + r, lat, m

    moons_ll = {m["id"]: moon_lonlat(m["id"]) for m in phys["moons"]}
    gan_lon, gan_lat, _ = moons_ll["ganymede"]

    wiki_feats: list[dict] = []
    tri_feats: list[dict] = []
    placed_names: set[str] = set()

    def place_town(
        name: str,
        faction: str,
        region: str | None,
        kind: str,
        blurb: str | None,
        zx: float | None,
        zy: float | None,
    ) -> None:
        if name in placed_names:
            return
        if zx is None or zy is None:
            if name in known and known[name].get("zx") is not None:
                zx = float(known[name]["zx"])
                zy = float(known[name]["zy"])
            elif name in WIKI_MAJORS:
                zx = float(WIKI_MAJORS[name]["zx"])
                zy = float(WIKI_MAJORS[name]["zy"])
            elif region and region in ZONE_CENTERS:
                zx, zy = ZONE_CENTERS[region]
            else:
                # hash scatter inside day face so every label lands
                h = abs(hash(name)) % 1000
                zx = 8 + (h % 30)
                zy = 18 + ((h // 30) % 30)
        assert zx is not None and zy is not None
        lon, lat = zone_to_lonlat(float(zx), float(zy))
        body = FACTION_SKY.get(faction, "ganymede")
        m_lon, m_lat, m = moons_ll[body]
        sma_au = float(m["semi_major_km"]) / AU_KM
        dist_from_gan_km = abs(float(m["semi_major_km"]) - gan_sma)

        props = {
            "id": f"wiki-town-{slug_id(name)}",
            "name": name,
            "kind": "kenshi-town",
            "life": "town",
            "faction": faction,
            "region": region,
            "town_kind": kind,
            "zx": zx,
            "zy": zy,
            "wiki": wiki_slug(name),
            "wiki_source": f"{WIKI}/Major_Towns",
            "blurb": blurb,
            "moon": "ganymede",
            "celestial_anchor": body,
            "celestial_name": m["name"].split("·")[0].strip(),
            "celestial_au": round(sma_au, 6),
            "range_from_ganymede_km": round(dist_from_gan_km, 1),
            "layer": "kenshi-wiki",
            "license": "CC BY-SA 3.0 Kenshi Wiki (labels/blurbs)",
        }
        wiki_feats.append(
            {
                "type": "Feature",
                "geometry": {"type": "Point", "coordinates": [lon, lat]},
                "properties": props,
            }
        )
        # Triangulation: town → Ganymede heart → celestial body
        tri_feats.append(
            {
                "type": "Feature",
                "geometry": {
                    "type": "LineString",
                    "coordinates": [[lon, lat], [gan_lon, gan_lat], [m_lon, m_lat]],
                },
                "properties": {
                    "id": f"tri-{slug_id(name)}-{body}",
                    "name": f"{name} ⇄ Ganymede ⇄ {m['name'].split('·')[0].strip()}",
                    "kind": "celestial-tri",
                    "town": name,
                    "faction": faction,
                    "anchor": body,
                    "semi_major_au": round(sma_au, 6),
                    "range_from_ganymede_km": round(dist_from_gan_km, 1),
                    "law": "Cross-triangulate Kenshi locale through Ganymede orbital seat to Jovian sibling",
                    "layer": "kenshi-celestial-tri",
                },
            }
        )
        placed_names.add(name)

    # 1) Wiki majors first
    for name, meta in WIKI_MAJORS.items():
        place_town(
            name,
            str(meta["faction"]),
            str(meta.get("region")),
            "major",
            str(meta.get("blurb")),
            float(meta["zx"]),
            float(meta["zy"]),
        )

    # 2) Plate cities (all labels)
    for c in plate.get("layers", {}).get("cities", {}).get("features", []):
        name = str(c.get("label") or "")
        if not name:
            continue
        place_town(
            name,
            str(c.get("faction") or "Unknown"),
            c.get("region"),
            str(c.get("kind") or "minor"),
            None,
            None,
            None,
        )

    # 3) Zones as region pads
    for zname, (zx, zy) in ZONE_CENTERS.items():
        lon, lat = zone_to_lonlat(zx, zy)
        wiki_feats.append(
            {
                "type": "Feature",
                "geometry": {"type": "Point", "coordinates": [lon, lat]},
                "properties": {
                    "id": f"wiki-zone-{slug_id(zname)}",
                    "name": zname,
                    "kind": "kenshi-zone",
                    "life": "zone",
                    "zx": zx,
                    "zy": zy,
                    "wiki": wiki_slug(zname.replace(" (Zone)", "")),
                    "wiki_source": f"{WIKI}/Category:Zones",
                    "moon": "ganymede",
                    "layer": "kenshi-wiki",
                    "license": "CC BY-SA 3.0 Kenshi Wiki",
                },
            }
        )

    # 4) Factions (anchors at capital / first town)
    faction_caps = {
        "Holy Nation": "Blister Hill",
        "Shek Kingdom": "Admag",
        "United Cities": "Heft",
        "Tech Hunters": "World's End",
        "Western Hive": None,
        "The Swamp": "Shark",
        "Anti Slavers": "Spring",
        "Skeletons": "Black Desert City",
        "Mongrel": "Mongrel",
        "Cannibals": "Cannibal Capital",
        "Holy Nation Outlaws": "The Hub",
        "Second Empire": "Cat-Lon's Exile",
        "Traders Guild": "Heng",
        "Flotsam Ninjas": None,
    }
    for fac, cap in faction_caps.items():
        body = FACTION_SKY.get(fac, "ganymede")
        m_lon, m_lat, m = moons_ll[body]
        if cap and cap in placed_names:
            town = next(f for f in wiki_feats if f["properties"].get("name") == cap)
            lon, lat = town["geometry"]["coordinates"]
        else:
            # Western Hive ≈ Vain
            lon, lat = zone_to_lonlat(12, 34) if "Hive" in fac else zone_to_lonlat(20, 32)
        wiki_feats.append(
            {
                "type": "Feature",
                "geometry": {"type": "Point", "coordinates": [lon, lat]},
                "properties": {
                    "id": f"wiki-faction-{slug_id(fac)}",
                    "name": fac,
                    "kind": "kenshi-faction",
                    "life": "faction",
                    "capital": cap,
                    "wiki": wiki_slug(fac),
                    "wiki_source": f"{WIKI}/Factions",
                    "celestial_anchor": body,
                    "celestial_name": m["name"].split("·")[0].strip(),
                    "moon": "ganymede",
                    "layer": "kenshi-wiki",
                    "license": "CC BY-SA 3.0 Kenshi Wiki",
                },
            }
        )
        tri_feats.append(
            {
                "type": "Feature",
                "geometry": {
                    "type": "LineString",
                    "coordinates": [[lon, lat], [gan_lon, gan_lat], [m_lon, m_lat]],
                },
                "properties": {
                    "id": f"tri-faction-{slug_id(fac)}-{body}",
                    "name": f"{fac} ⇄ Ganymede ⇄ {m['name'].split('·')[0].strip()}",
                    "kind": "celestial-tri",
                    "faction": fac,
                    "anchor": body,
                    "layer": "kenshi-celestial-tri",
                },
            }
        )

    # 5) Ganymede orbital geo-anchor (real Jovian orbit — not Earth GEO)
    jup = phys["jupiter"]
    tri_feats.append(
        {
            "type": "Feature",
            "geometry": {
                "type": "LineString",
                "coordinates": [
                    [float(jup["map"]["lon"]), float(jup["map"]["lat"])],
                    [gan_lon, gan_lat],
                ],
            },
            "properties": {
                "id": "ganymede-jovian-orbit-anchor",
                "name": "Ganymede geometric orbit anchor",
                "kind": "orbit-anchor",
                "law": "Ganymede (Kenshi) locked in real Jovian orbit — tidally locked · not Earth GEO",
                "semi_major_km": gan_sma,
                "semi_major_au": round(gan_sma / AU_KM, 6),
                "semi_major_rj": gan.get("semi_major_rj"),
                "period_d": gan.get("period_d"),
                "diameter_km": gan.get("diameter_km"),
                "tidal_lock": True,
                "parent": "jupiter",
                "parent_au": jup["semi_major_au"],
                "source": "Wikipedia Galilean moons / Jupiter",
                "layer": "kenshi-celestial-tri",
            },
        }
    )

    # Write wiki fill
    wiki_doc = {
        "type": "FeatureCollection",
        "name": "kenshi-wiki-fill",
        "meta": {
            "ts": ts,
            "principle": "REAL Kenshi Wiki → Ganymede day face · cross-tri to Jovian moons",
            "wiki": WIKI,
            "license": "CC BY-SA 3.0 Kenshi Wiki (labels + distilled blurbs)",
            "towns": len(placed_names),
            "zones": len(ZONE_CENTERS),
            "factions": len(faction_caps),
            "features": len(wiki_feats),
            "moon": "ganymede",
            "orbit": {
                "semi_major_km": gan_sma,
                "semi_major_au": round(gan_sma / AU_KM, 6),
                "period_d": gan.get("period_d"),
                "tidal_lock": True,
            },
            "faction_sky": FACTION_SKY,
        },
        "features": wiki_feats,
    }
    OUT_WIKI.write_text(json.dumps(wiki_doc, indent=2) + "\n", encoding="utf-8")

    tri_doc = {
        "type": "FeatureCollection",
        "name": "kenshi-celestial-tri",
        "meta": {
            "ts": ts,
            "principle": "Cross-triangulate Kenshi locales through Ganymede orbital seat to Jupiter moons",
            "edges": len(tri_feats),
            "phys": "/data/reality/jovian-phys.json",
        },
        "features": tri_feats,
    }
    OUT_TRI.write_text(json.dumps(tri_doc, indent=2) + "\n", encoding="utf-8")

    # Fold wiki towns into kenshi-world (replace old kenshi-town / keep geometry stack)
    keep = [
        f
        for f in world["features"]
        if f.get("properties", {}).get("kind")
        not in {"kenshi-town", "kenshi-zone", "kenshi-faction"}
        and not str(f.get("properties", {}).get("layer", "")).startswith("kenshi-wiki")
    ]
    # Prefer wiki fill towns/zones/factions
    world["features"] = keep + wiki_feats
    world["meta"] = {
        **world.get("meta", {}),
        "ts": ts,
        "wiki": WIKI,
        "wiki_fill": "/data/reality/kenshi-wiki-fill.geojson",
        "celestial_tri": "/data/reality/kenshi-celestial-tri.geojson",
        "wiki_towns": len(placed_names),
        "principle": "REAL Kenshi Wiki on Ganymede day face · cross-tri Jovian orbit",
    }
    OUT_WORLD.write_text(json.dumps(world) + "\n", encoding="utf-8")

    # Sync public copies
    PUBLIC_REALITY.mkdir(parents=True, exist_ok=True)
    for src in (OUT_WIKI, OUT_TRI, OUT_WORLD, PHYS):
        (PUBLIC_REALITY / src.name).write_text(src.read_text(encoding="utf-8"), encoding="utf-8")

    print(f"wiki towns placed: {len(placed_names)}")
    print(f"wiki features: {len(wiki_feats)}")
    print(f"tri edges: {len(tri_feats)}")
    print(f"wrote {OUT_WIKI}")
    print(f"wrote {OUT_TRI}")
    print(f"updated {OUT_WORLD}")


if __name__ == "__main__":
    main()
