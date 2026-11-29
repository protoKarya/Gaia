//! pi_senses.rs — Refine to π: nestgate.io TUBE BODY amalgamates GIS + all globes as SENSES (<100 lines).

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
    // 8 layers: CIS (hud) r=0..1, fold nestgate r=1=π/π, TRANS r>1. Radii in units of π.
    let layers = [
        ("ground", 1, 0.0, "berry null", "CIS hud"),
        ("muscle", 2, one, "1/π", "CIS hud"),
        ("metab", 3, 2.0 * one, "2/π", "CIS hud"),
        ("guts", 4, 3.0 * one, "3/π klein-approach", "CIS hud"),
        ("heart", 5, 1.0, "π/π nestgate.io TUBE", "FOLD"),
        ("brain", 6, 1.0 + one, "1+1/π", "TRANS nestgate"),
        ("head", 7, 1.0 + 2.0 * one, "1+2/π π-pupil", "TRANS nestgate"),
        ("skin", 8, 1.0 + 3.0 * one, "1+3/π → ∞ ectoderm", "TRANS WAN"),
    ];
    let lj: Vec<String> = layers.iter().map(|(id, n, r, lab, face)| {
        format!("{{\"id\":\"{id}\",\"n\":{n},\"r\":{r:.5},\"pi_label\":\"{lab}\",\"face\":\"{face}\"}}")
    }).collect();
    let svg = tube_svg(one);
    format!(
        "{{\"ok\":true,\"amalgam\":\"senses-tube-globe\",\"pi\":{PI:.12},\"tau\":{tau:.12},\"one_over_pi\":{one:.12},\
\"fold_r\":1.0,\"fold_host\":\"nestgate.io\",\"cis_host\":\"hud.primals.eco\",\"sun_song_hex\":\"#fb923c\",\
\"utc\":\"{utc}\",\"beats\":{beats},\"breaths\":{breaths},\"bpm\":72,\"subsolar\":{{\"lat\":{slat:.2},\"lon\":{slon:.2}}},\
\"layers\":[{}],\"svg\":\"{}\",\"solar_svg\":\"{}\",\"geodesic\":{geo},\"gis\":{gis},\
\"globes\":[\"solar-atlas\",\"geodesic-sphere\",\"nestgate-corona\",\"ouroboros-mercator\",\"chromatic-gis\"],\
\"unify\":\"ALL GIS + spheres collapse to one π-tube · nestgate.io is the body · hud is CIS senses\"}}",
        lj.join(","), esc(&svg), esc(&solar)
    )
}

fn tube_svg(one: f64) -> String {
    let cx = 260.0;
    let cy = 108.0;
    let sc = 42.0;
    let mut rings = String::new();
    let rs = [0.0, one, 2.0 * one, 3.0 * one, 1.0, 1.0 + one, 1.0 + 2.0 * one, 1.0 + 3.0 * one];
    let cols = ["#fde047", "#d45b5b", "#f0883e", "#ffd93d", "#fb923c", "#9b7ed4", "#ff8c6b", "#5aad72"];
    for (i, r) in rs.iter().enumerate() {
        let px = r * sc;
        rings.push_str(&format!(
            "<circle cx='{cx}' cy='{cy}' r='{px:.1}' fill='none' stroke='{}' stroke-width='{}'/>",
            cols[i], if i == 4 { 2.4 } else { 1.1 }
        ));
    }
    format!("<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 520 216' style='width:100%;height:auto;background:#050b16;border-radius:10px;border:1px solid #fb923c66'>\
<text x='12' y='16' fill='#fb923c' font-size='11' font-family='monospace' font-weight='bold'>π-TUBE BODY · nestgate.io @ r=1=π/π · hud.primals.eco CIS 0→1 · TRANS 1→1+3/π</text>\
{rings}<circle cx='{cx}' cy='{cy}' r='4' fill='#fb923c'/>\
<text x='{cx}' y='{:.0}' text-anchor='middle' fill='#fde68a' font-size='9' font-family='monospace'>nestgate.io π-pupil</text>\
<text x='12' y='208' fill='#94a3b8' font-size='8.5' font-family='monospace'>1/π={one:.5} · GIS+globes amalgamated as SENSES · sun-song gold-amber G2 72BPM</text></svg>", cy + 18.0)
}
