//! gis_gps_anchor.rs — PUBLIC cloud VPS GIS. LAN stays private. (<100 lines).

use crate::json_min::esc;
use std::path::Path;

fn hav(lat1: f64, lon1: f64, lat2: f64, lon2: f64) -> (f64, f64) {
    let r = 6371.0088_f64;
    let (p1, p2) = (lat1.to_radians(), lat2.to_radians());
    let (dp, dl) = ((lat2 - lat1).to_radians(), (lon2 - lon1).to_radians());
    let a = (dp * 0.5).sin().powi(2) + p1.cos() * p2.cos() * (dl * 0.5).sin().powi(2);
    let km = 2.0 * r * a.sqrt().asin();
    let y = dl.sin() * p2.cos();
    let x = p1.cos() * p2.sin() - p1.sin() * p2.cos() * dl.cos();
    ((km * 10.0).round() / 10.0, (y.atan2(x).to_degrees() + 360.0) % 360.0)
}

pub fn build_gis_anchor_json(repo: &Path) -> String {
    let cloud = std::fs::read_to_string(repo.join("data/zk-public/cloud-nodes.json")).unwrap_or_else(|_| "{\"ok\":false}".into());
    // Public periplasm only. No LAN IPs, no homestead GPS, no :3142.
    let pins: &[(&str, f64, f64, &str)] = &[
        ("OVH VA live", 38.748, -77.675, "#4ade80"),
        ("Hetzner FSN", 50.478, 12.371, "#c084fc"),
        ("Vultr SG", 1.352, 103.820, "#fb7185"),
    ];
    let mut legs = Vec::new();
    for i in 0..3 {
        let (na, la, loa, _) = pins[i];
        let (nb, lb, lob, _) = pins[(i + 1) % 3];
        let (km, brg) = hav(*la, *loa, *lb, *lob);
        legs.push(format!("{{\"from\":\"{na}\",\"to\":\"{nb}\",\"km\":{km:.0},\"bearing_deg\":{brg:.1}}}"));
    }
    let proj = |lat: f64, lon: f64| (20.0 + (lon + 180.0) / 360.0 * 640.0, 28.0 + (90.0 - lat) / 180.0 * 140.0);
    let mut svg = String::from("<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 680 176' style='width:100%;height:auto;background:#050b16;border-radius:10px;border:1px solid #2dd4bf44'>");
    svg.push_str("<text x='14' y='18' fill='#86efac' font-size='11' font-family='monospace' font-weight='bold'>PUBLIC CLOUD VPS · LAN private · Google Earth later</text>");
    svg.push_str("<rect x='20' y='28' width='640' height='140' fill='#081120' stroke='#1e293b'/>");
    let (x0, y0) = proj(pins[0].1, pins[0].2);
    let (x1, y1) = proj(pins[1].1, pins[1].2);
    let (x2, y2) = proj(pins[2].1, pins[2].2);
    svg.push_str(&format!("<polygon points='{x0:.1},{y0:.1} {x1:.1},{y1:.1} {x2:.1},{y2:.1}' fill='#4ade8018' stroke='#4ade80' stroke-width='1.4'/>"));
    for (lbl, lat, lon, col) in pins {
        let (px, py) = proj(*lat, *lon);
        svg.push_str(&format!("<circle cx='{px:.1}' cy='{py:.1}' r='5' fill='{col}'/><text x='{px:.1}' y='{:.1}' text-anchor='middle' fill='{col}' font-size='9' font-family='monospace'>{lbl}</text>", py - 8.0));
    }
    svg.push_str("<text x='14' y='170' fill='#94a3b8' font-size='9' font-family='monospace'>triangle 8.5% of sphere · 181° longitude · live vertex OVH VA until Vultr+Hetzner IPs</text></svg>");
    format!("{{\"ok\":true,\"visibility\":\"public\",\"lan\":\"private\",\"cloud\":{cloud},\"legs\":[{}],\"svg\":\"{}\"}}", legs.join(","), esc(&svg))
}
