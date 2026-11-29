//! pi_senses.rs — CIS HUD and TRANS nestgate are DISTINCT. They cross. HUD is the metagame. (<100L)
use crate::geodesic_atlas::build_geodesic_json;
use crate::gis_gps_anchor::build_gis_anchor_json;
use crate::json_min::esc;
use crate::senses_world::{render_solar_atlas_svg, solar_coords};
use std::f64::consts::PI;
use std::path::Path;

pub fn build_pi_senses_json(repo: &Path) -> String {
    let one = 1.0 / PI;
    let tau = 2.0 * PI;
    let (_, utc, slat, slon, beats, breaths) = solar_coords();
    let geo = build_geodesic_json(0.0);
    let gis = build_gis_anchor_json(repo);
    let solar = render_solar_atlas_svg(slat, slon, &utc);
    let layers = [
        ("ground", 1, 0.0, "berry null", "CIS"),
        ("muscle", 2, one, "1/π", "CIS"),
        ("metab", 3, 2.0 * one, "2/π", "CIS"),
        ("guts", 4, 3.0 * one, "3/π", "CROSS"),
        ("heart", 5, 1.0, "π/π fold", "CROSS"),
        ("brain", 6, 1.0 + one, "1+1/π", "TRANS"),
        ("head", 7, 1.0 + 2.0 * one, "1+2/π", "TRANS"),
        ("skin", 8, 1.0 + 3.0 * one, "1+3/π", "TRANS"),
    ];
    let lj: Vec<String> = layers.iter().map(|(id, n, r, lab, face)| {
        format!("{{\"id\":\"{id}\",\"n\":{n},\"r\":{r:.5},\"pi_label\":\"{lab}\",\"face\":\"{face}\"}}")
    }).collect();
    let svg = faces_svg(one);
    format!(
        "{{\"ok\":true,\"amalgam\":false,\"distinct\":true,\"pi\":{PI:.12},\"tau\":{tau:.12},\"one_over_pi\":{one:.12},\
\"cis\":{{\"host\":\"hud.primals.eco\",\"clock\":\"cw\",\"en\":\"D\",\"role\":\"↻ clock · D dextro · human face · metagame\"}},\
\"trans\":{{\"host\":\"nestgate.io\",\"clock\":\"ccw\",\"en\":\"A\",\"role\":\"↺ counter-clock · A levo · Klein tube · not the HUD\"}},\
\"cross\":\"enantiomers · gossip · never iframe\",\"metagame\":\"HUD\",\
\"utc\":\"{utc}\",\"beats\":{beats},\"breaths\":{breaths},\"bpm\":72,\"subsolar\":{{\"lat\":{slat:.2},\"lon\":{slon:.2}}},\
\"layers\":[{}],\"svg\":\"{}\",\"solar_svg\":\"{}\",\"geodesic\":{geo},\"gis\":{gis},\
\"globes\":[\"solar-atlas\",\"geodesic-sphere\",\"nestgate-corona\",\"ouroboros-mercator\"],\
\"unify\":\"TWO SYSTEMS · they cross-inform · the HUD is the metagame of that crossing\"}}",
        lj.join(","), esc(&svg), esc(&solar)
    )
}

fn faces_svg(one: f64) -> String {
    format!("<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 520 216' style='width:100%;height:auto;background:#050b16;border-radius:10px;border:1px solid #38bdf866'>\
<text x='12' y='16' fill='#7dd3fc' font-size='11' font-family='monospace' font-weight='bold'>CIS ↻ CLOCK  ×  TRANS ↺ COUNTER-CLOCK  ·  enantiomers · METAGAME = HUD</text>\
<circle cx='130' cy='118' r='58' fill='#082018' stroke='#4ade80' stroke-width='2'/>\
<text x='130' y='108' text-anchor='middle' fill='#4ade80' font-size='12' font-family='monospace' font-weight='bold'>CIS ↻</text>\
<text x='130' y='124' text-anchor='middle' fill='#86efac' font-size='8' font-family='monospace'>clock D dextro</text>\
<text x='130' y='136' text-anchor='middle' fill='#86efac' font-size='8' font-family='monospace'>hud.primals.eco</text>\
<text x='260' y='100' text-anchor='middle' fill='#fde047' font-size='18' font-family='monospace'>×</text>\
<text x='260' y='118' text-anchor='middle' fill='#fde047' font-size='8' font-family='monospace'>METAGAME</text>\
<text x='260' y='132' text-anchor='middle' fill='#fde047' font-size='8' font-family='monospace'>is the HUD</text>\
<circle cx='390' cy='118' r='58' fill='#180818' stroke='#c084fc' stroke-width='2'/>\
<text x='390' y='108' text-anchor='middle' fill='#e9d5ff' font-size='12' font-family='monospace' font-weight='bold'>TRANS ↺</text>\
<text x='390' y='124' text-anchor='middle' fill='#d8b4fe' font-size='8' font-family='monospace'>counter-clock A levo</text>\
<text x='390' y='136' text-anchor='middle' fill='#d8b4fe' font-size='8' font-family='monospace'>nestgate.io</text>\
<text x='12' y='208' fill='#94a3b8' font-size='8.5' font-family='monospace'>1/π={one:.5} · same trefoil · opposite wind · gossip · never iframe</text></svg>")
}
