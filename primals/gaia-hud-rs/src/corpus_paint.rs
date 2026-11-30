//! corpus_paint.rs — facepaint. INDEX left · corpus SELF · CLUTCH food. Thymus: self is not food. (<100L)

pub fn clutch_pane() -> String {
    "<div class='phi-minor' id='sn-clutch-pane' data-phase='3' data-ch='NP' data-food='graph'><b>CLUTCH · the game</b><div id='sn-clutch-graph'></div><p>Investigation of the public record. Pages stay on detroit. <a class='grx-vbtn' href='https://clutch.primals.eco/'>clutch ↗</a></p></div>".into()
}
fn clutch_unject() -> String {
    "<div class='phi-minor' id='sn-clutch-pane' data-phase='3' data-ch='NP' data-self='unject'><b>CLUTCH · thymus</b><p>SELF is not food. The living game unjects here — not a second copy.</p></div>".into()
}
pub fn bottom_pane() -> String {
    "<footer id='sn-bottom' data-phase='2' data-ch='i'><b>MINIMAP</b><canvas id='sn-bring' width='960' height='160'></canvas><p><a class='grx-vbtn' href='https://hud.primals.eco/senses#mesh'>HUD GIS ↗</a> <a class='grx-vbtn' href='https://hud.primals.eco/senses#skunky'>campfire ↗</a></p></footer>".into()
}
pub fn index_pane(sibs: &str) -> String {
    format!("<div class='phi-minor' id='sn-index' data-phase='1' data-ch='P'><b>INDEX</b><div id='sn-catalog'></div><div id='sn-epitope'></div><div id='sn-cogen-facets'></div><div id='sn-family'></div>{sibs}<div id='sn-nest'></div></div>")
}
pub fn article(title: &str, body: &str, sibs: &str, wan: &str) -> String {
    paint(&format!("<!DOCTYPE html><html><head><title>{title}</title></head><body><article class='zh-body'><h1>{title}</h1>{body}</article></body></html>"), sibs, wan)
}
fn self_game(html: &str) -> bool {
    html.contains("investigation-game") || html.contains("id=investigate") || html.contains("id='investigate'") || html.contains("id=\"investigate\"")
}

fn scrub(s: &str, wan: &str) -> String {
    let mut t = s.to_string();
    for marker in ["192.168.", "10.0.", "10.1."] {
        while let Some(i) = t.find(marker) {
            let mut start = i;
            for p in ["http:&#x2F;&#x2F;", "https:&#x2F;&#x2F;", "http://", "https://"] {
                if start >= p.len() && t[start - p.len()..start] == *p { start -= p.len(); break; }
            }
            let mut end = i + marker.len();
            while end < t.len() { let c = t.as_bytes()[end]; if c.is_ascii_digit() || c == b'.' || c == b':' { end += 1; } else { break; } }
            t = format!("{}{}{}", &t[..start], wan, &t[end..]);
        }
    }
    t
}

pub fn paint(html: &str, sibs: &str, wan: &str) -> String {
    let html = scrub(html, wan);
    let right = if self_game(&html) { clutch_unject() } else { clutch_pane() };
    let head = "<link rel='stylesheet' href='/static/css/gaia-unify.css?v=89'><link rel='stylesheet' href='/static/css/corpus-paint.css?v=89'><script src='/static/js/redox/thymus-self.js?v=89' defer></script><script src='/static/js/redox/epitope-sort.js?v=89' defer></script><script src='/static/js/redox/cogen-facets.js?v=89' defer></script><script src='/static/js/redox/clutch-graph.js?v=89' defer></script><script src='/static/js/redox/campfire-stories.js?v=89' defer></script><script src='/static/js/redox/alexandria-book.js?v=89' defer></script><script src='/static/js/redox/phi-nest.js?v=89' defer></script><script src='/static/js/redox/history-atlas.js?v=89' defer></script>";
    let mut h = html.replacen("<html", "<html data-paint data-thymus='1'", 1);
    if h.contains("</head>") { h = h.replacen("</head>", &format!("{head}</head>"), 1); } else { h = h.replacen("<body", &format!("{head}<body"), 1); }
    let Some(b) = h.find("<body") else { return h };
    let Some(rel) = h[b..].find('>') else { return h };
    let gt = b + rel;
    let end = h.rfind("</body>").unwrap_or(h.len());
    format!("{}<nav id='sn-self-sort' class='sn-self-wide'></nav>{}<div id='sn-corpus' data-self='mhc' data-food='0'>{}</div>{}{}{}", &h[..=gt], index_pane(sibs), &h[gt + 1..end], right, bottom_pane(), &h[end..])
}

pub fn wan_for(host: &str) -> String {
    if host.starts_with("detroit") || host.starts_with("publicrecord") { "https://detroit.primals.eco".into() }
    else if host.starts_with("tuebor") { "https://tuebor.primals.eco".into() }
    else if host.starts_with("cogen") { "https://sporeprint.primals.eco/cogen".into() }
    else if host.starts_with("hypothesis") { "https://sporeprint.primals.eco/hypothesis".into() }
    else { "https://sporeprint.primals.eco".into() }
}

pub fn read_public(root: &std::path::Path, sub: &str) -> Option<String> {
    let hp = root.join(if sub.is_empty() { "index.html".into() } else { format!("{sub}/index.html") });
    let h = std::fs::read_to_string(hp).ok()?;
    if h.contains("<html") { Some(h) } else { None }
}
