//! lithium_thesis.rs — sporePrint thesis trail as living LiTHIUM surface (<100L).
use crate::md_living::compile_zola_hugo_md;
use std::fs;
use std::path::Path;

const CHAPTERS: &[(&str, &str)] = &[
    ("00_front_matter", "Front Matter"),
    ("01_introduction", "Introduction"),
    ("02_literature_review", "Literature Review"),
    ("03_theoretical_framework", "Theoretical Framework"),
    ("04_pnp_enzyme", "Accept and Generate (P≠NP enzyme)"),
    ("05_system_architecture", "System Architecture"),
    ("06_barracuda", "barraCuda"),
    ("07_experimental_methodology", "Experimental Methodology"),
    ("08_results_hotspring", "Results · hotSpring"),
    ("09_results_airspring", "Results · airSpring"),
    ("10_results_wetspring", "Results · wetSpring"),
    ("11_results_groundspring", "Results · groundSpring"),
    ("12_results_neuralspring", "Results · neuralSpring"),
    ("13_quantitative_evidence", "Quantitative Evidence"),
    ("14_biological_validation", "Biological Validation"),
    ("15_discussion", "Discussion"),
    ("16_conclusion", "Conclusion"),
    ("references", "References"),
];

pub fn index(repo: &Path) -> String {
    let root = repo.join("sporePrint/content/thesis");
    let mut items = Vec::new();
    for (id, title) in CHAPTERS {
        let p = root.join(format!("{id}.md"));
        items.push(format!(
            "{{\"id\":\"{id}\",\"title\":\"{title}\",\"present\":{},\"href\":\"/lithium#thesis-{id}\",\"crown\":\"https://protokarya.github.io/sporePrint/thesis/{id}/\",\"api\":\"/api/lithium/thesis?ch={id}\"}}",
            p.is_file()
        ));
    }
    let enzyme = repo.join("sporePrint/content/methodology/P_NP_ENZYME_THESIS.md").is_file();
    format!(
        "{{\"ok\":true,\"organ\":\"lithium-thesis\",\"suite\":\"LiTHIUM\",\"law\":\"sporePrint pages live on HUD · LiTHIUM composes science\",\
\"n\":{},\"chapters\":[{}],\"enzyme_methodology\":{enzyme},\
\"enzyme_href\":\"/enzyme\",\"index_md\":\"sporePrint/content/thesis/_index.md\"}}",
        items.len(),
        items.join(",")
    )
}

pub fn chapter(repo: &Path, ch: &str) -> String {
    let id = ch.trim().trim_matches('/').replace("..", "");
    if id.is_empty() || id.len() > 64 {
        return "{\"ok\":false,\"why\":\"ch-required\"}".into();
    }
    let path = if id == "enzyme" || id == "p-np-enzyme" {
        repo.join("sporePrint/content/methodology/P_NP_ENZYME_THESIS.md")
    } else {
        repo.join(format!("sporePrint/content/thesis/{id}.md"))
    };
    let raw = match fs::read_to_string(&path) {
        Ok(s) => s,
        Err(_) => return format!("{{\"ok\":false,\"why\":\"missing\",\"ch\":\"{id}\"}}"),
    };
    let doc = compile_zola_hugo_md(&raw, &id);
    let title = if doc.title.is_empty() { id.clone() } else { doc.title };
    format!(
        "{{\"ok\":true,\"organ\":\"lithium-thesis-chapter\",\"ch\":\"{}\",\"title\":\"{}\",\"description\":\"{}\",\
\"words\":{},\"headings\":{},\"html\":{}}}",
        esc(&id),
        esc(&title),
        esc(&doc.description),
        doc.word_count,
        doc.heading_count,
        json_str(&doc.body_html)
    )
}

fn esc(s: &str) -> String {
    s.replace('\\', "\\\\").replace('"', "\\\"")
}

fn json_str(s: &str) -> String {
    format!("\"{}\"", esc(s).replace('\n', "\\n").replace('\r', ""))
}
