// SPDX-License-Identifier: AGPL-3.0-or-later
#![forbid(unsafe_code)]
#![cfg_attr(windows, windows_subsystem = "windows")]
use petal_tongue_ui::{eframe, ide};
fn main() -> Result<(), String> {
    let workspace = std::env::args().nth(1).unwrap_or_else(|| r"N:\Gaia".into());
    let options = ide::IdeOptions {
        workspace: Some(workspace),
        port: Some(ide::link::DEFAULT_PORT),
        file: None,
    };
    let native = eframe::NativeOptions {
        viewport: ide::viewport()
            .with_app_id("lower-willis-nest")
            .with_title("Lower Willis · Nest Desktop"),
        ..Default::default()
    };
    eframe::run_native(
        "lower-willis-nest",
        native,
        Box::new(move |cc| {
            Ok(Box::new(
                ide::IdeApp::new(options, cc).map_err(std::io::Error::other)?,
            ))
        }),
    )
    .map_err(|e| e.to_string())
}
