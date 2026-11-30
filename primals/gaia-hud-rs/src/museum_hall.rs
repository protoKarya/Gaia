//! museum_hall.rs — Shared bestiary. Archaea · Springs · Amoeba · Gorilla · FIRST stand. (<100L)
use crate::json_min::esc;
use crate::living_shells::THRU;
use std::path::Path;
use std::time::{SystemTime, UNIX_EPOCH};

const HALL: &[(&str, &str, &str)] = &[
    ("000", "museum", "/museum"), ("700", "cards", "/cards"), ("500", "bestiary", "/bestiary"),
    ("500", "campus", "/campus"), ("900", "inner", "/inner"), ("900", "outer", "/outer"),
];
const KING: &[(&str, &str, &str)] = &[
    ("archaea", "ecoPrimals", "rust core"),
    ("springs", "syntheticChemistry", "the Springs"),
    ("amoeba", "protoKarya", "developer organisms"),
    ("gorilla", "amicusContra", "guerillaGorilla in action"),
    ("stand", "defendDetroit", "FIRST stand"),
];
const CAMP: &[(&str, &str, f64, f64, &str)] = &[
    ("addrc", "MSU ADDRC · Gonzales · tideGlass", 42.7226, -84.4748, "500"),
    ("wells", "Wells Hall · Anderson-QS", 42.7313, -84.4833, "500"),
    ("bean", "John Bean Building · land-sign", 42.7184, -84.5440, "900"),
    ("capitol", "Michigan State Capitol · TUEBOR", 42.7335, -84.5553, "300"),
    ("surf", "SURFACE NULL · crust pin", 42.6890292, -84.5431238, "900"),
];
const BEAST: &[(&str, &str, &str, &str)] = &[
    ("biomeOS", "home OS", "600", "archaea"), ("petalTongue", "render", "400", "archaea"),
    ("bearDog", "identity", "100", "archaea"), ("songBird", "drawbridge", "200", "archaea"),
    ("squirrel", "# fragment", "400", "archaea"), ("nestGate", "TRANS source", "200", "archaea"),
    ("rhizoCrypt", "root crypto", "600", "archaea"), ("loamSpine", "// path", "400", "archaea"),
    ("coralReef", "colony", "500", "archaea"), ("barraCuda", "hunt", "600", "archaea"),
    ("bingoCube", "trust cube", "300", "archaea"), ("skunkBat", "immune", "500", "archaea"),
    ("swarmVine", "& query", "400", "archaea"), ("sweetGrass", "ceremony", "700", "archaea"),
    ("toadStool", "hardware", "600", "archaea"), ("wateringHole", "gossip pool", "200", "archaea"),
    ("coralForge", "protein fold", "500", "springs"), ("airSpring", "air", "500", "springs"),
    ("groundSpring", "ground", "500", "springs"), ("hotSpring", "heat", "500", "springs"),
    ("wetSpring", "water", "500", "springs"), ("primalSpring", "coordination", "500", "springs"),
    ("Gaia", "this book", "000", "amoeba"), ("amoeba", "shapeshift", "500", "amoeba"),
    ("cellMembrane", "skin", "100", "amoeba"), ("dromedary", "TLS proxy", "600", "amoeba"),
    ("sourDough", "starter", "500", "amoeba"), ("footPrint", "inner land-sign", "900", "amoeba"),
    ("tideGlass", "GPS gene-sign", "500", "amoeba"), ("esotericWebb", "rooms", "000", "amoeba"),
    ("guerillaGorilla", "method in action", "300", "gorilla"), ("clutch", "eats the graph", "300", "gorilla"),
    ("talos", "maze", "300", "gorilla"), ("scyBorg", "license", "300", "gorilla"),
    ("publicRecord", "written record", "300", "stand"), ("detroit", "Cash for Kids 2", "300", "stand"),
    ("tuebor", "I will defend", "300", "stand"),
];
const CARD: &[(&str, &str, &str, &str)] = &[
    ("ectoderm", "365 paintings eaten", "700", "/paintings"),
    ("hard-cards", "44 system cards", "700", "/cards"),
    ("organs", "living organ json", "000", "/museum"),
    ("campus", "MSU exhibits on GIS", "500", "/campus"),
];

fn n_dir(repo: &Path, d: &str) -> usize { std::fs::read_dir(repo.join(d)).ok().map(|rd| rd.count()).unwrap_or(0) }
fn org_of(k: &str) -> &'static str { KING.iter().find(|x| x.0 == k).map(|x| x.1).unwrap_or("ecoPrimals") }

pub fn json(repo: &Path) -> String {
    let paint = n_dir(repo, "paintings") + n_dir(repo, "data/paintings") + n_dir(repo, "static/paintings");
    let organs = n_dir(repo, "data/organs");
    let halls: Vec<String> = HALL.iter().map(|(n, k, u)| format!("{{\"dewey\":\"{n}\",\"name\":\"{k}\",\"href\":\"{u}\"}}")).collect();
    let kings: Vec<String> = KING.iter().map(|(id, org, hold)| format!("{{\"id\":\"{id}\",\"org\":\"{org}\",\"hold\":\"{hold}\",\"href\":\"https://github.com/{org}\"}}")).collect();
    let camp: Vec<String> = CAMP.iter().map(|(id, lab, lat, lon, n)| format!("{{\"id\":\"{id}\",\"label\":\"{}\",\"lat\":{lat},\"lon\":{lon},\"dewey\":\"{n}\",\"ring\":\"inner\"}}", esc(lab))).collect();
    let beast: Vec<String> = BEAST.iter().map(|(id, role, n, k)| format!("{{\"id\":\"{id}\",\"role\":\"{role}\",\"dewey\":\"{n}\",\"kingdom\":\"{k}\",\"href\":\"https://github.com/{}/{id}\"}}", org_of(k))).collect();
    let cards: Vec<String> = CARD.iter().map(|(id, lab, n, u)| format!("{{\"id\":\"{id}\",\"label\":\"{lab}\",\"dewey\":\"{n}\",\"href\":\"{u}\"}}")).collect();
    format!("{{\"ok\":true,\"organ\":\"museum\",\"law\":\"inner crust ⟂ outer WAN · WLAN private · MSU catalogued · kingdoms from commit activity\",\"paintings\":{paint},\"organs\":{organs},\"halls\":[{}],\"kingdoms\":[{}],\"campus\":[{}],\"bestiary\":[{}],\"cards\":[{}],\"footprint\":{{\"inner\":{{\"role\":\"local crust · public MSU campus · WLAN private\",\"lat\":42.726,\"lon\":-84.50,\"zoom\":8.6,\"lives\":\"gardens/proto/footPrint\"}},\"outer\":{{\"role\":\"WAN GIS · NOAA · public VPS\",\"lat\":20.0,\"lon\":20.0,\"zoom\":1.0,\"lives\":\"hud GIS\"}}}}}}", halls.join(","), kings.join(","), camp.join(","), beast.join(","), cards.join(","))
}

pub fn page(slug: &str) -> String {
    let v = SystemTime::now().duration_since(UNIX_EPOCH).map(|d| d.as_secs() / 20).unwrap_or(74);
    let seo = crate::seo_protocol::lead("hud.primals.eco", "/museum", "Museum · shared bestiary", "Archaea rust core. Springs. Amoeba. Gorilla in action. FIRST stand.");
    let focus = match slug { "cards" => "cards", "bestiary" => "bestiary", "campus" => "campus", "inner" => "inner", "outer" => "outer", _ => "all" };
    format!("<!DOCTYPE html><html lang='en'><head><meta charset='utf-8'><meta name='viewport' content='width=device-width,initial-scale=1'><title>Museum · {focus}</title>{seo}<link rel='stylesheet' href='/static/css/gaia-unify.css?v={v}'></head>\
<body>{THRU}<div id='sn-self-sort'></div><main class='gaia-shell' data-hall='{focus}'>\
<h1>Museum · shared bestiary</h1>\
<p class='text-muted'>Commit activity over time found the living branch. ecoPrimals are archaea. syntheticChemistry are the Springs. protoKarya are amoeba. amicusContra is guerillaGorilla in action. defendDetroit is the FIRST stand.</p>\
<nav class='sn-self-wide'><b>halls</b><a class='grx-vbtn' href='/museum'>museum</a><a class='grx-vbtn' href='/cards'>cards</a><a class='grx-vbtn' href='/bestiary'>bestiary</a><a class='grx-vbtn' href='/campus'>campus</a><a class='grx-vbtn' href='/inner'>inner</a><a class='grx-vbtn' href='/outer'>outer</a><a class='grx-vbtn' href='/senses#mesh'>GIS ↗</a><a class='grx-vbtn' href='/alexandria'>000 ↗</a></nav>\
<div id='sn-halls'></div><div id='sn-kings'></div><div id='sn-cards'></div><div id='sn-bestiary'></div><div id='sn-campus'></div><div id='sn-print'></div></main>\
<script src='/static/js/redox/cogen-facets.js?v={v}'></script><script src='/static/js/redox/museum-hall.js?v={v}'></script></body></html>")
}
