//! petal_human_face.rs — TRANS agentic pretty HTML. Not used in HUD CIS (inner membrane). (<100 lines).
#![allow(dead_code)]

use crate::json_min::esc;

pub fn is_human_browser_nav(path: &str, req_headers: &str) -> bool {
    let (mut accept_html, mut accept_json, mut fetch_empty, mut trans_hdr, mut is_mozilla) = (false, false, false, false, false);
    for line in req_headers.lines() {
        let low = line.to_ascii_lowercase();
        if low.starts_with("accept:") {
            accept_html = low.contains("text/html");
            accept_json = low.contains("application/json");
        } else if low.starts_with("sec-fetch-dest:") && low.contains("empty") {
            fetch_empty = true;
        } else if low.starts_with("x-gaia-face:") && low.contains("trans") {
            trans_hdr = true;
        } else if low.starts_with("user-agent:") && low.contains("mozilla/") {
            is_mozilla = true;
        }
    }
    if accept_json || fetch_empty || trans_hdr { return false; }
    if path.starts_with("/mcp") || path.starts_with("/api/mcp") || path.contains(".well-known/mcp") { return false; }
    if path.starts_with("/api/") || path.ends_with(".json") || path == "/chiasm" || path == "/geo-beacons" {
        return accept_html;
    }
    accept_html || is_mozilla
}

fn extract_highlights(json: &str) -> Vec<(String, String)> {
    let mut out = Vec::new();
    let mut rest = json;
    while let Some(q1) = rest.find('"') {
        let after_k = &rest[q1 + 1..];
        let Some(q2) = after_k.find('"') else { break };
        let key = &after_k[..q2];
        let after_col = after_k[q2 + 1..].trim_start();
        rest = after_col;
        if let Some(val_s) = after_col.strip_prefix(':') {
            let v = val_s.trim_start();
            let val = if let Some(vq) = v.strip_prefix('"') {
                vq.split('"').next().unwrap_or("").to_string()
            } else {
                v.split([',', '}', ']']).next().unwrap_or("").trim().to_string()
            };
            if !val.is_empty() && !val.starts_with('{') && !val.starts_with('[') && val.len() < 72 && key.len() < 28 {
                out.push((key.to_string(), val));
                if out.len() >= 12 { break; }
            }
        }
    }
    out
}

pub fn render_petal_human_surface(path: &str, json_payload: &str) -> String {
    let pairs = extract_highlights(json_payload);
    let mut cards = String::new();
    for (k, v) in &pairs {
        cards.push_str(&format!(
            "<div class='c'><div class='k'>{}</div><div class='v'>{}</div></div>",
            esc(&k.replace('_', " ")), esc(v)
        ));
    }
    format!(
        "<!DOCTYPE html><html lang='en'><head><meta charset='utf-8'><meta name='viewport' content='width=device-width,initial-scale=1'>\
<title>petalTongue · {p}</title><link rel='stylesheet' href='/static/css/senses-redox.css?v=11'>\
<style>.grid{{display:grid;grid-template-columns:repeat(auto-fill,minmax(190px,1fr));gap:10px;margin-top:12px}}.c{{background:#0b1324;border:1px solid #1e293b;border-radius:10px;padding:10px}}.k{{font-size:10px;text-transform:uppercase;color:#64748b}}.v{{font-size:14px;color:#86efac;font-weight:700;margin-top:3px;word-break:break-word}}</style></head>\
<body><header class='grx-hdr'><span class='grx-brand'>🌸 petalTongue · Human Render ({p})</span>\
<span style='font-size:11px;color:#94a3b8'>TRANS JSON stays sealed for agents · Humans receive live visual &amp; voice synthesis</span>\
<div style='margin-left:auto;display:flex;gap:6px'><a class='grx-vbtn active' href='/senses'>HUD</a><a class='grx-vbtn' href='/signal'>Signal</a><a class='grx-vbtn' href='/anchor'>📱 Anchor</a><a class='grx-vbtn' href='https://water.primals.eco'>💧 Water</a></div></header>\
<main class='grx-shell'><section class='grx-card'><h3>Organ Surface · {p} (Rendered via petalTongue — Zero Raw Code Leak)</h3>\
<div style='display:flex;gap:12px;flex-wrap:wrap;align-items:center;margin:10px 0'>\
<img src='/api/petaltongue/svg?mode=local' alt='petalTongue SVG' style='max-width:340px;border-radius:10px;border:1px solid #1e293b'/>\
<div style='flex:1;min-width:240px'><p style='color:#cbd5e1;font-size:13px;line-height:1.5'>This endpoint carries machine capability state on its <b>TRANS</b> face for autonomous agents, and renders visually here on its <b>CIS</b> face for human eyes.</p>\
<button id='ask-agent' class='grx-vbtn active' style='margin-top:10px;cursor:pointer'>🐿️ Ask Squirrel Agent to Brief Me in Plain Speech</button>\
<div id='agent-brief' style='margin-top:10px;padding:10px;border-radius:8px;background:#07101f;border:1px solid #1e3a5f;color:#bae6fd;font-size:12.5px'>Ready — click above or use the 🎙️ Mic bar below to talk to Gaia &amp; jam with Chipmunk.</div></div></div>\
<div class='grid'>{cards}</div></section></main>\
<script src='/static/js/redox/mic-petaltongue-chipmunk.js?v=11'></script>\
<script>document.getElementById('ask-agent').onclick=async()=>{{const b=document.getElementById('agent-brief');b.textContent='Squirrel agent reading TRANS face…';const r=await fetch('/api/voice/converse',{{method:'POST',headers:{{'Content-Type':'application/json','Accept':'application/json'}},body:JSON.stringify({{text:'Summarize organ {p} for me clearly',vantage:'local',note:'G3',bpm:98}})}}).then(x=>x.json());b.textContent='🐿️ '+r.gaia_reply;if(window.speechSynthesis){{speechSynthesis.cancel();speechSynthesis.speak(new SpeechSynthesisUtterance(r.gaia_reply));}}}};</script></body></html>",
        p = esc(path)
    )
}
