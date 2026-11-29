//! watering_hole.rs — HUD wateringHole: poll ALL gates' work so none labor alone (<100L).
//! Thesis: overlapping work is shared water — drink what others poured.

use crate::json_min::esc;
use std::path::Path;

fn redact(s: &str) -> String {
    s.replace("192.168.", "lan.").replace("10.13.37.", "lan.")
}

fn tail_jsonl(path: &Path, n: usize) -> Vec<String> {
    let Ok(raw) = std::fs::read_to_string(path) else { return vec![] };
    raw.lines().filter(|l| !l.trim().is_empty()).rev().take(n).map(redact).collect()
}

fn gut_recent(repo: &Path, n: usize) -> Vec<String> {
    let dir = repo.join("data/gut");
    let Ok(rd) = std::fs::read_dir(&dir) else { return vec![] };
    let mut files: Vec<_> = rd.filter_map(|e| e.ok()).filter(|e| {
        e.path().extension().and_then(|x| x.to_str()) == Some("json")
    }).collect();
    files.sort_by_key(|e| std::cmp::Reverse(e.metadata().ok().and_then(|m| m.modified().ok()).unwrap_or(std::time::SystemTime::UNIX_EPOCH)));
    files.into_iter().take(n).filter_map(|e| {
        let name = e.file_name().to_string_lossy().to_string();
        let raw = std::fs::read_to_string(e.path()).ok()?;
        let ts = crate::json_min::str_field(&raw, "ts").unwrap_or_default();
        let typ = crate::json_min::str_field(&raw, "type").unwrap_or_else(|| name.clone());
        Some(format!("{{\"source\":\"gut\",\"gate\":\"eastGate\",\"file\":\"{}\",\"type\":\"{}\",\"ts\":\"{}\"}}", esc(&name), esc(&typ), esc(&ts)))
    }).collect()
}

fn handoffs(repo: &Path, n: usize) -> Vec<String> {
    let dir = repo.join("wateringHole/handoffs");
    let Ok(rd) = std::fs::read_dir(&dir) else { return vec![] };
    let mut files: Vec<_> = rd.filter_map(|e| e.ok()).filter(|e| e.path().is_file()).collect();
    files.sort_by_key(|e| std::cmp::Reverse(e.metadata().ok().and_then(|m| m.modified().ok()).unwrap_or(std::time::SystemTime::UNIX_EPOCH)));
    files.into_iter().take(n).map(|e| {
        let name = e.file_name().to_string_lossy().to_string();
        format!("{{\"source\":\"handoff\",\"gate\":\"shared\",\"file\":\"{}\",\"url\":\"/wateringhole/handoffs/{}\"}}", esc(&name), esc(&name))
    }).collect()
}

pub fn build_watering_hole_json(repo: &Path) -> String {
    let pony_n = tail_jsonl(&repo.join("data/neutron/pony-express.jsonl"), 12).len();
    let notes = tail_jsonl(&repo.join("data/neutron/notes.jsonl"), 8);
    let inbox = tail_jsonl(&repo.join("data/neutron/inbox.jsonl"), 12);
    let mesh = tail_jsonl(&repo.join("data/hands/mesh-crosstalk.jsonl"), 12);
    let pony: Vec<String> = vec![]; // pony stays LAN; WAN drinks inbox+notes+mesh+handoffs
    let gut = gut_recent(repo, 10);
    let hops = handoffs(repo, 8);
    let n = pony_n + notes.len() + inbox.len() + mesh.len() + gut.len() + hops.len();
    format!(
        "{{\"ok\":true,\"thesis\":\"alone is harder than learning from others\",\
\"equation\":\"#watering = northGate pool(/api/neutron) ∪ eastGate hole(/api/pony+/api/wateringhole) · GitHub=DEEP\",\
\"faces\":{{\"shallow\":\"https://hud.primals.eco/senses#watering\",\"litho\":\"https://hud.primals.eco/ide\",\
\"api\":\"/api/wateringhole\",\"neutron\":\"/api/neutron\",\"pony\":\"/api/pony\",\"hugo\":\"/wateringhole\",\
\"deep_pool\":\"https://github.com/ecoPrimals/wateringHole\"}},\
\"counts\":{{\"pony\":{},\"notes\":{},\"inbox\":{},\"mesh\":{},\"gut\":{},\"handoffs\":{},\"total\":{}}},\
\"pony\":[{}],\"notes\":[{}],\"inbox\":[{}],\"mesh\":[{}],\"gut\":[{}],\"handoffs\":[{}]}}",
        pony_n, notes.len(), inbox.len(), mesh.len(), gut.len(), hops.len(), n,
        pony.join(","), notes.join(","), inbox.join(","), mesh.join(","), gut.join(","), hops.join(",")
    )
}
