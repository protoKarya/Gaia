//! campfire_travel.rs — NOW · NEARBY · PATH · archetype for return. Never IPs. (<100)

use crate::json_min::esc;
use crate::rain_flow::RainDrop;
use std::collections::{HashMap, HashSet};
use std::sync::{Mutex, OnceLock};
use std::time::{SystemTime, UNIX_EPOCH};

#[derive(Clone)]
struct Trail { loc: String, first: u64, last: u64, hits: u32, returns: u32, hosts: Vec<String>, paths: Vec<String> }
static TRAILS: OnceLock<Mutex<HashMap<String, Trail>>> = OnceLock::new();
fn map() -> &'static Mutex<HashMap<String, Trail>> { TRAILS.get_or_init(|| Mutex::new(HashMap::new())) }
fn now() -> u64 { SystemTime::now().duration_since(UNIX_EPOCH).map_or(0, |d| d.as_millis() as u64) }
fn uniq(v: &mut Vec<String>, s: &str) { if !s.is_empty() && !v.iter().any(|x| x == s) { if v.len() >= 8 { v.remove(0); } v.push(s.into()); } }

pub fn remember(d: &RainDrop) {
    if d.kind != "human" || d.loc == "LAN" || d.veil.is_empty() { return; }
    let t = now();
    if let Ok(mut m) = map().lock() {
        if m.len() > 4000 { m.retain(|_, e| t.saturating_sub(e.last) < 86_400_000); }
        let e = m.entry(d.veil.clone()).or_insert_with(|| Trail { loc: d.loc.clone(), first: t, last: t, hits: 0, returns: 0, hosts: vec![], paths: vec![] });
        if t.saturating_sub(e.last) > 1_200_000 { e.returns += 1; }
        e.last = t; e.hits = e.hits.saturating_add(1); e.loc = d.loc.clone();
        uniq(&mut e.hosts, &d.host); uniq(&mut e.paths, &d.path);
    }
}

fn arch(e: &Trail) -> &'static str {
    let blob = e.hosts.iter().chain(e.paths.iter()).cloned().collect::<Vec<_>>().join(" ");
    let (n, p, dur) = (e.hosts.len(), e.paths.len(), (e.last.saturating_sub(e.first) / 60_000) as u32);
    if blob.contains("detroit") || blob.contains("clutch") || blob.contains("publicrecord") { "witness" }
    else if blob.contains("spore") || blob.contains("cogen") || blob.contains("hypothesis") { "teacher" }
    else if (blob.contains("/senses") || blob.contains("hud.")) && e.hits > 8 { "watcher" }
    else if n >= 3 && dur < 15 { "scout" }
    else if n >= 4 || p >= 8 { "explorer" }
    else if e.hits <= 2 { "probe" }
    else { "visitor" }
}

pub fn json() -> String {
    let t = now();
    let (then_h, chorus) = crate::skunky_ingest::human_chorus_counts();
    let agents = crate::skunky_ingest::agent_count();
    let trails = map().lock().map(|m| m.clone()).unwrap_or_default();
    let (mut now_n, mut ret_n) = (0usize, 0usize);
    let (mut near, mut why): (HashMap<String, usize>, HashMap<String, HashSet<String>>) = (HashMap::new(), HashMap::new());
    let mut rows: Vec<(u64, String)> = Vec::new();
    for (veil, e) in &trails {
        if t.saturating_sub(e.last) <= 900_000 { now_n += 1; *near.entry(e.loc.clone()).or_insert(0) += 1; }
        if e.returns > 0 { ret_n += 1; }
        for p in &e.paths { why.entry(p.clone()).or_default().insert(veil.clone()); }
        let a = arch(e);
        let ps = e.paths.iter().map(|p| format!("\"{}\"", esc(p))).collect::<Vec<_>>().join(",");
        rows.push((e.last, format!("{{\"veil\":\"{}\",\"where\":\"{}\",\"archetype\":\"{a}\",\"returns\":{},\"hits\":{},\"paths\":[{ps}],\"hosts\":{}}}", esc(veil), esc(&e.loc), e.returns, e.hits, e.hosts.len())));
    }
    rows.sort_by(|a, b| b.0.cmp(&a.0));
    let travelers = rows.into_iter().take(24).map(|(_, s)| s).collect::<Vec<_>>().join(",");
    let mut nv: Vec<_> = near.into_iter().collect(); nv.sort_by(|a, b| b.1.cmp(&a.1));
    let nearby = nv.into_iter().take(8).map(|(k, n)| format!("{{\"where\":\"{}\",\"n\":{n}}}", esc(&k))).collect::<Vec<_>>().join(",");
    let mut pv: Vec<_> = why.into_iter().map(|(p, s)| (p, s.len())).collect(); pv.sort_by(|a, b| b.1.cmp(&a.1));
    let paths = pv.into_iter().take(12).map(|(p, n)| format!("{{\"why\":\"{}\",\"humans\":{n}}}", esc(&p))).collect::<Vec<_>>().join(",");
    let gather = format!("{now_n} travelers sit around this fire now. The membrane knows each by their path, not their name. {then_h} sat here in the golgiBody days. Archetypes kept for their return.");
    let ember = crate::mirror_message::ember_status();
    format!("{{\"ok\":true,\"organ\":\"campfire\",\"law\":\"WAN country only · never IP · never LAN\",\"era\":\"cellMembrane/golgiBody\",\"predates\":\"Gaia\",\"then\":{{\"humans\":{then_h},\"requests\":154200,\"selectivity\":0.92}},\"now\":{{\"humans\":{now_n},\"returning\":{ret_n},\"window_s\":900}},\"agents\":{agents},\"chorus\":{chorus},\"nearby\":[{nearby}],\"paths\":[{paths}],\"travelers\":[{travelers}],\"stories\":[{{\"teller\":\"membrane\",\"kind\":\"gathering\",\"story\":\"{}\"}}],\"ember\":{ember},\"n\":{now_n}}}", esc(&gather))
}
