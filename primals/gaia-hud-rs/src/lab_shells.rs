//! lab_shells.rs — benchScale = experiment lab (CI). agentReagents = chemicals · mise en place (CD). Not devices. (<100L)

use crate::living_shells::doc_wrap;

pub fn render(slug: &str) -> Option<String> {
    let js = &[
        "/static/js/redox/emitted/aperture-shannon.js",
        "/static/js/redox/emitted/bench-cicd.js",
        "/static/js/redox/emitted/reagent-mise.js",
        "/static/js/redox/emitted/io-bus.js",
    ];
    match slug {
        "bench" | "benchscale" => Some(doc_wrap(
            false,
            "benchScale · experiment lab · CI",
            "",
            "⚗ benchScale · experiment lab · CI",
            "CI · not a device · large+small apertures both run here",
            "<main class='sn-wrap ap-lab-host'><section id='ap-lab'></section><section id='ap-ci'></section>\
<p class='ap-law'>benchScale is the experiment lab — continuous integration of the living HUD. Desktop is the LARGE aperture. Phone is the SMALL aperture (touchscreen nested in the desk HUD). P = this window. NP = info inside.</p></main>",
            js,
        )),
        "reagents" | "agentreagents" => Some(doc_wrap(
            false,
            "agentReagents · mise en place · CD",
            "",
            "🧪 agentReagents · chemicals · CD",
            "CD · mise en place · not a device",
            "<main class='sn-wrap ap-lab-host'><section id='ap-lab'></section><section id='ap-ci'></section>\
<p class='ap-law'>agentReagents is the mise en place — chemicals staged before the assay. Continuous deployment of gates, templates, Origin CA, dual-stack. Same two apertures as the lab: LARGE desk · SMALL phone.</p></main>",
            js,
        )),
        _ => None,
    }
}
