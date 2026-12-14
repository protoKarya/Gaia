//! lithium_pages.rs — sporePrint science + methodology living pages (discover-all · featured rail).
use crate::md_living::compile_zola_hugo_md;
use std::fs;
use std::path::Path;

/// Featured = rail chips (no flood). Discover-all fills `all` for disclosure.
const FEATURED_SCI: &[&str] = &[
    "CROSS_SPRING_EVIDENCE_MAP",
    "01_anderson_qs",
    "12_immunological_anderson",
    "45_constrained_intermediate_evolution",
    "82_thesis_validation_crush_mix",
    "99_the_rust_polymerase",
    "90_the_evolutionary_sort",
    "48_epitope_sort_compression",
];
const FEATURED_METH: &[&str] = &[
    "P_NP_ENZYME_THESIS",
    "CONSTRAINED_EVOLUTION_FORMAL",
    "HOW_TO_START_A_SPRING",
    "enzymatic_bounty",
    "sovereign_publication",
    "sharing_the_pen",
    "conversation_constraint",
];

pub fn index(repo: &Path) -> String {
    let sci_all = scan(repo, "science");
    let meth_all = scan(repo, "methodology");
    let sci_feat = featured(&sci_all, FEATURED_SCI, "science");
    let meth_feat = featured(&meth_all, FEATURED_METH, "methodology");
    format!(
        "{{\"ok\":true,\"organ\":\"lithium-pages\",\"law\":\"featured rail · discover-all under all\",\
\"science\":[{sci_feat}],\"methodology\":[{meth_feat}],\
\"all\":{{\"science\":[{sci_all}],\"methodology\":[{meth_all}]}},\
\"n_science\":{},\"n_methodology\":{},\
\"api\":\"/api/lithium/pages?kind=science&id=…\"}}",
        sci_all.matches("\"id\"").count(),
        meth_all.matches("\"id\"").count()
    )
}

pub fn page(repo: &Path, kind: &str, id: &str) -> String {
    let kind = kind.trim();
    let id = id.trim().replace("..", "");
    if id.is_empty() || id.len() > 96 {
        return "{\"ok\":false,\"why\":\"id-required\"}".into();
    }
    let (dir, crown) = match kind {
        "science" => ("science", "https://protokarya.github.io/sporePrint/science/"),
        "methodology" => ("methodology", "https://protokarya.github.io/sporePrint/methodology/"),
        _ => return "{\"ok\":false,\"why\":\"kind-science-or-methodology\"}".into(),
    };
    let path = repo.join(format!("sporePrint/content/{dir}/{id}.md"));
    let raw = match fs::read_to_string(&path) {
        Ok(s) => s,
        Err(_) => return format!("{{\"ok\":false,\"why\":\"missing\",\"kind\":\"{kind}\",\"id\":\"{id}\"}}"),
    };
    let doc = compile_zola_hugo_md(&raw, &id);
    let title = if doc.title.is_empty() { id.clone() } else { doc.title };
    format!(
        "{{\"ok\":true,\"organ\":\"lithium-page\",\"kind\":\"{kind}\",\"id\":\"{}\",\"title\":\"{}\",\
\"description\":\"{}\",\"words\":{},\"headings\":{},\"crown\":\"{crown}{}/\",\"html\":{}}}",
        esc(&id),
        esc(&title),
        esc(&doc.description),
        doc.word_count,
        doc.heading_count,
        slugify(&id),
        json_str(&doc.body_html)
    )
}

fn scan(repo: &Path, dir: &str) -> String {
    let root = repo.join(format!("sporePrint/content/{dir}"));
    let Ok(rd) = fs::read_dir(&root) else {
        return String::new();
    };
    let mut ids: Vec<String> = rd
        .filter_map(|e| e.ok())
        .filter(|e| e.path().extension().and_then(|x| x.to_str()) == Some("md"))
        .filter_map(|e| e.path().file_stem().map(|s| s.to_string_lossy().into_owned()))
        .filter(|id| !id.eq_ignore_ascii_case("_index") && !id.starts_with('.'))
        .collect();
    ids.sort();
    ids.iter()
        .map(|id| {
            let title = title_from_md(&root.join(format!("{id}.md"))).unwrap_or_else(|| id.clone());
            format!(
                "{{\"id\":\"{}\",\"title\":\"{}\",\"present\":true,\
\"featured\":false,\"href\":\"/lithium#page-{dir}-{id}\",\"api\":\"/api/lithium/pages?kind={dir}&id={id}\"}}",
                esc(id),
                esc(&title)
            )
        })
        .collect::<Vec<_>>()
        .join(",")
}

fn featured(all_json: &str, want: &[&str], kind: &str) -> String {
    want.iter()
        .map(|id| {
            let needle = format!("\"id\":\"{id}\"");
            let title = all_json
                .split(&needle)
                .nth(1)
                .and_then(|s| s.split("\"title\":\"").nth(1))
                .and_then(|s| s.split('"').next())
                .unwrap_or(*id);
            let present = all_json.contains(&needle);
            format!(
                "{{\"id\":\"{id}\",\"title\":\"{}\",\"present\":{present},\"featured\":true,\
\"href\":\"/lithium#page-{kind}-{id}\",\"api\":\"/api/lithium/pages?kind={kind}&id={id}\"}}",
                esc(title)
            )
        })
        .collect::<Vec<_>>()
        .join(",")
}

fn title_from_md(p: &Path) -> Option<String> {
    let raw = fs::read_to_string(p).ok()?;
    for line in raw.lines().take(40) {
        let t = line.trim();
        if let Some(rest) = t.strip_prefix("title:") {
            let v = rest.trim().trim_matches('"').trim_matches('\'').trim();
            if !v.is_empty() {
                return Some(v.to_string());
            }
        }
        if let Some(rest) = t.strip_prefix("# ") {
            let v = rest.trim();
            if !v.is_empty() {
                return Some(v.to_string());
            }
        }
    }
    None
}

fn slugify(id: &str) -> String {
    id.replace('_', "-").to_ascii_lowercase()
}
fn esc(s: &str) -> String {
    s.replace('\\', "\\\\").replace('"', "\\\"")
}
fn json_str(s: &str) -> String {
    format!("\"{}\"", esc(s).replace('\n', "\\n").replace('\r', ""))
}
