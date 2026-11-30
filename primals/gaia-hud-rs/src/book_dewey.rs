//! book_dewey.rs — Alexandria out and back. Dewey is the shape of the book of sites. (<100L)
use crate::json_min::esc;
use crate::living_shells::THRU;
use std::time::{SystemTime, UNIX_EPOCH};

const CLASS: &[(&str, &str, &str)] = &[
    ("000", "Alexandria", "the book itself · glossary · index · wiki · museum"),
    ("100", "Thought", "coGen · hypothesis · H₁ · membrane · null"),
    ("200", "Source", "nestgate · oral · RSS · water leak"),
    ("300", "Society", "detroit · clutch · gorilla · public record"),
    ("400", "Language", "epitope · petalTongue · LOSSY · tense"),
    ("500", "Science", "spore · anderson · LTEE · campus · bestiary"),
    ("600", "Instrument", "HUD GIS · Dual Totality · mesh · maze"),
    ("700", "Arts", "paintings · cards · me · signal"),
    ("800", "Telling", "whalefall · THE_TELLING · spore stories"),
    ("900", "Place", "atlas · inner crust · outer WAN · lansing"),
];
const FACE: &[(&str, &str, &str)] = &[
    ("000", "alexandria", "https://hud.primals.eco/alexandria"), ("000", "glossary", "https://hud.primals.eco/glossary"),
    ("000", "index", "https://hud.primals.eco/catalog"), ("000", "wiki", "https://wiki.primals.eco/"), ("000", "museum", "https://hud.primals.eco/museum"),
    ("100", "coGen", "https://sporeprint.primals.eco/cogen/LOSSY_IS_CREATIVE"), ("100", "H1", "https://hud.primals.eco/senses#hypothesis"),
    ("100", "claim", "https://sporeprint.primals.eco/hypothesis/"), ("100", "membrane", "https://hud.primals.eco/senses#membrane"),
    ("200", "nestgate", "https://nestgate.io/"), ("200", "water", "https://water.primals.eco/"), ("200", "rss", "https://nestgate.io/rss"),
    ("300", "detroit", "https://detroit.primals.eco/"), ("300", "tuebor", "https://tuebor.primals.eco/"), ("300", "clutch", "https://clutch.primals.eco/"), ("300", "gorilla", "https://gorilla.primals.eco/"),
    ("400", "epitope", "https://sporeprint.primals.eco/cogen/EPITOPE_SORT_COMPRESSION"), ("400", "lossy", "https://sporeprint.primals.eco/cogen/LOSSY_IS_CREATIVE"),
    ("500", "spore", "https://sporeprint.primals.eco/"), ("500", "anderson", "https://anderson.primals.eco/"), ("500", "LTEE", "https://ltee.primals.eco/"),
    ("500", "bestiary", "https://hud.primals.eco/bestiary"), ("500", "campus", "https://hud.primals.eco/campus"), ("700", "cards", "https://hud.primals.eco/cards"),
    ("600", "HUD", "https://hud.primals.eco/senses"), ("600", "mesh", "https://hud.primals.eco/senses#mesh"), ("600", "maze", "https://hud.primals.eco/senses#maze"),
    ("700", "me", "https://kevin.primals.eco/"), ("700", "paintings", "https://hud.primals.eco/paintings"), ("700", "signal", "https://signal.primals.eco/"),
    ("800", "telling", "https://sporeprint.primals.eco/cogen/THE_TELLING"), ("800", "whalefall", "https://sporeprint.primals.eco/cogen/WHALEFALL"),
    ("900", "atlas", "https://hud.primals.eco/atlas"), ("900", "history", "https://hud.primals.eco/history"), ("900", "ptolemy", "https://hud.primals.eco/history#ptolemy"),
    ("900", "inner", "https://hud.primals.eco/inner"), ("900", "outer", "https://hud.primals.eco/outer"),
    ("500", "archaea", "https://github.com/ecoPrimals"), ("500", "springs", "https://github.com/syntheticChemistry"),
    ("500", "amoeba", "https://github.com/protoKarya"), ("300", "gorilla", "https://github.com/amicusContra"), ("300", "stand", "https://github.com/defendDetroit"),
];
const GLOSS: &[(&str, &str, &str)] = &[
    ("Alexandria", "The library. Walk Dewey out and back to here.", "/alexandria"),
    ("CIS", "HUD ↻ · instrument · NOAA written exact.", "https://hud.primals.eco/senses"),
    ("TRANS", "nestgate ↺ · oral leak · source · never iframe.", "https://nestgate.io/"),
    ("clutch", "Living investigation graph. Eats detroit network data.", "https://clutch.primals.eco/"),
    ("Dewey", "Ten classes. The shape of the book of sites.", "/dewey"),
    ("Dual Totality", "Globe + orrery. NOAA residual ⟂ oral cookies = i.", "https://hud.primals.eco/senses"),
    ("epitope", "Conserved shape. Sorts better than alphabet, worse than tense.", "https://sporeprint.primals.eco/cogen/EPITOPE_SORT_COMPRESSION"),
    ("GAIA NULL", "Molten core of Terra. Not the crust.", "https://hud.primals.eco/senses"),
    ("i", "√(−1) and I. The fill. Not yet real until chosen.", "/glossary"),
    ("Klein", "HUD inverted. CIS | TRANS split down the middle.", "https://hud.primals.eco/senses"),
    ("LOSSY", "Lossiness is creative. We are our compression artifacts.", "https://sporeprint.primals.eco/cogen/LOSSY_IS_CREATIVE"),
    ("NOAA", "GeoColor. Incompressible residual of Terra.", "https://hud.primals.eco/senses"),
    ("oral", "Leaky live channel. Gossip. Cookie-eat. Meaning stays.", "https://nestgate.io/"),
    ("plasmid", "Same gaia-hud + dromedary binary on each origin.", "https://hud.primals.eco/senses"),
    ("SURFACE NULL", "Crust pin. 42.689°N 84.543°W. Not the core.", "https://hud.primals.eco/senses"),
    ("tense", "is / was / will-be. Maximal sort.", "https://sporeprint.primals.eco/cogen/EPITOPE_SORT_COMPRESSION"),
    ("THRU", "The nav that walks every long-form page.", "/catalog"),
    ("written", "Exact persistence. Public record. Bones.", "https://detroit.primals.eco/"),
    ("tuebor", "The buckler. WIDE defense. I will defend.", "https://tuebor.primals.eco/"),
    ("locale", "detroit.primals.eco. Cash for Kids 2 is the doorway.", "https://detroit.primals.eco/"),
    ("Cash for Kids", "The entry of detroit.primals.eco. Public record. Not the buckler.", "https://detroit.primals.eco/"),
    ("buckler", "tuebor.primals.eco. The shield of the WIDE defense.", "https://tuebor.primals.eco/"),
    ("inner", "Local crust. Public MSU campus. WLAN private. gardens/proto/footPrint.", "/inner"),
    ("outer", "WAN GIS. NOAA. Public VPS. HUD mirror of the land-sign.", "/outer"),
    ("museum", "Halls open. Cards, bestiary, campus on Dewey shelves.", "/museum"),
    ("bestiary", "Living primals. Zoology of the mesh.", "/bestiary"),
    ("footPrint", "Land-sign on Terra. Inner local ⟂ outer WAN. Never iframe.", "/inner"),
    ("Ptolemy", "First GIS. Geography of the inhabited world. Alexandria.", "/history#ptolemy"),
    ("Skellig", "Atlantic prism rock. Sun Edge. AD 588.", "/history#skellig"),
    ("Rapa Nui", "Moai face inward. Most remote inhabited stone.", "/history#rapanui"),
    ("THEN", "History of the globe on the same lat/lon as NOW.", "/history"),
    ("archaea", "ecoPrimals. Rust core. The 15 primals.", "https://github.com/ecoPrimals"),
    ("springs", "syntheticChemistry. The Springs.", "https://github.com/syntheticChemistry"),
    ("amoeba", "protoKarya. Developer organisms.", "https://github.com/protoKarya"),
    ("gorilla", "amicusContra. guerillaGorilla in action.", "https://github.com/amicusContra"),
    ("stand", "defendDetroit. FIRST stand.", "https://github.com/defendDetroit"),
];

pub fn json() -> String {
    let classes: Vec<String> = CLASS.iter().map(|(n, k, d)| format!("{{\"n\":\"{n}\",\"name\":\"{}\",\"hold\":\"{}\"}}", esc(k), esc(d))).collect();
    let faces: Vec<String> = FACE.iter().map(|(n, k, u)| format!("{{\"dewey\":\"{n}\",\"name\":\"{}\",\"href\":\"{}\"}}", esc(k), esc(u))).collect();
    let gloss: Vec<String> = GLOSS.iter().map(|(t, d, u)| format!("{{\"term\":\"{}\",\"def\":\"{}\",\"href\":\"{}\"}}", esc(t), esc(d), esc(u))).collect();
    format!("{{\"ok\":true,\"organ\":\"alexandria\",\"shape\":\"dewey\",\"walk\":\"out and back\",\"law\":\"glossary is epitope · index is location · dewey is the shape\",\"classes\":[{}],\"faces\":[{}],\"glossary\":[{}]}}", classes.join(","), faces.join(","), gloss.join(","))
}

pub fn page(slug: &str) -> String {
    let v = SystemTime::now().duration_since(UNIX_EPOCH).map(|d| d.as_secs() / 20).unwrap_or(74);
    let seo = crate::seo_protocol::lead("hud.primals.eco", "/alexandria", "Alexandria · glossary · index · Dewey", "The book of sites. Dewey is the shape. Out and back.");
    let focus = match slug { "glossary" | "lexicon" => "glossary", "catalog" | "index" => "index", "dewey" => "dewey", _ => "all" };
    format!("<!DOCTYPE html><html lang='en' data-phi='1'><head><meta charset='utf-8'><meta name='viewport' content='width=device-width,initial-scale=1'><title>Alexandria · {focus}</title>{seo}<link rel='stylesheet' href='/static/css/gaia-unify.css?v={v}'></head>\
<body>{THRU}<div id='sn-self-sort'></div><main class='gaia-shell phi-face' data-book='{focus}'>\
<div class='phi-major'><h1>Alexandria · the book of sites</h1>\
<p class='text-muted'>Dewey is the shape. Glossary is the epitope. Index is location. Bestiary is the animal. Walk 000 out to 900 and back.</p>\
<nav class='sn-self-wide'><b>000</b><a class='grx-vbtn' href='/alexandria'>library</a><a class='grx-vbtn' href='/glossary'>glossary</a><a class='grx-vbtn' href='/catalog'>index</a><a class='grx-vbtn' href='/bestiary'>bestiary</a></nav>\
<div id='sn-dewey'></div><div id='sn-beasts'></div></div>\
<aside class='phi-minor' id='sn-edge'><b>BROWSE</b><div id='sn-catalog'></div><div id='sn-glossary'></div></aside></main>\
<script src='/static/js/redox/cogen-facets.js?v={v}'></script><script src='/static/js/redox/alexandria-book.js?v={v}'></script></body></html>")
}
