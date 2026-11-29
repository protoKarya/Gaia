//! http_srv.rs — Sovereign HTTP Framing + Live Thymus Rain Sensing + 100% petalTongue Living Code (<100 lines).

use crate::chiasm::ChiasmRoom;
use crate::living_organs::render_any_living_page;
use crate::living_shells::render_catch_release_shell;
use crate::mcp_agent::mcp_authed;
use crate::petal_human_face::{is_human_browser_nav, render_petal_human_surface};
use crate::rain_flow::record_drop;
use crate::routes_api::dispatch_api;
use crate::skunky_ingest::observe_request;
use crate::static_fs::{mime, resolve_static};
use std::collections::HashMap;
use std::io::{Read, Write};
use std::net::TcpStream;
use std::path::PathBuf;
use std::sync::{Arc, Mutex};

fn send(mut s: TcpStream, code: u16, ct: &str, body: &[u8]) {
    let st = match code { 200 => "200 OK", 202 => "202 Accepted", 204 => "204 No Content", _ => "404 Not Found" };
    let hdr = format!(
        "HTTP/1.1 {st}\r\nContent-Type: {ct}\r\nContent-Length: {}\r\nCache-Control: no-store\r\nAccess-Control-Allow-Origin: *\r\nAccess-Control-Allow-Headers: Content-Type, Accept, MCP-Protocol-Version, Authorization, X-Gaia-Face, X-Forwarded-Host\r\nAccess-Control-Allow-Methods: GET, POST, OPTIONS\r\nConnection: close\r\n\r\n",
        body.len()
    );
    let _ = s.write_all(hdr.as_bytes());
    let _ = s.write_all(body);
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
    let mut buf = vec![0u8; 65536];
    let n = stream.read(&mut buf).unwrap_or(0);
    if n == 0 { return; }
    let req = String::from_utf8_lossy(&buf[..n]);
    let mut parts = req.lines().next().unwrap_or("").split_whitespace();
    let (method, target) = (parts.next().unwrap_or("GET"), parts.next().unwrap_or("/"));
    if method == "OPTIONS" { return send(stream, 204, "text/plain", b""); }
    let (raw_path, query) = target.split_once('?').unwrap_or((target, ""));
    let path = raw_path.replace("%20", " ");
    let (hdr_block, body) = req.split_once("\r\n\r\n").unwrap_or((&req, ""));
    let ua = hdr_val(hdr_block, "user-agent:");
    let xfh = hdr_val(hdr_block, "x-forwarded-host:");
    let host = (if !xfh.is_empty() { xfh } else { hdr_val(hdr_block, "host:") }).split(':').next().unwrap_or("").to_ascii_lowercase();
    let veil = hdr_val(hdr_block, "x-visitor-veil:");
    let wkind = hdr_val(hdr_block, "x-gaia-walker-kind:").to_ascii_lowercase();
    let tier: u8 = hdr_val(hdr_block, "x-gaia-walker-tier:").parse().unwrap_or(1);
    let thymic: f64 = hdr_val(hdr_block, "x-gaia-thymic-score:").parse().unwrap_or(0.25);
    let human_nav = method == "GET" && is_human_browser_nav(&path, hdr_block);
    let loopback = stream.peer_addr().map(|a| a.ip().is_loopback()).unwrap_or(false);
    let local_host = host.starts_with("127.") || host == "localhost";
    let authed = mcp_authed(query, &hdr_val(hdr_block, "authorization:"), loopback && local_host);
    observe_request(&path, &ua);
    record_drop(&veil, &wkind, &host, &path, &ua, tier, thymic);
    if path.starts_with("/mcp") && method == "POST" && body.contains("notifications/initialized") {
        return send(stream, 202, "text/plain", b"");
    }

    if let Some((ct, payload)) = dispatch_api(method, &path, query, body, &ua, &repo, &rooms, authed) {
        if human_nav && ct.starts_with("application/json") && !path.starts_with("/mcp") {
            let html = render_petal_human_surface(&path, &payload);
            return send(stream, 200, "text/html; charset=utf-8", html.as_bytes());
        }
        return send(stream, 200, ct, payload.as_bytes());
    }
    if let Some(fp) = resolve_static(&repo, &path) {
        if let Ok(bytes) = std::fs::read(&fp) {
            if human_nav && mime(&fp).starts_with("application/json") {
                let html = render_petal_human_surface(&path, &String::from_utf8_lossy(&bytes));
                return send(stream, 200, "text/html; charset=utf-8", html.as_bytes());
            }
            return send(stream, 200, mime(&fp), &bytes);
        }
    }
    if let Some(living_html) = render_any_living_page(&repo, &host, &path) {
        return send(stream, 200, "text/html; charset=utf-8", living_html.as_bytes());
    }
    let drop_html = render_catch_release_shell();
    send(stream, 200, "text/html; charset=utf-8", drop_html.as_bytes());
}
