//! history_atlas.rs — THEN ⟂ NOW on one lat/lon grid. Ptolemy was the first GIS. (<100L)
use crate::json_min::esc;
use crate::living_shells::THRU;
use std::time::{SystemTime, UNIX_EPOCH};

/// id, label, era (neg=BCE), lat, lon
const THEN: &[(&str, &str, i32, f64, f64)] = &[
    ("skellig", "Skellig Michael · Sun Edge", 588, 51.771, -10.540),
    ("ptolemy", "Alexandria · Ptolemy Geography", 150, 31.200, 29.918),
    ("rapanui", "Rapa Nui · moai inward", -400, -27.1127, -109.3497),
    ("stonehenge", "Stonehenge · solstice", -3000, 51.1789, -1.8262),
    ("giza", "Giza · π in stone", -2560, 29.9792, 31.1342),
    ("uluru", "Uluru · Anangu tracks", -65000, -25.3444, 131.0369),
    ("chichen", "Chichén Itzá · 365", -600, 20.6843, -88.5678),
    ("cahokia", "Cahokia · confluence", -700, 38.6551, -90.0615),
    ("ganges", "Gaumukh · Ganges source", -1500, 30.9267, 79.0833),
    ("greenwich", "Greenwich · 0°", 1884, 51.4769, 0.0),
    ("dateline", "Date Line · anti-meridian", 1884, 0.0, 180.0),
    ("polaris", "North Pole · Polaris", 0, 90.0, 0.0),
    ("southpole", "South Pole · null star", 0, -90.0, 0.0),
    ("angkor", "Angkor Wat", 802, 13.4125, 103.8670),
    ("knossos", "Knossos · minotaur", -1900, 35.298, 25.163),
    ("antikythera", "Antikythera wreck", -100, 35.887, 23.307),
    ("gobekli", "Göbekli Tepe", -9600, 37.223, 38.922),
    ("newgrange", "Newgrange", -3200, 53.6947, -6.4755),
    ("teotihuacan", "Teotihuacan", -100, 19.6925, -98.8438),
    ("machu", "Machu Picchu", 1450, -13.1631, -72.5450),
    ("greatzim", "Great Zimbabwe", 1100, -20.2686, 30.9333),
    ("timbuktu", "Timbuktu", 1100, 16.7735, -3.0074),
    ("lascaux", "Lascaux", -17000, 45.0539, 1.1690),
    ("xian", "Xi'an · terracotta", -210, 34.384, 109.278),
    ("eratosthenes", "Eratosthenes well", -240, 24.0889, 32.8998),
];
/// id, label, lat, lon, href — public NOW only. WLAN never here.
const NOW: &[(&str, &str, f64, f64, &str)] = &[
    ("detroit", "locale", 42.331, -83.046, "https://detroit.primals.eco/"),
    ("tuebor", "buckler", 42.7335, -84.5553, "https://tuebor.primals.eco/"),
    ("clutch", "clutch", 42.340, -83.050, "https://clutch.primals.eco/"),
    ("canfield", "Canfield", 42.3903, -82.9829, "https://detroit.primals.eco/evidence/"),
    ("addrc", "MSU ADDRC", 42.7226, -84.4748, "https://hud.primals.eco/campus"),
    ("wells", "Wells Hall", 42.7313, -84.4833, "https://hud.primals.eco/campus"),
    ("bean", "John Bean", 42.7184, -84.5440, "https://hud.primals.eco/campus"),
    ("capitol", "Michigan Capitol", 42.7335, -84.5553, "https://tuebor.primals.eco/"),
    ("surf", "SURFACE NULL", 42.6890292, -84.5431238, "https://hud.primals.eco/senses#mesh"),
    ("stadium", "Spartan Stadium", 42.728, -84.485, "https://hud.primals.eco/campus"),
    ("redcedar", "Red Cedar", 42.724, -84.480, "https://hud.primals.eco/campus"),
    ("portal", "Grand Portal", 46.5434, -86.3097, "https://hud.primals.eco/bestiary"),
    ("chapel", "Chapel Rock", 46.5100, -86.2900, "https://hud.primals.eco/bestiary"),
    ("ynp", "Yellowstone", 44.460, -110.83, "https://hud.primals.eco/bestiary"),
    ("syd", "SYD now", -33.87, 151.21, "https://nestgate.io/"),
    ("va", "VA now", 38.748, -77.675, "https://hud.primals.eco/senses#mesh"),
    ("fsn", "FSN now", 50.476, 12.370, "https://hud.primals.eco/senses#mesh"),
    ("nrt", "NRT now", 35.676, 139.650, "https://hud.primals.eco/senses#mesh"),
];

fn era_s(y: i32) -> String { if y == 0 { "sky".into() } else if y < 0 { format!("{} BCE", -y) } else { format!("{y} CE") } }

pub fn json() -> String {
    let then: Vec<String> = THEN.iter().map(|(id, lab, y, lat, lon)| format!("{{\"id\":\"{id}\",\"label\":\"{}\",\"era\":\"{}\",\"year\":{y},\"lat\":{lat},\"lon\":{lon},\"layer\":\"then\",\"href\":\"/history#{id}\"}}", esc(lab), era_s(*y))).collect();
    let now: Vec<String> = NOW.iter().map(|(id, lab, lat, lon, href)| format!("{{\"id\":\"{id}\",\"label\":\"{lab}\",\"era\":\"now\",\"year\":2026,\"lat\":{lat},\"lon\":{lon},\"layer\":\"now\",\"href\":\"{href}\"}}")).collect();
    format!("{{\"ok\":true,\"organ\":\"history\",\"law\":\"THEN and NOW share one lat/lon grid. Ptolemy was the first GIS. NOAA is now. WLAN never painted.\",\"then\":[{}],\"now\":[{}],\"walk\":\"/history\"}}", then.join(","), now.join(","))
}

pub fn page(slug: &str) -> String {
    let v = SystemTime::now().duration_since(UNIX_EPOCH).map(|d| d.as_secs() / 20).unwrap_or(76);
    let seo = crate::seo_protocol::lead("hud.primals.eco", "/history", "History GIS · Skellig · Ptolemy · Rapa Nui · footPrint", "THEN and NOW on the same globe. Ptolemy was the first GIS. NOAA is reality now.");
    let focus = match slug { "ptolemy" => "ptolemy", "skellig" | "skellige" => "skellig", "rapanui" => "rapanui", "stonehenge" => "stonehenge", "anchors" => "all", _ => "all" };
    format!("<!DOCTYPE html><html lang='en' data-phi='1'><head><meta charset='utf-8'><meta name='viewport' content='width=device-width,initial-scale=1'><title>History GIS · {focus}</title>{seo}<link rel='stylesheet' href='/static/css/gaia-unify.css?v={v}'></head>\
<body>{THRU}<div id='sn-self-sort'></div><main class='gaia-shell phi-face' data-era='{focus}'>\
<div class='phi-major'><h1>THEN ⟂ NOW · one globe</h1>\
<p class='text-muted'>Skellig is the Atlantic prism. Ptolemy is the first GIS. Rapa Nui watches inward. footPrint is the land-sign of now. NOAA is the residual of Terra. WLAN stays private.</p>\
<nav class='sn-self-wide'><b>click brings · ↗ walks</b><a class='grx-vbtn' href='/history'>all</a><a class='grx-vbtn' href='/senses#mesh'>GIS ↗</a><a class='grx-vbtn' href='https://detroit.primals.eco/'>Cash for Kids ↗</a></nav>\
<div id='sn-then'></div><div id='sn-now'></div></div>\
<aside class='phi-minor' id='sn-edge'><b>BROWSE</b><div id='sn-nest'></div><div id='sn-catalog'></div><div id='sn-glossary'></div></aside></main>\
<script src='/static/js/redox/emitted/cogen-facets.js?v={v}'></script><script src='/static/js/redox/emitted/history-atlas.js?v={v}'></script><script src='/static/js/redox/emitted/alexandria-book.js?v={v}'></script><script src='/static/js/redox/emitted/tube-feet.js?v={v}'></script></body></html>")
}
