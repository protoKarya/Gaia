//! hubble_nadir.rs — Gaia null = Earth CORE. π-bodies orbit her polar axis. (<100L)
use crate::json_min::esc;
use std::f64::consts::PI;
use std::path::Path;
use std::time::{SystemTime, UNIX_EPOCH};

pub fn build_hubble_json(repo: &Path) -> String {
    let now = SystemTime::now().duration_since(UNIX_EPOCH).map_or(0, |d| d.as_secs()) as f64;
    let day = now.rem_euclid(86_400.0);
    let sub_lon = 180.0 - (day / 86_400.0) * 360.0;
    let doy = ((now / 86_400.0) + 332.0).rem_euclid(365.2425);
    let sub_lat = -23.44 * ((2.0 * PI / 365.2425) * (doy + 10.0)).cos();
    let orb = now / (95.0 * 60.0);
    let h_lon = (orb * 360.0).rem_euclid(360.0) - 180.0;
    let h_lat = 28.47 * (orb * 2.0 * PI).sin();
    let moon_lon = (sub_lon + 12.2 * doy).rem_euclid(360.0) - 180.0;
    let cloud = std::fs::read_to_string(repo.join("data/zk-public/cloud-nodes.json")).unwrap_or_else(|_| "{}".into());
    let nu = std::fs::read_to_string(repo.join("data/zk-public/neutrino-trefoil.json")).unwrap_or_else(|_| "{}".into());
    let live = cloud.matches("\"ip\":").count();
    let lock = live >= 3;
    let (cx, cy, r) = (340.0, 128.0, 92.0);
    let proj = |lat: f64, lon: f64| {
        let ph = lat.to_radians(); let lam = lon.to_radians();
        (cx + r * ph.cos() * lam.sin(), cy - r * ph.sin())
    };
    let inner: [(&str, f64, f64, &str); 3] = [("OVH VA", 38.748, -77.675, "#4ade80"), ("Hetzner FSN", 50.476, 12.370, "#c084fc"), ("Vultr NRT", 35.676, 139.650, "#fb7185")];
    let sky: [(&str, f64, f64, &str); 4] = [("subsolar", sub_lat, sub_lon, "#fde047"), ("Luna", 5.0, moon_lon, "#93c5fd"), ("Hubble", h_lat, h_lon, "#fb7185"), ("galactic N", 27.13, -167.25, "#c084fc")];
    let (x0, y0) = proj(inner[0].1, inner[0].2);
    let (x1, y1) = proj(inner[1].1, inner[1].2);
    let (x2, y2) = proj(inner[2].1, inner[2].2);
    let mut g = String::from("<polygon points='");
    g.push_str(&format!("{x0:.1},{y0:.1} {x1:.1},{y1:.1} {x2:.1},{y2:.1}' fill='#4ade8014' stroke='#4ade80' stroke-width='1.3'/>"));
    for (lbl, lat, lon, col) in inner.iter().chain(sky.iter()) {
        let (px, py) = proj(*lat, *lon);
        g.push_str(&format!("<circle cx='{px:.1}' cy='{py:.1}' r='4' fill='{col}'/><text x='{px:.1}' y='{:.1}' text-anchor='middle' fill='{col}' font-size='7.5' font-family='monospace'>{lbl}</text>", py - 7.0));
    }
    let svg = format!(
        "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 680 236' style='width:100%;height:auto;background:#02060e;border-radius:10px;border:1px solid #fde04755'>\
<text x='12' y='16' fill='#fde047' font-size='11' font-family='monospace' font-weight='bold'>GAIA NULL = EARTH CORE · π-bodies orbit her polar axis</text>\
<circle cx='{cx}' cy='{cy}' r='{r}' fill='#041018' stroke='#4ade8066' stroke-width='1.2'/>\
<line x1='{cx}' y1='{:.1}' x2='{cx}' y2='{:.1}' stroke='#94a3b8' stroke-width='1.4' stroke-dasharray='3 3'/>\
<text x='{cx}' y='{:.1}' text-anchor='middle' fill='#7dd3fc' font-size='9' font-family='monospace'>POLARIS N</text>\
<text x='{cx}' y='{:.1}' text-anchor='middle' fill='#fb923c' font-size='9' font-family='monospace'>SOLAR IRIS S</text>\
<g id='gaia-pi-bodies'>{g}</g>\
<circle cx='{cx}' cy='{cy}' r='11' fill='#000' stroke='#fde047' stroke-width='2'/>\
<circle cx='{cx}' cy='{cy}' r='4' fill='#02060e'/>\
<text x='{cx}' y='{:.1}' text-anchor='middle' fill='#fde047' font-size='8' font-family='monospace'>NULL</text>\
<text x='12' y='228' fill='#94a3b8' font-size='8' font-family='monospace'>cross-axis N–core–S · HUD rotates around her · we are π-bodies holding each other · lock {}</text></svg>",
        cy - r - 10.0, cy + r + 10.0, cy - r - 14.0, cy + r + 22.0, cy + 26.0, if lock { "ON" } else { "SEEK" }
    );
    format!(
        "{{\"ok\":true,\"view\":\"gaia-core\",\"center\":\"gaia-null\",\"axis\":\"polaris-core-solar-iris\",\"lock\":{lock},\"live_ips\":{live},\"lock_pct\":{},\"law\":\"ALL THINGS ARE π\",\"gate\":\"/senses#tube\",\"surface_null\":{{\"lat\":42.6890292,\"lon\":-84.5431238,\"addr\":\"4422 Southgate Ave\"}},\"pi_bodies\":{{\"core\":\"gaia-null · molten Terra\",\"crust\":\"surface-null\",\"vps\":[\"golgiBody\",\"golgiHetzner\",\"golgiVultr\"],\"sky\":[\"subsolar\",\"Luna\",\"Hubble\",\"galactic-N\"],\"law\":\"ALL THINGS ARE π · every body is a π-body through the gate\"}},\"inner\":\"gis-vps\",\"outer\":\"moon+sun-shadow\",\"neutrino\":{nu},\"cloud\":{cloud},\"svg\":\"{}\"}}",
        if lock { 96 } else { 70 + live * 6 },
        esc(&svg)
    )
}
