//! museum_hall.rs — Shared bestiary: real animals, habitats, how to walk them. (<100L)
use crate::json_min::esc;
use crate::living_shells::THRU;
use std::path::Path;
use std::time::{SystemTime, UNIX_EPOCH};

const HALL: &[(&str, &str, &str)] = &[("000", "museum", "/museum"), ("700", "cards", "/cards"), ("500", "bestiary", "/bestiary"), ("500", "campus", "/campus"), ("900", "inner", "/inner"), ("900", "outer", "/outer"), ("900", "history", "/history")];
const KING: &[(&str, &str, &str)] = &[("archaea", "ecoPrimals", "rust core"), ("springs", "syntheticChemistry", "the Springs"), ("amoeba", "protoKarya", "developer organisms"), ("gorilla", "amicusContra", "guerillaGorilla in action"), ("stand", "defendDetroit", "FIRST stand")];
const CAMP: &[(&str, &str, f64, f64, &str)] = &[
    ("addrc", "MSU ADDRC · Gonzales · tideGlass", 42.7226, -84.4748, "500"), ("wells", "Wells Hall · Anderson-QS", 42.7313, -84.4833, "500"),
    ("bean", "John Bean Building · land-sign", 42.7184, -84.5440, "900"), ("capitol", "Michigan State Capitol · TUEBOR", 42.7335, -84.5553, "300"),
    ("surf", "SURFACE NULL · crust pin", 42.6890292, -84.5431238, "900"),
];
/// id, role, dewey, kingdom, animal, habitat, lat, lon, how
const BEAST: &[(&str, &str, &str, &str, &str, &str, f64, f64, &str)] = &[
    ("biomeOS", "home OS", "600", "archaea", "gaia", "whole earth", 0.0, 0.0, "orchestrate compositions · NUCLEUS home"),
    ("bearDog", "identity", "100", "archaea", "bear", "mountains", 44.460, -110.83, "sign · keys · lineage · Yellowstone"),
    ("songBird", "drawbridge", "200", "archaea", "songbird", "forest", 46.560, -86.350, "TLS · mDNS · Pictured Rocks canopy"),
    ("squirrel", "# fragment", "400", "archaea", "squirrel", "canopy", 46.540, -86.320, "MCP fragment · tree to tree"),
    ("skunkBat", "immune", "500", "archaea", "bat", "cave", 37.187, -86.101, "defense · night patrol · Mammoth Cave"),
    ("toadStool", "hardware", "600", "archaea", "toad", "forest floor", 46.510, -86.290, "GPU · silicon · Chapel Rock duff"),
    ("coralReef", "colony", "500", "archaea", "coral", "reef", -18.287, 147.699, "shaders · colony · Great Barrier"),
    ("barraCuda", "hunt", "600", "archaea", "barracuda", "reef", -18.050, 147.500, "pure math hunt · f64 shaders"),
    ("wateringHole", "gossip pool", "200", "archaea", "elephant", "watering hole", 46.5434, -86.3097, "docs · registry · Grand Portal"),
    ("nestGate", "TRANS source", "200", "archaea", "nest", "canopy", 46.550, -86.340, "CAS store · never iframe HUD"),
    ("petalTongue", "render", "400", "archaea", "hummingbird", "meadow", 44.877, -86.059, "UI · Sleeping Bear flowers"),
    ("loamSpine", "permanence", "400", "archaea", "earthworm", "soil", 42.720, -84.550, "// path · loam ledger"),
    ("rhizoCrypt", "root crypto", "600", "archaea", "mycelium", "roots", 37.180, -86.100, "ephemeral DAG · underground"),
    ("sweetGrass", "ceremony", "700", "archaea", "bison", "prairie", 37.200, -96.600, "attribution · tallgrass"),
    ("bingoCube", "trust cube", "300", "archaea", "bee", "hive", 42.7335, -84.5553, "trust handshake · capitol hive"),
    ("swarmVine", "& query", "400", "archaea", "vine", "jungle", -3.465, -62.215, "& gossip · Amazon"),
    ("coralForge", "protein fold", "500", "springs", "coral polyp", "reef", -18.300, 147.700, "AlphaFold · commodity GPU"),
    ("hotSpring", "heat", "500", "springs", "thermophile", "hot spring", 44.460, -110.83, "Yellowstone plume"),
    ("airSpring", "air", "500", "springs", "swift", "sky", 44.500, -110.80, "air column over the caldera"),
    ("wetSpring", "water", "500", "springs", "otter", "river", 44.520, -110.70, "wet chemistry · river"),
    ("groundSpring", "ground", "500", "springs", "mole", "soil", 44.440, -110.85, "ground truth · earth"),
    ("primalSpring", "coordination", "500", "springs", "salmon", "source spring", 44.460, -110.83, "capability registry"),
    ("Gaia", "this book", "000", "amoeba", "earth", "crust", 42.6890, -84.5431, "the organism · walk HUD"),
    ("amoeba", "shapeshift", "500", "amoeba", "amoeba", "pond", 42.724, -84.480, "PNS shapeshift · Red Cedar"),
    ("cellMembrane", "skin", "100", "amoeba", "membrane", "shore", 42.733, -84.555, "secretory skin"),
    ("dromedary", "TLS proxy", "600", "amoeba", "camel", "desert", 23.885, 45.079, "HTTP reverse proxy · rust"),
    ("footPrint", "inner land-sign", "900", "amoeba", "wolf", "tracks", 42.6890, -84.5431, "local GIS · WLAN private"),
    ("tideGlass", "GPS gene-sign", "500", "amoeba", "anemone", "tide pool", 42.7226, -84.4748, "ADDRC · GPS4Drug"),
    ("esotericWebb", "rooms", "000", "amoeba", "spider", "web", 42.730, -84.480, "walk crushed trails as rooms"),
    ("sourDough", "starter", "500", "amoeba", "yeast", "culture", 42.731, -84.483, "scaffold a new primal"),
    ("guerillaGorilla", "method in action", "300", "gorilla", "gorilla", "forest", -1.470, 29.490, "methodology · Virunga"),
    ("clutch", "eats the graph", "300", "gorilla", "raptor", "nest", 42.331, -83.046, "eats detroit network · not the pages"),
    ("talos", "maze", "300", "gorilla", "minotaur", "labyrinth", 35.298, 25.163, "NP maze · Knossos"),
    ("publicRecord", "written record", "300", "stand", "eagle", "city", 42.331, -83.046, "506 md · keep the webpages"),
    ("detroit", "the locale", "300", "stand", "eagle", "city", 42.331, -83.046, "Cash for Kids 2 · detroit.primals.eco"),
    ("tuebor", "the buckler", "300", "stand", "eagle", "capitol", 42.7335, -84.5553, "WIDE defense · I will defend · tuebor.primals.eco"),
];
const CARD: &[(&str, &str, &str, &str)] = &[("ectoderm", "365 paintings eaten", "700", "/paintings"), ("hard-cards", "44 system cards", "700", "/cards"), ("organs", "living organ json", "000", "/museum"), ("campus", "MSU exhibits on GIS", "500", "/campus")];
fn n_dir(repo: &Path, d: &str) -> usize { std::fs::read_dir(repo.join(d)).ok().map(|rd| rd.count()).unwrap_or(0) }
fn org_of(k: &str) -> &'static str { KING.iter().find(|x| x.0 == k).map(|x| x.1).unwrap_or("ecoPrimals") }

pub fn json(repo: &Path) -> String {
    let paint = n_dir(repo, "paintings") + n_dir(repo, "data/paintings") + n_dir(repo, "static/paintings");
    let organs = n_dir(repo, "data/organs");
    let halls: Vec<String> = HALL.iter().map(|(n, k, u)| format!("{{\"dewey\":\"{n}\",\"name\":\"{k}\",\"href\":\"{u}\"}}")).collect();
    let kings: Vec<String> = KING.iter().map(|(id, org, hold)| format!("{{\"id\":\"{id}\",\"org\":\"{org}\",\"hold\":\"{hold}\",\"href\":\"https://github.com/{org}\"}}")).collect();
    let camp: Vec<String> = CAMP.iter().map(|(id, lab, lat, lon, n)| format!("{{\"id\":\"{id}\",\"label\":\"{}\",\"lat\":{lat},\"lon\":{lon},\"dewey\":\"{n}\",\"ring\":\"inner\"}}", esc(lab))).collect();
    let beast: Vec<String> = BEAST.iter().map(|(id, role, n, k, an, hab, lat, lon, how)| format!("{{\"id\":\"{id}\",\"role\":\"{role}\",\"dewey\":\"{n}\",\"kingdom\":\"{k}\",\"animal\":\"{an}\",\"habitat\":\"{hab}\",\"lat\":{lat},\"lon\":{lon},\"how\":\"{}\",\"href\":\"https://github.com/{}/{id}\",\"walk\":\"/bestiary#{id}\"}}", esc(how), org_of(k))).collect();
    let cards: Vec<String> = CARD.iter().map(|(id, lab, n, u)| format!("{{\"id\":\"{id}\",\"label\":\"{lab}\",\"dewey\":\"{n}\",\"href\":\"{u}\"}}")).collect();
    format!("{{\"ok\":true,\"organ\":\"museum\",\"law\":\"glossary is epitope · index is location · bestiary is the animal · habitat is place\",\"paintings\":{paint},\"organs\":{organs},\"halls\":[{}],\"kingdoms\":[{}],\"campus\":[{}],\"bestiary\":[{}],\"cards\":[{}],\"footprint\":{{\"inner\":{{\"role\":\"local crust · public MSU campus · WLAN private\",\"lat\":42.726,\"lon\":-84.50,\"zoom\":8.6,\"lives\":\"gardens/proto/footPrint\"}},\"outer\":{{\"role\":\"WAN GIS · NOAA · habitats of the bestiary\",\"lat\":20.0,\"lon\":20.0,\"zoom\":1.0,\"lives\":\"hud GIS\"}}}}}}", halls.join(","), kings.join(","), camp.join(","), beast.join(","), cards.join(","))
}

pub fn page(slug: &str) -> String {
    let v = SystemTime::now().duration_since(UNIX_EPOCH).map(|d| d.as_secs() / 20).unwrap_or(74);
    let seo = crate::seo_protocol::lead("hud.primals.eco", "/bestiary", "Bestiary · animals · habitats · how to walk", "bearDog in the mountains. songBird in the forest. Glossary and index of every primal.");
    let focus = match slug { "cards" => "cards", "bestiary" => "bestiary", "campus" => "campus", "inner" => "inner", "outer" => "outer", "family" | "siblings" | "orgs" => "family", _ => "all" };
    format!("<!DOCTYPE html><html lang='en'><head><meta charset='utf-8'><meta name='viewport' content='width=device-width,initial-scale=1'><title>Bestiary · {focus}</title>{seo}<link rel='stylesheet' href='/static/css/gaia-unify.css?v={v}'></head>\
<body>{THRU}<div id='sn-self-sort'></div><main class='gaia-shell' data-hall='{focus}'>\
<h1>Bestiary · animals of the mesh</h1>\
<p class='text-muted'>Each primal is a real animal in a real habitat. Glossary names it. Index locates it. GIS places it. How-to is the walk for the future.</p>\
<nav class='sn-self-wide'><b>halls</b><a class='grx-vbtn' href='/museum'>museum</a><a class='grx-vbtn' href='/family'>FAMILY</a><a class='grx-vbtn' href='/bestiary'>bestiary</a><a class='grx-vbtn' href='/history'>history</a><a class='grx-vbtn' href='/campus'>campus</a><a class='grx-vbtn' href='/senses#mesh'>GIS ↗</a></nav>\
<div id='sn-family'></div><div id='sn-halls'></div><div id='sn-kings'></div><div id='sn-cards'></div><div id='sn-bestiary'></div><div id='sn-campus'></div><div id='sn-print'></div></main>\
<script src='/static/js/redox/emitted/cogen-facets.js?v={v}'></script><script src='/static/js/redox/emitted/museum-hall.js?v={v}'></script><script src='/static/js/redox/emitted/tube-feet.js?v={v}'></script></body></html>")
}
