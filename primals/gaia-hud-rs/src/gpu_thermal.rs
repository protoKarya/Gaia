//! gpu_thermal.rs — northGate RTX 5090 envelope. T.Limit 0 ≈ 90C max-op. 95C = shutdown cliff. Never restore 600W.

use std::process::Command;
use std::thread;
use std::time::Duration;

const CEILING_W: i32 = 450;
const FLOOR_W: i32 = 400;

fn smi(args: &[&str]) -> String {
    Command::new("nvidia-smi")
        .args(args)
        .output()
        .ok()
        .and_then(|o| String::from_utf8(o.stdout).ok())
        .unwrap_or_default()
}

fn parse() -> Option<(i32, i32, f32, i32, i32, i32)> {
    let s = smi(&[
        "--query-gpu=temperature.gpu,temperature.gpu.tlimit,power.draw,power.limit,fan.speed,utilization.gpu",
        "--format=csv,noheader,nounits",
    ]);
    let p: Vec<&str> = s.trim().split(',').map(str::trim).collect();
    if p.len() < 6 {
        return None;
    }
    Some((
        p[0].parse().ok()?,
        p[1].parse().ok()?,
        p[2].parse().ok()?,
        p[3].parse::<f32>().ok()? as i32,
        p[4].parse().ok()?,
        p[5].parse().ok()?,
    ))
}

fn want(tlimit: i32) -> i32 {
    if tlimit < 8 {
        FLOOR_W
    } else {
        CEILING_W
    }
}

pub fn envelope() -> String {
    match parse() {
        None => "{\"ok\":false,\"gpu\":\"absent\"}".into(),
        Some((temp, tlimit, watts, pl, fan, util)) => {
            let w = want(tlimit);
            let mut now = pl;
            let mut pushed = 0;
            if w < pl || pl > CEILING_W {
                let out = smi(&["-i", "0", "-pl", &w.to_string()]);
                if out.contains("was set") {
                    now = w;
                    pushed = w;
                }
            }
            format!(
                "{{\"ok\":true,\"name\":\"RTX 5090\",\"temp_c\":{temp},\"tlimit_remain_c\":{tlimit},\"watts\":{watts},\"power_limit_w\":{now},\"fan_pct\":{fan},\"util_pct\":{util},\"pushed_w\":{pushed},\"cliff\":{},\"ceiling_w\":{CEILING_W},\"shutdown_c\":95}}",
                tlimit <= 5
            )
        }
    }
}

pub fn spawn_watch() {
    thread::spawn(|| loop {
        let _ = envelope();
        thread::sleep(Duration::from_secs(4));
    });
}
