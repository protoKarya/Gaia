//! tube_feet.rs — Kevin/Detroit triads + github.io UPPER ≤3 hops · CATCH fail→HUD/mesh. (<100L)
use crate::json_min::esc;
use std::path::Path;
/// href, title, src, parent
const FEET: &[(&str, &str, &str, &str)] = &[
    ("https://kevin.primals.eco/", "artisan ME", "whitePaper/attsi/non-anon/who_what_where_why.md", "/"),
    ("https://hud.primals.eco/senses", "HUD GIS mesh", "", "https://kevin.primals.eco/"),
    ("https://water.primals.eco/", "water", "", "https://kevin.primals.eco/"),
    ("https://sporeprint.primals.eco/", "sporePrint door", "sporePrint/content/_index.md", "https://kevin.primals.eco/"),
    ("https://protokarya.github.io/sporePrint/", "UPPER sporePrint", "sporePrint/content/_index.md", "https://sporeprint.primals.eco/"),
    ("https://protokarya.github.io/sporePrint/lab/living-systems/", "living-systems UPPER", "sporePrint/content/lab/living-systems.md", "https://protokarya.github.io/sporePrint/"),
    ("https://protokarya.github.io/sporePrint/pseudospore/", "pseudospore UPPER", "sporePrint/content/pseudospore/_index.md", "https://protokarya.github.io/sporePrint/"),
    ("https://protokarya.github.io/sporePrint/thesis/", "thesis UPPER", "sporePrint/content/thesis/_index.md", "https://protokarya.github.io/sporePrint/"),
    ("https://thesis.primals.eco/", "thesis door", "sporePrint/content/thesis/_index.md", "https://sporeprint.primals.eco/"),
    ("https://hypothesis.primals.eco/", "hypothesis", "sporePrint/content/hypothesis/_index.md", "https://sporeprint.primals.eco/"),
    ("https://hud.primals.eco/senses#mesh", "HUD mesh catch", "", "https://protokarya.github.io/sporePrint/"),
    ("https://hud.primals.eco/senses#hypothesis", "HUD instrument", "", "https://hypothesis.primals.eco/"),
    ("https://detroit.primals.eco/", "detroit public record", "publicRecord/site/content/_index.md", "/"),
    ("https://github.com/defendDetroit/publicRecord", "publicRecord evidence", "publicRecord/README.md", "https://detroit.primals.eco/"),
    ("https://github.com/defendDetroit", "defendDetroit org", "", "https://detroit.primals.eco/"),
    ("https://tuebor.primals.eco/", "tuebor defend", "tuebor/site/content/_index.md", "https://detroit.primals.eco/"),
    ("https://clutch.primals.eco/", "clutch investigation", "", "https://detroit.primals.eco/"),
    ("https://gorilla.primals.eco/", "gorilla methodology", "", "https://detroit.primals.eco/"),
    ("https://nestgate.io/", "nestgate TRANS", "", "https://hud.primals.eco/senses"),
    ("https://hud.primals.eco/museum", "museum", "", "https://hud.primals.eco/senses"),
    ("https://kevin.primals.eco/hire", "Hire CV", "whitePaper/attsi/non-anon/resume.md", "https://kevin.primals.eco/"),
];
/// fail door → live UPPER/HUD catch (gateway 404/502/521)
const CATCH: &[(&str, &str, &str)] = &[
    ("https://protokarya.github.io/thesis/", "https://protokarya.github.io/sporePrint/thesis/", "https://hud.primals.eco/senses#hypothesis"),
    ("https://protokarya.github.io/", "https://protokarya.github.io/sporePrint/", "https://hud.primals.eco/senses#mesh"),
    ("https://thesis.primals.eco/", "https://protokarya.github.io/sporePrint/thesis/", "https://hud.primals.eco/senses"),
    ("https://detroit.primals.eco/", "https://detroit.primals.eco/", "https://hud.primals.eco/senses"),
    ("https://sporeprint.primals.eco/", "https://protokarya.github.io/sporePrint/", "https://hud.primals.eco/senses#mesh"),
];
fn canon(h: &str) -> String { h.trim_end_matches('/').to_string() }
fn bite(repo: &Path, src: &str) -> (u32, String) {
    if src.is_empty() { return (0, String::new()); }
    let path = src.split('#').next().unwrap_or(src);
    let raw = match std::fs::read_to_string(repo.join(path)) { Ok(s) => s, Err(_) => return (0, "barren · catch → HUD mesh".into()) };
    let body = raw.split("+++\n").nth(2).unwrap_or(&raw);
    let words = body.split_whitespace().count() as u32;
    let mut out = String::new();
    for line in body.lines() {
        let l = line.trim();
        if l.is_empty() || l.starts_with('#') || l.contains("192.168") { continue; }
        if !out.is_empty() { out.push(' '); }
        out.push_str(l);
        if out.len() > 160 { break; }
    }
    (words, out.chars().take(140).collect())
}
pub fn json(repo: &Path) -> String {
    let mut seen_h: Vec<String> = Vec::new();
    let mut seen_s: Vec<&str> = Vec::new();
    let mut parts = Vec::new();
    let (mut dup, mut cycle, mut orphan) = (0u32, 0u32, 0u32);
    for (href, title, src, parent) in FEET {
        let c = canon(href);
        if seen_h.iter().any(|h| h == &c) { dup += 1; continue; }
        seen_h.push(c);
        if parent.is_empty() { orphan += 1; }
        if !src.is_empty() && seen_s.iter().any(|s| s == src) { cycle += 1; } else if !src.is_empty() { seen_s.push(*src); }
        let (words, bite) = bite(repo, src);
        let par = if parent.is_empty() { "/senses" } else { *parent };
        parts.push(format!("{{\"href\":\"{}\",\"title\":\"{}\",\"src\":\"{}\",\"parent\":\"{}\",\"words\":{words},\"bite\":\"{}\"}}", esc(href), esc(title), esc(src), esc(par), esc(&bite)));
    }
    let catch: Vec<String> = CATCH.iter().map(|(f, live, hud)| {
        format!("{{\"fail\":\"{}\",\"live\":\"{}\",\"hud\":\"{}\"}}", esc(f), esc(live), esc(hud))
    }).collect();
    format!("{{\"ok\":true,\"organ\":\"thymus\",\"law\":\"UPPER github.io ↔ HUD mesh · fail gateways CATCH to live · ≤3 hops · self is not food\",\"self\":{},\"dup\":{dup},\"cycle\":{cycle},\"orphan\":{orphan},\"catch\":[{}],\"feet\":[{}]}}", seen_h.len(), catch.join(","), parts.join(","))
}
