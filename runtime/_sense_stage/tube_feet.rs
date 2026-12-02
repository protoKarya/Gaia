//! tube_feet.rs — thymus feet. Kevin outer triad + Detroit public triad ≤3 hops.

use crate::json_min::esc;
use std::path::Path;

/// href, title, src, parent.
const FEET: &[(&str, &str, &str, &str)] = &[
    // ===== KEVIN OUTER TRIAD =====
    // hop 0
    ("https://kevin.primals.eco/", "artisan ME", "whitePaper/attsi/non-anon/who_what_where_why.md", "/"),
    // hop 1
    ("https://kevin.primals.eco/hire", "Hire CV", "whitePaper/attsi/non-anon/resume.md", "https://kevin.primals.eco/"),
    ("https://hud.primals.eco/senses", "HUD GIS", "", "https://kevin.primals.eco/"),
    ("https://water.primals.eco/", "water", "", "https://kevin.primals.eco/"),
    ("https://sporeprint.primals.eco/", "sporePrint", "sporePrint/content/_index.md", "https://kevin.primals.eco/"),
    ("https://sporeprint.primals.eco/philosophy/", "atlasHugged", "sporePrint/content/philosophy/_index.md", "https://kevin.primals.eco/"),
    ("https://thesis.primals.eco/", "thesis", "sporePrint/content/thesis/_index.md", "https://kevin.primals.eco/"),
    ("https://hud.primals.eco/senses#yellowstone", "Yellowstone", "whitePaper/attsi/non-anon/who_what_where_why.md#yellowstone", "https://kevin.primals.eco/"),
    ("https://me.primals.eco/", "visitor ME", "whitePaper/attsi/non-anon/who_what_where_why.md", "https://kevin.primals.eco/"),
    // hop 2 (kevin subgraph) — detroit linked as sibling door, not owner of detroit children
    ("https://hud.primals.eco/paintings", "365 paintings", "", "https://hud.primals.eco/senses"),
    ("https://hud.primals.eco/senses#anderson", "Anderson-QS", "sporePrint/content/science/01_anderson_qs.md", "https://hud.primals.eco/senses"),
    ("https://hud.primals.eco/nest", "nest composite", "", "https://hud.primals.eco/senses"),
    ("https://hud.primals.eco/senses#watering", "wateringHole", "", "https://hud.primals.eco/senses"),
    ("https://kantheosis.primals.eco/", "kantheosis", "sporePrint/content/philosophy/the_knowledge_numeric.md", "https://sporeprint.primals.eco/philosophy/"),
    ("https://hypothesis.primals.eco/", "hypothesis", "sporePrint/content/hypothesis/_index.md", "https://sporeprint.primals.eco/"),
    ("https://sporeprint.primals.eco/science/79_zk_np_solved/", "ZK papers", "sporePrint/content/science/79_zk_np_solved.md", "https://sporeprint.primals.eco/"),
    ("https://hud.primals.eco/museum", "museum", "", "https://hud.primals.eco/senses"),
    // hop 3 kevin leaves
    ("https://kenshi.primals.eco/", "kenshi desk", "", "https://hud.primals.eco/nest"),
    ("https://footprint.primal.eco/", "footPrint GIS", "", "https://hud.primals.eco/nest"),
    ("https://nestgate.io/", "nestgate TRANS", "", "https://hud.primals.eco/nest"),
    ("https://hud.primals.eco/glossary", "glossary", "", "https://hud.primals.eco/museum"),
    ("https://hud.primals.eco/catalog", "index", "", "https://hud.primals.eco/museum"),
    ("https://hud.primals.eco/bestiary", "bestiary", "", "https://hud.primals.eco/museum"),
    // ===== DETROIT PUBLIC TRIAD =====
    // hop 0
    ("https://detroit.primals.eco/", "detroit public record", "publicRecord/site/content/_index.md", "/"),
    // hop 1
    ("https://github.com/defendDetroit/publicRecord", "publicRecord evidence", "publicRecord/README.md", "https://detroit.primals.eco/"),
    ("https://github.com/defendDetroit", "defendDetroit org", "", "https://detroit.primals.eco/"),
    ("https://tuebor.primals.eco/", "tuebor defend", "tuebor/site/content/_index.md", "https://detroit.primals.eco/"),
    ("https://clutch.primals.eco/", "clutch investigation", "", "https://detroit.primals.eco/"),
    ("https://gorilla.primals.eco/", "gorilla methodology", "whitePaper/guerillaGorilla/_index.md", "https://detroit.primals.eco/"),
    // hop 2
    ("https://detroit.primals.eco/analysis/under-threat/", "under threat", "publicRecord/site/content/analysis/under-threat.md", "https://github.com/defendDetroit/publicRecord"),
    ("https://detroit.primals.eco/analysis/the-enterprise/", "the enterprise", "publicRecord/site/content/analysis/the-enterprise.md", "https://github.com/defendDetroit/publicRecord"),
    ("https://github.com/defendDetroit/cash4kids", "cash4kids", "", "https://github.com/defendDetroit"),
    ("https://github.com/defendDetroit/blackbook", "blackbook", "", "https://github.com/defendDetroit"),
    // hop 3
    ("https://tuebor.primals.eco/investigate/", "FOIA investigate", "", "https://tuebor.primals.eco/"),
    ("https://tuebor.primals.eco/actors/", "actors", "", "https://clutch.primals.eco/"),
    ("https://tuebor.primals.eco/timeline/", "timeline", "", "https://detroit.primals.eco/analysis/under-threat/"),
];

fn canon(h: &str) -> String {
    h.trim_end_matches('/').to_string()
}

fn kind(href: &str, src: &str, parent: &str) -> &'static str {
    if parent.is_empty() {
        return "orphan";
    }
    if src.is_empty() {
        if href.contains("hud.primals.eco") {
            return "instrument";
        }
        if href.starts_with("http") {
            return "sibling";
        }
        return "barren";
    }
    "meal"
}

fn bite(repo: &Path, src: &str) -> (u32, String) {
    let path = src.split('#').next().unwrap_or(src);
    if path.is_empty() {
        return (0, String::new());
    }
    let raw = match std::fs::read_to_string(repo.join(path)) {
        Ok(s) => s,
        Err(_) => return (0, "barren · not on this face yet".into()),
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
    let (mut dup, mut cycle, mut orphan, mut barren) = (0u32, 0u32, 0u32, 0u32);
    for (href, title, src, parent) in FEET {
        let c = canon(href);
        if seen_h.iter().any(|h| h == &c) {
            dup += 1;
            continue;
        }
        seen_h.push(c);
        let k = kind(href, src, parent);
        if k == "barren" {
            barren += 1;
        }
        if k == "orphan" {
            orphan += 1;
        }
        if !src.is_empty() && seen_s.iter().any(|s| s == src) {
            cycle += 1;
        } else if !src.is_empty() {
            seen_s.push(*src);
        }
        let (words, bite) = bite(repo, src);
        let par = if parent.is_empty() { "/senses" } else { *parent };
        parts.push(format!(
            "{{\"href\":\"{}\",\"title\":\"{}\",\"src\":\"{}\",\"parent\":\"{}\",\"kind\":\"{k}\",\"words\":{words},\"bite\":\"{}\"}}",
            esc(href),
            esc(title),
            esc(src),
            esc(par),
            esc(&bite)
        ));
    }
    let left = barren + orphan + cycle;
    format!(
        "{{\"ok\":true,\"organ\":\"thymus\",\"law\":\"kevin outer triad + detroit public triad · ≤3 hops · self is not food\",\"self\":{},\"barren\":{barren},\"left\":{left},\"dup\":{dup},\"cycle\":{cycle},\"orphan\":{orphan},\"feet\":[{}]}}",
        seen_h.len(),
        parts.join(",")
    )
}
