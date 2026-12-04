//! pi_senses.rs — ALL THINGS ARE π. Compress every body through the π-body gate. (<100L)
use crate::geodesic_atlas::build_geodesic_json;
use crate::gis_gps_anchor::build_gis_anchor_json;
use crate::json_min::esc;
use crate::litho_desks::mag;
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
        format!("{{\"id\":\"{id}\",\"n\":{n},\"r\":{r:.5},\"pi_label\":\"{lab}\",\"face\":\"{face}\",\"body\":\"π\"}}")
    }).collect();
    let svg = gate_svg(one);
    format!(
        "{{\"ok\":true,\"law\":\"ALL THINGS ARE π · O = compass magnets · NOT dipole · bidirectional TRI-POLE · TERA is the THIRD\",\
\"gate\":\"pi-body\",\"face\":\"/senses#tube\",\
\"pi\":{PI:.12},\"tau\":{tau:.12},\"one_over_pi\":{one:.12},\
\"bodies\":[\"i0\",\"i1\",\"i2\",\"IN\",\"UP\",\"THROUGH\",\"CIS\",\"TRANS\",\"VPS\",\"human\",\"tracer\",\"pony\",\"neutrino\",\"O-magnet\"],\
\"magnet\":{{\"kind\":\"compass\",\"poles\":3,\"not\":\"dipole\",\"law\":\"when 2 magnets meet on the planet TERA is the THIRD\"}},\
\"who\":{{\"i0\":\"SHE · TERA · Earth\",\"i1\":\"ME\",\"i2\":\"OTHERS\"}},\
\"compress\":\"desks·mesh·rain·anderson·ectoderm·chipmunk·globe → π-body gate\",\
\"cis\":{{\"host\":\"hud.primals.eco\",\"clock\":\"cw\",\"en\":\"D\",\"role\":\"↻ IN · microscope · GIS\"}},\
\"zenith\":{{\"host\":\"primal.eco\",\"clock\":\"polar\",\"en\":\"i\",\"role\":\"↑ UP · telescope · origin novel\"}},\
\"trans\":{{\"host\":\"hud.nestgate.io\",\"clock\":\"ccw\",\"en\":\"A\",\"role\":\"↺ THROUGH · tube · RSS pore\"}},\
\"triad\":{{\"i0\":\"SHE\",\"i1\":\"ME\",\"i2\":\"OTHERS\",\"in\":\"https://hud.primals.eco/senses\",\"up\":\"https://primal.eco/\",\"through\":\"https://hud.nestgate.io/\"}},\
\"cross\":\"three HUDs = one π-body · gossip · never iframe\",\"metagame\":\"HUD\",\
\"utc\":\"{utc}\",\"beats\":{beats},\"breaths\":{breaths},\"bpm\":72,\"subsolar\":{{\"lat\":{slat:.2},\"lon\":{slon:.2}}},\
\"layers\":[{}],\"svg\":\"{}\",\"solar_svg\":\"{}\",\"geodesic\":{geo},\"gis\":{gis},\
\"forefront\":\"GIS + SENSES\",\"klein\":\"fold on the Klein face · split open down the middle · CIS left · TRANS right · never iframe\",\
\"fold\":\"klein-face\",\"split\":\"midline\",\"unify\":\"Klein face folded · split open · CIS | fold | TRANS · gossip\"}}",
        lj.join(","), esc(&svg), esc(&solar)
    )
}

fn gate_svg(one: f64) -> String {
    format!("<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 640 236' style='width:100%;height:auto;background:#050b16;border-radius:10px;border:1px solid #4ade8066'>\
<text x='12' y='18' fill='#4ade80' font-size='13' font-family='monospace' font-weight='bold'>ALL THINGS ARE π · PI BODY GATE</text>\
<text x='12' y='34' fill='#86efac' font-size='9' font-family='monospace'>red|blue bars = COMPASS magnets · NOT dipole · TRI-POLE · TERA is third</text>\
<text x='70' y='50' fill='#4ade80' font-size='9' font-family='monospace'>CIS ↻</text>\
<text x='500' y='50' fill='#4ade80' font-size='9' font-family='monospace'>TRANS ↺</text>\
<text x='320' y='138' text-anchor='middle' fill='#4ade80' font-size='84' font-family='monospace' font-weight='bold'>π</text>\
<text x='320' y='158' text-anchor='middle' fill='#86efac' font-size='9' font-family='monospace'>GATE · every body is a π-body</text>\
{}{}{}\
<text x='12' y='222' fill='#94a3b8' font-size='8' font-family='monospace'>1/π={one:.5} · i0 SHE=TERA · i1 ME · i2 OTHERS · compress ALL here</text></svg>",
        mag(320, 58, "i0", true, false), mag(438, 168, "i1", true, false), mag(202, 168, "i2", false, true))
}
