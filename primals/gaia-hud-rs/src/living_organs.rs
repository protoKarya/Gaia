//! living_organs.rs — Dynamic petalTongue + Rust Synthesis for All 95 Extracted Organ Genomes (<100 lines).

use crate::json_min::{esc, f64_field, str_field};
use crate::living_shells::render_core_shell;
use crate::petaltongue_live::{meta_primal_stamp, render_live_petal_banner};
use crate::zola_hugo_live::try_render_zola_or_hugo;
use std::path::Path;

fn map_alias<'a>(host: &str, raw_slug: &'a str) -> &'a str {
    if raw_slug.is_empty() || raw_slug == "index" {
        if host.starts_with("hud.") || host.starts_with("in.") || host.starts_with("gis.") { return "senses"; }
        if host.ends_with("nestgate.io") && !host.starts_with("hud.") { return "nestgate"; }
        return match host.split('.').next().unwrap_or("") {
            "primals" | "www" => "primals", "water" => "water", "hypothesis" | "questions" => "hypothesis",
            "signal" => "signal", "kevin" => "me", "gallery" | "art" => "paintings", "library" => "alexandria",
            "sporeprint" | "spore" | "print" | "footprint" => "sporeprint",
            "detroit" | "evidence" | "cashforkids" => "detroit", "clutch" => "clutch", "tuebor" => "tuebor", "lansing" => "lansing",
            _ => "senses",
        };
    }
    if host.ends_with("nestgate.io") && !host.starts_with("hud.") && !host.starts_with("in.") {
        match raw_slug { "senses" | "hud" | "ide" | "code" | "gaia-ide" | "desk" | "desks" | "globe" | "sphere" | "earth" | "outer-face" | "neural" | "chipmunk" | "hire" | "me" | "cv" | "resume" | "watering" | "maze" | "membrane" | "paintings" | "anchor" | "signal" | "atlas" | "pi" | "body" | "gate" | "tube" | "nestgate" | "nest" => return "nestgate", _ => {} }
    }
    match raw_slug {
        "cv" | "hire" | "portfolio" | "resume" | "resume-short" | "one-page" | "resume-pdf" => "senses",
        "research" | "research-engine" | "gonzalez" | "gonzales" | "ltee" | "lenski" | "anderson-lab" | "footprint" | "tideglass" | "sign" | "wlan" | "chipmunk" | "nestgate" | "nest" => "senses",
        "eco" => "primals",
        "watering-hole" | "entrance" => "water",
        "library" => "alexandria",
        "digestion" | "tract" => "digestive-tract",
        "dykema" | "pac-archive" => "dykema-pac-archive",
        "self" => "gaia",
        "clutch" | "investigate" | "investigation" => "clutch",
        "ghost" | "overlay" => "ghost-overlay",
        "games" | "gut-game" => "gut-games",
        "hypotheses" => "hypothesis",
        "kenshi" | "kenshi-mirror" => "kenshi-reborn",
        "lisp" | "repl" => "lisp-desk",
        "periodic" | "elements" => "mendeleev",
        "neural" | "api" | "neural-api" => "senses",
        "observatory" | "dock" => "spacedock",
        "outer" | "klein-face" | "orrery" | "outer-face" => "senses",
        "tv" | "room" => "tv-face",
        "desk" | "desks" | "gaia-ide" | "ide" | "code" | "globe" | "sphere" | "earth" | "senses-globe" | "pi" | "body" | "gate" | "pi-body" | "pibody" | "tube" => "senses",
        "chromatic" | "lan-map" | "wifi" | "wifi-radar" | "radar" => "senses",
        "bingo" | "trust" => "bingo-trust",
        "talos" | "minotaur" | "maze" | "labyrinth" | "bingo-maze" => "senses",
        "michigan-map" => "tuebor-map",
        "term" | "console" => "terminal",
        other => other,
    }
}

pub fn render_any_living_page(repo: &Path, host: &str, path: &str) -> Option<String> {
    if host.ends_with("nestgate.io") && !host.starts_with("hud.") && !host.starts_with("in.") {
        return render_core_shell("nestgate");
    }
    if let Some(zh) = try_render_zola_or_hugo(repo, host, path) {
        return Some(zh);
    }
    let clean = path.trim_matches('/').trim_end_matches(".html");
    let slug = map_alias(host, clean);
    if let Some(shell) = render_core_shell(slug) {
        return Some(shell);
    }
    let genome_path = repo.join("data/organs").join(format!("{slug}.json"));
    let raw = std::fs::read_to_string(&genome_path).ok()?;
    let title = str_field(&raw, "title").unwrap_or_else(|| format!("{slug} · Gaia Living Organ"));
    let desc = str_field(&raw, "description").unwrap_or_default();
    let json_ld = str_field(&raw, "json_ld").unwrap_or_default();
    let styles = str_field(&raw, "styles").unwrap_or_default();
    let body_inner = str_field(&raw, "body_inner").unwrap_or_default();
    let fossil_lines = f64_field(&raw, "fossil_lines").unwrap_or(320.0);
    let (pt_ok, ls_ok, cr_ok) = meta_primal_stamp();
    let (_, petal_svg) = render_live_petal_banner(
        &format!("org-{slug}"),
        &format!("/{slug} · Live petalTongue Synthesis"),
        if slug == "gonzales" || slug == "resume" { "health" } else { "ecology" },
        3.42,
        "Fossil Crushed → Live Rust",
        &[("Fossil HTML Eliminated", fossil_lines), ("Static HTML Now", 0.0), ("Rust Primals", 15.0)],
    );
    let ribbon = format!(
        "<div class='sn-top' style='font:11px monospace;color:#99f6e4'>\
<span>🌸 <b>LIVE PETALTONGUE RENDER</b> (/{s} · {fl:.0}L static HTML eliminated → 0L static) · petalTongue:{pt_ok} · loamSpine:{ls_ok} · coralReef:{cr_ok}</span>\
<span style='display:flex;gap:8px'><a href='https://hud.primals.eco/senses' style='color:#86efac'>👁 HUD</a><a href='https://sporeprint.primals.eco/' style='color:#7dd3fc'>📚 spore</a><a href='https://detroit.primals.eco/' style='color:#f87171'>detroit</a><a href='https://water.primals.eco/' style='color:#fde68a'>🌊 water</a></span></div>\
<details style='max-width:1100px;margin:8px auto;padding:0 14px;font:11px monospace;color:#7dd3fc'><summary style='cursor:pointer'>📊 View Live petalTongue v1.7.0 Grammar-of-Graphics SVG for /{s}</summary><div style='margin-top:6px;max-width:680px'>{petal_svg}</div></details>",
        s = esc(slug), fl = fossil_lines
    );
    let extra_chiasm = if body_inner.contains("stereo-chiasm.js") { "" } else { "<script src='/static/js/stereo-chiasm.js?v=12'></script>" };
    Some(format!(
        "<!DOCTYPE html><html lang='en'><head><meta charset='utf-8'><meta name='viewport' content='width=device-width,initial-scale=1'>\
<title>{}</title><meta name='description' content='{}'>{json_ld}<link rel='stylesheet' href='/static/css/senses-redox.css?v=13'><style>{styles}</style></head>\
<body><div class='sn-angle'>∠</div><aside class='sn-left'><a href='https://hud.primals.eco/senses'>HUD</a><a href='https://sporeprint.primals.eco/'>spore</a><a href='https://detroit.primals.eco/'>detroit</a><a href='https://nestgate.io/' rel='noopener'>nest</a></aside>{ribbon}{body_inner}{extra_chiasm}</body></html>",
        esc(&title), esc(&desc)
    ))
}
