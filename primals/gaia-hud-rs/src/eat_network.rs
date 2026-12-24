//! eat_network.rs — Detroit keeps the webpages. Clutch eats the graph.
use crate::json_min::esc;
use std::collections::{HashMap, HashSet};
use std::path::Path;

const KINDS: &[(&str, &str)] = &[
    ("actors", "actor"), ("judges", "judge"), ("political", "political"),
    ("entities", "entity"), ("institutional", "institutional"), ("professional-enablers", "actor"),
];

/// Mermaid short names from publicRecord/site/content/network/_index.md → packed stems.
const ALIAS: &[(&str, &str)] = &[
    ("pca", "purpose-charter-academy"),
    ("mac", "macdowell-prep"),
    ("llc", "purpose-group-llc"),
    ("foundation", "purpose-foundation"),
    ("bsc", "banks-strategy-llc"),
    ("a-sabree", "adam-sabree"),
    ("al-sabree", "aliyah-sabree"),
    ("s-perkins", "sean-perkins"),
    ("d-perkins", "david-perkins"),
    ("evans-j", "vonda-evans"),
    ("morris", "denise-langford-morris"),
    ("ramsey", "kelly-ramsey"),
    ("nws", "wells-stallworth-nicole"),
    ("nicole", "wells-stallworth-nicole"),
    ("keith-s", "stallworth-keith"),
    ("keith", "stallworth-keith"),
    ("misha", "stallworth-west-misha"),
    ("alma", "stallworth-alma"),
    ("tommy", "stallworth-thomas"),
    ("bcf", "black-caucus-foundation"),
    ("bcf-org", "black-caucus-foundation"),
    ("banks-bcf", "banks"),
    ("gay", "sherry-gay-dagnogo"),
    ("e-sabree", "eric-sabree"),
    ("mckinney", "billy-mckinney"),
    ("todd", "todd-perkins"),
    ("meihn", "gregory-meihn"),
    ("shulman", "shulman-terrence"),
    ("leno", "leno-michele"),
    ("dpscd", "detroit-public-schools-community-district"),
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

fn ident(s: &str) -> Option<String> {
    let s = s.trim().trim_start_matches(|c: char| !c.is_ascii_alphanumeric());
    let id: String = s.chars().take_while(|c| c.is_ascii_alphanumeric() || *c == '_').collect();
    if id.len() < 2 { None } else { Some(id) }
}

fn mermaid_label(line: &str) -> Option<(String, String)> {
    let id = ident(line)?;
    let q1 = line.find('"')?;
    let rest = &line[q1 + 1..];
    let q2 = rest.find('"')?;
    let lab = rest[..q2].replace("<br/>", " ").replace("<br>", " ").replace("<b>", "").replace("</b>", "");
    let lab = lab.split_whitespace().collect::<Vec<_>>().join(" ");
    if lab.is_empty() { None } else { Some((id, lab)) }
}

fn resolve(id: &str, stems: &[String]) -> String {
    let k = id.to_ascii_lowercase().replace('_', "-");
    if stems.iter().any(|s| s == &k) { return k; }
    if let Some((_, stem)) = ALIAS.iter().find(|(a, _)| *a == k) {
        if stems.iter().any(|s| s == stem) { return (*stem).to_string(); }
    }
    let pref: Vec<_> = stems.iter().filter(|s| s.starts_with(&format!("{k}-"))).cloned().collect();
    if pref.len() == 1 { return pref[0].clone(); }
    let suf: Vec<_> = stems.iter().filter(|s| s.ends_with(&format!("-{k}"))).cloned().collect();
    if suf.len() == 1 && k.len() >= 4 { return suf[0].clone(); }
    k
}

fn mermaid_maps(md: &str) -> (HashMap<String, String>, Vec<(String, String, String)>) {
    let mut labels = HashMap::new();
    let mut edges = Vec::new();
    let mut inn = false;
    for line in md.lines() {
        let t = line.trim();
        if t.contains("{% mermaid") { inn = true; continue; }
        if t.contains("{% end") { inn = false; continue; }
        if !inn || t.starts_with("class") || t.starts_with("style") || t.starts_with("subgraph") { continue; }
        if let Some((id, lab)) = mermaid_label(t) { labels.entry(id.to_ascii_lowercase().replace('_', "-")).or_insert(lab); }
        if !(t.contains("-->") || t.contains("-.->")) { continue; }
        let flow = if t.contains('$') || t.contains("funding") || t.contains("fee") || t.contains("salary") || t.contains("72.67") { "money" }
            else if t.contains("Board") || t.contains("attorney") || t.contains("authoriz") || t.contains("hired") { "power" }
            else if t.contains("father") || t.contains("brother") || t.contains("married") || t.contains("son") { "position" }
            else { "influence" };
        let split = if t.contains("-->") { "-->" } else { "-.->" };
        let Some((l, r)) = t.split_once(split) else { continue };
        let Some(a) = ident(l) else { continue };
        let Some(b) = ident(r.rsplit('|').next().unwrap_or(r)) else { continue };
        edges.push((a, b, flow.to_string()));
    }
    (labels, edges)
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
    let (labels, raw_edges) = mermaid_maps(&md);
    let mut seen: HashSet<String> = stems.iter().cloned().collect();
    let mut seen_edge: HashSet<String> = HashSet::new();
    let mut edges = Vec::new();
    for (a, b, flow) in raw_edges {
        let sa = resolve(&a, &stems);
        let sb = resolve(&b, &stems);
        for (id, raw) in [(&sa, &a), (&sb, &b)] {
            if seen.insert(id.clone()) {
                let raw_k = raw.to_ascii_lowercase().replace('_', "-");
                let lab = labels.get(id).cloned().or_else(|| labels.get(&raw_k).cloned()).unwrap_or_else(|| id.replace('-', " "));
                nodes.push(format!(
                    "{{\"id\":\"{id}\",\"label\":\"{}\",\"kind\":\"institutional\",\"investigation\":\"detroit\",\"namespace\":\"investigation\"}}",
                    esc(&lab)
                ));
            }
        }
        if seen_edge.insert(format!("{sa}\t{sb}\t{flow}")) {
            edges.push(format!("{{\"source\":\"{sa}\",\"target\":\"{sb}\",\"flow\":\"{flow}\"}}"));
        }
    }
    (nodes, edges)
}
