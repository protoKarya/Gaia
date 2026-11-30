//! living_organs.rs — Dynamic petalTongue + Rust Synthesis for All 95 Extracted Organ Genomes (<100 lines).

use crate::json_min::{esc, str_field};
use crate::living_shells::{render_core_shell, THRU};
use crate::zola_hugo_live::try_render_zola_or_hugo;
use std::path::Path;

fn map_alias(host: &str, raw_slug: &str) -> String {
    if raw_slug.is_empty() || raw_slug == "index" {
        if host.starts_with("hud.") || host.starts_with("in.") || host.starts_with("gis.") { return "senses".into(); }
        if host.ends_with("nestgate.io") && !host.starts_with("hud.") { return "nestgate".into(); }
        return match host.split('.').next().unwrap_or("senses") {
            "www" => "primals".into(), "questions" => "hypothesis".into(), "kevin" => "me".into(),
            "gallery" | "art" => "paintings".into(), "library" | "lexicon" => "alexandria".into(),
            "book" | "catalog" => "catalog".into(),
            "spore" | "print" | "footprint" => "sporeprint".into(),
            "evidence" | "cashforkids" => "detroit".into(),
            lab => lab.to_string(),
        };
    }
    if host.ends_with("nestgate.io") && !host.starts_with("hud.") && !host.starts_with("in.") && !host.starts_with("gaia.") {
        match raw_slug { "senses" | "hud" | "ide" | "code" | "gaia-ide" | "desk" | "desks" | "globe" | "sphere" | "earth" | "outer-face" | "neural" | "chipmunk" | "hire" | "me" | "cv" | "resume" | "watering" | "maze" | "membrane" | "paintings" | "anchor" | "signal" | "atlas" | "pi" | "body" | "gate" | "tube" | "nestgate" | "nest" => return "nestgate".into(), _ => {} }
    }
    match raw_slug {
        "senses" | "hud" | "gis" | "globe" | "sphere" | "earth" | "senses-globe" | "ide" | "code" | "gaia-ide" | "desk" | "desks" | "outer" | "klein-face" | "orrery" | "neural" | "maze" | "talos" | "minotaur" | "labyrinth" | "bingo-maze" | "chromatic" | "lan-map" | "wifi" | "wifi-radar" | "radar" | "nestgate" | "nest" | "pi" | "gate" | "pi-body" | "pibody" => "senses".into(),
        "watering-hole" | "entrance" => "water".into(),
        "library" | "lexicon" | "book" => "alexandria".into(),
        "catalog" | "dewey-index" => "catalog".into(),
        "digestion" | "tract" => "digestive-tract".into(),
        "dykema" | "pac-archive" => "dykema-pac-archive".into(),
        "self" => "gaia".into(),
        "investigate" | "investigation" => "clutch".into(),
        "ghost" | "overlay" => "ghost-overlay".into(),
        "games" | "gut-game" => "gut-games".into(),
        "hypotheses" | "research" | "research-engine" => "hypothesis".into(),
        "kenshi" | "kenshi-mirror" => "kenshi-reborn".into(),
        "lisp" | "repl" => "lisp-desk".into(),
        "periodic" | "elements" => "mendeleev".into(),
        "observatory" | "dock" => "spacedock".into(),
        "tv" | "room" => "tv-face".into(),
        "bingo" | "trust" => "bingo-trust".into(),
        "michigan-map" => "tuebor-map".into(),
        "term" | "console" => "terminal".into(),
        "anderson-lab" => "anderson".into(),
        "lenski" => "ltee".into(),
        "gonzalez" => "gonzales".into(),
        "footprint" | "tideglass" | "sign" | "wlan" => "senses".into(),
        "history" | "ptolemy" | "skellig" | "skellige" | "rapanui" | "stonehenge" | "anchors" => "history".into(),
        other => other.to_string(),
    }
}

pub fn render_any_living_page(repo: &Path, host: &str, path: &str) -> Option<String> {
    if let Some(face) = crate::host_faces::render(host, path) { return Some(face); }
    if host.ends_with("nestgate.io") && !host.starts_with("hud.") && !host.starts_with("in.") && !host.starts_with("gaia.") {
        return render_core_shell("nestgate");
    }
    if let Some(zh) = try_render_zola_or_hugo(repo, host, path) {
        return Some(zh);
    }
    let clean = path.trim_matches('/').trim_end_matches(".html");
    let slug = map_alias(host, clean);
    if matches!(slug.as_str(), "alexandria" | "glossary" | "catalog" | "dewey" | "library" | "lexicon" | "catalogue" | "card-catalog" | "drawers") {
        return Some(crate::book_dewey::page(&slug));
    }
    if matches!(slug.as_str(), "museum" | "cards" | "bestiary" | "campus" | "inner" | "outer" | "family" | "siblings" | "orgs") {
        return Some(crate::museum_hall::page(&slug));
    }
    if matches!(slug.as_str(), "history" | "ptolemy" | "skellig" | "skellige" | "rapanui" | "stonehenge" | "anchors") {
        return Some(crate::history_atlas::page(&slug));
    }
    if let Some(shell) = render_core_shell(&slug) {
        return Some(shell);
    }
    let raw = std::fs::read_to_string(repo.join("data/organs").join(format!("{slug}.json"))).ok()?;
    let title = str_field(&raw, "title").unwrap_or_else(|| format!("{slug} · Gaia Living Organ"));
    let desc = str_field(&raw, "description").unwrap_or_default();
    let json_ld = str_field(&raw, "json_ld").unwrap_or_default();
    let styles = str_field(&raw, "styles").unwrap_or_default();
    let body_inner = str_field(&raw, "body_inner").unwrap_or_default();
    let seo = crate::seo_protocol::lead(host, path, &title, &desc);
    Some(format!(
        "<!DOCTYPE html><html lang='en'><head><meta charset='utf-8'><meta name='viewport' content='width=device-width,initial-scale=1'>\
<title>{}</title>{seo}{json_ld}<link rel='stylesheet' href='/static/css/gaia-unify.css?v=73'><style>{styles}</style></head>\
<body>{THRU}<div id='sn-self-sort'></div>{body_inner}<script src='/static/js/redox/epitope-sort.js?v=73'></script><script src='/static/js/redox/cogen-facets.js?v=73'></script><script src='/static/js/redox/shadow-cast.js?v=73'></script></body></html>",
        esc(&title)
    ))
}
