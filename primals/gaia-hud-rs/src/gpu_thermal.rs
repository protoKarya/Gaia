//! gpu_thermal.rs — 80% die envelope at NVIDIA-App altitude. 621.40 reports float temps. Never restore 600W.

use std::process::Command;
use std::thread;
use std::time::Duration;

const TDP_W: i32 = 600;
const CEILING_W: i32 = 480;
const FLOOR_W: i32 = 400;
const SILICON_MHZ: i32 = 3090;
const LOCK_MAX_MHZ: i32 = 2475;
const LOCK_MIN_MHZ: i32 = 180;
const USE_MAX_PCT: i32 = 80;

fn smi(args: &[&str]) -> String {
    Command::new("nvidia-smi").args(args).output().ok().and_then(|o| String::from_utf8(o.stdout).ok()).unwrap_or_default()
}

fn num(s: &str) -> f32 {
    s.trim().parse().unwrap_or(0.0)
}

fn parse() -> Option<(i32, i32, f32, i32, i32, i32, i32)> {
    let s = smi(&["--query-gpu=temperature.gpu,temperature.gpu.tlimit,power.draw,power.limit,fan.speed,utilization.gpu,clocks.gr", "--format=csv,noheader,nounits"]);
    let p: Vec<&str> = s.trim().split(',').map(str::trim).collect();
    if p.len() < 7 {
        return None;
    }
    Some((num(p[0]) as i32, num(p[1]) as i32, num(p[2]), num(p[3]) as i32, num(p[4]) as i32, num(p[5]) as i32, num(p[6]) as i32))
}

fn want_w(tlimit: i32) -> i32 {
    if tlimit < 8 { FLOOR_W } else { CEILING_W }
}

pub fn enforce(w: i32) {
    let _ = smi(&["-i", "0", "-pl", &w.to_string()]);
    let _ = smi(&["-i", "0", "-lgc", &format!("{LOCK_MIN_MHZ},{LOCK_MAX_MHZ}")]);
}

pub fn envelope() -> String {
    let parsed = parse();
    let w = parsed.map(|t| want_w(t.1)).unwrap_or(CEILING_W);
    enforce(w);
    match parsed {
        None => format!("{{\"ok\":false,\"gpu\":\"absent\",\"pushed_w\":{w},\"ceiling_w\":{CEILING_W}}}"),
        Some((temp, tlimit, watts, _pl, fan, util, mhz)) => format!(
            "{{\"ok\":true,\"name\":\"RTX 5090\",\"temp_c\":{temp},\"tlimit_remain_c\":{tlimit},\"watts\":{watts},\"power_limit_w\":{w},\"fan_pct\":{fan},\"util_pct\":{util},\"clock_mhz\":{mhz},\"clock_lock_mhz\":{LOCK_MAX_MHZ},\"silicon_mhz\":{SILICON_MHZ},\"pushed_w\":{w},\"cliff\":{},\"ceiling_w\":{CEILING_W},\"tdp_w\":{TDP_W},\"use_max_pct\":{USE_MAX_PCT},\"die_lock_pct\":{},\"shutdown_c\":95,\"altitude\":\"root\"}}",
            tlimit <= 5,
            (LOCK_MAX_MHZ * 100) / SILICON_MHZ
        ),
    }
}

pub fn spawn_watch() {
    thread::spawn(|| loop {
        let _ = envelope();
        thread::sleep(Duration::from_secs(2));
    });
}
