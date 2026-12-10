//! host_faces.rs — primals.eco looks IN. primal.eco looks UP. nestgate.io is TRANS. Gaia@home hosts all. (<100L)

use crate::json_min::esc;
use std::time::{SystemTime, UNIX_EPOCH};

fn v() -> u64 { SystemTime::now().duration_since(UNIX_EPOCH).map(|d| d.as_secs() / 20).unwrap_or(80) }
fn one(h: &str) -> bool { (h == "primal.eco" || h.ends_with(".primal.eco")) && !h.starts_with("footprint.") }

fn wrap(host: &str, path: &str, trans: bool, title: &str, pill: &str, panels: &str, origin: &str, main: &str, scripts: &[&str]) -> String {
    let seo = crate::seo_protocol::lead(host, path, title, pill);
    let n = v();
    let mut sc = format!("<script>window.GAIA_MESH_V={n}</script><script src='/static/js/redox/emitted/aspect-stabilize.js?v=1'></script><script src='/static/js/redox/emitted/chrome-wire.js?v=102'></script><script src='/static/js/redox/phi-panels.js?v={n}'></script><script src='/static/js/redox/mouth-pair.js?v={n}'></script><script src='/static/sky.js?v={n}'></script><script src='/static/js/redox/zodiac-wan.js?v={n}'></script><script src='/static/js/redox/tidal-lock.js?v={n}'></script><script src='/static/js/redox/emitted/tube-feet.js?v={n}'></script>");
    for s in scripts { sc.push_str(&format!("<script src='{s}?v={n}'></script>")); }
    let face = if trans { "trans" } else if host.starts_with("kenshi.") { "kenshi" } else if host.starts_with("water.") { "water" } else if host.starts_with("gaia.") { "gaia" } else if one(host) { "zenith" } else { "gis" };
    let nav = if trans {
        format!("<header class='sn-top' data-stereo='A'><div class='sn-brand'><strong>{}</strong><nav class='sn-links'><a href='https://hud.nestgate.io/'>hud · rss</a><a href='https://gaia.nestgate.io/'>gaia · self</a><a href='https://nestgate.io/'>tube</a><a href='https://primals.eco/'>primals ↗</a><a href='https://primal.eco/'>primal ↗</a></nav></div><span class='sn-pill'>{}</span></header>", esc(title), esc(pill))
    } else if host.starts_with("water.") {
        format!("<header class='sn-top' data-stereo='A'><div class='sn-brand'><strong>{}</strong><nav class='sn-links'><a href='https://water.primals.eco/'>pool</a><a href='https://nestgate.io/rss'>rss · spine</a><a href='https://hud.primals.eco/senses'>HUD IN ↗</a><a href='https://primal.eco/'>primal · up ↗</a></nav></div><span class='sn-pill'>{}</span></header>", esc(title), esc(pill))
    } else if host.starts_with("kenshi.") {
        format!("<header class='sn-top' data-stereo='D'><div class='sn-brand'><strong>{}</strong><nav class='sn-links'><a href='https://kenshi.primals.eco/'>kenshi desk</a><a href='https://hud.primals.eco/senses'>main HUD ↗</a><a href='https://footprint.primal.eco/'>footPrint</a><a href='https://nestgate.io/'>nest ↗</a></nav></div><span class='sn-pill'>{}</span></header>", esc(title), esc(pill))
    } else if one(host) {
        format!("<header class='sn-top' data-stereo='D'><div class='sn-brand'><strong>{}</strong><nav class='sn-links'><a href='https://primal.eco/'>zenith · up</a><a href='https://primal.eco/origin'>origin · novel</a><a href='https://hud.primals.eco/senses'>HUD IN ↗</a><a href='https://nestgate.io/'>nest ↗</a></nav></div><span class='sn-pill'>{}</span></header>", esc(title), esc(pill))
    } else {
        format!("<header class='sn-top' data-stereo='D'><div class='sn-brand'><strong>{}</strong><nav class='sn-links'><a href='https://hud.primals.eco/senses'>HUD · in</a><a href='https://primals.eco/'>primals · all</a><a href='https://primal.eco/'>primal · up ↗</a><a href='https://gaia.primals.eco/'>gaia · ☮</a></nav></div><span class='sn-pill'>{}</span></header>", esc(title), esc(pill))
    };
    format!("<!DOCTYPE html><html lang='en' data-face='{face}' data-phi='{panels}' data-origin='{}' data-home='gaia'><head><meta charset='utf-8'><meta name='viewport' content='width=device-width,initial-scale=1'><title>{}</title>{seo}<link rel='stylesheet' href='/static/css/senses-redox.css?v={n}'><link rel='stylesheet' href='/static/css/phi-panels.css?v={n}'></head><body class='sn-pane'>{nav}<main class='sn-wrap phi-face' data-phi='{panels}'>{main}</main>{sc}</body></html>", esc(origin), esc(title))
}
fn zenith(host: &str, origin: &str) -> String {
    let who = if origin.is_empty() { "one human" } else { origin };
    wrap(host, "/", false, "primal.eco · telescope · looking UP",
        "🔭 telescope · not a typo of primals.eco · that is the 🔬 microscope looking IN",
        "123", who,
        &format!("<aside class='phi-minor' data-phase='1' data-ch='P'><b>ORIGIN</b><p class='sn-kv'>this novel is <b>{}</b>. Stand where they stood. Look up.</p><a class='grx-vbtn' href='https://primal.eco/stonehenge'>Stonehenge</a><a class='grx-vbtn' href='https://primal.eco/rapanui'>Rapa Nui</a><a class='grx-vbtn' href='https://primal.eco/moon'>Moon</a><a class='grx-vbtn' href='https://primal.eco/hubble'>Hubble</a><a class='grx-vbtn' href='https://hud.primals.eco/senses'>look in · HUD</a></aside>\
<section class='phi-major' data-phase='2' data-ch='i'><canvas id='sn-zenith' width='720' height='720' class='sn-frame'></canvas></section>\
<aside class='phi-minor' data-phase='3' data-ch='NP' id='sn-seti'><b>GAIA@HOME</b><p class='sn-kv'>SETI@home listens. Gaia@home hosts. Same sky. Past the Oort cloud: the Milky Way.</p></aside>", esc(who)),
        &["/static/js/redox/zenith-sky.js"])
}
fn kenshi_desk(host: &str) -> String {
    wrap(host, "/", false, "kenshi desk · alternative HUD",
        "INDEX · ASTRAL · street · Circuit · refines Dual Totality",
        "desk", "kenshi",
        "<figure id='kd-plate'><figcaption>Four inks. Red heat · blue water · green foliage · beige arid. Public INDEX · no Lo-Fi.</figcaption><canvas id='kd-map' width='1024' height='1024'></canvas></figure>\
<figure id='kd-astral'><figcaption>Earth is the third planet. Neptune is the eighth. The plate is Callisto, close. Gravity holds each path.</figcaption><canvas id='kd-globe' width='720' height='720'></canvas></figure>\
<figure id='kd-street'><figcaption><button type='button' class='choice' data-town='the-hub'>The Hub</button><button type='button' class='choice' data-town='squin'>Squin</button><span>Every city on the index</span></figcaption><canvas id='kd-town' width='960' height='640'></canvas></figure>\
<aside id='kd-circuit'><h1>Circuit</h1><p>This desk refines the main HUD. Planner, Lo-Fi, and squad saves stay LEFT. Public cosmology and walk bounties only.</p>\
<h2>Next journeys</h2>\
<button type='button' data-card='inward'>1. Arches across the continent. Paint every cell entered</button>\
<button type='button' data-card='venge'>2. The Venge by day, then by night</button>\
<button type='button' data-card='lock'>3. One rock. Does the large body stay while the sun walks?</button>\
<button type='button' data-card='fog'>4. Fog Islands, then say which ground is the sea</button>\
<p id='kd-card'>Stand still. Watch the large body and the sun. If the body stays and the sun moves, the lock is to the planet.</p>\
<p><a class='grx-vbtn' href='https://hud.primals.eco/senses'>main HUD ↗</a> <a class='grx-vbtn' href='https://footprint.primal.eco/'>footPrint GIS ↗</a></p></aside>",
        &["/static/js/redox/emitted/kenshi-desk.js", "/static/js/redox/emitted/gis-vcad.js"])
}
fn hud_nest(host: &str) -> String {
    wrap(host, "/", true, "hud.nestgate.io · RSS spine · browser in a browser",
        "old web + tor pore THROUGH Gaia · allowlist · not an exit",
        "123", "",
        "<aside class='phi-minor' data-phase='1' data-ch='P' id='sn-spine'><b>RSS SPINE</b></aside>\
<section class='phi-major' data-phase='2' data-ch='i'><div id='sn-addr'></div><iframe id='sn-pore' class='sn-frame' sandbox='allow-scripts allow-popups allow-popups-to-escape-sandbox' title='Gaia pore'></iframe></section>\
<aside class='phi-minor' data-phase='3' data-ch='NP' id='sn-doors'><b>DOORS</b><p class='sn-kv'>Gaia is not a Tor exit. .onion opens in Tor Browser.</p></aside>",
        &["/static/js/redox/emitted/nest-browser.js"])
}

fn water(host: &str) -> String {
    wrap(host, "/", false, "water · Old Faithful · RSS spine geyser",
        "stagnant pool bounds UP the spine · rains back · bounce settles to a likely hook",
        "123", "water",
        "<aside class='phi-minor' data-phase='1' data-ch='P'><b>POOL</b><p class='sn-kv'>catch &amp; release lands here. not a puddle. Old Faithful.</p><a class='grx-vbtn' href='https://nestgate.io/rss'>RSS spine ↗</a><a class='grx-vbtn' href='https://hud.primals.eco/senses'>HUD IN ↗</a></aside>\
<section class='phi-major' data-phase='2' data-ch='i'><canvas id='sn-faithful' width='720' height='720' class='sn-frame'></canvas></section>\
<aside class='phi-minor' data-phase='3' data-ch='NP' id='sn-hooks'><b>HOOKS</b><p class='sn-kv'>settled bounces · likely redox later</p></aside>",
        &["/static/js/redox/emitted/old-faithful.js"])
}

fn gaia_self(host: &str) -> String {
    // FOREHEAD seat ABOVE HUD SKIN · Gaia University · MSU FootPrint overlay · sporePrint birth
    wrap(host, "/", host.contains("nestgate"), "gaia.primals.eco · FOREHEAD · Gaia University",
        "FOREHEAD above HUD · university floats over MSU · sporePrint was BORN here · art+science+ethics",
        "123", "gaia",
        "<aside class='phi-minor' data-phase='1' data-ch='P'><b>FOREHEAD · GaiaU</b>\
<p class='sn-kv'>Seat ABOVE HUD SKIN. Gaia University floats over MSU. FootPrint anchors the known campus. sporePrint was BORN here.</p>\
<a class='grx-vbtn' href='https://gaia.primals.eco/'>gaia · ☮</a>\
<a class='grx-vbtn' href='https://hud.primals.eco/senses#university'>HUD · university</a>\
<a class='grx-vbtn' href='https://protokarya.github.io/sporePrint/'>sporePrint birth</a>\
<a class='grx-vbtn' href='https://hud.primals.eco/paintings'>365 art</a>\
<a class='grx-vbtn' href='/api/university'>/api/university</a></aside>\
<section class='phi-major' data-phase='2' data-ch='i'>\
<div id='sn-gaia-university'></div>\
<section class='phi-minor' style='margin-top:8px'><b>VITRUVIAN · ☮ · TERRA</b>\
<canvas id='sn-vitruvius' width='640' height='420' class='sn-frame'></canvas>\
<canvas id='sn-peace' width='640' height='420' class='sn-frame'></canvas>\
<canvas id='sn-terra' width='640' height='420' class='sn-frame'></canvas>\
<div id='sn-hubble'></div></section></section>\
<aside class='phi-minor' data-phase='3' data-ch='NP'><b>MSU ANCHOR</b>\
<p class='sn-kv'>42.7010°N 84.4822°W · land-grant · known public point · ZK who. ADDRC 42.7226°N 84.4748°W · tideGlass.</p>\
<a class='grx-vbtn' href='https://hud.primals.eco/senses#earth'>EARTH goggles</a>\
<a class='grx-vbtn' href='https://nestgate.io/'>nestgate BODY</a>\
<a class='grx-vbtn' href='https://hypothesis.primals.eco/'>science ethics</a>\
<a class='grx-vbtn' href='https://protokarya.github.io/sporePrint/science/116-the-open-university/'>Open U · 116</a></aside>",
        &["/static/js/redox/emitted/gaia-university.js", "/static/js/redox/emitted/gaia-vitruvius.js", "/static/js/redox/emitted/peace-ratio.js", "/static/js/redox/emitted/gaia-terra.js", "/static/js/redox/emitted/hypothesis-lab.js"])
}

pub fn render(host: &str, path: &str) -> Option<String> {
    let h = host.trim_start_matches("www.");
    let slug = path.trim_matches('/').trim_end_matches(".html");
    if h.starts_with("kenshi.") || slug == "kenshi" || slug == "kenshi-reborn" || slug == "reborn" { return Some(kenshi_desk(h)); }
    if h.starts_with("hud.") && h.ends_with("nestgate.io") { return Some(hud_nest(h)); }
    if h.starts_with("water.") { return Some(water(h)); }
    if h.starts_with("gaia.") { return Some(gaia_self(h)); }
    if one(h) {
        let origin = slug.trim_start_matches("origin/").trim_start_matches("origin");
        return Some(zenith(h, if origin.is_empty() { "one" } else { origin }));
    }
    None
}
