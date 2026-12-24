//! clutch_graph.rs — Live investigation graph. The missing box is the clutch. (<100L)
use crate::json_min::esc;
use std::path::Path;

const NODES: &[(&str, &str, &str, &str, f64, f64)] = &[
    ("banks", "Brian Banks", "actor", "detroit", 42.3314, -83.0458),
    ("banks-llc", "Banks Strategy LLC", "entity", "detroit", 42.3480, -83.0590),
    ("holland", "Banks/Holland Residence", "entity", "detroit", 42.3580, -83.0700),
    ("purpose-llc", "Purpose Group LLC", "entity", "detroit", 42.3400, -83.0520),
    ("inner-link", "Inner Link Graphics", "entity", "detroit", 42.3550, -83.0800),
    ("dpsa", "Detroit Public Safety Academy", "school", "detroit", 42.3903, -82.9829),
    ("macdowell", "MacDowell Prep", "school", "detroit", 42.3800, -83.0400),
    ("purpose-charter", "Purpose Charter", "school", "detroit", 42.3360, -83.0490),
    ("miller", "Judge Cylenthia Miller", "judge", "detroit", 42.3310, -83.0440),
    ("moreland", "Lisa Moreland AAG", "political", "detroit", 42.7330, -84.5550),
    ("d36", "36th District Court", "enforcement", "detroit", 42.3316, -83.0465),
    ("city-hall", "Detroit City Hall", "institutional", "detroit", 42.3296, -83.0440),
    ("capitol", "Lansing State Capitol", "institutional", "detroit", 42.7335, -84.5553),
    ("ellison", "Philip L. Ellison", "actor", "saginaw", 43.4194, -83.9508),
    ("schipper", "Judge Michael Schipper", "judge", "barry", 42.6478, -85.2908),
    ("nakfoor", "Julie Nakfoor Pratt", "political", "barry", 42.6470, -85.2900),
    ("galen", "Judge Kathleen Galen", "judge", "eastpointe", 42.4684, -82.9558),
    ("clutch", "CLUTCH", "institutional", "shared", 42.6890, -84.5431),
];

pub fn node_n() -> usize { NODES.len() }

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

fn seed_ns(inv: &str) -> &'static str {
    if inv == "shared" { "shared" } else { "investigation" }
}

pub fn json(repo: &Path) -> String {
    let live = repo.join("data/zk-public/clutch-graph.json");
    if let Ok(raw) = std::fs::read_to_string(&live) {
        if raw.trim().starts_with('{') { return raw; }
    }
    let (mut nodes, mut edges) = crate::eat_network::eat(repo);
    if nodes.len() < 8 {
        nodes = NODES.iter().map(|(id, lab, kind, inv, lat, lon)| {
            format!(
                "{{\"id\":\"{id}\",\"label\":\"{}\",\"kind\":\"{kind}\",\"investigation\":\"{inv}\",\"namespace\":\"{}\",\"lat\":{lat:.4},\"lon\":{lon:.4}}}",
                esc(lab), seed_ns(inv)
            )
        }).collect();
        edges = EDGES.iter().map(|(a, b, flow)| {
            format!("{{\"source\":\"{a}\",\"target\":\"{b}\",\"flow\":\"{flow}\"}}")
        }).collect();
    } else {
        for (id, lab, kind, inv, lat, lon) in NODES {
            if *id == "clutch" || *inv != "detroit" {
                nodes.push(format!(
                    "{{\"id\":\"{id}\",\"label\":\"{}\",\"kind\":\"{kind}\",\"investigation\":\"{inv}\",\"namespace\":\"{}\",\"lat\":{lat:.4},\"lon\":{lon:.4}}}",
                    esc(lab), seed_ns(inv)
                ));
            }
        }
        for (a, b, flow) in EDGES {
            if *a == "clutch" || *b == "clutch" {
                edges.push(format!("{{\"source\":\"{a}\",\"target\":\"{b}\",\"flow\":\"{flow}\"}}"));
            }
        }
    }
    let n = nodes.len(); let e = edges.len();
    let inv_n = nodes.iter().filter(|s| s.contains("\"namespace\":\"investigation\"")).count();
    let sci_n = nodes.iter().filter(|s| s.contains("\"namespace\":\"science-reference\"")).count();
    format!(
        "{{\"ok\":true,\"organ\":\"clutch\",\"live\":true,\"eaten\":\"detroit network\",\"law\":\"webpages stay on detroit · clutch eats the graph · proximity≠wrongdoing\",\
\"scope\":{{\"dataset\":\"publicRecord/site/content/network\",\"namespaces\":[\"investigation\",\"science-reference\",\"shared\",\"conceptual\"],\
\"revision\":\"eat_network+alias+dedupe\",\"observed\":\"2026-12-23\",\"claim\":\"graph proximity ≠ wrongdoing · counts are scope-bound\"}},\
\"stats\":{{\"nodes\":{n},\"edges\":{e},\"investigation_nodes\":{inv_n},\"science_reference_nodes\":{sci_n}}},\
\"nodes\":[{}],\"edges\":[{}]}}",
        nodes.join(","), edges.join(",")
    )
}
