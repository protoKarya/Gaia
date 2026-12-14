//! http_srv.rs — Sovereign HTTP Framing + Live Thymus Rain Sensing + 100% petalTongue Living Code (<100 lines).

use crate::chiasm::ChiasmRoom;
use crate::living_shells::render_unmapped;
use crate::session_auth::{classify, is_authed};
use crate::rain_flow::record_drop;
use crate::routes_api::dispatch_api;
use crate::skunky_ingest::observe_request;
use crate::static_fs::{mime, resolve_static};
use std::collections::HashMap;
use std::io::{Read, Write};
use std::net::TcpStream;
use std::path::PathBuf;
use std::sync::{Arc, Mutex};

fn cache_pol(path: &str, ct: &str, host: &str) -> &'static str {
    if path == "/robots.txt" || path.contains("sitemap") || path.contains(".well-known") || path == "/api/heart" || path.ends_with(".txt") { return "public, max-age=300, stale-while-revalidate=3600, stale-if-error=86400"; }
    // PLAY faces vary on ?room=&embed= — never CDN-cache HTML or tideGlass embeds share full chrome
    // (avoid bare "no-store" so send() does not emit Clear-Site-Data on every room load)
    if ct.contains("html") && (path == "/play" || path.starts_with("/play/") || path == "/rooms" || path == "/numinous") {
        return "private, max-age=0, must-revalidate";
    }
    if ct.contains("html") && !(host.starts_with("hud.") || host.starts_with("gaia.") || host.starts_with("library.") || host.starts_with("primal.") || host.starts_with("footprint.") || host.starts_with("water.") || host.starts_with("gis.") || host.starts_with("in.") || host.starts_with("detroit.") || host.starts_with("clutch.") || host.starts_with("publicrecord.") || host.starts_with("tuebor.") || host.starts_with("cogen.") || host.starts_with("sporeprint.") || host.starts_with("hypothesis.") || host.starts_with("kevin.") || host.starts_with("me.") || host.starts_with("thesis.") || host.starts_with("kantheosis.") || host.starts_with("philosophy.") || host.starts_with("reedit.")) { return "public, max-age=120, stale-while-revalidate=3600, stale-if-error=86400"; }
    if ct.contains("javascript") || ct.contains("css") { return "public, max-age=30, stale-if-error=3600"; }
    "no-store, no-cache, must-revalidate, max-age=0"
}

fn send(mut s: TcpStream, code: u16, ct: &str, body: &[u8], path: &str, host: &str) {
    let st = match code { 200 => "200 OK", 202 => "202 Accepted", 204 => "204 No Content", _ => "404 Not Found" };
    let cache = cache_pol(path, ct, host);
    let eat = if ct.contains("html") && cache.contains("no-store") { "Clear-Site-Data: \"cache\"\r\n" } else { "" };
    let hdr = format!(
        "HTTP/1.1 {st}\r\nContent-Type: {ct}\r\nContent-Length: {}\r\nCache-Control: {cache}\r\nCDN-Cache-Control: {cache}\r\nCloudflare-CDN-Cache-Control: {cache}\r\n{eat}Access-Control-Allow-Origin: *\r\nAccess-Control-Allow-Headers: Content-Type, Accept, MCP-Protocol-Version, Authorization, X-Gaia-Face, X-Forwarded-Host\r\nAccess-Control-Allow-Methods: GET, POST, OPTIONS\r\nConnection: close\r\n\r\n",
        body.len()
    );
    let _ = s.write_all(hdr.as_bytes()).and_then(|_| s.write_all(body));
}

fn hdr_val(hdr_block: &str, name: &str) -> String {
    let pfx = name.to_ascii_lowercase();
    for line in hdr_block.lines() {
        if line.to_ascii_lowercase().starts_with(&pfx) {
            if let Some((_, v)) = line.split_once(':') {
                return v.trim().to_string();
            }
        }
    }
    String::new()
}

pub fn handle_client(mut stream: TcpStream, repo: Arc<PathBuf>, rooms: Arc<Mutex<HashMap<String, ChiasmRoom>>>) {
    let mut buf = vec![0u8; 524288];
    let n = stream.read(&mut buf).unwrap_or(0);
    if n == 0 { return; }
    let req = String::from_utf8_lossy(&buf[..n]);
    let mut parts = req.lines().next().unwrap_or("").split_whitespace();
    let (method, target) = (parts.next().unwrap_or("GET"), parts.next().unwrap_or("/"));
    let (raw_path, query) = target.split_once('?').unwrap_or((target, ""));
    let mut path = raw_path.replace("%20", " ");
    let (hdr_block, mut body) = req
        .split_once("\r\n\r\n")
        .or_else(|| req.split_once("\n\n"))
        .unwrap_or((&req, ""));
    // Complete body when Content-Length exceeds first read fragment
    let clen = hdr_val(hdr_block, "content-length:")
        .parse::<usize>()
        .unwrap_or(0);
    let mut body_owned = body.to_string();
    if clen > body_owned.len() {
        let need = clen - body_owned.len();
        let mut more = vec![0u8; need.min(524288)];
        let m = stream.read(&mut more).unwrap_or(0);
        body_owned.push_str(&String::from_utf8_lossy(&more[..m]));
    }
    let body = body_owned.as_str();
    let ua = hdr_val(hdr_block, "user-agent:");
    let host_hdr = hdr_val(hdr_block, "host:").split(':').next().unwrap_or("").to_ascii_lowercase();
    let xfh = hdr_val(hdr_block, "x-forwarded-host:").split(':').next().unwrap_or("").to_ascii_lowercase();
    let mut host = if host_hdr.contains('.') && !host_hdr.starts_with(|c: char| c.is_ascii_digit()) { host_hdr } else if !xfh.is_empty() { xfh } else { host_hdr };
    // sovereign browse: /as/{face.host}/path → rewrite Host so LAN HUD mirrors every WAN face
    if let Some(rest) = path.strip_prefix("/as/") {
        let mut it = rest.splitn(2, '/');
        let face = it.next().unwrap_or("").to_ascii_lowercase();
        let tail = it.next().map(|t| format!("/{t}")).unwrap_or_else(|| "/".into());
        if face.contains('.') && !face.starts_with(|c: char| c.is_ascii_digit()) {
            host = face;
            path = tail;
        }
    }
    if host.starts_with("www.") { let loc = format!("https://{}{}", &host[4..], path); let _ = stream.write_all(format!("HTTP/1.1 301 Moved Permanently\r\nLocation: {loc}\r\nContent-Length: 0\r\nConnection: close\r\n\r\n").as_bytes()); return; }
    // prove trio path clip + dedupe before unify redirect
    let path = crate::nest_unify::clip_path(&path);
    if let Some(loc) = crate::nest_unify::location(&host, &path) { let _ = stream.write_all(format!("HTTP/1.1 302 Found\r\nLocation: {loc}\r\nCache-Control: no-store\r\nContent-Length: 0\r\nConnection: close\r\n\r\n").as_bytes()); return; }
    if method == "OPTIONS" { return send(stream, 204, "text/plain", b"", "/", &host); }
    let mut veil = hdr_val(hdr_block, "x-visitor-veil:");
    let fetch = hdr_val(hdr_block, "sec-fetch-mode:").to_ascii_lowercase();
    let wkind = { let w = hdr_val(hdr_block, "x-gaia-walker-kind:").to_ascii_lowercase(); if !w.is_empty() { w } else if path.contains("/commit/") { "crawler".into() } else if fetch == "navigate" { "human".into() } else if ua.to_ascii_lowercase().contains("mozilla/") && fetch.is_empty() { "agent".into() } else { w } };
    let peer_ip = stream.peer_addr().map(|a| a.ip()).ok();
    let loopback = peer_ip.map(|a| a.is_loopback()).unwrap_or(false);
    let (tier, thymic): (u8, f64) = (hdr_val(hdr_block, "x-gaia-walker-tier:").parse().unwrap_or(1), hdr_val(hdr_block, "x-gaia-thymic-score:").parse().unwrap_or(0.25));
    // Wave L: loopback+LAN open; WAN needs token (MCP + private session mouths)
    let trust = classify(peer_ip, &host);
    let authed = is_authed(trust, query, &hdr_val(hdr_block, "authorization:"));
    let cc = hdr_val(hdr_block, "cf-ipcountry:");
    let ray = hdr_val(hdr_block, "cf-ray:");
    if veil.is_empty() && !ray.is_empty() { veil = format!("π.{}", ray.split('-').next().unwrap_or(&ray)); }
    let loc = if !cc.is_empty() { cc } else if loopback { "lan".into() } else { "wan".into() };
    observe_request(&path, &ua); record_drop(&veil, &wkind, &host, &path, &ua, &loc, tier, thymic);
    if path.starts_with("/mcp") && method == "POST" && body.contains("notifications/initialized") { return send(stream, 202, "text/plain", b"", &path, &host); }
    if let Some(k) = crate::seo_protocol::indexnow_file(&host, &path) { return send(stream, 200, "text/plain; charset=utf-8", k.as_bytes(), &path, &host); }
    if let Some((ct, b)) = crate::mouth_pair::well_known(&host, &path) { return send(stream, 200, ct, b.as_bytes(), &path, &host); }
    match path.as_str() {
        "/robots.txt" => { let b = crate::llms_door::robots(&host); return send(stream, 200, "text/plain; charset=utf-8", b.as_bytes(), &path, &host); }
        "/llms.txt" | "/ai.txt" => { let b = crate::llms_door::llms(&host); return send(stream, 200, "text/plain; charset=utf-8", b.as_bytes(), &path, &host); }
        "/sitemap.xml" => { let b = crate::seo_protocol::sitemap(&host, &repo); return send(stream, 200, "application/xml; charset=utf-8", b.as_bytes(), &path, &host); }
        "/api/heart" | "/heartbeat" => { let b = crate::seo_protocol::heart(); return send(stream, 200, "application/json; charset=utf-8", b.as_bytes(), &path, &host); }
        "/api/seo" => { let b = crate::seo_protocol::seo_json(&host); return send(stream, 200, "application/json; charset=utf-8", b.as_bytes(), &path, &host); }
        "/api/shadow" | "/api/welcome" => { let b = crate::shadow_cast::json(&loc); return send(stream, 200, "application/json; charset=utf-8", b.as_bytes(), &path, &host); }
        "/api/willis" | "/api/willis-circle" | "/willis.json" => {
            let b = crate::willis_circle::json(&repo, &loc);
            return send(stream, 200, "application/json; charset=utf-8", b.as_bytes(), &path, &host);
        }
        // LAN mouth: /footprint → FootPrint planner (not JSON). /api/footprint stays JSON unless browser Accept: text/html
        "/footprint" | "/footPrint" | "/FootPrint" => {
            let _ = stream.write_all(b"HTTP/1.1 302 Found\r\nLocation: /as/footprint.primal.eco/\r\nCache-Control: no-store\r\nContent-Length: 0\r\nConnection: close\r\n\r\n");
            return;
        }
        _ => {}
    }
    let accept = hdr_val(hdr_block, "accept:").to_ascii_lowercase();
    let wants_html = accept.contains("text/html") && !accept.contains("application/json");
    if path == "/api/footprint" && wants_html {
        let _ = stream.write_all(b"HTTP/1.1 302 Found\r\nLocation: /as/footprint.primal.eco/\r\nCache-Control: no-store\r\nContent-Length: 0\r\nConnection: close\r\n\r\n");
        return;
    }
    // Agent JSON mouths stay JSON. Human browser navigate → human PLAY face (not raw catalog dump).
    if wants_html && matches!(path.as_str(), "/api/rooms" | "/api/play" | "/api/numinous" | "/rooms.json") {
        let _ = stream.write_all(b"HTTP/1.1 302 Found\r\nLocation: https://nestgate.io/play\r\nCache-Control: no-store\r\nContent-Length: 0\r\nConnection: close\r\n\r\n");
        return;
    }
    if let Some((ct, payload)) = dispatch_api(method, &path, query, body, &ua, &repo, &rooms, authed) {
        return send(stream, 200, ct, payload.as_bytes(), &path, &host);
    }
    if let Some(fp) = resolve_static(&repo, &path, &host) { if let Ok(bytes) = std::fs::read(&fp) { return send(stream, 200, mime(&fp), &bytes, &path, &host); } }
    // A missing script must not come back as a successful HTML page.
    if let Some(ct) = crate::static_fs::missing_asset_mime(&path) {
        let body = if ct.contains("javascript") || ct.contains("css") {
            b"/* missing */\n".to_vec()
        } else if ct.contains("json") {
            b"{\"ok\":false,\"status\":\"missing\"}\n".to_vec()
        } else if ct.contains("html") {
            render_unmapped(&path).into_bytes()
        } else {
            b"missing\n".to_vec()
        };
        return send(stream, 404, ct, &body, &path, &host);
    }
    if let Some(living_html) = crate::living_organs::render_any_living_page_q(&repo, &host, &path, query) {
        return send(stream, 200, "text/html; charset=utf-8", living_html.as_bytes(), &path, &host);
    }
    if let Some(webb) = crate::webb_walk::render(&repo, &path) { return send(stream, 200, "text/html; charset=utf-8", webb.as_bytes(), &path, &host); }
    let drop_html = render_unmapped(&path);
    send(stream, 404, "text/html; charset=utf-8", drop_html.as_bytes(), &path, &host);
}
