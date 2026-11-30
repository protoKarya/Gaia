//! book_dewey.rs — Alexandria. Three books of Gaia + the old card catalogue. (<100L)
use crate::living_shells::THRU;
use std::path::Path;
use std::time::{SystemTime, UNIX_EPOCH};

pub fn json(repo: &Path) -> String {
    let p = repo.join("data/zk-public/alexandria.json");
    if let Ok(raw) = std::fs::read_to_string(&p) {
        if raw.trim().starts_with('{') { return raw; }
    }
    "{\"ok\":true,\"organ\":\"alexandria\",\"books\":[{\"n\":\"I\",\"name\":\"Glossary\",\"href\":\"/glossary\"},{\"n\":\"II\",\"name\":\"Index\",\"href\":\"/catalog\"},{\"n\":\"III\",\"name\":\"Bestiary\",\"href\":\"/bestiary\"}],\"classes\":[],\"faces\":[],\"glossary\":[],\"bestiary\":[]}".into()
}

pub fn page(slug: &str) -> String {
    let v = SystemTime::now().duration_since(UNIX_EPOCH).map(|d| d.as_secs() / 20).unwrap_or(80);
    let seo = crate::seo_protocol::lead("hud.primals.eco", "/alexandria", "Alexandria · three books of Gaia", "I Glossary · II Index · III Bestiary. The card catalogue is the old library.");
    let focus = match slug { "glossary" | "lexicon" => "glossary", "catalog" | "index" => "index", "bestiary" => "bestiary", "catalogue" | "card-catalog" | "drawers" => "cards", "dewey" => "dewey", _ => "all" };
    format!("<!DOCTYPE html><html lang='en' data-phi='1'><head><meta charset='utf-8'><meta name='viewport' content='width=device-width,initial-scale=1'><title>Alexandria · {focus}</title>{seo}<link rel='stylesheet' href='/static/css/gaia-unify.css?v={v}'></head>\
<body>{THRU}<div id='sn-self-sort'></div><main class='gaia-shell phi-face' data-book='{focus}'>\
<div class='phi-major' data-phase='2' data-ch='i'><h1>Alexandria · the first three books of Gaia</h1>\
<p class='text-muted'>Book I Glossary is terms and concepts that cross pages. Book II Index is every website. Book III Bestiary is every repo. The card catalogue is the old library. 0 is NULL · always a sibling or a parent · no true orphans.</p>\
<nav class='sn-self-wide'><b>000</b><a class='grx-vbtn' href='/alexandria'>library</a><a class='grx-vbtn' href='/glossary'>I · glossary</a><a class='grx-vbtn' href='/catalog'>II · index</a><a class='grx-vbtn' href='/bestiary'>III · bestiary</a><a class='grx-vbtn' href='/catalogue'>☰ cards</a></nav>\
<div id='sn-books'></div><div id='sn-gloss-hall'></div><div id='sn-index-hall'></div><div id='sn-beast-hall'></div><div id='sn-card-drawer'></div><div id='sn-dewey'></div></div>\
<aside class='phi-minor' id='sn-edge' data-phase='1' data-ch='P'><b>BROWSE</b><div id='sn-family'></div><div id='sn-catalog'></div><div id='sn-glossary'></div></aside></main>\
<script src='/static/js/redox/cogen-facets.js?v={v}'></script><script src='/static/js/redox/alexandria-book.js?v={v}'></script></body></html>")
}
