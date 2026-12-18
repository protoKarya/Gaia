//! nest_unify.rs — one home per view · path clipper + dedupe · prove trio mouths (IN/UP/THROUGH).
//! loamSpine=permanence home · rhizoCrypt=content-address path · sweetGrass=attribution braid.

const GIS: &[&str] = &["senses", "hud", "gis", "globe", "sphere", "earth", "yellowstone", "paintings", "anchor"];
const ME: &[&str] = &["me", "hire", "cv", "resume", "who", "artisan"];
const LIB: &[&str] = &["glossary", "catalog", "bestiary", "museum", "alexandria", "nest", "composite"];
const SCIENCE: &[&str] = &["sporeprint", "spore", "hypothesis", "cogen", "thesis", "kantheosis", "knome", "philosophy", "science", "technical", "story", "pseudospore"];

fn slug(path: &str) -> String {
    clip_path(path).trim_matches('/').split('/').next().unwrap_or("").to_ascii_lowercase()
}

fn trans(host: &str) -> bool { host.ends_with("nestgate.io") && !host.starts_with("hud.") }
fn hud_host(host: &str) -> bool {
    host.starts_with("hud.") || host.starts_with("gis.") || host.starts_with("in.") || host.starts_with("metaverse.")
        || host == "hud.gaia" || host == "pi.gaia" || host == "northgate" || host.ends_with(".gaia")
}
fn me_host(host: &str) -> bool { host.starts_with("kevin.") || host.starts_with("me.") }
fn local_host(host: &str) -> bool {
    let h = host.split(':').next().unwrap_or(host);
    h == "localhost" || h == "127.0.0.1" || h == "::1" || h == "hud.gaia" || h == "pi.gaia" || h == "northgate"
        || h.starts_with("192.168.") || h.starts_with("10.") || h.ends_with(".local") || h.ends_with(".gaia")
}

/// Path clipper + consecutive dedupe (rhizoCrypt-shaped address).
/// `/sporeprint/sporeprint/hypothesis/` → `/sporeprint/hypothesis` · empty → `/`
pub fn clip_path(path: &str) -> String {
    let raw = path.split('#').next().unwrap_or(path).split('?').next().unwrap_or(path);
    let mut out: Vec<String> = Vec::new();
    for part in raw.split('/') {
        let p = part.trim().to_ascii_lowercase();
        if p.is_empty() || p == "." || p == "index" || p == "index.html" { continue; }
        if p == ".." { let _ = out.pop(); continue; }
        if out.last().map(|x| x == &p).unwrap_or(false) { continue; } // consecutive dedupe
        // prove-trio synonym collapse
        let p = match p.as_str() {
            "spore" | "print" => "sporeprint".into(),
            "hypotheses" => "hypothesis".into(),
            other => other.to_string(),
        };
        if out.last().map(|x| x == &p).unwrap_or(false) { continue; }
        out.push(p);
    }
    if out.is_empty() { "/".into() } else { format!("/{}", out.join("/")) }
}

/// HUD SKIN pulls science badges into self (do not DISSOLVE over them).
/// Returns (render_as_host, clipped_path) when content should paint under HUD.
pub fn pull_into_skin(host: &str, path: &str) -> Option<(String, String)> {
    if host != "hud.primals.eco" { return None; }
    let clipped = clip_path(path);
    let clean = clipped.trim_matches('/');
    if clean.is_empty() || matches!(clean, "dissolve" | "index") { return None; }
    let head = clean.split('/').next().unwrap_or("");
    if SCIENCE.contains(&head) {
        // strip leading sporeprint/ so sporeprint host + /hypothesis finds content
        let rel = clean.strip_prefix("sporeprint/").unwrap_or(clean);
        let rel = if rel == "sporeprint" { "" } else { rel };
        let as_path = if rel.is_empty() { "/".into() } else { format!("/{rel}") };
        let as_host = match rel.split('/').next().unwrap_or("") {
            "hypothesis" => "hypothesis.primals.eco",
            "cogen" => "cogen.primals.eco",
            "thesis" => "thesis.primals.eco",
            "kantheosis" | "knome" | "philosophy" => "philosophy.primals.eco",
            _ => "sporeprint.primals.eco",
        };
        return Some((as_host.into(), as_path));
    }
    if GIS.contains(&head) {
        return Some(("hud.primals.eco".into(), clipped));
    }
    None
}

pub fn location(host: &str, path: &str) -> Option<String> {
    if trans(host) || host.starts_with("kenshi.") || local_host(host) { return None; }
    let clipped = clip_path(path);
    // Already clipped vs raw — redirect if dirty path had dupes (sweetGrass attribution to canonical)
    if clipped != path.split('#').next().unwrap_or(path).split('?').next().unwrap_or(path)
        && clipped != "/"
        && path.trim_matches('/') != clipped.trim_matches('/')
    {
        // only redirect when consecutive dupes / synonym noise present
        let noisy = path.to_ascii_lowercase();
        if noisy.contains("//") || noisy.contains("sporeprint/sporeprint") || noisy.contains("hypothesis/hypothesis")
            || noisy.contains("/spore/") || noisy.contains("/print/")
        {
            return Some(format!("https://{host}{clipped}"));
        }
    }
    let s = slug(&clipped);
    // Dead mouths. The page that answers lives on the host that already serves it.
    if host == "academy.primals.eco" { return Some("https://hud.primals.eco/academy".into()); }
    if host == "fossil.primals.eco" { return Some("https://hud.primals.eco/fossil".into()); }
    if host == "game.primals.eco" { return Some("https://primals.eco/games".into()); }
    if host == "pulse.primals.eco" { return Some("https://primals.eco/pulse".into()); }
    if host == "api.primals.eco" { return Some("https://hud.primals.eco/api".into()); }
    if host == "hud.home.primals.eco" || host.ends_with(".hud.home.primals.eco") {
        let tail = if s.is_empty() { "senses".into() } else { clipped.trim_start_matches('/').to_string() };
        return Some(format!("https://hud.primals.eco/{tail}"));
    }
    if s == "lee" { return Some("https://primals.eco/ltee".into()); }
    if s == "stories" && host != "hud.primals.eco" { return Some("https://hud.primals.eco/stories".into()); }
    if s == "api" && host != "hud.primals.eco" { return Some("https://hud.primals.eco/api".into()); }
    if s == "academy" && host != "hud.primals.eco" { return Some("https://hud.primals.eco/academy".into()); }
    if s == "fossil" && host != "hud.primals.eco" { return Some("https://hud.primals.eco/fossil".into()); }
    if s == "game" { return Some("https://primals.eco/games".into()); }
    // HUD root stays dissolve (handled in living_organs) — do not redirect away science pulls
    if host == "hud.primals.eco" {
        if s.is_empty() || s == "dissolve" { return None; }
        if SCIENCE.contains(&s.as_str()) { return None; } // pull-into-self, not bounce
        if GIS.contains(&s.as_str()) { return None; }
    }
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
    // wrong-mouth science on land → spore door (IN mouth keeps badges; HUD pulls)
    if SCIENCE.contains(&s.as_str()) && host == "primals.eco" {
        let rest = clipped.trim_start_matches('/').strip_prefix("sporeprint").unwrap_or(clipped.trim_start_matches('/'));
        let rest = rest.trim_matches('/');
        return Some(if rest.is_empty() {
            "https://sporeprint.primals.eco/".into()
        } else {
            format!("https://sporeprint.primals.eco/{rest}/")
        });
    }
    None
}

pub fn json() -> String {
    format!(
        "{{\"ok\":true,\"organ\":\"nest\",\"law\":\"one home per view · HEAD totality ATOP nestgate · fly organism Gaia=brain·HUD=eye·nestgate=body · github.io CROWN/MASK · path clip+dedupe · prove trio mouths\",\
\"parity\":{{\"law\":\"even OUT · odd IN\",\"zero\":\"NULL · even · OUT · Terra of null size\",\"keep\":\"IN / UP / THROUGH stay three mouths. CROWN=github.io mask. HEAD totality bubble (HUD + FootPrint GIS + Numinous/McCulloch rooms) sits ATOP nestgate BODY. Wire TO/THROUGH nest. sporePrint science on crown. kevin keeps ME.\",\
\"n\":[{{\"n\":1,\"id\":\"IN\",\"p\":\"odd\",\"face\":\"IN\",\"home\":\"https://primals.eco/\"}},{{\"n\":2,\"id\":\"UP\",\"p\":\"even\",\"face\":\"OUT\",\"home\":\"https://primal.eco/\"}},{{\"n\":3,\"id\":\"THROUGH\",\"p\":\"odd\",\"face\":\"IN\",\"home\":\"https://nestgate.io/\"}}]}},\
\"fly_organism\":{{\"law\":\"Gaia=flyBrain · HUD=compound eye · nestgate.io=fly BODY\",\"brain\":\"https://hud.primals.eco/flybrain\",\"eye\":\"https://hud.primals.eco/senses\",\"body\":\"https://nestgate.io/\",\"gaze\":\"bingoCube A×C×I → gaia-gaze\",\"gut\":\"/data/gut/flybrain-hud-eyeball.json\",\"handoff\":\"wateringHole/handoffs/HANDOFF_FLYBRAIN_COMPOUND_EYE_NESTGATE_BODY_019.md\"}},\
\"head_totality\":{{\"layer\":\"HEAD\",\"sits_atop\":\"https://nestgate.io/\",\"crown\":\"https://protokarya.github.io/sporePrint/\",\"keep\":[\"hud.primals.eco\",\"FootPrint GIS\",\"Numinous/McCulloch many-rooms\"],\"organs\":[{{\"id\":\"hud\",\"home\":\"https://hud.primals.eco/senses\",\"role\":\"compound eye\"}},{{\"id\":\"flybrain\",\"home\":\"https://hud.primals.eco/flybrain\",\"role\":\"Gaia flyBrain\"}},{{\"id\":\"footprint\",\"home\":\"https://footprint.primals.eco/\"}},{{\"id\":\"numinous\",\"home\":\"https://nestgate.io/play\",\"api\":\"https://nestgate.io/api/rooms\"}}],\"gut\":\"/data/gut/head-totality.json\"}},\
\"prove_trio\":{{\"loamSpine\":\"permanence · one home\",\"rhizoCrypt\":\"clip+dedupe path address\",\"sweetGrass\":\"attribution braid · credit when live\"}},\
\"mouths\":{{\"IN\":\"https://primals.eco/\",\"UP\":\"https://primal.eco/\",\"THROUGH\":\"https://nestgate.io/\"}},\
\"homes\":[\
{{\"id\":\"senses\",\"home\":\"https://hud.primals.eco/senses\",\"not\":\"sporeprint/kevin empty compile\",\"layer\":\"HEAD\"}},\
{{\"id\":\"yellowstone\",\"home\":\"https://hud.primals.eco/senses#yellowstone\",\"not\":\"/senses on other mouths\"}},\
{{\"id\":\"kevin\",\"home\":\"https://kevin.primals.eco/\",\"not\":\"/me on sporeprint\"}},\
{{\"id\":\"hire\",\"home\":\"https://kevin.primals.eco/hire\"}},\
{{\"id\":\"spore\",\"home\":\"https://sporeprint.primals.eco/\"}},\
{{\"id\":\"crown\",\"home\":\"https://protokarya.github.io/sporePrint/\",\"law\":\"CROWN/MASK · github.io UPPER above HEAD\"}},\
{{\"id\":\"thesis\",\"home\":\"https://thesis.primals.eco/\"}},\
{{\"id\":\"kantheosis\",\"home\":\"https://kantheosis.primals.eco/\"}},\
{{\"id\":\"atlas\",\"home\":\"https://sporeprint.primals.eco/philosophy/\"}},\
{{\"id\":\"detroit\",\"home\":\"https://detroit.primals.eco/\"}},\
{{\"id\":\"reedit\",\"home\":\"https://reedit.primals.eco/\"}},\
{{\"id\":\"water\",\"home\":\"https://water.primals.eco/\"}},\
{{\"id\":\"kenshi\",\"home\":\"https://kenshi.primals.eco/\"}},\
{{\"id\":\"foot\",\"home\":\"https://footprint.primals.eco/\",\"layer\":\"HEAD\",\"law\":\"FootPrint GIS · HEAD organ\"}},\
{{\"id\":\"book\",\"home\":\"https://hud.primals.eco/book\",\"law\":\"vanilla rustdesk · Gaia address book\"}},\
{{\"id\":\"nestgate\",\"home\":\"https://nestgate.io/\",\"law\":\"fly BODY · THROUGH · compound eye sits ATOP\"}},\
{{\"id\":\"flybrain\",\"home\":\"https://hud.primals.eco/flybrain\",\"layer\":\"HEAD\",\"law\":\"Gaia IS flyBrain · drives compound eye\"}},\
{{\"id\":\"play\",\"home\":\"https://nestgate.io/play\",\"layer\":\"HEAD\",\"law\":\"Numinous/McCulloch many-rooms · HEAD organ · petalTongue paints\"}},\
{{\"id\":\"hypothesis\",\"home\":\"https://hypothesis.primals.eco/\",\"pull\":\"hud.primals.eco/sporeprint/hypothesis → SKIN pulls\"}}\
],\
\"organ_lifecycle\":{{\"law\":\"NEST-01 · shell 200 ≠ hydrated\",\"states\":[\"loading\",\"live\",\"stale\",\"offline\",\"unauthorized\",\"unavailable\",\"error\"],\
\"timeout_ms\":8000,\"observed\":\"2026-12-10\",\
\"organs\":[\
{{\"id\":\"hud\",\"href\":\"https://hud.primals.eco/senses\",\"probe\":\"/api/nest\",\"state\":\"loading\"}},\
{{\"id\":\"footprint\",\"href\":\"https://footprint.primals.eco/\",\"probe\":\"/\",\"state\":\"loading\"}},\
{{\"id\":\"numinous\",\"href\":\"https://nestgate.io/play\",\"probe\":\"/api/rooms\",\"state\":\"loading\"}},\
{{\"id\":\"detroit\",\"href\":\"https://detroit.primals.eco/\",\"probe\":\"/validate/\",\"state\":\"loading\"}},\
{{\"id\":\"clutch\",\"href\":\"https://clutch.primals.eco/\",\"probe\":\"/graph.json\",\"state\":\"loading\"}}\
]}}}}"
    )
}

pub fn page(host: &str, path: &str) -> String {
    let seo = crate::seo_protocol::lead(host, path, "nest · composite · even OUT · odd IN", "Even numbers are OUT. Odd numbers are IN. GIS is HUD. nestgate is TRANS.");
    format!("<!DOCTYPE html><html lang='en' data-face='human'><head><meta charset='utf-8'><meta name='viewport' content='width=device-width,initial-scale=1'><title>nest · composite</title>{seo}<link rel='stylesheet' href='/static/css/senses-redox.css?v=25'></head><body class='sn-pane'><header class='sn-top'><div class='sn-brand'><strong>NEST · COMPOSITE</strong><nav class='sn-links'><a href='https://hud.primals.eco/senses'>HUD GIS</a><a href='https://kevin.primals.eco/'>ME</a><a href='https://sporeprint.primals.eco/'>spore</a><a href='https://nestgate.io/'>TRANS</a></nav></div><span class='sn-pill'>even OUT · odd IN · clip+dedupe</span></header><main class='sn-wrap'><article class='zh-body'><h1>even OUT · odd IN</h1><p>IN / UP / THROUGH stay three mouths. prove trio: loamSpine home · rhizoCrypt path · sweetGrass credit. HUD SKIN pulls sporePrint badges into self — DISSOLVE is only <code>/</code>.</p><div id='sn-nest-homes'></div><section id='sn-organ-life' data-nest01='1'><h2>organ lifecycle</h2><p class='sn-kv'>loading · live · stale · offline · unauthorized · unavailable · error — shell 200 ≠ hydrated</p><div id='sn-organ-cards'></div></section></article></main><script src='/static/js/redox/emitted/nest-unify.js?v=5'></script><script src='/static/js/redox/emitted/tube-feet.js?v=1'></script></body></html>")
}
