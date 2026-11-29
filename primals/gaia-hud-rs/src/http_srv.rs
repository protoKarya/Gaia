//! http_srv.rs — Sovereign HTTP Framing + Strict CIS/TRANS Face Separation + Catch-and-Release Drop (<100 lines).

use crate::chiasm::ChiasmRoom;
use crate::petal_human_face::{is_human_browser_nav, render_petal_human_surface};
use crate::routes_api::dispatch_api;
use crate::skunky_ingest::observe_request;
use crate::static_fs::{mime, resolve_static};
use std::collections::HashMap;
use std::io::{Read, Write};
use std::net::TcpStream;
use std::path::PathBuf;
use std::sync::{Arc, Mutex};

fn send(mut s: TcpStream, code: u16, ct: &str, body: &[u8]) {
    let st = match code {
        200 => "200 OK",
        204 => "204 No Content",
        _ => "404 Not Found",
    };
    let hdr = format!(
        "HTTP/1.1 {st}\r\nContent-Type: {ct}\r\nContent-Length: {}\r\nCache-Control: no-store\r\nAccess-Control-Allow-Origin: *\r\nAccess-Control-Allow-Headers: Content-Type, Accept, X-Gaia-Face\r\nAccess-Control-Allow-Methods: GET, POST, OPTIONS\r\nConnection: close\r\n\r\n",
        body.len()
    );
    let _ = s.write_all(hdr.as_bytes());
    let _ = s.write_all(body);
}

pub fn handle_client(mut stream: TcpStream, repo: Arc<PathBuf>, rooms: Arc<Mutex<HashMap<String, ChiasmRoom>>>) {
    let mut buf = vec![0u8; 65536];
    let n = stream.read(&mut buf).unwrap_or(0);
    if n == 0 {
        return;
    }
    let req = String::from_utf8_lossy(&buf[..n]);
    let mut parts = req.lines().next().unwrap_or("").split_whitespace();
    let (method, target) = (parts.next().unwrap_or("GET"), parts.next().unwrap_or("/"));
    if method == "OPTIONS" {
        return send(stream, 204, "text/plain", b"");
    }
    let (raw_path, query) = target.split_once('?').unwrap_or((target, ""));
    let path = raw_path.replace("%20", " ");
    let (hdr_block, body) = req.split_once("\r\n\r\n").unwrap_or((&req, ""));
    let ua = hdr_block.lines().find(|l| l.to_ascii_lowercase().starts_with("user-agent:")).unwrap_or("");
    let human_nav = method == "GET" && is_human_browser_nav(&path, hdr_block);
    observe_request(&path, ua);

    if let Some((ct, payload)) = dispatch_api(method, &path, query, body, ua, &repo, &rooms) {
        if human_nav && ct.starts_with("application/json") {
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
    // Catch-and-Release: Uncollapsed Anderson Superposition -> Drop Falling to water.primals.eco!
    let enc = repo.join("static/encounter.html");
    if let Ok(bytes) = std::fs::read(&enc) {
        return send(stream, 200, "text/html; charset=utf-8", &bytes);
    }
    send(stream, 404, "application/json; charset=utf-8", b"{\"ok\":false,\"catch_release\":\"https://water.primals.eco\"}");
}
