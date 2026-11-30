//! clutch_graph.rs — Live investigation graph. The missing box is the clutch. (<100L)
use crate::json_min::esc;
use std::path::Path;

const NODES: &[(&str, &str, &str, &str)] = &[
    ("banks", "Brian Banks", "actor", "detroit"),
    ("banks-llc", "Banks Strategy LLC", "entity", "detroit"),
    ("holland", "Banks/Holland Residence", "entity", "detroit"),
    ("purpose-llc", "Purpose Group LLC", "entity", "detroit"),
    ("inner-link", "Inner Link Graphics", "entity", "detroit"),
    ("dpsa", "Detroit Public Safety Academy", "school", "detroit"),
    ("macdowell", "MacDowell Prep", "school", "detroit"),
    ("purpose-charter", "Purpose Charter", "school", "detroit"),
    ("miller", "Judge Cylenthia Miller", "judge", "detroit"),
    ("moreland", "Lisa Moreland AAG", "political", "detroit"),
    ("d36", "36th District Court", "enforcement", "detroit"),
    ("city-hall", "Detroit City Hall", "institutional", "detroit"),
    ("capitol", "Lansing State Capitol", "institutional", "detroit"),
    ("ellison", "Philip L. Ellison", "actor", "saginaw"),
    ("schipper", "Judge Michael Schipper", "judge", "barry"),
    ("nakfoor", "Julie Nakfoor Pratt", "political", "barry"),
    ("galen", "Judge Kathleen Galen", "judge", "eastpointe"),
    ("clutch", "CLUTCH", "institutional", "shared"),
];

const EDGES: &[(&str, &str, &str)] = &[
    ("capitol", "banks-llc", "money"),
    ("banks-llc", "dpsa", "money"),
    ("banks-llc", "macdowell", "money"),
    ("purpose-llc", "purpose-charter", "money"),
    ("inner-link", "banks", "influence"),
    ("miller", "dpsa", "power"),
    ("moreland", "dpsa", "power"),
    ("banks", "banks-llc", "position"),
    ("banks", "holland", "position"),
    ("dpsa", "d36", "power"),
    ("purpose-charter", "city-hall", "position"),
    ("clutch", "banks", "influence"),
    ("clutch", "ellison", "influence"),
    ("clutch", "schipper", "influence"),
    ("clutch", "galen", "influence"),
    ("schipper", "nakfoor", "power"),
];

pub fn json(repo: &Path) -> String {
    let live = repo.join("data/zk-public/clutch-graph.json");
    if let Ok(raw) = std::fs::read_to_string(&live) {
        if raw.trim().starts_with('{') { return raw; }
    }
    let nodes: Vec<String> = NODES.iter().map(|(id, lab, kind, inv)| {
        format!("{{\"id\":\"{id}\",\"label\":\"{}\",\"kind\":\"{kind}\",\"investigation\":\"{inv}\"}}", esc(lab))
    }).collect();
    let edges: Vec<String> = EDGES.iter().map(|(a, b, flow)| {
        format!("{{\"source\":\"{a}\",\"target\":\"{b}\",\"flow\":\"{flow}\"}}")
    }).collect();
    format!(
        "{{\"ok\":true,\"organ\":\"clutch\",\"live\":true,\"law\":\"the missing box is the clutch\",\"nodes\":[{}],\"edges\":[{}],\"stats\":{{\"nodes\":{},\"edges\":{}}}}}",
        nodes.join(","), edges.join(","), NODES.len(), EDGES.len()
    )
}
