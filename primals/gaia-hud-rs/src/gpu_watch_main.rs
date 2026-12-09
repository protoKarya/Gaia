//! gaia-gpu-watch — ACTING altitude. Soft 480 cap · efficiency governor · fan plane · game profiles.
//! Sibling of NvContainerLocalSystem. Not the HUD.
#![windows_subsystem = "windows"]

mod gpu_thermal;

use std::fs;
use std::time::Duration;

fn main() {
    let _ = fs::create_dir_all(r"C:\ProgramData\Gaia");
    // boot stamp so desk knows act plane is alive
    let _ = fs::write(
        r"C:\ProgramData\Gaia\gpu-watch-boot.json",
        format!(
            "{{\"ok\":true,\"plane\":\"act\",\"soft_cap_w\":480,\"doctrine\":\"shadow_invert\",\"pid\":\"watch\"}}"
        ),
    );
    loop {
        let _ = gpu_thermal::envelope();
        std::thread::sleep(Duration::from_secs(2));
    }
}
