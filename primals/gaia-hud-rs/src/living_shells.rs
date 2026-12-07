//! living_shells.rs — Trefoil site chrome: GUT·BRAIN·BODY ≡ WINDOW PANE (<100L).

use crate::json_min::esc;

/// Thru-nav for corpus / book / museum shells (lossy oral→written).
pub const THRU: &str = "<nav class='gaia-nav' data-sort='lossy' data-face='human'><div class='gaia-nav-inner'><a class='gaia-nav-brand' href='https://primals.eco/'>gaia · primals land</a><a href='https://kevin.primals.eco/'>kevin · ME</a><a href='https://water.primals.eco/'>water · below</a><a href='https://gaia.primals.eco/'>gaia · FOREHEAD</a><a href='https://hud.home.primals.eco/senses#university'>university</a><a href='https://detroit.primals.eco/'>detroit · wide body</a><a href='https://tuebor.primals.eco/'>tuebor · tail</a><a href='https://hud.home.primals.eco/senses#detroit'>surface walk</a><a href='https://github.com/defendDetroit/publicRecord'>publicRecord</a><a href='https://protokarya.github.io/sporePrint/'>sporePrint · birth</a><a href='https://nestgate.io/' rel='noopener'>nestgate · oral</a><a href='https://nestgate.io/play' rel='noopener' title='Numinous rooms THROUGH nestgate'>PLAY · rooms</a><a href='/senses#mesh'>mesh · catch</a><a href='https://hud.primals.eco/' title='DISSOLVE page'>hud · dissolve</a><a href='https://library.primals.eco/'>000 · library</a></div></nav>";

// TRIPTYCH ≡ TREFOIL ≡ GUT·BRAIN·BODY — shared across every core shell
// OUTER public Trefoil (persistent) → click INNER nestgate.io → pull ↑ HUD sovereign browser
// WAN mesh ONLY · primals.eco · primal.eco · nestgate.io — fully hosted UP INTO WAN
const NAV: &str = "<nav class='sn-links' aria-label='trefoil strands'>\
<a href='https://nestgate.io/?from=hud-trefoil' data-strand='gut' data-tf-dive='nest' data-nest-path='/'>GUT</a>\
<a href='https://hud.primals.eco/senses#watering' data-strand='brain' data-tf-dive='up' data-nest-path='/reedit'>BRAIN</a>\
<a href='https://nestgate.io/atlas?from=hud-trefoil' data-strand='body' data-tf-dive='nest' data-nest-path='/atlas'>BODY</a>\
<a href='https://nestgate.io/play?from=hud-trefoil' data-strand='play' data-tf-dive='nest' data-nest-path='/play' title='Numinous rooms THROUGH'>PLAY</a>\
<a href='https://primals.eco/' data-tf-dive='up' data-strand='desk' title='PULL ↑ primals land'>⧉ DESK</a>\
<a href='https://hud.primals.eco/paintings' data-strand='paintings'>365</a>\
<a href='https://kevin.primals.eco/' data-strand='kevin'>kevin</a>\
<a href='https://water.primals.eco/' data-strand='water'>water</a>\
<a href='https://detroit.primals.eco/' data-strand='detroit' title='wide body public record'>detroit</a>\
<a href='https://tuebor.primals.eco/' data-strand='tuebor'>tuebor</a>\
<a href='https://primals.eco/' data-strand='land'>land</a>\
<a href='https://primal.eco/' data-strand='up' title='telescope UP'>primal ↑</a></nav>";
const LEFT: &str = "<div class='sn-angle' data-desk='p' data-hud-edge='1' title='P · SHADOW EDGE'>P</div>\
<aside class='sn-left' data-hud-layer='shadow' data-hud-edge='edge-left' aria-label='SHADOW left · WAN cross-nav'>\
<a href='https://nestgate.io/?from=hud-trefoil' data-strand='gut' data-tf-dive='nest' data-nest-path='/' title='INNER nestgate.io'>GUT</a>\
<a href='https://hud.primals.eco/senses#watering' data-strand='brain' data-tf-dive='up' data-nest-path='/reedit' title='REEDIT · HUD center'>BRAIN</a>\
<a href='https://nestgate.io/atlas?from=hud-trefoil' data-strand='body' data-tf-dive='nest' data-nest-path='/atlas' title='nest body'>BODY</a>\
<a href='https://nestgate.io/play?from=hud-trefoil' data-strand='play' data-tf-dive='nest' data-nest-path='/play' title='PLAY rooms'>PLAY</a>\
<a href='https://primals.eco/' class='hot' data-tf-dive='up' data-strand='desk' title='primals.eco land'>DESK</a></aside>\
<div class='sn-sw' data-desk='not' data-hud-layer='shadow' data-hud-edge='edge-left' title='−i · SHADOW EDGE'>−i</div>";
const OBTUSE: &str = "<div class='sn-obtuse' data-desk='np' data-hud-layer='shadow' data-hud-edge='edge-right' title='NP · SHADOW EDGE'>NP</div>\
<div class='sn-ne' data-desk='np-hang' data-hud-layer='shadow' data-hud-edge='edge-right' title='+90 · SHADOW EDGE'>+90</div><div class='sn-horizon' aria-hidden='true'></div>\
<aside class='sn-right' data-hud-layer='shadow' data-hud-edge='edge-right' aria-label='SHADOW right'><button data-sky='sun'>sun</button><button data-sky='moon'>moon</button>\
<a href='https://nestgate.io/rss' data-strand='rss' title='rss'>rss</a><a href='https://nestgate.io/?from=hud-trefoil' data-strand='nest' data-tf-dive='nest' title='INNER nestgate'>nest</a>\
<a href='https://nestgate.io/play' data-strand='play' data-tf-dive='nest' data-nest-path='/play' title='PLAY'>play</a>\
<a href='https://water.primals.eco/' data-strand='water'>water</a></aside>\
<footer class='sn-bottom' data-stereo='A' data-hud-layer='shadow' data-hud-edge='edge-bottom' aria-label='SHADOW bottom · WAN cross-nav'>\
<a href='https://nestgate.io/?from=hud-trefoil' data-strand='nest' data-tf-dive='nest'>nest</a>\
<a href='https://nestgate.io/play?from=hud-trefoil' data-strand='play' data-tf-dive='nest' data-nest-path='/play'>play</a>\
<a href='https://primals.eco/senses#mesh' data-strand='mesh'>mesh</a><a href='https://nestgate.io/rss' data-strand='rss'>rss</a><a href='https://primals.eco/senses#membrane' data-strand='membrane'>membrane</a>\
<a href='https://primals.eco/' data-tf-dive='up' data-strand='desk' title='primals.eco'>⧉ desk ↑</a></footer>";

pub fn doc_wrap(thru: bool, title: &str, head_extra: &str, brand: &str, pill: &str, main_html: &str, scripts: &[&str]) -> String {
    let mut sc: String = scripts.iter().map(|s| format!("<script src='{s}?v=100'></script>")).collect();
    // HUD chrome = ON TOP of human faces (not a face swap). Trefoil TRANS stays on senses/nest/play.
    sc.push_str("<script src='/static/js/redox/emitted/chrome-wire.js?v=100'></script>");
    sc.push_str("<script src='/static/js/redox/emitted/hud-persistent-ide.js?v=100'></script>");
    let chrome = if thru { THRU } else { "" };
    let body_class = if thru { "gaia-shell" } else { "sn-pane sn-trefoil" };
    let face = if thru { "human" } else { "trans" };
    let trefoil = if thru {
        String::new()
    } else {
        format!("{LEFT}{OBTUSE}<header class='sn-top' data-stereo='D' data-hud-layer='shadow' data-hud-edge='edge-top' title='HUD SHADOW edges · browser+IDE+desk · ALL *.primals.eco · middle=display'><div class='sn-brand'><strong>{brand}</strong>{NAV}</div><div class='sn-pulse'><span id='sn-primals' class='sn-pill'>{pill}</span><span class='sn-pill sn-knot'>₃₁</span><span id='sn-heart'>♥ …</span><span id='sn-utc'>WINDOW PANE</span></div></header>")
    };
    let head_brand = if thru { brand } else { "" };
    let _ = head_brand;
    // Wrap page body so middle is explicitly the DISPLAY inside shadow edges
    let display = format!("<div id='hud-display' data-hud-pane='display' data-hud-layer='middle' aria-label='HUD display · middle pane'>{main_html}</div>");
    format!(
        "<!DOCTYPE html><html lang='en' data-face='{face}' data-hud-ide='1' data-hud-layer='shadow' data-hud-role='browser-ide-desk' data-organism='o.69.0.96.O' data-gaia-home='GAIA@HOME' data-mesh='wan' data-mesh-law='primals.eco|primal.eco|nestgate.io'><head><meta charset='utf-8'><meta name='viewport' content='width=device-width,initial-scale=1'>\
<meta name='theme-color' content='#050302'><meta name='apple-mobile-web-app-capable' content='yes'><link rel='manifest' href='/manifest.webmanifest'>\
<title>{}</title>{head_extra}<link rel='stylesheet' href='/static/css/senses-redox.css?v=47'></head>\
<body class='{body_class}' data-face='{face}' data-pane='i' data-knot='trefoil' data-amalgam='hard' data-totality='hard' data-hud-ide='browser-ide-desk' data-hud-layer='shadow' data-organism='o.69.0.96.O' data-mesh='wan' data-mesh-law='primals.eco|primal.eco|nestgate.io'>{chrome}{trefoil}\
{display}{sc}</body></html>",
        esc(title)
    )
}

pub fn render_core_shell(slug: &str) -> Option<String> {
    match slug {
        "dissolve" | "hud-dissolve" => Some(doc_wrap(false, "hud.primals.eco · DISSOLVE",
            "<meta name='description' content='hud.primals.eco is the DISSOLVE page. Landing = primals.eco just ABOVE water.primals.eco. HUD chrome is the persistent human-browser IDE on ALL primals.eco pages.'><link rel='canonical' href='https://hud.primals.eco/'><meta http-equiv='refresh' content='12;url=https://primals.eco/'>",
            "✧ DISSOLVE · hud.primals.eco",
            "singular HUD face → primals land · HUD IDE persists",
            "<main class='sn-wrap' data-pane='dissolve' style='max-width:720px;margin:4vh auto;padding:20px;text-align:center'>\
<div style='font-size:11px;letter-spacing:.14em;color:#c084fc'>DISSOLVE PAGE · NOT THE WORKSPACE</div>\
<h1 style='color:#f5e8ff;font-size:26px;margin:8px 0'>hud.primals.eco dissolves</h1>\
<p style='color:#94a3b8;font-size:13px;line-height:1.5'>Singular HUD face is gone as the home. <b style='color:#86efac'>primals.eco</b> is the landing — just <b>ABOVE</b> <a href='https://water.primals.eco/' style='color:#67e8f9'>water.primals.eco</a>. The HUD is now <b style='color:#93c5fd'>persistent chrome</b> on ALL primals.eco pages — the IDE for the human browser.</p>\
<div style='display:flex;gap:8px;justify-content:center;flex-wrap:wrap;margin:16px 0'>\
<a class='grx-vbtn active' href='https://primals.eco/'>primals · land ↑</a>\
<a class='grx-vbtn' href='https://water.primals.eco/'>water · below</a>\
<a class='grx-vbtn' href='https://hud.home.primals.eco/senses#klein-fold'>Klein fold GAIA@HOME</a>\
<a class='grx-vbtn' href='https://detroit.primals.eco/'>detroit in fold</a>\
</div>\
<p style='color:#8a857e;font-size:11px'>pattern · {locality}.hud.home.primals.eco · FootPrint may spawn tubes · auto → primals.eco in 12s</p>\
<div id='klein-fold-hud' data-klein-fold='1'></div></main>",
            &["/static/js/redox/emitted/amalgam-bus.js", "/static/js/redox/emitted/klein-fold-hud.js"],
        )),
        // primals | land | apex → NOT here. Rich human landing lives in data/organs/primals.json
        // (Gaia — ecoPrimals · spotlight cards · organism grid). living_organs falls through.
        "senses" | "hud" | "gonzales" | "chipmunk" | "outer-face" | "neural" => Some(doc_wrap(false, "gaia · OUTER Trefoil · HUD persistent IDE · Klein fold",
            "<meta name='description' content='OUTER public Trefoil — click INNER nestgate.io — pull UP to HUD sovereign browser. GAIA@HOME o.69.0.96.O'>",
            "₃₁ OUTER · TREFOIL · PUBLIC",
            "OUTER → nest → ↑ HUD sovereign",
            "<main id='hud-one' class='sn-wrap' data-sovereign='1'><div class='sn-triptych' aria-label='OUTER trefoil · dive INNER nest'>\
<a class='sn-tri gut' href='https://nestgate.io/?from=hud-trefoil' data-strand='gut' data-tf-dive='nest' data-nest-path='/' data-spot='skunky' data-layer='3'><b>GUT</b><span>OUTER→INNER nestgate</span></a>\
<a class='sn-tri brain' href='https://hud.primals.eco/senses#watering' data-strand='brain' data-tf-dive='up' data-nest-path='/reedit' data-spot='desk' data-layer='2'><b>BRAIN</b><span>REEDIT · FootPrint center</span></a>\
<a class='sn-tri body' href='https://nestgate.io/atlas?from=hud-trefoil' data-strand='body' data-tf-dive='nest' data-nest-path='/atlas' data-spot='earth' data-layer='1'><b>BODY</b><span>nest body · then ↑ HUD</span></a>\
</div><div id='hud-tabs' class='sn-tabs' data-hud-cam='1=1' title='OUTER persistent · pore navigates · HUD = sovereign window'>\
<button class='sn-tab' data-spot='earth' data-tab='layers' data-layer='1' data-strand='body' data-tf-dive='nest' data-nest-path='/atlas'>L1 earth</button>\
<button class='sn-tab' data-spot='membrane' data-tab='membrane' data-layer='1'>membrane</button>\
<button class='sn-tab' data-spot='hire' data-tab='resume' data-layer='1'>hire</button>\
<button class='sn-tab active' data-spot='desk' data-tab='desks' data-layer='2' data-strand='brain' data-tf-dive='up'>L2 desk ↑</button>\
<button class='sn-tab' data-spot='mirror' data-tab='mirror' data-layer='2' title='as above so below'>mirror</button>\
<button class='sn-tab' data-spot='mesh' data-tab='mesh' data-layer='2'>mesh</button>\
<button class='sn-tab' data-spot='litho' data-tab='litho' data-layer='2' data-href='/ide'>litho</button>\
<button class='sn-tab' data-spot='skunky' data-tab='skunky' data-layer='3' data-strand='gut' data-tf-dive='nest' data-nest-path='/'>L3 nest</button>\
<button class='sn-tab' data-spot='play' data-tab='play' data-layer='3' data-strand='play' data-tf-dive='nest' data-nest-path='/play' title='Numinous rooms THROUGH nestgate'>PLAY</button>\
<button class='sn-tab' data-spot='skin' data-tab='ectoderm' data-layer='3'>skin</button>\
<button class='sn-tab' data-spot='water' data-tab='water' data-layer='3' data-href='/water'>water</button>\
<button class='sn-tab' data-spot='detroit' data-tab='detroit' data-layer='2' title='wide body · publicRecord · readable surface'>detroit</button>\
<button class='sn-tab' data-spot='tuebor' data-tab='tuebor' data-layer='2' data-href='https://tuebor.primals.eco/' title='tail · I will defend'>tuebor</button>\
<button class='sn-tab' data-spot='primals' data-tab='primals' data-layer='2' data-vit='1' title='15 Rust Primals · NUCLEUS dogfood'>primals</button>\
<button class='sn-tab' data-spot='university' data-tab='university' data-layer='1' data-vit='1' title='FOREHEAD · Gaia University · over MSU'>university</button>\
<button class='sn-tab active' data-spot='vitruvian' data-tab='vitruvian' data-layer='1' data-vit='1' title='nestgate.io Vitruvian · FULL LIVE HUD · tags redox onto body'>Vitruvian LIVE</button>\
<button class='sn-tab' data-spot='art' data-tab='art' data-layer='3' data-href='/paintings'>365</button></div>\
<section id='hud-ouroboros' class='sn-earth-under' aria-label='Earth under · OUTER shell'></section>\
<div id='biome-heart' data-hud-ai='biomeGate'></div>\
<div id='coding-agent-hud' data-coding-agent='1'></div>\
<div id='klein-fold-hud' data-klein-fold='1'></div>\
<section id='hud-stage' class='sn-hud-over-earth' data-cam='layers-1-2-3' data-sovereign='1' data-hud-mode='vitruvian-live' aria-label='HUD SOVEREIGN · Klein fold GAIA@HOME · nestgate Vitruvian LIVE'></section></main>",
            &["/static/js/redox/emitted/null-point.js", "/static/js/redox/emitted/hud-desk-edge.js", "/static/js/redox/emitted/hud-body-origin.js", "/static/js/redox/emitted/hud-trefoil-outer.js", "/static/js/redox/emitted/hud-unified-front.js", "/static/js/redox/emitted/hud-dual-ide-inject.js", "/static/js/redox/emitted/pi-ide-compose.js", "/static/js/redox/emitted/hud-shared-sphere.js", "/static/js/redox/emitted/hud-aperture-cross.js", "/static/js/redox/emitted/hud-rgb-planes.js", "/static/js/redox/emitted/hud-into-us.js", "/static/js/redox/emitted/hud-cogen-reform.js", "/static/js/redox/emitted/cogen-facets.js", "/static/js/redox/emitted/hud-layer-cam.js", "/static/js/redox/emitted/as-above-so-below.js", "/static/js/redox/emitted/amalgam-bus.js", "/static/js/redox/emitted/nestgate-hud-bridge.js", "/static/js/redox/emitted/stereo-chiasm.js", "/static/js/redox/emitted/gaia-eyes.js", "/static/js/redox/emitted/ouroboros-orthogonal-hud.js", "/static/js/redox/emitted/globe-lithosphere.js", "/static/js/redox/emitted/organism-pi-body.js", "/static/js/redox/emitted/hud-outer-intra.js", "/static/js/redox/emitted/hud-nestgate-body.js", "/static/js/redox/emitted/biomegate-footprint-bridge.js", "/static/js/gaia-orrery.js", "/static/js/redox/orrery-orbits.js", "/static/js/redox/footprint-relief.js", "/static/js/redox/emitted/footprint-live.js", "/static/js/redox/emitted/willis-chorus.js", "/static/js/redox/emitted/earth-goggles.js", "/static/js/redox/emitted/surface-walk.js", "/static/js/redox/emitted/detroit-desk.js", "/static/js/redox/emitted/primals-dogfood.js", "/static/js/redox/emitted/gaia-university.js", "/static/js/redox/emitted/gaia-vitruvius.js", "/static/js/redox/emitted/vitruvian-overlay.js", "/static/js/redox/emitted/nestgate-corona.js", "/static/js/redox/emitted/hud-vitruvian-live.js", "/static/js/redox/emitted/biomegate-heart.js", "/static/js/redox/emitted/coding-agent-hud.js", "/static/js/redox/emitted/klein-fold-hud.js", "/static/js/redox/emitted/senses-boot.js"],
        )),
        "university" | "forehead" | "gaiau" | "gaiau-campus" => Some(doc_wrap(true, "gaia · FOREHEAD · Gaia University over MSU",
            "<meta name='description' content='gaia.primals.eco FOREHEAD — Gaia University floats over MSU · FootPrint anchor · sporePrint birth · art science ethics'><link rel='canonical' href='https://gaia.primals.eco/'>",
            "FOREHEAD · Gaia University",
            "over MSU · sporePrint birth",
            "<main class='sn-wrap' data-pane='university'><p class='sn-kv'>FOREHEAD seat ABOVE HUD · university · art Gaia made · science ethics return</p><div id='sn-gaia-university'></div></main>",
            &["/static/js/redox/emitted/amalgam-bus.js", "/static/js/redox/emitted/hypothesis-lab.js", "/static/js/redox/emitted/gaia-university.js", "/static/js/redox/emitted/gaia-vitruvius.js", "/static/js/redox/emitted/peace-ratio.js", "/static/js/redox/emitted/tube-feet.js"],
        )),
        "detroit" | "record" | "publicrecord" | "tuebor" | "walk" => Some(doc_wrap(true, "gaia · SURFACE WALK · detroit · tuebor · publicRecord",
            "<meta name='description' content='Gaia wide body + tail — detroit publicRecord readable surface walk · tuebor I will defend · nestgate BODY'><link rel='canonical' href='https://hud.primals.eco/senses#detroit'>",
            "SURFACE WALK · WIDE BODY + TAIL",
            "detroit · tuebor · publicRecord",
            "<main class='sn-wrap' data-pane='detroit'><p class='sn-kv'>WIDE BODY = detroit + publicRecord · TAIL = tuebor + paths · readable surface · nestgate BODY</p><div id='sn-surface-walk'></div><div id='sn-detroit-triad'></div><div id='sn-detroit-lib'></div><div id='sn-detroit-faces'></div></main>",
            &["/static/js/redox/emitted/amalgam-bus.js", "/static/js/redox/emitted/surface-walk.js", "/static/js/redox/emitted/detroit-desk.js", "/static/js/redox/emitted/tube-feet.js"],
        )),
        "browse" | "mirror" => Some(doc_wrap(false, "gaia · AS ABOVE · SO BELOW · sovereign browse",
            "",
            "🪞 AS ABOVE · SO BELOW",
            "WAN hud.primals.eco ↓ LAN + FootPrint",
            "<main class='sn-wrap'><div id='sn-as-above'></div><div id='sn-sovereign-browse'></div></main>",
            &["/static/js/redox/emitted/as-above-so-below.js", "/static/js/redox/emitted/sovereign-browse.js", "/static/js/redox/emitted/tube-feet.js"],
        )),
        "play" | "rooms" | "numinous" | "room" => {
            let (t, h, b, p, sc) = crate::numinous_play::page_bits();
            Some(doc_wrap(
                false,
                t,
                h,
                b,
                p,
                "<main class='sn-wrap' data-organ='play'><p class='sn-kv'>THROUGH nestgate · Numinous rooms catalog · Apache island · agents use <code>/api/rooms</code> · humans stay on this face</p>\
<div class='sn-triptych' aria-label='play strands'>\
<a class='sn-tri gut' href='https://nestgate.io/play?room=times-tables' data-strand='play' data-tf-dive='nest' data-nest-path='/play?room=times-tables'><b>PLAY</b><span>times-tables flagship</span></a>\
<a class='sn-tri brain' href='https://hud.primals.eco/senses#watering' data-strand='brain' data-tf-dive='up' data-nest-path='/reedit'><b>BRAIN</b><span>REEDIT · HUD</span></a>\
<a class='sn-tri body' href='https://nestgate.io/?from=play' data-strand='body' data-tf-dive='nest' data-nest-path='/'><b>BODY</b><span>nest home</span></a></div>\
<section id='numinous-play' data-organ='play'></section></main>",
                sc,
            ))
        }
        "nestgate" => Some(doc_wrap(false, "nestgate.io — OUTER · GUT sees OUT · Trefoil TRANS face",
            "<link rel='canonical' href='https://nestgate.io/'><meta name='description' content='nestgate.io OUTER TRANS — Gaia GUT strand sees OUT. Trefoil Klein tube.'>",
            "⬆ NESTGATE · OUTER GUT · TREFOIL TRANS",
            "₃₁ · CIS⇄TRANS · she sees OUT",
            "<main class='sn-wrap'><div class='sn-triptych'><a class='sn-tri gut' href='https://hud.primals.eco/water'><b>GUT</b><span>OUT face · digest the world</span></a>\
<a class='sn-tri brain' href='https://hud.primals.eco/ide'><b>BRAIN</b><span>desk pane · agent</span></a>\
<a class='sn-tri body' href='https://hud.primals.eco/anchor'><b>BODY</b><span>human seats · Pixel</span></a></div>\
<p class='sn-kv'><a class='grx-vbtn' href='https://nestgate.io/play' data-strand='play' data-tf-dive='nest' data-nest-path='/play'>PLAY rooms</a></p>\
<section id='ng-pi-globe'></section><section id='ng-corona-stage'></section></main>",
            &["/static/js/redox/emitted/amalgam-bus.js", "/static/js/redox/emitted/nestgate-hud-bridge.js", "/static/js/redox/emitted/stereo-chiasm.js", "/static/js/redox/emitted/pi-senses.js", "/static/js/redox/emitted/nestgate-corona.js"],
        )),
        "signal" => Some(doc_wrap(false, "gaia · Signal · BRAIN strand atomic tensor", "", "🧪 SIGNAL · BRAIN STRAND", "⚛️ C·Fe·N·P·S",
            "<main class='sn-wrap'><section id='sig-atomic-stage'></section></main>",
            &["/static/js/redox/emitted/amalgam-bus.js", "/static/js/redox/emitted/nestgate-hud-bridge.js", "/static/js/redox/emitted/stereo-chiasm.js", "/static/js/redox/emitted/vine-gossip.js", "/static/js/redox/emitted/signal-atomic.js"],
        )),
        "atlas" => Some(doc_wrap(false, "gaia · Atlas · BODY on Earth", "", "🌍 ATLAS · BODY STRAND", "📐 Girard Δ",
            "<main class='sn-wrap'><section id='ng-pi-globe'></section><section id='geo-atlas-stage'></section></main>",
            &["/static/js/redox/emitted/amalgam-bus.js", "/static/js/redox/emitted/nestgate-hud-bridge.js", "/static/js/redox/emitted/stereo-chiasm.js", "/static/js/redox/emitted/pi-senses.js", "/static/js/redox/emitted/atlas-geodesic.js"],
        )),
        "tube" => Some(doc_wrap(false, "gaia · Tube · GUT archive", "", "📺 TUBE · GUT STRAND", "🔗 Renvois",
            "<main class='sn-wrap'><section id='tube-renvois-stage'></section></main>",
            &["/static/js/redox/emitted/amalgam-bus.js", "/static/js/redox/emitted/nestgate-hud-bridge.js", "/static/js/redox/emitted/stereo-chiasm.js", "/static/js/redox/emitted/tube-renvois.js"],
        )),
        "paintings" | "gallery" => Some(doc_wrap(false, "Gaia Ectoderm — GUT skin · 365 eaten", "", "🎨 ECTODERM · GUT SKIN", "🖼️ 377 · every image matters",
            "<main class='sn-wrap'><section id='ectoderm-full-gallery'></section></main>",
            &["/static/js/redox/emitted/amalgam-bus.js", "/static/js/redox/emitted/stereo-chiasm.js", "/static/js/redox/emitted/guidestone-spectrum.js", "/static/js/redox/emitted/ectoderm-lightbox.js", "/static/js/redox/emitted/ectoderm-skin.js"],
        )),
        "bingo" | "bingo-trust" | "bingocube" | "trust" => Some(doc_wrap(false, "bingoCube · mesh locator ⟂ FootPrint",
            "<meta name='description' content='bingoCube Attention×Curiosity×Interaction = location in the mesh · FootPrint GIS edge'><style>#bc-live{margin:8px 0}.bc-grid{display:grid;grid-template-columns:repeat(5,1fr);gap:5px;max-width:220px;margin:10px auto}.bc-cell{aspect-ratio:1;border-radius:4px;background:#1e1e23;border:1px solid #2a3040}.bc-mod{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin:10px 0}.bc-mod .sn-box{padding:8px}.bc-fp{width:100%;min-height:320px;border:1px solid #2dd4bf66;border-radius:12px;background:#02060e}</style>",
            "🎲 bingoCube · LOCATOR", "A×C×I · FootPrint edge",
            "<main class='sn-wrap'><section id='bc-live' class='sn-box' style='border-color:#a78bfa'><h3><span>🎲 bingoCube LIVE · mesh locator</span><span class='sn-pill' id='bc-pill'>loading…</span></h3><p class='sn-kv' id='bc-law'>Attention × Curiosity × Interaction = where / how far / what changed · FootPrint paints the seat onto Earth</p><div class='bc-mod' id='bc-mod'></div><div id='bc-cube-grid' class='bc-grid'></div><div id='bc-meta' class='sn-kv' style='text-align:center'></div><div style='display:flex;gap:6px;flex-wrap:wrap;margin:10px 0;justify-content:center'><button class='grx-vbtn' data-bc-x='0.24'>wave</button><button class='grx-vbtn active' data-bc-x='0.50'>photon</button><button class='grx-vbtn' data-bc-x='0.85'>reaction</button><button class='grx-vbtn' data-bc-seed='msu'>MSU</button><button class='grx-vbtn' data-bc-seed='capitol'>Capitol</button><button class='grx-vbtn' data-bc-seed='alexandria'>Alexandria</button><a class='grx-vbtn' id='bc-fp-open' href='https://footprint.primals.eco/' rel='noopener'>FootPrint ↗</a><a class='grx-vbtn' href='https://protokarya.github.io/sporePrint/cogen/three-modalities/' rel='noopener'>3 modalities ↗</a><a class='grx-vbtn' href='/anchor'>anchor ↗</a><a class='grx-vbtn' href='/senses#mesh'>GIS ↗</a></div><iframe id='bc-fp' class='bc-fp' title='FootPrint · bingoCube seat' loading='lazy'></iframe></section></main>",
            &["/static/js/redox/emitted/amalgam-bus.js", "/static/js/redox/emitted/bingocube.js", "/static/js/redox/emitted/bingocube-live.js", "/static/js/redox/emitted/hud-body-origin.js"],
        )),
        "anchor" | "pair" | "left-eye" | "iphone" | "pixel" => Some(doc_wrap(false, "📱 Anchor · BODY strand · Outer→In", "", "📱 BODY · LEFT EYE", "🌈 Outer→In",
            "<main class='grx-shell' style='max-width:560px'><section class='grx-card'><h3>1 · Outer-Web-IN Proximity Walk &amp; bingoCube Reveal</h3><div id='anc-device' style='font-size:11px;color:#7dd3fc;margin-bottom:4px'></div><div id='anc-stage' style='font-size:12px;color:#86efac'></div><div id='anc-cube-grid' style='display:grid;grid-template-columns:repeat(5,1fr);gap:5px;max-width:210px;margin:10px auto'></div><div id='anc-meta' style='font-size:11px;color:#94a3b8;text-align:center'></div></section><section class='grx-card'><h3>2 · Touch / Gyroscope Spotlight &amp; Stereo Gaze Pad</h3><div style='display:flex;gap:6px;flex-wrap:wrap;margin-bottom:8px'><button class='grx-vbtn active' id='anc-gyro-btn'>🧭 Motion / iPhone Gyro</button><button class='grx-vbtn' data-veil='off'>Veil OFF</button><button class='grx-vbtn' data-veil='fog'>🌫️ Fog</button><button class='grx-vbtn' data-veil='spotlight'>🔦 Spotlight</button></div><div id='anc-pad' style='height:170px;border-radius:12px;border:1px solid #38bdf8;display:flex;align-items:center;justify-content:center;touch-action:none;color:#bae6fd;font-size:12px;text-align:center;padding:12px'>Drag finger or tilt Pixel / iPhone to steer Desktop HUD Stereo &amp; Spotlight</div><div style='display:flex;gap:6px;flex-wrap:wrap;margin-top:10px;justify-content:center'><button class='grx-vbtn' data-vg='in'>🔬 i⁰ IN</button><button class='grx-vbtn active' data-vg='local'>🏠 i¹ LOCAL</button><button class='grx-vbtn' data-vg='out'>🔭 i² OUT</button><button class='grx-vbtn' data-vg='eye'>🎨 i³ 365</button></div></section></main>",
            &["/static/js/redox/emitted/amalgam-bus.js", "/static/js/redox/emitted/chiasm-core.js", "/static/js/redox/emitted/io-bus.js", "/static/js/redox/emitted/mic-petaltongue.js", "/static/js/redox/emitted/mobile-anchor.js", "/static/js/redox/emitted/bingocube-live.js"],
        )),
        "encounter" | "encounters" | "404" => Some(render_catch_release_shell()),
        _ => None,
    }
}

pub fn render_catch_release_shell() -> String {
    doc_wrap(false, "💧 Uncollapsed · GUT catch & release",
        "<style>#bg-super{position:fixed;inset:0;width:100vw;height:100vh;z-index:0}.cr-wrap{position:relative;z-index:2;max-width:680px;margin:4vh auto 0;padding:20px;text-align:center}.cr-drop{width:22px;height:22px;margin:0 auto 12px;border-radius:50% 50% 50% 4px;transform:rotate(-45deg);background:radial-gradient(circle at 35% 35%,#a5f3fc,#2dd4bf 55%,#0284c7);box-shadow:0 0 28px #2dd4bf}.cr-panel{background:rgba(7,13,25,.8);backdrop-filter:blur(8px);border:1px solid rgba(45,212,191,.38);border-radius:16px;padding:20px}</style>",
        "💧 GUT · CATCH &amp; RELEASE", "ψ → water.primals.eco",
        "<canvas id='bg-super'></canvas><main class='cr-wrap'><div class='cr-drop'></div><section class='cr-panel'><div style='font-size:11px;letter-spacing:.14em;color:#5eead4'>GUT STRAND · CATCH &amp; RELEASE</div><h1 id='cr-title' style='font-size:24px;color:#ecfeff;margin:6px 0'>ψ(path) Uncollapsed Superposition</h1><p style='color:#94a3b8;font-size:12.5px'>Unmapped paths enter the GUT — condensing into <b>water.primals.eco</b>. Trefoil still holds.</p><div id='cr-metrics' style='margin:12px 0;padding:8px;border-radius:8px;background:#040a14;border:1px solid #134e4a;color:#99f6e4;font-size:11px'>Sampling…</div><div style='display:flex;gap:8px;justify-content:center;flex-wrap:wrap'><a id='cr-splash-now' class='grx-vbtn active' href='https://water.primals.eco'>💧 Splash (<span id='cr-sec'>9</span>s)</a><button id='cr-hold-btn' class='grx-vbtn'>Hold</button><a class='grx-vbtn' href='/senses'>₃₁ Trefoil HUD</a><a class='grx-vbtn' href='/ide'>⧉ DESK</a></div><div id='cr-renvois' style='display:flex;gap:6px;justify-content:center;flex-wrap:wrap;margin-top:12px'></div></section></main>",
        &["/static/js/redox/emitted/catch-release-drop.js"],
    )
}
