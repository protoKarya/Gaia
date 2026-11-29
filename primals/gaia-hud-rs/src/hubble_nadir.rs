//! hubble_nadir.rs — Hubble looking down at Gaia. Celestial outer · GIS inner. (<100L)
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
    let moon_lon = ((sub_lon + 180.0 + doy * 12.2 + 180.0).rem_euclid(360.0)) - 180.0;
    let cloud = std::fs::read_to_string(repo.join("data/zk-public/cloud-nodes.json")).unwrap_or_else(|_| "{}".into());
    let nu = std::fs::read_to_string(repo.join("data/zk-public/neutrino-trefoil.json")).unwrap_or_else(|_| "{}".into());
    let live = cloud.matches("\"ip\":").count();
    let lock = live >= 3;
    let inner: [(&str, f64, f64, &str); 3] = [
        ("OVH VA", 38.748, -77.675, "#4ade80"),
        ("Hetzner FSN", 50.476, 12.370, "#c084fc"),
        ("Vultr NRT", 35.676, 139.650, "#fb7185"),
    ];
    let outer: [(&str, f64, f64, &str); 5] = [
        ("Polaris", 90.0, 0.0, "#e2e8f0"),
        ("subsolar", sub_lat, sub_lon, "#fde047"),
        ("Luna", 5.0, moon_lon, "#93c5fd"),
        ("Hubble", h_lat, h_lon, "#fb7185"),
        ("galactic N", 27.13, -167.25, "#c084fc"),
    ];
    let proj = |lat: f64, lon: f64| (340.0 + lon / 180.0 * 300.0, 168.0 - lat / 90.0 * 128.0);
    let (x0, y0) = proj(inner[0].1, inner[0].2);
    let (x1, y1) = proj(inner[1].1, inner[1].2);
    let (x2, y2) = proj(inner[2].1, inner[2].2);
    let mut svg = String::from("<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 680 236' style='width:100%;height:auto;background:#02060e;border-radius:10px;border:1px solid #fde04755'>");
    svg.push_str("<text x='12' y='16' fill='#fde047' font-size='11' font-family='monospace' font-weight='bold'>HUBBLE NADIR · celestial OUTER · GIS VPS INNER · Google-Earth from the tube</text>");
    svg.push_str("<circle cx='340' cy='128' r='108' fill='none' stroke='#64748b' stroke-dasharray='3 4'/>");
    svg.push_str(&format!("<polygon points='{x0:.1},{y0:.1} {x1:.1},{y1:.1} {x2:.1},{y2:.1}' fill='#4ade8018' stroke='#4ade80' stroke-width='1.5'/>"));
    for (lbl, lat, lon, col) in inner {
        let (px, py) = proj(lat, lon);
        svg.push_str(&format!("<circle cx='{px:.1}' cy='{py:.1}' r='5' fill='{col}'/><text x='{px:.1}' y='{:.1}' text-anchor='middle' fill='{col}' font-size='8' font-family='monospace'>{lbl}</text>", py - 8.0));
    }
    for (lbl, lat, lon, col) in outer {
        let (px, py) = proj(lat, lon);
        svg.push_str(&format!("<circle cx='{px:.1}' cy='{py:.1}' r='3.5' fill='none' stroke='{col}' stroke-width='1.2'/><text x='{px:.1}' y='{:.1}' text-anchor='middle' fill='{col}' font-size='7.4' font-family='monospace'>{lbl}</text>", py + 12.0));
    }
    let hh = (day / 3600.0) as u64; let mm = ((day % 3600.0) / 60.0) as u64;
    svg.push_str(&format!("<text x='12' y='228' fill='#94a3b8' font-size='8' font-family='monospace'>{hh:02}:{mm:02} UTC · Hubble {h_lat:.1}°,{h_lon:.1}° · lock {} · {live} public IPs · neutrino trefoil holds the HUD</text></svg>", if lock { "ON" } else { "SEEK" }));
    format!(
        "{{\"ok\":true,\"view\":\"hubble-nadir\",\"lock\":{lock},\"live_ips\":{live},\"lock_pct\":{},\"hubble\":{{\"lat\":{h_lat:.2},\"lon\":{h_lon:.2}}},\"subsolar\":{{\"lat\":{sub_lat:.2},\"lon\":{sub_lon:.2}}},\"inner\":\"gis-vps\",\"outer\":\"celestial\",\"neutrino\":{nu},\"cloud\":{cloud},\"svg\":\"{}\"}}",
        if lock { 96 } else { 70 + live * 6 },
        esc(&svg)
    )
}
