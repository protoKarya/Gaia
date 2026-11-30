//! living_shells.rs — 100% Live Pure-Rust + petalTongue Synthesis of Core HUD, PWA, Gallery & Drop Shells (<100 lines).

use crate::json_min::esc;
use std::time::{SystemTime, UNIX_EPOCH};

fn mesh_v() -> u64 { SystemTime::now().duration_since(UNIX_EPOCH).map(|d| d.as_secs() / 20).unwrap_or(63) }

pub const THRU: &str = "<nav class='gaia-nav' data-sort='lossy'><div class='gaia-nav-inner'><a class='gaia-nav-brand' href='https://hud.primals.eco/senses'>gaia · oral</a><a href='https://nestgate.io/' rel='noopener'>nestgate · oral</a><a href='https://water.primals.eco/'>water · leak</a><a href='/senses#maze'>maze · NP</a><a href='/me'>me · i</a><a href='/senses#hypothesis'>H₁ · i</a><a href='https://sporeprint.primals.eco/cogen/LOSSY_IS_CREATIVE'>coGen · i</a><a href='https://sporeprint.primals.eco/'>spore · written</a><a href='https://detroit.primals.eco/'>detroit · written</a><a href='/wiki'>wiki · written</a><a href='/anderson'>anderson · written</a><a href='https://clutch.primals.eco/'>clutch · written</a><a href='https://hud.primals.eco/alexandria'>000 · library</a></div></nav>";
const NAV: &str = "<nav class='sn-links' data-sort='lossy'><a href='/senses'>⊞ GIS · oral</a><a href='https://primal.eco/'>🔭 telescope</a><a href='https://nestgate.io/' rel='noopener'>nestgate · oral</a><a href='/senses#senses'>SENSES · oral</a><a href='/senses#mesh'>mesh · leak</a><a href='/senses#maze'>maze · NP</a><a href='https://water.primals.eco/'>water · leak</a><a href='/me'>me · i</a><a href='/senses#hypothesis'>H₁ · i</a><a href='/senses#clutch'>clutch · written</a><a href='/senses#membrane'>membrane · i</a></nav>";
const LEFT: &str = "<div class='sn-angle' title='P acute · D dextro · cw · desktop'>P</div><aside class='sn-left' aria-label='acute left'><a href='/senses' class='hot'>HUD · oral</a><a href='/globe'>π · oral</a><a href='https://nestgate.io/' rel='noopener'>nest · oral</a><a href='/me'>me · i</a><a href='https://sporeprint.primals.eco/' rel='noopener'>spore · written</a><a href='https://detroit.primals.eco/' rel='noopener'>detroit · written</a></aside><div class='sn-sw' title='−90 = −i'>−90</div>";
const OBTUSE: &str = "<div class='sn-obtuse' title='NP obtuse · A levo · ccw · mobile'>NP</div><div class='sn-ne' title='+90 = +i'> +90</div><div class='sn-horizon' aria-hidden='true'></div><aside class='sn-right' aria-label='obtuse right'><button data-sky='sun'>sun · is</button><button data-sky='moon'>moon · is</button><button data-sky='aurora'>aurora · will</button><a href='https://nestgate.io/rss'>rss · is</a><a href='https://water.primals.eco/'>water · leak</a></aside><footer class='sn-bottom' data-stereo='A' aria-label='A levo · counterclockwise · mobile'><a href='https://nestgate.io/' rel='noopener' title='ingest · is'>mouth · is</a><a href='https://nestgate.io/' rel='noopener' title='leaves the stomach · was'>pylorus · was</a><a href='https://nestgate.io/rss' title='release · will'>anus · will</a><a href='https://nestgate.io/' rel='noopener' title='tor pore · will'>pore · will</a></footer>";

fn doc_wrap(trans: bool, title: &str, head_extra: &str, brand: &str, pill: &str, main_html: &str, scripts: &[&str]) -> String {
    let v = mesh_v(); let seo = crate::seo_protocol::lead(if trans { "nestgate.io" } else { "hud.primals.eco" }, if trans { "/" } else { "/senses" }, title, pill);
    let eat = format!("<script>window.GAIA_MESH_V={v};(function(){{try{{document.cookie.split(';').forEach(function(c){{var n=c.split('=')[0].trim();if(/^(gaia|mesh|hud)\\b/i.test(n))document.cookie=n+'=;Max-Age=0;Path=/'}});if(navigator.serviceWorker)navigator.serviceWorker.getRegistrations().then(function(r){{r.forEach(function(x){{x.unregister()}})}});if(window.caches)caches.keys().then(function(k){{k.forEach(function(x){{caches.delete(x)}})}});}}catch(e){{}}}})();</script>");
    let mut sc = format!("{eat}<script src='/static/js/redox/gpu-thermal.js?v={v}'></script><script src='/static/js/redox/epitope-sort.js?v={v}'></script><script src='/static/js/redox/cogen-facets.js?v={v}'></script>");
    for s in scripts { sc.push_str(&format!("<script src='{s}?v={v}'></script>")); }
    let (face, fold, chrome) = if trans {
        ("trans", "", format!("<header class='sn-top' data-stereo='A'><div class='sn-brand'><strong>{}</strong><nav class='sn-links'><a href='/'>tube · oral</a><a href='/rss'>rss · oral</a><a href='https://water.primals.eco/'>water · leak</a><a href='https://hud.primals.eco/senses'>HUD ↗ · written</a><a href='https://sporeprint.primals.eco/cogen/LOSSY_IS_CREATIVE'>lossy · i</a><a href='https://sporeprint.primals.eco/'>spore · written</a><a href='https://detroit.primals.eco/'>detroit · written</a></nav></div><div class='sn-pulse'><span id='sn-primals' class='sn-pill'>{}</span><span id='sn-utc'>LIVE</span></div></header><nav id='sn-self-sort' class='sn-self-wide'></nav>", brand, pill))
    } else {
        ("gis", "", format!("{LEFT}{OBTUSE}<header class='sn-top' data-stereo='D'><div class='sn-brand'><strong>{brand}</strong>{NAV}</div><div class='sn-pulse'><span id='sn-primals' class='sn-pill'>{pill}</span><span id='sn-heart'>♥ 72 BPM</span><span id='sn-utc'>LIVE</span></div></header><nav id='sn-self-sort' class='sn-self-wide'></nav>"))
    };
    format!("<!DOCTYPE html><html lang='en' data-face='{face}' data-klein='1'{fold}><head><meta charset='utf-8'><meta name='viewport' content='width=device-width,initial-scale=1'><title>{}</title>{seo}{head_extra}<link rel='stylesheet' href='/static/css/senses-redox.css?v={v}'></head><body class='sn-pane'>{chrome}{main_html}{sc}</body></html>", esc(title))
}

pub fn render_core_shell(slug: &str) -> Option<String> {
    match slug {
        "senses" | "hud" | "ide" | "code" | "gaia-ide" | "gonzales" | "chipmunk" | "outer-face" | "neural" => Some(doc_wrap(false,
            "gaia · GIS + SENSES · Klein-inverted HUD",
            "",
            "⊞ HUD · Dual Totality · drag the globe",
            "🦀 globe + mercator · move along Terra · nestgate is TRANS ↗",
            "<main id='hud-one' class='sn-wrap'><div id='hud-tabs' class='sn-tabs'>\
<button class='sn-tab active' data-tab='ouroboros' data-channel='oral'>⊞ GIS · oral</button><button class='sn-tab' data-tab='layers' data-channel='oral'>SENSES · oral</button><button class='sn-tab' data-tab='mesh' data-channel='oral'>⬡ mesh · leak</button><button class='sn-tab' data-tab='maze' data-channel='oral'>🐂 maze · NP</button><button class='sn-tab' data-tab='watering' data-channel='oral'>💧 water · leak</button>\
<button class='sn-tab' data-tab='clutch' data-channel='written'>⚙ clutch · written</button><button class='sn-tab' data-tab='hypothesis' data-channel='i'>H₁ · i</button><button class='sn-tab' data-tab='resume' data-channel='i'>me · i</button><button class='sn-tab' data-tab='membrane' data-channel='i'>🧬 membrane · i</button></div>\
<div id='hud-klein-split'><section id='hud-cis'><section id='hud-ouroboros'></section><section id='hud-stage'></section></section><div id='hud-klein-fold' title='Klein face · fold · split open'></div><section id='hud-trans'></section><aside id='sn-bounty'></aside></div></main>",
            &["/static/js/stereo-chiasm.js", "/static/js/redox/bus.js", "/static/sky.js", "/static/js/redox/cross-fade.js", "/static/js/redox/round-term.js", "/static/js/ouroboros-orthogonal-hud.js", "/static/js/redox/vine-gossip-deck.js", "/static/js/redox/guidestone-spectrum.js", "/static/js/redox/pi-senses-globe.js", "/static/js/redox/pi-windows.js", "/static/js/redox/selective-perm.js", "/static/js/redox/desks-eyes.js", "/static/js/redox/mesh-crosstalk-ide.js", "/static/js/redox/ide-tri.js", "/static/js/redox/rain-surface.js", "/static/js/redox/watering-hole.js", "/static/js/redox/talos-maze.js", "/static/js/redox/anderson-rebalance.js", "/static/js/redox/membrane-earth.js", "/static/js/redox/hubble-nadir.js", "/static/js/redox/noaa-reality.js", "/static/js/redox/protist-mesh.js", "/static/js/redox/mouth-pair.js", "/static/js/redox/gis-hud.js", "/static/js/redox/tri-lock.js", "/static/js/redox/layers-data.js", "/static/js/redox/tube-board.js", "/static/js/redox/nest-layers.js", "/static/js/redox/clutch-graph.js", "/static/js/redox/solar-orbits.js", "/static/js/redox/zodiac-wan.js", "/static/js/redox/tidal-lock.js", "/static/js/redox/mercator-globe.js", "/static/js/redox/earth-amalgam.js", "/static/js/redox/minimap-compass.js", "/static/js/redox/resume-phi.js", "/static/js/redox/resume-trace.js", "/static/js/redox/litho-edge.js", "/static/js/redox/epitope-sort.js", "/static/js/redox/cogen-facets.js", "/static/js/redox/hypothesis-lab.js", "/static/js/redox/senses-shell.js", "/static/js/redox/senses-boot.js", "/static/js/redox/campfire-stories.js", "/static/js/redox/shadow-cast.js", "/static/js/redox/plate-tectonics.js", "/static/js/redox/rib-spin.js", "/static/js/redox/jovian-kenshi.js", "/static/js/redox/bounty-board.js", "/static/js/redox/footprint-live.js", "/static/js/redox/kenshi-globe.js"],
        )),
        "nestgate" => Some(doc_wrap(
            true,
            "nestgate.io — TRANS tube · not the HUD",
            "",
            "⬆ NESTGATE.IO · TRANS TUBE · NOT THE HUD",
            "🦀 TRANS · gossip HUD ↗ · never iframe",
            "<main class='sn-wrap'><section id='ng-epitope'></section><section id='sn-cogen-facets'></section><section id='ng-corona-stage'></section></main>",
            &["/static/js/redox/epitope-sort.js", "/static/js/redox/cogen-facets.js", "/static/js/redox/nestgate-boot.js", "/static/js/redox/nestgate-corona.js"],
        )),
        "signal" => Some(doc_wrap(false,
            "gaia · Sovereign Atomic Signal (C·Fe·N·P·S = 144.902 g/mol · |i^π|=1.0)",
            "",
            "🧪 GAIA SIGNAL · ATOMIC TENSOR",
            "⚛️ C·Fe·N·P·S = 144.902 g/mol",
            "<main class='sn-wrap'><section id='sig-atomic-stage'></section></main>",
            &["/static/js/stereo-chiasm.js", "/static/js/redox/vine-gossip-deck.js", "/static/js/redox/signal-atomic.js"],
        )),
        "atlas" => Some(doc_wrap(false,
            "gaia · Spherical Geodesic Atlas (Michigan ⇄ Greenwich ⇄ Alexandria)",
            "",
            "🌍 GAIA ATLAS · SPHERICAL GEODESICS",
            "📐 Girard Δ = +1.41°",
            "<main class='sn-wrap'><section id='ng-pi-globe'></section><section id='geo-atlas-stage'></section></main>",
            &["/static/js/stereo-chiasm.js", "/static/js/redox/pi-senses-globe.js", "/static/js/redox/atlas-geodesic.js"],
        )),
        "tube" => Some(doc_wrap(false,
            "gaia · CRT Split-Flap Archive & Diderot–Xanadu Renvois de Choses",
            "",
            "📺 GAIA TUBE · RENVOIS DE CHOSES",
            "🔗 Bidirectional Typed Graph",
            "<main class='sn-wrap'><section id='tube-renvois-stage'></section></main>",
            &["/static/js/stereo-chiasm.js", "/static/js/redox/tube-renvois.js"],
        )),
        "paintings" | "gallery" => Some(doc_wrap(false,
            "Gaia Ectoderm — All 365 Paintings Eaten & Remade (Live petalTongue)",
            "<script>window.addEventListener('DOMContentLoaded',()=>{window.GaiaEctodermSkin&&window.GaiaEctodermSkin.mount(document.getElementById('ectoderm-full-gallery'));});</script>",
            "🎨 GAIA ECTODERM · 365 PAINTINGS", "🖼️ 324+26+15 = 365 Unified",
            "<main class='sn-wrap'><section id='ectoderm-full-gallery'></section></main>",
            &["/static/js/stereo-chiasm.js", "/static/js/redox/guidestone-spectrum.js", "/static/js/redox/ectoderm-lightbox.js", "/static/js/redox/ectoderm-skin.js"],
        )),
        "anchor" | "pair" | "left-eye" | "iphone" | "pixel" => Some(doc_wrap(false,
            "📱 Gaia Mobile Anchor · Outer→In Stereo Lock (Pixel & iPhone)", "", "📱 GAIA ANCHOR · LEFT EYE", "🌈 Outer→In Walk",
            "<main class='grx-shell' style='max-width:560px'><section class='grx-card'><h3>1 · Outer-Web-IN Proximity Walk &amp; bingoCube Reveal</h3><div id='anc-device' style='font-size:11px;color:#7dd3fc;margin-bottom:4px'></div><div id='anc-stage' style='font-size:12px;color:#86efac'></div><div id='anc-cube-grid' style='display:grid;grid-template-columns:repeat(5,1fr);gap:5px;max-width:210px;margin:10px auto'></div><div id='anc-meta' style='font-size:11px;color:#94a3b8;text-align:center'></div></section><section class='grx-card'><h3>2 · Touch / Gyroscope Spotlight &amp; Stereo Gaze Pad</h3><div style='display:flex;gap:6px;flex-wrap:wrap;margin-bottom:8px'><button class='grx-vbtn active' id='anc-gyro-btn'>🧭 Motion / iPhone Gyro</button><button class='grx-vbtn' data-veil='off'>Veil OFF</button><button class='grx-vbtn' data-veil='fog'>🌫️ Fog</button><button class='grx-vbtn' data-veil='spotlight'>🔦 Spotlight</button></div><div id='anc-pad' style='height:170px;border-radius:12px;border:1px solid #38bdf8;display:flex;align-items:center;justify-content:center;touch-action:none;color:#bae6fd;font-size:12px;text-align:center;padding:12px'>Drag finger or tilt Pixel / iPhone to steer Desktop HUD Stereo &amp; Spotlight</div><div style='display:flex;gap:6px;flex-wrap:wrap;margin-top:10px;justify-content:center'><button class='grx-vbtn' data-vg='in'>🔬 i⁰ IN</button><button class='grx-vbtn active' data-vg='local'>🏠 i¹ LOCAL</button><button class='grx-vbtn' data-vg='out'>🔭 i² OUT</button><button class='grx-vbtn' data-vg='eye'>🎨 i³ 365</button></div></section></main>",
            &["/static/js/redox/mic-petaltongue-chipmunk.js", "/static/js/redox/mobile-anchor.js"],
        )),
        "encounter" | "encounters" | "404" => Some(render_catch_release_shell()),
        _ => None,
    }
}

pub fn render_catch_release_shell() -> String {
    doc_wrap(false,
        "💧 Uncollapsed Superposition · Catch & Release → water.primals.eco",
        "<style>#bg-super{position:fixed;inset:0;width:100vw;height:100vh;z-index:0}.cr-wrap{position:relative;z-index:2;max-width:680px;margin:4vh auto 0;padding:20px;text-align:center}.cr-drop{width:22px;height:22px;margin:0 auto 12px;border-radius:50% 50% 50% 4px;transform:rotate(-45deg);background:radial-gradient(circle at 35% 35%,#a5f3fc,#2dd4bf 55%,#0284c7);box-shadow:0 0 28px #2dd4bf}.cr-panel{background:rgba(7,13,25,.8);backdrop-filter:blur(8px);border:1px solid rgba(45,212,191,.38);border-radius:16px;padding:20px}</style>",
        "💧 GAIA · CATCH &amp; RELEASE",
        "ψ(path) → water.primals.eco",
        "<canvas id='bg-super'></canvas><main class='cr-wrap'><div class='cr-drop'></div><section class='cr-panel'><div style='font-size:11px;letter-spacing:.14em;color:#5eead4'>CATCH &amp; RELEASE · NOT AN ERROR</div><h1 id='cr-title' style='font-size:24px;color:#ecfeff;margin:6px 0'>ψ(path) Uncollapsed Superposition</h1><p style='color:#94a3b8;font-size:12.5px'>Every unmapped path enters Anderson quantum superposition across the AlphaFold contact lattice — condensing as a living drop falling into <b>water.primals.eco</b>.</p><div id='cr-metrics' style='margin:12px 0;padding:8px;border-radius:8px;background:#040a14;border:1px solid #134e4a;color:#99f6e4;font-size:11px'>Sampling Anderson Hamiltonian…</div><div style='display:flex;gap:8px;justify-content:center;flex-wrap:wrap'><a id='cr-splash-now' class='grx-vbtn active' href='https://water.primals.eco'>💧 Splash into water.primals.eco (<span id='cr-sec'>9</span>s)</a><button id='cr-hold-btn' class='grx-vbtn'>🔬 Hold Superposition Here</button><a class='grx-vbtn' href='/walk'>🕸 esotericWebb</a><a class='grx-vbtn' href='/senses'>👁 Open 4-Seat HUD</a></div><div id='cr-renvois' style='display:flex;gap:6px;justify-content:center;flex-wrap:wrap;margin-top:12px'></div></section></main>",
        &["/static/js/redox/catch-release-drop.js"],
    )
}
