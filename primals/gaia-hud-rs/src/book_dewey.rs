//! book_dewey.rs — Alexandria @ library.primals.eco · ABOVE ancient Library of Alexandria on FootPrint. (<100L)
use crate::living_shells::THRU;
use std::path::Path;
use std::time::{SystemTime, UNIX_EPOCH};

/// Ancient Library of Alexandria (Museion / Brucheion) · digital seat floats ABOVE this crust.
pub const ALEX_LAT: f64 = 31.2008;
pub const ALEX_LON: f64 = 29.9100;
pub const HOME: &str = "library.primals.eco";
pub const FP_ABOVE: &str =
    "https://footprint.primal.eco/?lat=31.2008&lon=29.9100&zoom=16&anchor=alexandria&goggles=1&above=1";

pub fn json(repo: &Path) -> String {
    let p = repo.join("data/zk-public/alexandria.json");
    if let Ok(raw) = std::fs::read_to_string(&p) {
        if raw.trim().starts_with('{') {
            return raw;
        }
    }
    format!(
        "{{\"ok\":true,\"organ\":\"alexandria\",\"home\":\"https://{HOME}/\",\"fp\":\"{FP_ABOVE}\",\
\"anchor\":{{\"id\":\"ancient-alexandria\",\"label\":\"Ancient Library of Alexandria\",\"lat\":{ALEX_LAT},\"lon\":{ALEX_LON},\
\"role\":\"crust · Museion/Brucheion\",\"above\":\"library.primals.eco floats ABOVE this point on FootPrint\"}},\
\"books\":[{{\"n\":\"I\",\"name\":\"Glossary\",\"href\":\"/glossary\"}},{{\"n\":\"II\",\"name\":\"Index\",\"href\":\"/catalog\"}},\
{{\"n\":\"III\",\"name\":\"Bestiary\",\"href\":\"/bestiary\"}}],\"classes\":[],\"faces\":[],\"glossary\":[],\"bestiary\":[]}}"
    )
}

pub fn page(slug: &str) -> String {
    let v = SystemTime::now().duration_since(UNIX_EPOCH).map(|d| d.as_secs() / 20).unwrap_or(80);
    let seo = crate::seo_protocol::lead(
        HOME,
        "/",
        "Alexandria · library.primals.eco · three books of Gaia",
        "Anchored ABOVE the ancient Library of Alexandria on FootPrint · I Glossary · II Index · III Bestiary",
    );
    let focus = match slug {
        "glossary" | "lexicon" => "glossary",
        "catalog" | "index" => "index",
        "bestiary" => "bestiary",
        "catalogue" | "card-catalog" | "drawers" => "cards",
        "dewey" => "dewey",
        _ => "all",
    };
    format!("<!DOCTYPE html><html lang='en' data-phi='1' data-organ='alexandria' data-home='{HOME}' data-fp-anchor='alexandria' data-lat='{ALEX_LAT}' data-lon='{ALEX_LON}'>\
<head><meta charset='utf-8'><meta name='viewport' content='width=device-width,initial-scale=1'>\
<title>Alexandria · library.primals.eco · {focus}</title>{seo}\
<link rel='canonical' href='https://{HOME}/'>\
<meta name='geo.position' content='{ALEX_LAT};{ALEX_LON}'>\
<meta name='ICBM' content='{ALEX_LAT}, {ALEX_LON}'>\
<meta name='geo.placename' content='Ancient Library of Alexandria'>\
<link rel='stylesheet' href='/static/css/gaia-unify.css?v={v}'></head>\
<body data-anchor='alexandria' data-above='ancient-library'>\
{THRU}<div id='sn-self-sort'></div>\
<main class='gaia-shell phi-face' data-book='{focus}' data-fp='above-alexandria'>\
<div class='phi-major' data-phase='2' data-ch='i'>\
<h1>Alexandria · the first three books of Gaia</h1>\
<p class='text-muted'>Home is <b>library.primals.eco</b>. Anchored <b>ABOVE</b> the ancient Library of Alexandria on FootPrint \
(<a href='{FP_ABOVE}' rel='noopener'>{ALEX_LAT}°N {ALEX_LON}°E</a>). \
Book I Glossary is terms and concepts that cross pages. Book II Index is every website. Book III Bestiary is every repo. \
The card catalogue is the old library. 0 is NULL · always a sibling or a parent · no true orphans.</p>\
<nav class='sn-self-wide'><b>000</b>\
<a class='grx-vbtn hot' href='https://{HOME}/'>library.primals.eco</a>\
<a class='grx-vbtn' href='/glossary'>I · glossary</a>\
<a class='grx-vbtn' href='/catalog'>II · index</a>\
<a class='grx-vbtn' href='/bestiary'>III · bestiary</a>\
<a class='grx-vbtn' href='/catalogue'>☰ cards</a>\
<a class='grx-vbtn' href='{FP_ABOVE}' rel='noopener'>FootPrint · ABOVE ancient</a>\
<a class='grx-vbtn' href='/senses#alexandria'>HUD · pin</a>\
</nav>\
<div id='sn-books'></div><div id='sn-gloss-hall'></div><div id='sn-index-hall'></div>\
<div id='sn-beast-hall'></div><div id='sn-card-drawer'></div><div id='sn-dewey'></div>\
<div id='sn-fp-alexandria' data-mount='footprint-live' data-anchor='alexandria'></div>\
</div>\
<aside class='phi-minor' id='sn-edge' data-phase='1' data-ch='P'>\
<b>BROWSE · ABOVE</b>\
<p class='text-muted'>digital library floats over Museion crust · FootPrint = ground truth</p>\
<div id='sn-family'></div><div id='sn-catalog'></div><div id='sn-glossary'></div>\
</aside></main>\
<script src='/static/js/redox/emitted/cogen-facets.js?v={v}'></script>\
<script src='/static/js/redox/emitted/alexandria-book.js?v={v}'></script>\
<script src='/static/js/redox/emitted/footprint-live.js?v={v}'></script>\
<script src='/static/js/redox/emitted/tube-feet.js?v={v}'></script>\
</body></html>")
}
