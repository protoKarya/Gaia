//! living_organs.rs — Dynamic petalTongue + Rust Synthesis for All 95 Extracted Organ Genomes (<100 lines).

use crate::json_min::{esc, f64_field, str_field};
use crate::living_shells::render_core_shell;
use crate::petaltongue_live::{meta_primal_stamp, render_live_petal_banner};
use crate::zola_hugo_live::try_render_zola_or_hugo;
use std::path::Path;

fn map_alias<'a>(host: &str, raw_slug: &'a str) -> &'a str {
    if raw_slug.is_empty() || raw_slug == "index" {
        if host.starts_with("primals.") || host.starts_with("www.primals.") { return "primals"; }
        if host.starts_with("water.") { return "water"; }
        if host.starts_with("hypothesis.") { return "hypothesis"; }
        if host.starts_with("signal.") { return "signal"; }
        if host.starts_with("kevin.") { return "resume"; }
        if host.starts_with("gallery.") || host.starts_with("art.") { return "paintings"; }
        if host.starts_with("library.") { return "alexandria"; }
        if host == "out.nestgate.io" { return "nestgate"; }
        if host.ends_with("nestgate.io") && !host.starts_with("hud.") && !host.starts_with("in.") { return "nestgate"; }
        return "senses";
    }
    match raw_slug {
        "cv" | "hire" | "portfolio" | "resume" | "resume-short" | "one-page" | "resume-pdf" => "senses",
        "research" | "research-engine" | "gonzalez" | "gonzales" | "ltee" | "lenski" | "anderson-lab" => "senses",
        "chipmunk" => "senses",
        "eco" => "primals",
        "watering-hole" | "entrance" => "water",
        "library" => "alexandria",
        "digestion" | "tract" => "digestive-tract",
        "dykema" | "pac-archive" => "dykema-pac-archive",
        "self" => "gaia",
        "ghost" | "overlay" => "ghost-overlay",
        "games" | "gut-game" => "gut-games",
        "hypotheses" => "hypothesis",
        "kenshi" | "kenshi-mirror" => "kenshi-reborn",
        "lisp" | "repl" => "lisp-desk",
        "periodic" | "elements" => "mendeleev",
        "neural" | "api" | "neural-api" => "senses",
        "observatory" | "dock" => "spacedock",
        "outer" | "klein-face" | "orrery" | "outer-face" => "senses",
        "radar" | "wifi-radar" => "beacon-eyes",
        "tv" | "room" => "tv-face",
        "globe" | "sphere" | "earth" | "senses-globe" => "senses",
        // LITHO DESK = IDE of the HUD = window pane — one genome, many names
        "desk" | "desks" | "gaia-ide" | "ide" | "code" | "the-desk" | "desk-ide"
        | "litho" | "lithodesk" | "litho-desk" | "window" | "pane" | "see"
        | "face" | "agent" | "triptych" | "trefoil-desk" => "ide",
        // old IDE membrane dual-pane collapses into litho desk
        "membrane-redox" | "redox-membrane" | "ide-membrane" => "ide",
        "chromatic" | "lan-map" => "chromatic-gis",
        "bingo" | "trust" => "bingo-trust",
        "michigan-map" => "tuebor-map",
        "term" | "console" => "terminal",
        other => other,
    }
}

pub fn render_any_living_page(repo: &Path, host: &str, path: &str) -> Option<String> {
    render_any_living_page_q(repo, host, path, "")
}

pub fn render_any_living_page_q(repo: &Path, host: &str, path: &str, query: &str) -> Option<String> {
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
    let embed = slug == "ide"
        && (query.contains("embed=1") || query.contains("in=hud") || query.contains("in=desk"));
    // LITHO DESK inside HUD — no double chrome
    if embed {
        return Some(format!(
            "<!DOCTYPE html><html lang='en'><head><meta charset='utf-8'><meta name='viewport' content='width=device-width,initial-scale=1'>\
<title>{}</title><style>{styles}\nhtml,body{{margin:0;height:100%;overflow:hidden;background:#050302}}\n.desk{{height:100vh !important}}</style></head>\
<body class='litho-embed' data-litho='in-hud' data-knot='trefoil'>{body_inner}</body></html>",
            esc(&title)
        ));
    }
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
        "<div class='sn-top' style='font:11px monospace;color:#e0b45a'>\
<span>₃₁ <b>TREFOIL PANE</b> (/{s} · GUT·BRAIN·BODY) · petalTongue:{pt_ok} · loamSpine:{ls_ok} · coralReef:{cr_ok} · fossil {fl:.0}L→0</span>\
<span style='display:flex;gap:8px'><a href='/water' style='color:#3dcf6a'>GUT</a><a href='/ide' style='color:#3aa0ff'>BRAIN</a><a href='/anchor' style='color:#f08a24'>BODY</a><a href='/ide' style='color:#e0b45a'>PANE</a><a href='/senses' style='color:#e0b45a'>HUD</a></span></div>\
<details style='max-width:1100px;margin:8px auto;padding:0 14px;font:11px monospace;color:#8a7350'><summary style='cursor:pointer'>📊 petalTongue SVG · /{s}</summary><div style='margin-top:6px;max-width:680px'>{petal_svg}</div></details>",
        s = esc(slug), fl = fossil_lines
    );
    let extra_chiasm = if body_inner.contains("stereo-chiasm.js") { "" } else { "<script src='/static/js/stereo-chiasm.js?v=12'></script>" };
    Some(format!(
        "<!DOCTYPE html><html lang='en'><head><meta charset='utf-8'><meta name='viewport' content='width=device-width,initial-scale=1'>\
<title>{}</title><meta name='description' content='{}'>{json_ld}<link rel='stylesheet' href='/static/css/senses-redox.css?v=31'><style>{styles}</style></head>\
<body class='sn-trefoil' data-knot='trefoil'><div class='sn-angle' title='₃₁'>₃₁</div><aside class='sn-left'><a href='/water' data-strand='gut'>GUT</a><a href='/ide' data-strand='brain'>BRAIN</a><a href='/anchor' data-strand='body'>BODY</a><a href='/ide' class='hot'>PANE</a><a href='/nestgate'>OUT</a></aside>{ribbon}{body_inner}{extra_chiasm}</body></html>",
        esc(&title), esc(&desc)
    ))
}
