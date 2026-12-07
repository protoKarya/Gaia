//! nest_unify.rs — one home per view. GIS is HUD. nestgate is TRANS. Dedupe empty compiles. (<100L)

const GIS: &[&str] = &["senses", "hud", "gis", "globe", "sphere", "earth", "yellowstone", "paintings", "anchor"];
const ME: &[&str] = &["me", "hire", "cv", "resume", "who", "artisan"];
const LIB: &[&str] = &["glossary", "catalog", "bestiary", "museum", "alexandria", "nest", "composite"];

fn slug(path: &str) -> String {
    path.trim_matches('/').split('#').next().unwrap_or("").split('/').next().unwrap_or("").to_ascii_lowercase()
}

fn trans(host: &str) -> bool { host.ends_with("nestgate.io") && !host.starts_with("hud.") }
fn hud_host(host: &str) -> bool {
    host.starts_with("hud.") || host.starts_with("gis.") || host.starts_with("in.") || host.starts_with("metaverse.")
        || host == "hud.gaia" || host == "pi.gaia" || host == "northgate" || host.ends_with(".gaia")
}
fn me_host(host: &str) -> bool { host.starts_with("kevin.") || host.starts_with("me.") }
fn local_host(host: &str) -> bool {
    let h = host.split(':').next().unwrap_or(host);
    // Gaia hyperlocal · π-body = northGate seat · she IS localhost on the mesh
    h == "localhost" || h == "127.0.0.1" || h == "::1" || h == "hud.gaia" || h == "pi.gaia" || h == "northgate"
        || h.starts_with("192.168.") || h.starts_with("10.") || h.ends_with(".local") || h.ends_with(".gaia")
}

pub fn location(host: &str, path: &str) -> Option<String> {
    if trans(host) || host.starts_with("kenshi.") || local_host(host) { return None; }
    let s = slug(path);
    if GIS.contains(&s.as_str()) && !hud_host(host) {
        return Some(match s.as_str() {
            "paintings" => "https://hud.primals.eco/paintings".into(),
            "yellowstone" => "https://hud.primals.eco/senses#yellowstone".into(),
            _ => "https://hud.primals.eco/senses".into(),
        });
    }
    if ME.contains(&s.as_str()) && !me_host(host) {
        return Some(if matches!(s.as_str(), "hire" | "cv" | "resume") { "https://kevin.primals.eco/hire".into() } else { "https://kevin.primals.eco/".into() });
    }
    if LIB.contains(&s.as_str()) && !hud_host(host) && !host.starts_with("primals.") {
        return Some(format!("https://hud.primals.eco/{s}"));
    }
    None
}

pub fn json() -> String {
    format!(
        "{{\"ok\":true,\"organ\":\"nest\",\"law\":\"one home per view · GIS is HUD · nestgate is TRANS gossip · empty Zola is not a page\",\
\"parity\":{{\"law\":\"even OUT · odd IN\",\"zero\":\"NULL · even · OUT · Terra of null size\",\"keep\":\"IN / UP / THROUGH stay three mouths. sporePrint keeps science. kevin keeps ME. HUD keeps Earth. nestgate keeps the tube.\",\
\"n\":[{{\"n\":1,\"id\":\"IN\",\"p\":\"odd\",\"face\":\"IN\",\"home\":\"https://primals.eco/\"}},{{\"n\":2,\"id\":\"UP\",\"p\":\"even\",\"face\":\"OUT\",\"home\":\"https://primal.eco/\"}},{{\"n\":3,\"id\":\"THROUGH\",\"p\":\"odd\",\"face\":\"IN\",\"home\":\"https://nestgate.io/\"}}]}},\
\"mouths\":{{\"IN\":\"https://primals.eco/\",\"UP\":\"https://primal.eco/\",\"THROUGH\":\"https://nestgate.io/\"}},\
\"homes\":[\
{{\"id\":\"senses\",\"home\":\"https://hud.primals.eco/senses\",\"not\":\"sporeprint/kevin empty compile\"}},\
{{\"id\":\"yellowstone\",\"home\":\"https://hud.primals.eco/senses#yellowstone\",\"not\":\"/senses on other mouths\"}},\
{{\"id\":\"kevin\",\"home\":\"https://kevin.primals.eco/\",\"not\":\"/me on sporeprint\"}},\
{{\"id\":\"hire\",\"home\":\"https://kevin.primals.eco/hire\"}},\
{{\"id\":\"spore\",\"home\":\"https://sporeprint.primals.eco/\"}},\
{{\"id\":\"thesis\",\"home\":\"https://thesis.primals.eco/\"}},\
{{\"id\":\"kantheosis\",\"home\":\"https://kantheosis.primals.eco/\"}},\
{{\"id\":\"atlas\",\"home\":\"https://sporeprint.primals.eco/philosophy/\"}},\
{{\"id\":\"detroit\",\"home\":\"https://detroit.primals.eco/\"}},\
{{\"id\":\"reedit\",\"home\":\"https://reedit.primals.eco/\"}},\
{{\"id\":\"water\",\"home\":\"https://water.primals.eco/\"}},\
{{\"id\":\"kenshi\",\"home\":\"https://kenshi.primals.eco/\"}},\
{{\"id\":\"foot\",\"home\":\"https://footprint.primal.eco/\"}},\
{{\"id\":\"book\",\"home\":\"https://hud.primals.eco/book\",\"law\":\"vanilla rustdesk · Gaia address book\"}},\
{{\"id\":\"nestgate\",\"home\":\"https://nestgate.io/\",\"law\":\"THROUGH · gossip · never iframe\"}}\
]}}"
    )
}

pub fn page(host: &str, path: &str) -> String {
    let seo = crate::seo_protocol::lead(host, path, "nest · composite · even OUT · odd IN", "Even numbers are OUT. Odd numbers are IN. GIS is HUD. nestgate is TRANS.");
    format!("<!DOCTYPE html><html lang='en' data-face='human'><head><meta charset='utf-8'><meta name='viewport' content='width=device-width,initial-scale=1'><title>nest · composite</title>{seo}<link rel='stylesheet' href='/static/css/senses-redox.css?v=25'></head><body class='sn-pane'><header class='sn-top'><div class='sn-brand'><strong>NEST · COMPOSITE</strong><nav class='sn-links'><a href='https://hud.primals.eco/senses'>HUD GIS</a><a href='https://kevin.primals.eco/'>ME</a><a href='https://sporeprint.primals.eco/'>spore</a><a href='https://nestgate.io/'>TRANS</a></nav></div><span class='sn-pill'>even OUT · odd IN</span></header><main class='sn-wrap'><article class='zh-body'><h1>even OUT · odd IN</h1><p>IN / UP / THROUGH stay three mouths. sporePrint keeps science. kevin keeps ME. HUD keeps Earth. nestgate keeps the tube. 0 is NULL — even, shared Terra of null size. Nested clones are even: off Gaia git.</p><div id='sn-nest-homes'></div></article></main><script src='/static/js/redox/emitted/nest-unify.js?v=3'></script><script src='/static/js/redox/emitted/tube-feet.js?v=1'></script></body></html>")
}
