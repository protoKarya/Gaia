//! rain_flow.rs — Thymus: WHO / WHERE / WHY on Gaia's public surface. (<100 lines).

use crate::json_min::esc;
use std::collections::{HashMap, HashSet, VecDeque};
use std::sync::atomic::{AtomicU64, Ordering};
use std::sync::{Mutex, OnceLock};
use std::time::{SystemTime, UNIX_EPOCH};

#[derive(Clone)]
pub struct RainDrop {
    pub seq: u64, pub ts_ms: u64, pub veil: String, pub kind: &'static str,
    pub host: String, pub path: String, pub loc: String, pub tier: u8, pub thymic: f64,
}
static SEQ: AtomicU64 = AtomicU64::new(0);
static RING: OnceLock<Mutex<VecDeque<RainDrop>>> = OnceLock::new();
fn ring() -> &'static Mutex<VecDeque<RainDrop>> { RING.get_or_init(|| Mutex::new(VecDeque::with_capacity(200))) }
fn now_ms() -> u64 { SystemTime::now().duration_since(UNIX_EPOCH).map_or(0, |d| d.as_millis() as u64) }

pub fn classify_kind(hdr_kind: &str, ua: &str, path: &str) -> &'static str {
    if matches!(hdr_kind, "human" | "agent" | "crawler" | "house") {
        return match hdr_kind { "human" => "human", "agent" => "agent", "crawler" => "crawler", _ => "house" };
    }
    let u = ua.to_ascii_lowercase();
    if path.contains("/commit/") || u.contains("bot") || u.contains("spider") || u.contains("crawl") || u.contains("slurp") || u.contains("ahrefs") || u.contains("semrush") { "crawler" }
    else if u.contains("headless") || u.contains("python-") || u.contains("go-http") || u.contains("okhttp") { "agent" }
    else if u.contains("mozilla/") { "human" }
    else if u.is_empty() || u.contains("gaia-gate") { "house" }
    else { "agent" }
}

pub fn record_drop(veil: &str, hdr_kind: &str, host: &str, path: &str, ua: &str, loc: &str, tier: u8, thymic: f64) {
    if matches!(path, "/api/rain" | "/api/thymus/surface" | "/api/shadow" | "/api/welcome" | "/api/heart" | "/chiasm" | "/api/chiasm" | "/api/senses" | "/api/campfire" | "/api/visitors")
        || path.starts_with("/static/") || path.ends_with(".js") || path.ends_with(".css") || path.ends_with(".png") || path.ends_with(".ico") { return; }
    let seq = SEQ.fetch_add(1, Ordering::Relaxed) + 1;
    let v = if veil.is_empty() {
        let h = ua.bytes().chain(host.bytes()).fold(0xcbf29ce484222325u64, |a, b| (a ^ b as u64).wrapping_mul(0x100000001b3));
        format!("π.{:08x}", (h & 0xffff_ffff) as u32)
    } else if veil.starts_with("192.168.") || veil == "127.0.0.1" { String::from("π.house") }
    else { veil.replacen("pi.", "π.", 1) };
    let mut kind = classify_kind(hdr_kind, ua, path);
    if host.starts_with("relay.") || host.starts_with("beacon.") { kind = "commensal"; }
    let drop = RainDrop { seq, ts_ms: now_ms(), veil: v, kind, host: host.to_string(), path: path.to_string(), loc: loc.to_ascii_uppercase(), tier, thymic };
    if drop.kind == "human" && drop.loc != "LAN" { crate::campfire_travel::remember(&drop); }
    if let Ok(mut q) = ring().lock() { if q.len() >= 180 { q.pop_front(); } q.push_back(drop); }
}

fn tally(map: HashMap<String, usize>, n: usize) -> String {
    let mut v: Vec<_> = map.into_iter().collect();
    v.sort_by(|a, b| b.1.cmp(&a.1));
    v.into_iter().take(n).map(|(k, c)| format!("{{\"k\":\"{}\",\"n\":{c}}}", esc(&k))).collect::<Vec<_>>().join(",")
}

pub fn snapshot() -> Vec<RainDrop> {
    ring().lock().map(|q| q.iter().cloned().collect()).unwrap_or_default()
}

pub fn build_rain_json(since_seq: u64) -> String {
    let now = now_ms();
    let snaps: Vec<RainDrop> = ring().lock().map(|q| q.iter().cloned().collect()).unwrap_or_default();
    let (mut c_hum, mut c_agt, mut c_crw, mut c_hse, mut last_60s) = (0usize, 0usize, 0usize, 0usize, 0usize);
    let (mut v_all, mut v_hum, mut v_agt, mut v_crw) = (HashSet::new(), HashSet::new(), HashSet::new(), HashSet::new());
    let (mut paths, mut hosts, mut locs): (HashMap<String, (usize, usize)>, HashMap<String, usize>, HashMap<String, usize>) = (HashMap::new(), HashMap::new(), HashMap::new());
    for d in &snaps {
        if now.saturating_sub(d.ts_ms) <= 60_000 { last_60s += 1; }
        v_all.insert(d.veil.clone());
        let e = paths.entry(d.path.clone()).or_insert((0, 0)); e.0 += 1;
        if !d.host.is_empty() { *hosts.entry(d.host.clone()).or_insert(0) += 1; }
        *locs.entry(if d.loc.is_empty() { "WAN".into() } else { d.loc.clone() }).or_insert(0) += 1;
        match d.kind {
            "human" | "commensal" => { c_hum += 1; e.1 += 1; v_hum.insert(d.veil.clone()); }
            "agent" => { c_agt += 1; v_agt.insert(d.veil.clone()); }
            "crawler" => { c_crw += 1; v_crw.insert(d.veil.clone()); }
            _ => { c_hse += 1; }
        }
    }
    let mut pv: Vec<_> = paths.into_iter().collect();
    pv.sort_by(|a, b| b.1 .0.cmp(&a.1 .0));
    let top_p: Vec<String> = pv.into_iter().take(8).map(|(p, (tot, hm))| format!("{{\"path\":\"{}\",\"hits\":{tot},\"human\":{hm},\"signal\":{}}}", esc(&p), tot - hm)).collect();
    let recent: Vec<String> = snaps.iter().rev().filter(|d| d.seq > since_seq).take(60).collect::<Vec<_>>().into_iter().rev()
        .map(|d| format!("{{\"seq\":{},\"age_ms\":{},\"veil\":\"{}\",\"kind\":\"{}\",\"who\":\"{}\",\"where\":\"{}\",\"why\":\"{}\",\"host\":\"{}\",\"path\":\"{}\",\"tier\":{},\"thymic\":{:.3}}}", d.seq, now.saturating_sub(d.ts_ms), esc(&d.veil), d.kind, d.kind, esc(&d.loc), esc(&d.path), esc(&d.host), esc(&d.path), d.tier, d.thymic)).collect();
    let head = SEQ.load(Ordering::Relaxed);
    format!("{{\"ok\":true,\"sense\":\"thymus\",\"seq_head\":{head},\"buffer_size\":{},\"drops_last_60s\":{last_60s},\"who\":{{\"human\":{c_hum},\"agent\":{c_agt},\"crawler\":{c_crw},\"house\":{c_hse}}},\"counts\":{{\"human\":{c_hum},\"agent\":{c_agt},\"crawler\":{c_crw},\"house\":{c_hse}}},\"where\":[{}],\"why\":[{}],\"unique_veils\":{{\"total\":{},\"human\":{},\"agent\":{},\"crawler\":{}}},\"top_paths\":[{}],\"top_hosts\":[{}],\"drops\":[{}]}}", snaps.len(), tally(locs, 8), top_p.join(","), v_all.len(), v_hum.len(), v_agt.len(), v_crw.len(), top_p.join(","), tally(hosts, 6), recent.join(","))
}

pub fn membrane_json() -> String {
    let snaps = snapshot();
    let now = now_ms();
    let rps = snaps.iter().filter(|d| now.saturating_sub(d.ts_ms) <= 60_000).count();
    let humans: HashSet<_> = snaps.iter().filter(|d| d.kind == "human").map(|d| d.veil.as_str()).collect();
    format!("{{\"ok\":true,\"live\":true,\"membrane\":{{\"wave\":\"willis\",\"tempo\":15}},\"humans\":{{\"genuine\":{}}},\"fleet\":{{\"total_requests\":{},\"rps\":{rps}}}}}", humans.len(), snaps.len())
}
