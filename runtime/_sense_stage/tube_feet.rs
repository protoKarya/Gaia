//! tube_feet.rs — thymus feet. OUTER TRIAD: kevin SEO root · hud+water hop-1 · ≤3 hops.

use crate::json_min::esc;
use std::path::Path;

/// href, title, src, parent.
const FEET: &[(&str, &str, &str, &str)] = &[
    // hop 0
    ("https://kevin.primals.eco/", "kevin ME landing", "whitePaper/attsi/non-anon/who_what_where_why.md", "/"),
    ("/me", "artisan ME", "whitePaper/attsi/non-anon/who_what_where_why.md", "/"),
    // hop 1 — outer triad + library
    ("https://kevin.primals.eco/hire", "Hire CV", "whitePaper/attsi/non-anon/resume.md", "https://kevin.primals.eco/"),
    ("/hire", "Hire CV local", "whitePaper/attsi/non-anon/resume.md", "https://kevin.primals.eco/"),
    ("https://hud.primals.eco/senses", "HUD GIS", "", "https://kevin.primals.eco/"),
    ("https://water.primals.eco/", "water", "", "https://kevin.primals.eco/"),
    ("https://sporeprint.primals.eco/", "sporePrint", "sporePrint/content/_index.md", "https://kevin.primals.eco/"),
    ("https://sporeprint.primals.eco/philosophy/", "atlasHugged", "sporePrint/content/philosophy/_index.md", "https://kevin.primals.eco/"),
    ("https://thesis.primals.eco/", "thesis", "sporePrint/content/thesis/_index.md", "https://kevin.primals.eco/"),
    ("https://hud.primals.eco/senses#yellowstone", "Yellowstone", "whitePaper/attsi/non-anon/who_what_where_why.md#yellowstone", "https://kevin.primals.eco/"),
    ("https://me.primals.eco/", "visitor ME", "whitePaper/attsi/non-anon/who_what_where_why.md", "https://kevin.primals.eco/"),
    // hop 2
    ("https://hud.primals.eco/paintings", "365 paintings", "", "https://hud.primals.eco/senses"),
    ("https://hud.primals.eco/senses#anderson", "Anderson-QS", "sporePrint/content/science/01_anderson_qs.md", "https://hud.primals.eco/senses"),
    ("https://hud.primals.eco/nest", "nest composite", "", "https://hud.primals.eco/senses"),
    ("https://hud.primals.eco/senses#watering", "wateringHole", "", "https://hud.primals.eco/senses"),
    ("https://detroit.primals.eco/", "detroit", "", "https://hud.primals.eco/senses"),
    ("https://kantheosis.primals.eco/", "kantheosis", "sporePrint/content/philosophy/the_knowledge_numeric.md", "https://sporeprint.primals.eco/philosophy/"),
    ("https://hypothesis.primals.eco/", "hypothesis", "sporePrint/content/hypothesis/_index.md", "https://sporeprint.primals.eco/"),
    ("https://sporeprint.primals.eco/science/79_zk_np_solved/", "ZK papers", "sporePrint/content/science/79_zk_np_solved.md", "https://sporeprint.primals.eco/"),
    ("https://hud.primals.eco/museum", "museum", "", "https://hud.primals.eco/senses"),
    // hop 3
    ("https://kenshi.primals.eco/", "kenshi desk", "", "https://hud.primals.eco/nest"),
    ("https://footprint.primal.eco/", "footPrint GIS", "", "https://hud.primals.eco/nest"),
    ("https://nestgate.io/", "nestgate TRANS", "", "https://hud.primals.eco/nest"),
    ("https://hud.primals.eco/glossary", "glossary", "", "https://hud.primals.eco/museum"),
    ("https://hud.primals.eco/catalog", "index", "", "https://hud.primals.eco/museum"),
    ("https://hud.primals.eco/bestiary", "bestiary", "", "https://hud.primals.eco/museum"),
];

fn canon(h: &str) -> String {
    h.trim_end_matches('/').to_string()
}

fn bite(repo: &Path, src: &str) -> (u32, String) {
    if src.is_empty() {
        return (0, String::new());
    }
    let path = src.split('#').next().unwrap_or(src);
    let raw = match std::fs::read_to_string(repo.join(path)) {
        Ok(s) => s,
        Err(_) => return (0, "not on this face yet".into()),
    };
    let body = raw.split("+++\n").nth(2).unwrap_or(&raw);
    let words = body.split_whitespace().count() as u32;
    let mut out = String::new();
    for line in body.lines() {
        let l = line.trim();
        if l.is_empty() || l.starts_with('#') {
            continue;
        }
        if l.contains("586") || l.contains("192.168") || l.contains("10.0.") || l.contains("10.1.") {
            continue;
        }
        if !out.is_empty() {
            out.push(' ');
        }
        out.push_str(l);
        if out.len() > 160 {
            break;
        }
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
        if seen_h.iter().any(|h| h == &c) {
            dup += 1;
            continue;
        }
        seen_h.push(c);
        if !src.is_empty() && seen_s.iter().any(|s| s == src) {
            cycle += 1;
        } else if !src.is_empty() {
            seen_s.push(*src);
        }
        if parent.is_empty() {
            orphan += 1;
        }
        let (words, bite) = bite(repo, src);
        let par = if parent.is_empty() { "/senses" } else { *parent };
        parts.push(format!(
            "{{\"href\":\"{}\",\"title\":\"{}\",\"src\":\"{}\",\"parent\":\"{}\",\"words\":{words},\"bite\":\"{}\"}}",
            esc(href),
            esc(title),
            esc(src),
            esc(par),
            esc(&bite)
        ));
    }
    format!(
        "{{\"ok\":true,\"organ\":\"thymus\",\"law\":\"outer triad · kevin SEO root · hud+water hop-1 · philosophy/thesis ≤3 · self is not food\",\"self\":{},\"dup\":{dup},\"cycle\":{cycle},\"orphan\":{orphan},\"feet\":[{}]}}",
        seen_h.len(),
        parts.join(",")
    )
}
