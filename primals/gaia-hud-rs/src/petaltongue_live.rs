//! petaltongue_live.rs — Live petalTongue v1.7.0 Grammar-of-Graphics SVG/HTML + loamSpine/coralReef Bridge (<100 lines).

use crate::json_min::{esc, str_field};
use crate::neural_rpc::{rpc_tcp, rpc_uds};

pub fn meta_primal_stamp() -> (bool, bool, bool) {
    let pt = rpc_uds("/run/user/1000/biomeos/petaltongue.sock", "ui.render", "{\"component\":\"living_page\",\"modality\":\"visual\"}", false)
        .or_else(|| rpc_tcp(8094, "ui.render", "{\"component\":\"living_page\"}", false))
        .is_some();
    let ls = rpc_uds("/run/user/1000/biomeos/loamspine.sock", "health.check", "{}", false).is_some();
    let cr = rpc_uds("/run/user/1000/biomeos/coralreef.sock", "health.check", "{}", false).is_some();
    (pt, ls, cr)
}

pub fn render_live_petal_banner(session: &str, title: &str, domain: &str, val_a: f64, label_b: &str, vals_b: &[(&str, f64)]) -> (bool, String) {
    let cats: Vec<String> = vals_b.iter().map(|(k, _)| format!("\"{}\"", esc(k))).collect();
    let nums: Vec<String> = vals_b.iter().map(|(_, v)| format!("{v:.2}")).collect();
    let gauge_v = val_a.clamp(0.05, 9.99);
    let params = format!(
        "{{\"session_id\":\"{}\",\"title\":\"{}\",\"domain\":\"{}\",\"max_columns\":2,\"bindings\":[\
{{\"channel_type\":\"gauge\",\"id\":\"g1\",\"label\":\"CNS/PNS Sovereign Index\",\"value\":{gauge_v:.3},\"min\":0.0,\"max\":4.0,\"unit\":\"ratio\",\"normal_range\":[1.44,4.0],\"warning_range\":[0.5,1.44]}},\
{{\"channel_type\":\"bar\",\"id\":\"b1\",\"label\":\"{}\",\"categories\":[{}],\"values\":[{}],\"unit\":\"count\"}}]}}",
        esc(session), esc(title), esc(domain), esc(label_b), cats.join(","), nums.join(",")
    );
    if let Some((ans, _)) = rpc_uds("/run/user/1000/biomeos/petaltongue.sock", "visualization.render.dashboard", &params, false)
        .or_else(|| rpc_tcp(8094, "visualization.render.dashboard", &params, false))
    {
        if let Some(svg) = str_field(&ans, "output") {
            if svg.contains("<svg") {
                return (true, svg);
            }
        }
    }
    // Deterministic pure-Rust Tufte SVG fallback when UDS is offline on Windows dev gate
    let mut bars = String::new();
    let vmax = vals_b.iter().map(|(_, v)| *v).fold(1.0_f64, f64::max);
    for (i, (k, v)) in vals_b.iter().enumerate() {
        let w = ((v / vmax) * 210.0).clamp(6.0, 210.0);
        let y = 38 + i * 22;
        bars.push_str(&format!(
            "<text x='320' y='{}' fill='#94a3b8' font-size='10' font-family='monospace'>{}</text>\
<rect x='415' y='{y}' width='{w:.1}' height='13' rx='3' fill='#2dd4bf' fill-opacity='0.82'/>\
<text x='{:.1}' y='{}' fill='#ecfeff' font-size='10' font-family='monospace'>{v:.0}</text>",
            y + 10, esc(k), 421.0 + w, y + 10
        ));
    }
    let fallback = format!(
        "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 680 136'>\
<rect width='680' height='136' rx='10' fill='#07101e' stroke='#2dd4bf' stroke-opacity='0.4'/>\
<text x='18' y='24' fill='#86efac' font-size='12' font-weight='bold' font-family='monospace'>petalTongue Grammar · {}</text>\
<text x='18' y='64' fill='#38bdf8' font-size='24' font-weight='bold' font-family='monospace'>CNS/PNS = {gauge_v:.3}</text>\
<text x='18' y='86' fill='#94a3b8' font-size='10' font-family='monospace'>Target 1/ln(2) = 1.4427 · domain:{}</text>\
<text x='18' y='112' fill='#fde68a' font-size='10' font-family='monospace'>0 static HTML files · 100% Living Rust + petalTongue</text>{bars}</svg>",
        esc(title), esc(domain)
    );
    (false, fallback)
}
