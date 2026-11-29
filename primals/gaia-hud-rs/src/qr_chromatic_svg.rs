//! qr_chromatic_svg.rs — Chromatic bingoCube Progressive-Reveal Outer-Web-IN QR SVG Renderer (<100 lines).

use crate::bingocube_veil::{reveal_subcube, PALETTE_DARK, PALETTE_GLOW};
use crate::json_min::esc;
use crate::qr_matrix::encode_qr_v4l;

pub fn render_chromatic_qr_svg(room: &str, x: f64) -> String {
    let clean_room: String = room
        .chars()
        .filter(|c| c.is_ascii_alphanumeric() || *c == '-' || *c == '_')
        .take(18)
        .collect();
    let r_id = if clean_room.is_empty() { "house" } else { &clean_room };
    // Outer-Web-IN canonical anchor URL so cellular/external phones contact OUTER membrane first and walk IN!
    let url = format!("https://hud.primals.eco/anchor?room={r_id}");
    let m = encode_qr_v4l(&url);
    let rx = x.clamp(0.12, 1.0);
    let (_, _, hash, rev) = reveal_subcube(r_id, rx);
    let mut rects = String::with_capacity(14000);
    for (r, row) in m.iter().enumerate() {
        for (c, &bit) in row.iter().enumerate() {
            let (sr, sc) = (r * 5 / 33, c * 5 / 33);
            let cell_col = rev.iter().find(|&&(rr, cc, _)| rr == sr && cc == sc).map(|&(_, _, k)| k);
            let (px, py) = (24 + c * 6, 24 + r * 6);
            if bit {
                let fill = cell_col.map_or("#111827", |k| PALETTE_DARK[k]);
                rects.push_str(&format!("<rect x='{px}' y='{py}' width='5.65' height='5.65' rx='1.1' fill='{fill}'/>"));
            } else if let Some(k) = cell_col {
                rects.push_str(&format!(
                    "<rect x='{px}' y='{py}' width='5.4' height='5.4' rx='1' fill='{}' fill-opacity='0.14'/>",
                    PALETTE_GLOW[k]
                ));
            }
        }
    }
    let stage = if rx < 0.4 { "OUTER VEIL" } else if rx < 0.8 { "MESH WALK" } else { "3D STEREO LOCK" };
    format!(
        "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 246 270'>\
<rect width='246' height='270' rx='14' fill='#060b16' stroke='#38bdf8' stroke-opacity='0.55'/>\
<rect x='14' y='14' width='218' height='218' rx='10' fill='#f8fafc'/>{rects}\
<text x='123' y='247' text-anchor='middle' fill='#7dd3fc' font-family='monospace' font-size='8.2'>OUTER→IN · {u}</text>\
<text x='123' y='260' text-anchor='middle' fill='#86efac' font-family='monospace' font-size='8'>bingoCube x={rx:.2} ({stage}) · {h}</text></svg>",
        u = esc(&url),
        h = &hash[..14.min(hash.len())]
    )
}
