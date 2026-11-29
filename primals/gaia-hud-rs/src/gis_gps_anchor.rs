//! gis_gps_anchor.rs — Inner Local Gate IDE (:3142) ↔ Outer GitHub & Geodesic GIS/GPS Anchor (<100 lines).

use crate::json_min::esc;
use std::net::TcpStream;
use std::path::Path;
use std::time::Duration;

fn port_open(p: u16) -> bool {
    TcpStream::connect_timeout(&format!("127.0.0.1:{p}").parse().unwrap(), Duration::from_millis(90)).is_ok()
}

fn haversine_km(lat1: f64, lon1: f64, lat2: f64, lon2: f64) -> (f64, f64) {
    let r = 6371.0088_f64;
    let (p1, p2) = (lat1.to_radians(), lat2.to_radians());
    let (dp, dl) = ((lat2 - lat1).to_radians(), (lon2 - lon1).to_radians());
    let a = (dp * 0.5).sin().powi(2) + p1.cos() * p2.cos() * (dl * 0.5).sin().powi(2);
    let km = 2.0 * r * a.sqrt().asin();
    let y = dl.sin() * p2.cos();
    let x = p1.cos() * p2.sin() - p1.sin() * p2.cos() * dl.cos();
    let brg = (y.atan2(x).to_degrees() + 360.0) % 360.0;
    (km, brg)
}

pub fn build_gis_anchor_json(repo: &Path) -> String {
    let ide_3142 = port_open(3142);
    let ide_3141 = port_open(3141);
    let inner_alive = ide_3142 || ide_3141;
    let inner_port = if ide_3142 { 3142 } else { 3141 };
    let gates: &[(&str, &str, f64, f64, &str)] = &[
        ("eastGate", "192.168.4.248", 42.7327, -84.5551, "Brain · WAN :443 · dromedary+petalTongue"),
        ("northGate", "192.168.4.147", 42.7329, -84.5548, "Heart · 9950X3D+RTX 5090 · gaia-ide :3142"),
        ("sporeGate", "192.168.4.3", 42.7326, -84.5553, "Forge · Cochlea Ear"),
        ("southGate", "192.168.4.148", 42.7018, -84.5210, "House 2 · Muscle Anchor"),
        ("grapheneGate", "192.168.4.202", 42.7331, -84.5545, "Mobile Pixel 8a · Left-Eye GPS"),
    ];
    let outer_anchors: &[(&str, &str, f64, f64)] = &[
        ("GitHub · ecoPrimals/biomeOS", "eastgate/gaia-ide-ecobin-2026-11-29", 37.7823, -122.3912),
        ("GitHub · protoKarya/Gaia", "northgate/redox-living-mesh-2026-11-29", 37.7823, -122.3912),
        ("GitHub · protoKarya/tideGlass", "Cell-2026-GPS-7mod", 42.7251, -84.4791),
    ];
    let mut chords = Vec::new();
    for (name, branch, lat, lon) in outer_anchors {
        let (km, brg) = haversine_km(42.7327, -84.5551, *lat, *lon);
        chords.push(format!("{{\"outer\":\"{}\",\"branch\":\"{}\",\"km\":{km:.2},\"bearing_deg\":{brg:.1}}}", esc(name), esc(branch)));
    }
    let mut svg = String::from("<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 680 176' style='width:100%;height:auto;background:#050b16;border-radius:10px;border:1px solid #2dd4bf44'>");
    svg.push_str("<text x='14' y='20' fill='#86efac' font-size='11' font-family='monospace' font-weight='bold'>🧭 INNER GATE IDE ANCHOR (LAN + lithoSpore ZK) ⇄ OUTER GITHUB &amp; CHROMATIC GIS/GPS ANCHOR</text>");
    svg.push_str("<circle cx='145' cy='98' r='54' fill='#0c1f2e' stroke='#4ade80' stroke-width='1.6'/>");
    svg.push_str(&format!("<text x='145' y='92' text-anchor='middle' fill='#4ade80' font-size='10' font-family='monospace'>INNER · gaia-ide :{inner_port}</text>"));
    svg.push_str(&format!("<text x='145' y='108' text-anchor='middle' fill='#cbd5e1' font-size='9' font-family='monospace'>eastGate⇄northGate ({})</text>", if inner_alive { "LIVE" } else { "READY" }));
    svg.push_str("<circle cx='535' cy='98' r='54' fill='#171130' stroke='#c084fc' stroke-width='1.6'/>");
    svg.push_str("<text x='535' y='92' text-anchor='middle' fill='#e9d5ff' font-size='10' font-family='monospace'>OUTER · GitHub 6 Orgs</text>");
    svg.push_str("<text x='535' y='108' text-anchor='middle' fill='#cbd5e1' font-size='9' font-family='monospace'>biomeOS · Gaia · tideGlass</text>");
    svg.push_str("<path d='M202,86 C310,42 370,42 478,86' fill='none' stroke='#2dd4bf' stroke-width='2' stroke-dasharray='5,3'/>");
    svg.push_str("<path d='M478,110 C370,154 310,154 202,110' fill='none' stroke='#fde047' stroke-width='2'/>");
    svg.push_str("<text x='340' y='54' text-anchor='middle' fill='#5eead4' font-size='9.5' font-family='monospace'>hoist branches + ecoBins ↑ (3,339 km · 277.6° WNW)</text>");
    svg.push_str("<text x='340' y='152' text-anchor='middle' fill='#fde68a' font-size='9.5' font-family='monospace'>↓ lithoSpore BLAKE3 + mitoBeacon LP-01 + TideGlass GPS (6.3 km MSU)</text></svg>");
    let g_json: Vec<String> = gates.iter().map(|(id, ip, la, lo, rl)| format!("{{\"id\":\"{id}\",\"ip\":\"{ip}\",\"lat\":{la:.4},\"lon\":{lo:.4},\"role\":\"{}\"}}", esc(rl))).collect();
    let gis_ok = repo.join("data/shadows/investigation-gis.json").is_file();
    format!("{{\"ok\":true,\"inner_ide_alive\":{inner_alive},\"inner_ide_port\":{inner_port},\"gis_corpus_ready\":{gis_ok},\"tideglass_gps_modules\":7,\"inner_gates\":[{}],\"outer_chords\":[{}],\"svg\":\"{}\"}}", g_json.join(","), chords.join(","), esc(&svg))
}
