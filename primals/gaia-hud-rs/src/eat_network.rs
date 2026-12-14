//! eat_network.rs — Detroit keeps the webpages. Clutch eats the graph. (<100L)
use crate::json_min::esc;
use std::path::Path;

const KINDS: &[(&str, &str)] = &[
    ("actors", "actor"), ("judges", "judge"), ("political", "political"),
    ("entities", "entity"), ("institutional", "institutional"), ("professional-enablers", "actor"),
];

fn title_of(raw: &str, stem: &str) -> String {
    for line in raw.lines().take(12) {
        let t = line.trim();
        if let Some(v) = t.strip_prefix("title = ").or_else(|| t.strip_prefix("title: ")) {
            return v.trim().trim_matches('"').trim_matches('\'').to_string();
        }
        if let Some(h) = t.strip_prefix("# ") { return h.trim().to_string(); }
    }
    stem.replace('-', " ")
}

/// DET-03: separate investigation entities from commons / science-reference bleed.
fn namespace_of(raw: &str) -> &'static str {
    let low = raw.to_ascii_lowercase();
    if low.contains("namespace = \"science-reference\"")
        || low.contains("namespace = 'science-reference'")
        || low.contains("commons")
        || low.contains("public knowledge")
        || low.contains("public education")
    {
        "science-reference"
    } else if low.contains("namespace = \"conceptual\"") || low.contains("namespace = 'conceptual'") {
        "conceptual"
    } else {
        "investigation"
    }
}

fn resolve(id: &str, stems: &[String]) -> String {
    let k = id.to_ascii_lowercase().replace('_', "-");
    if stems.iter().any(|s| s == &k) { return k; }
    let tail = k.rsplit('-').next().unwrap_or(&k);
    stems.iter().find(|s| s.ends_with(&format!("-{k}")) || s.ends_with(&format!("-{tail}")) || *s == tail).cloned().unwrap_or(k)
}

fn ident(s: &str) -> Option<String> {
    let s = s.trim().trim_start_matches(|c: char| !c.is_ascii_alphanumeric());
    let id: String = s.chars().take_while(|c| c.is_ascii_alphanumeric() || *c == '_').collect();
    if id.len() < 2 { None } else { Some(id) }
}

fn mermaid_edges(md: &str, stems: &[String]) -> Vec<String> {
    let mut out = Vec::new();
    let mut inn = false;
    for line in md.lines() {
        let t = line.trim();
        if t.contains("{% mermaid") { inn = true; continue; }
        if t.contains("{% end") { inn = false; continue; }
        if !inn || t.starts_with("class") || t.starts_with("style") || t.starts_with("subgraph") { continue; }
        if !(t.contains("-->") || t.contains("-.->")) { continue; }
        let flow = if t.contains('$') || t.contains("funding") || t.contains("fee") || t.contains("salary") || t.contains("72.67") { "money" }
            else if t.contains("Board") || t.contains("attorney") || t.contains("authoriz") || t.contains("hired") { "power" }
            else if t.contains("father") || t.contains("brother") || t.contains("married") || t.contains("son") { "position" }
            else { "influence" };
        let split = if t.contains("-->") { "-->" } else { "-.->" };
        let Some((l, r)) = t.split_once(split) else { continue };
        let Some(a) = ident(l) else { continue };
        let Some(b) = ident(r.rsplit('|').next().unwrap_or(r)) else { continue };
        out.push(format!("{{\"source\":\"{}\",\"target\":\"{}\",\"flow\":\"{flow}\"}}", resolve(&a, stems), resolve(&b, stems)));
    }
    out
}

pub fn eat(repo: &Path) -> (Vec<String>, Vec<String>) {
    let root = repo.join("publicRecord/site/content/network");
    let mut nodes = Vec::new();
    let mut stems = Vec::new();
    for (folder, kind) in KINDS {
        let dir = root.join(folder);
        let Ok(rd) = std::fs::read_dir(&dir) else { continue };
        for e in rd.flatten() {
            let p = e.path();
            let Some(stem) = p.file_stem().and_then(|s| s.to_str()) else { continue };
            if stem.starts_with('_') || p.extension().and_then(|x| x.to_str()) != Some("md") { continue; }
            let raw = std::fs::read_to_string(&p).unwrap_or_default();
            let label = title_of(&raw, stem);
            let ns = namespace_of(&raw);
            let href = format!("https://detroit.primals.eco/network/{folder}/{stem}");
            nodes.push(format!(
                "{{\"id\":\"{stem}\",\"label\":\"{}\",\"kind\":\"{kind}\",\"investigation\":\"detroit\",\"namespace\":\"{ns}\",\"href\":\"{href}\"}}",
                esc(&label)
            ));
            stems.push(stem.to_string());
        }
    }
    let md = std::fs::read_to_string(root.join("_index.md")).unwrap_or_default();
    let edges = mermaid_edges(&md, &stems);
    (nodes, edges)
}
