//! museum_hall.rs — Open the museums. Cards · bestiary · campus. Inner crust ⟂ outer WAN. (<100L)
use crate::json_min::esc;
use crate::living_shells::THRU;
use std::path::Path;
use std::time::{SystemTime, UNIX_EPOCH};

const HALL: &[(&str, &str, &str)] = &[
    ("000", "museum", "/museum"), ("700", "cards", "/cards"), ("500", "bestiary", "/bestiary"),
    ("500", "campus", "/campus"), ("900", "inner", "/inner"), ("900", "outer", "/outer"),
];
const CAMP: &[(&str, &str, f64, f64, &str)] = &[
    ("addrc", "MSU ADDRC · Gonzales · tideGlass", 42.7226, -84.4748, "500"),
    ("wells", "Wells Hall · Anderson-QS", 42.7313, -84.4833, "500"),
    ("bean", "John Bean Building · land-sign", 42.7184, -84.5440, "900"),
    ("capitol", "Michigan State Capitol · TUEBOR", 42.7335, -84.5553, "300"),
    ("surf", "SURFACE NULL · crust pin", 42.6890292, -84.5431238, "900"),
];
const BEAST: &[(&str, &str, &str)] = &[
    ("amoeba", "shapeshift", "500"), ("barraCuda", "hunt", "600"), ("bearDog", "identity", "100"),
    ("bingoCube", "trust cube", "300"), ("biomeOS", "home OS", "600"), ("cellMembrane", "skin", "100"),
    ("coralReef", "colony", "500"), ("dromedary", "TLS proxy", "600"), ("esotericWebb", "rooms", "000"),
    ("gaia-hud", "instrument", "600"), ("loamSpine", "// path", "400"), ("nestGate", "TRANS source", "200"),
    ("petalTongue", "render", "400"), ("rhizoCrypt", "root crypto", "600"), ("skunkBat", "immune", "500"),
    ("songBird", "drawbridge", "200"), ("sourDough", "starter", "500"), ("squirrel", "# fragment", "400"),
    ("swarmVine", "& query", "400"), ("sweetGrass", "ceremony", "700"), ("toadStool", "hardware", "600"),
    ("wateringHole", "gossip pool", "200"), ("chipmunk", "sorter", "700"),
];
const CARD: &[(&str, &str, &str, &str)] = &[
    ("ectoderm", "365 paintings eaten", "700", "/paintings"),
    ("hard-cards", "44 system cards", "700", "/cards"),
    ("organs", "living organ json", "000", "/museum"),
    ("campus", "MSU exhibits on GIS", "500", "/campus"),
];

fn n_dir(repo: &Path, d: &str) -> usize { std::fs::read_dir(repo.join(d)).ok().map(|rd| rd.count()).unwrap_or(0) }

pub fn json(repo: &Path) -> String {
    let paint = n_dir(repo, "paintings") + n_dir(repo, "data/paintings") + n_dir(repo, "static/paintings");
    let organs = n_dir(repo, "data/organs");
    let halls: Vec<String> = HALL.iter().map(|(n, k, u)| format!("{{\"dewey\":\"{n}\",\"name\":\"{k}\",\"href\":\"{u}\"}}")).collect();
    let camp: Vec<String> = CAMP.iter().map(|(id, lab, lat, lon, n)| format!("{{\"id\":\"{id}\",\"label\":\"{}\",\"lat\":{lat},\"lon\":{lon},\"dewey\":\"{n}\",\"ring\":\"inner\"}}", esc(lab))).collect();
    let beast: Vec<String> = BEAST.iter().map(|(id, role, n)| format!("{{\"id\":\"{id}\",\"role\":\"{role}\",\"dewey\":\"{n}\",\"href\":\"/bestiary\"}}")).collect();
    let cards: Vec<String> = CARD.iter().map(|(id, lab, n, u)| format!("{{\"id\":\"{id}\",\"label\":\"{lab}\",\"dewey\":\"{n}\",\"href\":\"{u}\"}}")).collect();
    format!("{{\"ok\":true,\"organ\":\"museum\",\"law\":\"inner footPrint is local crust · outer is WAN GIS · WLAN never painted · MSU is catalogued not floating\",\"paintings\":{paint},\"organs\":{organs},\"halls\":[{}],\"campus\":[{}],\"bestiary\":[{}],\"cards\":[{}],\"footprint\":{{\"inner\":{{\"role\":\"local crust · public MSU campus · WLAN private\",\"lat\":42.726,\"lon\":-84.50,\"zoom\":8.6,\"lives\":\"gardens/proto/footPrint\"}},\"outer\":{{\"role\":\"WAN GIS · NOAA · public VPS\",\"lat\":20.0,\"lon\":20.0,\"zoom\":1.0,\"lives\":\"hud GIS\"}}}}}}", halls.join(","), camp.join(","), beast.join(","), cards.join(","))
}

pub fn page(slug: &str) -> String {
    let v = SystemTime::now().duration_since(UNIX_EPOCH).map(|d| d.as_secs() / 20).unwrap_or(74);
    let seo = crate::seo_protocol::lead("hud.primals.eco", "/museum", "Museum · cards · bestiary · campus", "Inner crust ⟂ outer WAN. MSU catalogued. WLAN private.");
    let focus = match slug { "cards" => "cards", "bestiary" => "bestiary", "campus" => "campus", "inner" => "inner", "outer" => "outer", _ => "all" };
    format!("<!DOCTYPE html><html lang='en'><head><meta charset='utf-8'><meta name='viewport' content='width=device-width,initial-scale=1'><title>Museum · {focus}</title>{seo}<link rel='stylesheet' href='/static/css/gaia-unify.css?v={v}'></head>\
<body>{THRU}<div id='sn-self-sort'></div><main class='gaia-shell' data-hall='{focus}'>\
<h1>Museum · halls open</h1>\
<p class='text-muted'>Cards and bestiary fill the shelves. Inner footPrint is local crust. Outer is WAN GIS. MSU campus is catalogued, not floating. WLAN stays off the public map.</p>\
<nav class='sn-self-wide'><b>halls</b><a class='grx-vbtn' href='/museum'>museum</a><a class='grx-vbtn' href='/cards'>cards</a><a class='grx-vbtn' href='/bestiary'>bestiary</a><a class='grx-vbtn' href='/campus'>campus</a><a class='grx-vbtn' href='/inner'>inner</a><a class='grx-vbtn' href='/outer'>outer</a><a class='grx-vbtn' href='/senses#mesh'>GIS ↗</a><a class='grx-vbtn' href='/alexandria'>000 ↗</a></nav>\
<div id='sn-halls'></div><div id='sn-cards'></div><div id='sn-bestiary'></div><div id='sn-campus'></div><div id='sn-print'></div></main>\
<script src='/static/js/redox/cogen-facets.js?v={v}'></script><script src='/static/js/redox/museum-hall.js?v={v}'></script></body></html>")
}
