//! md_living.rs — Pure-Rust Zola (+++ TOML) & Hugo (--- YAML) Frontmatter + Markdown-to-HTML Compiler (<100 lines).

use crate::json_min::esc;

pub struct DocMeta {
    pub title: String,
    pub description: String,
    pub date: String,
    pub engine: &'static str,
    pub body_html: String,
    pub word_count: usize,
    pub heading_count: usize,
}

fn inline_md(s: &str, fallback_title: &str) -> String {
    let root = if fallback_title.contains("tuebor") { "https://tuebor.primals.eco/" } else if fallback_title.contains("detroit") || fallback_title.contains("publicrecord") { "https://detroit.primals.eco/" } else if fallback_title.contains("cellMembrane") || fallback_title.contains("amoeba") { "/cellmembrane/" } else { "/sporeprint/" };
    let mut out = esc(s).replace("(@/", &format!("({root}")).replace(".md)", ")");
    while let (Some(a), Some(b)) = (out.find('`'), out.rfind('`')) {
        if a >= b { break; }
        let m = out[a + 1..].find('`').unwrap() + a + 1;
        out = format!("{}<code>{}</code>{}", &out[..a], &out[a + 1..m], &out[m + 1..]);
    }
    while let Some(a) = out.find("**") {
        let Some(off) = out[a + 2..].find("**") else { break };
        let b = a + 2 + off;
        out = format!("{}<b>{}</b>{}", &out[..a], &out[a + 2..b], &out[b + 2..]);
    }
    while let Some(lb) = out.find('[') {
        let Some(rb_off) = out[lb + 1..].find("](") else { break };
        let rb = lb + 1 + rb_off;
        let Some(rp_off) = out[rb + 2..].find(')') else { break };
        let rp = rb + 2 + rp_off;
        out = format!("{}<a href='{}'>{}</a>{}", &out[..lb], &out[rb + 2..rp], &out[lb + 1..rb], &out[rp + 1..]);
    }
    out
}

pub fn compile_zola_hugo_md(raw: &str, fallback_title: &str) -> DocMeta {
    let trimmed = raw.trim_start_matches('\u{feff}');
    let (engine, fm, rest) = if let Some(r) = trimmed.strip_prefix("+++") {
        r.split_once("+++").map_or(("markdown", "", trimmed), |(f, b)| ("zola-toml", f, b))
    } else if let Some(r) = trimmed.strip_prefix("---") {
        r.split_once("---").map_or(("markdown", "", trimmed), |(f, b)| ("hugo-yaml", f, b))
    } else {
        ("markdown", "", trimmed)
    };
    let (mut title, mut description, mut date) = (String::new(), String::new(), String::new());
    for line in fm.lines() {
        if let Some((k, v)) = line.trim().split_once('=').or_else(|| line.trim().split_once(':')) {
            let (key, val) = (k.trim().to_ascii_lowercase(), v.trim().trim_matches('"').trim_matches('\'').to_string());
            if key == "title" && title.is_empty() { title = val; }
            else if (key == "description" || key == "summary") && description.is_empty() { description = val; }
            else if key == "date" && date.is_empty() { date = val; }
        }
    }
    let mut html = String::with_capacity(rest.len() + 512);
    let (mut in_code, mut in_ul, mut in_tbl, mut headings, mut skip_m) = (false, false, false, 0usize, false);
    for raw_l in rest.lines() {
        let l = raw_l.trim_end();
        if l.trim_start().starts_with("```") {
            if in_ul { html.push_str("</ul>"); in_ul = false; }
            if in_code { html.push_str("</code></pre>"); } else { html.push_str("<pre class='zh-pre'><code>"); }
            in_code = !in_code;
            continue;
        }
        if in_code { html.push_str(&esc(l)); html.push('\n'); continue; }
        if l.contains("{% mermaid") { skip_m = true; html.push_str("<p class='sn-kv'><a class='grx-vbtn' href='https://clutch.primals.eco/'>this network was eaten into clutch →</a></p>"); continue; }
        if skip_m { if l.contains("{% end") { skip_m = false; } continue; }
        if (l.contains("{{") && l.contains("}}")) || l.contains("<script") || l.contains("id=\"network-graph\"") || l.contains("id=\"pt-geo-flow\"") || l.trim_start().starts_with("<!--") { continue; }
        if l.starts_with('|') && l.ends_with('|') {
            if l.contains("---") { continue; }
            if !in_tbl { html.push_str("<table class='zh-tbl'>"); in_tbl = true; }
            let cols: Vec<String> = l.trim_matches('|').split('|').map(|c| format!("<td>{}</td>", inline_md(c.trim(), fallback_title))).collect();
            html.push_str(&format!("<tr>{}</tr>", cols.join("")));
            continue;
        } else if in_tbl { html.push_str("</table>"); in_tbl = false; }
        if let Some(h) = l.strip_prefix("# ") {
            if title.is_empty() { title = h.trim().to_string(); }
            headings += 1; html.push_str(&format!("<h1>{}</h1>", inline_md(h, fallback_title)));
        } else if let Some(h) = l.strip_prefix("## ") { headings += 1; html.push_str(&format!("<h2>{}</h2>", inline_md(h, fallback_title))); }
        else if let Some(h) = l.strip_prefix("### ") { headings += 1; html.push_str(&format!("<h3>{}</h3>", inline_md(h, fallback_title))); }
        else if let Some(li) = l.trim_start().strip_prefix("- ").or_else(|| l.trim_start().strip_prefix("* ")) {
            if !in_ul { html.push_str("<ul>"); in_ul = true; }
            html.push_str(&format!("<li>{}</li>", inline_md(li, fallback_title)));
        } else {
            if in_ul { html.push_str("</ul>"); in_ul = false; }
            if let Some(q) = l.strip_prefix("> ") { html.push_str(&format!("<blockquote>{}</blockquote>", inline_md(q, fallback_title))); }
            else if !l.trim().is_empty() { html.push_str(&format!("<p>{}</p>", inline_md(l, fallback_title))); }
        }
    }
    if in_ul { html.push_str("</ul>"); }
    if in_tbl { html.push_str("</table>"); }
    if in_code { html.push_str("</code></pre>"); }
    if title.is_empty() { title = fallback_title.to_string(); }
    DocMeta { title, description, date, engine, body_html: html, word_count: rest.split_whitespace().count(), heading_count: headings.max(1) }
}
