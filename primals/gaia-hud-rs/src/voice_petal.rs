//! voice_petal.rs — Live petalTongue Sensory Audio Negotiation + Squirrel Voice-to-Gaia & Chipmunk Bars (<100 lines).

use crate::json_min::{esc, f64_field, str_field};
use crate::neural_rpc::{rpc_tcp, rpc_uds};

fn call_petaltongue_voice() -> (bool, String) {
    let params = "{\"input\":{\"voice\":true,\"touch\":true,\"pointer\":true},\"output\":{\"audio\":true,\"svg\":true,\"visual_gui\":true}}";
    if let Some((ans, _)) = rpc_uds("/run/user/1000/biomeos/petaltongue.sock", "capabilities.sensory.negotiate", params, false)
        .or_else(|| rpc_tcp(8094, "capabilities.sensory.negotiate", params, false))
    {
        (true, str_field(&ans, "recommended_modality").unwrap_or_else(|| "AudioVisualSvg".into()))
    } else {
        (false, "WebAudioSvgFallback".into())
    }
}

#[cfg(unix)]
fn ask_squirrel_uds(params: &str) -> Option<(String, u128)> {
    use std::io::{BufRead, BufReader, Write};
    use std::os::unix::net::UnixStream;
    use std::time::{Duration, Instant};
    let t0 = Instant::now();
    let mut s = UnixStream::connect("/run/user/1000/biomeos/squirrel.sock").ok()?;
    let _ = s.set_read_timeout(Some(Duration::from_millis(2200)));
    let req = format!("{{\"jsonrpc\":\"2.0\",\"id\":1,\"method\":\"ai.complete\",\"params\":{params}}}\n");
    s.write_all(req.as_bytes()).ok()?;
    let mut line = String::new();
    BufReader::new(s).read_line(&mut line).ok()?;
    if line.trim().is_empty() { None } else { Some((line, t0.elapsed().as_millis())) }
}

#[cfg(not(unix))]
fn ask_squirrel_uds(_params: &str) -> Option<(String, u128)> { None }

fn call_squirrel_voice(utterance: &str, note: &str, bpm: f64, vantage: &str) -> (bool, u128, String) {
    let prompt = format!(
        "You are Gaia speaking via petalTongue in the sovereign HUD (vantage={vantage}, voice={note} at {bpm:.0} BPM). Reply warmly in 1 crisp sentence to Kevin: \"{utterance}\""
    );
    let params = format!("{{\"prompt\":\"{}\"}}", esc(&prompt));
    if let Some((ans, ms)) = ask_squirrel_uds(&params) {
        if let Some(resp) = str_field(&ans, "response").or_else(|| str_field(&ans, "text")) {
            if !resp.trim().is_empty() { return (true, ms, resp); }
        }
    }
    (false, 4, format!("I hear you on {note} at {bpm:.0} BPM across {vantage} — your breath tunes the membrane and Chipmunk's brass is locked to your cadence."))
}

fn detect_intent(low: &str) -> &'static str {
    if low.contains("spotlight") { "veil:spotlight" }
    else if low.contains("fog") || low.contains("shadow") { "veil:fog" }
    else if low.contains("clear veil") || low.contains("unmask") { "veil:off" }
    else if low.contains("outer") || low.contains("sky") || low.contains("corona") { "vantage:out" }
    else if low.contains("inner") || low.contains("spine") || low.contains("neural") { "vantage:in" }
    else if low.contains("painting") || low.contains("art") || low.contains("365") { "vantage:eye" }
    else if low.contains("local") || low.contains("home") { "vantage:local" }
    else if low.contains("water") || low.contains("drop") { "nav:https://water.primals.eco" }
    else { "none" }
}

pub fn handle_voice_converse(body: &str) -> String {
    let text = str_field(body, "text").unwrap_or_else(|| "pulse check".into());
    let note = str_field(body, "note").unwrap_or_else(|| "C3".into());
    let vantage = str_field(body, "vantage").unwrap_or_else(|| "local".into());
    let pitch_hz = f64_field(body, "pitch_hz").unwrap_or(130.81);
    let bpm = f64_field(body, "bpm").unwrap_or(102.0).clamp(68.0, 168.0);
    let (pt_live, modality) = call_petaltongue_voice();
    let (sq_live, sq_ms, gaia_reply) = call_squirrel_voice(&text, &note, bpm, &vantage);
    let intent = detect_intent(&text.to_ascii_lowercase());
    let words: Vec<&str> = text.split_whitespace().take(5).collect();
    let echo = if words.is_empty() { "hum on the wire".to_string() } else { words.join(" ") };
    let chipmunk_bar = format!("Yo — \"{echo}\" in {note} ({pitch_hz:.0}Hz), {bpm:.0} on the clock, Big Band brass & BearDog bass bounce on your lock!");
    let degree = ((pitch_hz.max(55.0) / 65.406).log2() * 12.0).round().rem_euclid(12.0) as usize;
    format!(
        "{{\"ok\":true,\"petaltongue_live\":{},\"modality\":\"{}\",\"squirrel_live\":{},\"latency_ms\":{},\"intent\":\"{}\",\"pitch_hz\":{:.2},\"semitone\":{},\"bpm\":{:.1},\"gaia_reply\":\"{}\",\"chipmunk_bar\":\"{}\"}}",
        pt_live, esc(&modality), sq_live, sq_ms, intent, pitch_hz, degree, bpm, esc(&gaia_reply), esc(&chipmunk_bar)
    )
}
