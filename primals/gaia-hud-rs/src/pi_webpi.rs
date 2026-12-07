//! pi_webpi.rs — eaten runtime/webpi.pi faces → host_faces + living_organs (<100L)
use std::io::{Read, Write};
use std::net::TcpStream;
use std::path::Path;
use std::time::Duration;

fn port_up(port: u16) -> bool {
    TcpStream::connect_timeout(
        &format!("127.0.0.1:{port}").parse().unwrap(),
        Duration::from_millis(200),
    )
    .is_ok()
}

fn peek_webpi() -> Option<u16> {
    // legacy webpi.pi listened :8080 — detect if still running as live-legacy
    if !port_up(8080) {
        return None;
    }
    let mut s = TcpStream::connect_timeout(
        &"127.0.0.1:8080".parse().unwrap(),
        Duration::from_millis(400),
    )
    .ok()?;
    s.set_read_timeout(Some(Duration::from_millis(500))).ok()?;
    let _ = s.write_all(b"GET / HTTP/1.0\r\nHost: 127.0.0.1\r\nConnection: close\r\n\r\n");
    let mut buf = [0u8; 256];
    let n = s.read(&mut buf).unwrap_or(0);
    if n > 0 {
        Some(8080)
    } else {
        None
    }
}

/// webpi.pi → Rust faces. Living HTML is host_faces / living_organs / living_shells.
pub fn json(repo: &Path) -> String {
    let fossil = repo.join("data/fossils/runtime_pi/webpi.pi").is_file();
    let runtime = repo.join("runtime/webpi.pi").is_file();
    let legacy = peek_webpi();
    let faces = [
        "primal.eco→zenith",
        "kenshi.*→kenshi_desk",
        "hud.nestgate.io→hud_nest",
        "water.*→water",
        "gaia.*→gaia_self/FOREHEAD",
        "primals.eco→living_organs",
    ];
    let face_json: Vec<String> = faces
        .iter()
        .map(|f| format!("\"{f}\""))
        .collect();
    format!(
        "{{\"ok\":true,\"organ\":\"webpi\",\"legacy\":\"runtime/webpi.pi\",\"redox\":\"gaia-hud-rs/host_faces.rs + living_organs + pi_webpi.rs\",\
\"eaten\":true,\"status\":\"redoxed\",\"port_legacy\":8080,\"legacy_listen\":{},\
\"fossil_copy\":{fossil},\"runtime_copy\":{runtime},\
\"law\":\"webpi faces → host_faces · gaia-hud :8795 is the mouth · :8080 optional fossil\",\
\"faces\":[{}],\"apis\":[\"/api/webpi\",\"/api/local-ai\",\"/api/neural\",\"/api/fleet\"],\
\"depend\":\"host_faces::render · living_organs::render_any_living_page\",\"dogfood\":true}}",
        legacy.is_some(),
        face_json.join(",")
    )
}
