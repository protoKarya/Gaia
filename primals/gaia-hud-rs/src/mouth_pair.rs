//! mouth_pair.rs — primals.eco 🔬 IN ⟂ primal.eco 🔭 UP. Same org. Not a lookalike. (<100L)
use crate::json_min::esc;

pub fn one(h: &str) -> bool { h == "primal.eco" || h.ends_with(".primal.eco") }

pub fn well_known(host: &str, path: &str) -> Option<(&'static str, String)> {
    match path.trim_end_matches('/') {
        "/.well-known/related-website-set.json" => Some(("application/json; charset=utf-8", rws())),
        "/.well-known/assetlinks.json" => Some(("application/json; charset=utf-8", assetlinks())),
        "/.well-known/security.txt" => Some(("text/plain; charset=utf-8", security(host))),
        _ => None,
    }
}

fn rws() -> String {
    "{\"primary\":\"https://primals.eco\",\"associatedSites\":[\"https://primal.eco\"]}".into()
}

fn assetlinks() -> String {
    "[{\"relation\":[\"delegate_permission/common.handle_all_urls\"],\"target\":{\"namespace\":\"web\",\"site\":\"https://primals.eco\"}},{\"relation\":[\"delegate_permission/common.handle_all_urls\"],\"target\":{\"namespace\":\"web\",\"site\":\"https://primal.eco\"}}]".into()
}

fn security(host: &str) -> String {
    let h = host.trim_start_matches("www.");
    format!("Contact: mailto:gaia@primals.eco\nPreferred-Languages: en\nCanonical: https://{h}/.well-known/security.txt\nPolicy: https://primals.eco/\nAcknowledgments: https://primal.eco/\nExpires: 2027-12-31T23:59:59.000Z\n")
}

pub fn other(host: &str) -> (&'static str, &'static str, &'static str) {
    if host.contains("nestgate") { ("https://primals.eco/", "tube", "primals.eco · microscope") }
    else if one(host) { ("https://primals.eco/", "microscope", "primals.eco · microscope · looking IN") }
    else { ("https://primal.eco/", "telescope", "primal.eco · telescope · looking UP") }
}

pub fn ld(host: &str, url: &str, title: &str, desc: &str, site: &str, home: &str) -> String {
    let (sib, kind, sib_name) = if one(host) {
        ("https://primals.eco/", "telescope", "primals.eco microscope looking IN")
    } else if host.contains("nestgate") {
        ("https://primals.eco/", "tube", "primals.eco microscope")
    } else {
        ("https://primal.eco/", "microscope", "primal.eco telescope looking UP")
    };
    format!("<script type='application/ld+json'>{{\"@context\":\"https://schema.org\",\"@graph\":[\
{{\"@type\":\"Organization\",\"name\":\"ecoPrimals\",\"url\":\"https://primals.eco/\",\"sameAs\":[\"https://primal.eco/\",\"https://primals.eco/\"]}},\
{{\"@type\":\"WebSite\",\"name\":\"{}\",\"alternateName\":\"{site} {kind}\",\"url\":\"{home}\",\"relatedLink\":\"{sib}\",\"description\":\"{sib_name}\"}},\
{{\"@type\":\"WebPage\",\"name\":\"{}\",\"url\":\"{url}\",\"description\":\"{}\",\"isPartOf\":{{\"@type\":\"WebSite\",\"name\":\"{site}\",\"url\":\"{home}\"}}}}]}}</script>",
        esc(site), esc(title), esc(desc))
}
