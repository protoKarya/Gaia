//! gaia-gpu-watch — SYSTEM-altitude 80% die envelope. Sibling of NvContainerLocalSystem. Not the HUD.
#![windows_subsystem = "windows"]

mod gpu_thermal;

use std::fs;
use std::time::Duration;

fn main() {
    let _ = fs::create_dir_all(r"C:\ProgramData\Gaia");
    loop {
        let snap = gpu_thermal::envelope();
        let _ = fs::write(r"C:\ProgramData\Gaia\gpu-envelope.json", &snap);
        std::thread::sleep(Duration::from_secs(2));
    }
}
