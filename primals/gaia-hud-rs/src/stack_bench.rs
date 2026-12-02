//! stack_bench.rs — live CI/CD ring. CI=benchScale lab · CD=agentReagents mise. Aperture L desk / S phone. (<100L)

use crate::json_min::{esc, str_field};
use std::collections::VecDeque;
use std::sync::{Mutex, OnceLock};
use std::time::{SystemTime, UNIX_EPOCH};

#[derive(Clone)]
struct Sample {
    ts: u64, eye: String, w: String, h: String, dpr: String, touch: String,
    proto: String, hp: String, hnp: String, s: String, path: String, kind: String,
}
static RING: OnceLock<Mutex<VecDeque<Sample>>> = OnceLock::new();
fn ring() -> &'static Mutex<VecDeque<Sample>> { RING.get_or_init(|| Mutex::new(VecDeque::with_capacity(48))) }
fn now() -> u64 { SystemTime::now().duration_since(UNIX_EPOCH).map(|d| d.as_secs()).unwrap_or(0) }

fn scrub(s: &str) -> String {
    let t = s.replace("192.168.", "wan.").replace("10.0.", "wan.").replace("10.1.", "wan.");
    t.chars().take(160).collect()
}
fn fld(body: &str, key: &str) -> String {
    str_field(body, key).or_else(|| crate::json_min::f64_field(body, key).map(|n| n.to_string())).unwrap_or_else(|| "0".into())
}
fn eye_of(raw: &str) -> String {
    match raw { "S" | "NP" | "small" => "S".into(), _ => "L".into() }
}
fn kind_of(raw: &str, path: &str) -> String {
    let t = format!("{raw} {path}").to_lowercase();
    if t.contains("reagent") { "agentReagents".into() } else { "benchScale".into() }
}
fn ingest(body: &str) {
    let path = scrub(&str_field(body, "path").unwrap_or_else(|| "/benchscale".into()));
    let sample = Sample {
        ts: now(),
        eye: eye_of(&str_field(body, "eye").unwrap_or_else(|| "L".into())),
        w: fld(body, "W"), h: fld(body, "H"), dpr: fld(body, "dpr"), touch: fld(body, "touch"),
        proto: scrub(&str_field(body, "proto").unwrap_or_else(|| "h2".into())),
        hp: fld(body, "hp"), hnp: fld(body, "hnp"), s: fld(body, "s"),
        path: path.clone(),
        kind: kind_of(&str_field(body, "kind").unwrap_or_default(), &path),
    };
    if let Ok(mut q) = ring().lock() {
        if q.len() >= 40 { q.pop_front(); }
        q.push_back(sample);
    }
}
fn origin() -> String {
    let v4 = std::net::TcpStream::connect_timeout(&"127.0.0.1:8095".parse().unwrap(), std::time::Duration::from_millis(200)).is_ok();
    let tls4 = std::net::TcpStream::connect_timeout(&"127.0.0.1:443".parse().unwrap(), std::time::Duration::from_millis(200)).is_ok();
    let v6 = "[::1]:443".parse::<std::net::SocketAddr>().ok()
        .map(|a| std::net::TcpStream::connect_timeout(&a, std::time::Duration::from_millis(200)).is_ok())
        .unwrap_or(false);
    format!("{{\"loop8095\":{v4},\"tls4\":{tls4},\"tls6\":{v6}}}")
}
pub fn handle(method: &str, body: &str) -> String {
    if method == "POST" { ingest(body); }
    let q = ring().lock().map(|g| g.iter().cloned().collect::<Vec<_>>()).unwrap_or_default();
    let ci = q.iter().filter(|s| s.kind == "benchScale").count();
    let cd = q.iter().filter(|s| s.kind == "agentReagents").count();
    let large = q.iter().filter(|s| s.eye == "L").count();
    let small = q.iter().filter(|s| s.eye == "S").count();
    let rows: Vec<String> = q.iter().rev().take(16).map(|s| {
        format!("{{\"ts\":{},\"eye\":\"{}\",\"W\":{},\"H\":{},\"dpr\":{},\"touch\":{},\"proto\":\"{}\",\"hp\":{},\"hnp\":{},\"S\":{},\"path\":\"{}\",\"kind\":\"{}\"}}",
            s.ts, esc(&s.eye), s.w, s.h, s.dpr, s.touch, esc(&s.proto), s.hp, s.hnp, s.s, esc(&s.path), esc(&s.kind))
    }).collect();
    format!("{{\"ok\":true,\"live\":true,\"ci\":{ci},\"cd\":{cd},\"ap_large\":{large},\"ap_small\":{small},\"origin\":{},\"samples\":[{}]}}", origin(), rows.join(","))
}
