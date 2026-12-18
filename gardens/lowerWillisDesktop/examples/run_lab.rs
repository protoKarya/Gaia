// SPDX-License-Identifier: AGPL-3.0-or-later
//! Freeze the same HUD solver and fixed scientific cores into the installed helper.
//! Never import scripts, commands or executables from a selected project.
#![forbid(unsafe_code)]
use std::{
    fmt::Write as _,
    io::Write,
    process::{Command, Stdio},
};

fn embed(program: &mut String, name: &str, bytes: &[u8]) {
    write!(program, "assets['{name}']=Buffer.from('").unwrap();
    for byte in bytes {
        write!(program, "{byte:02x}").unwrap();
    }
    program.push_str("','hex');\n");
}
// The window disables buttons while busy. Also serialize across the command
// line and other windows. The OS releases the lock on exit, including crashes.
fn trial_guard(root: &std::path::Path) -> Result<std::fs::File, String> {
    let gut = root.join("data/gut");
    let base = root.canonicalize().map_err(|_| "Missing workspace")?;
    let store = gut.canonicalize().map_err(|_| "Missing ledger directory")?;
    if store != base.join("data/gut") {
        return Err("Unexpected ledger directory".into());
    }
    let file = std::fs::File::options()
        .write(true)
        .create(true)
        .truncate(false)
        .open(store.join("lower-trials.lock"))
        .map_err(|_| "Cannot open trial lock")?;
    file.try_lock()
        .map_err(|_| "Another trial or reconciliation is active")?;
    Ok(file)
}

fn main() -> Result<(), String> {
    let root = std::path::Path::new(r"N:\Gaia");
    let _guard = trial_guard(root)?;
    let choice = std::env::args().nth(1).ok_or("Expected lab or all")?;
    let desk = include_str!("../../../static/rustscript/src/petals/experiments-desk.ts");
    let start = desk
        .find("async function solveLab(lab)")
        .ok_or("Missing HUD solver")?;
    let end = desk[start..]
        .find("async function postHumanRun")
        .ok_or("Missing solver boundary")?;
    let mut program = String::from("'use strict';const assets=Object.create(null);\n");
    embed(&mut program, "solver", desk[start..start + end].as_bytes());
    macro_rules! core {
        ($file:literal) => {
            embed(
                &mut program,
                $file,
                include_bytes!(concat!("../../../static/", $file)),
            );
        };
    }
    core!("anderson-core.js");
    core!("gps-core.js");
    core!("molsearch-core.js");
    core!("ltee-core.js");
    core!("fastq-core.js");
    core!("fastq/pack.json");
    embed(
        &mut program,
        "driver",
        include_bytes!("../instruments/run.cjs"),
    );
    embed(
        &mut program,
        "reconcile",
        include_bytes!("../instruments/reconcile.cjs"),
    );
    embed(
        &mut program,
        "publish",
        include_bytes!("../instruments/publish.cjs"),
    );
    program.push_str("require('node:vm').runInThisContext('(function(require,assets){'+assets.driver.toString()+'\\n})')(require,assets);");
    let mut command = Command::new(r"C:\Program Files\nodejs\node.exe");
    command
        .current_dir(root)
        .arg("--input-type=commonjs")
        .arg("-")
        .arg(choice)
        .env_remove("NODE_OPTIONS")
        .env_remove("NODE_PATH")
        .env_remove("NODE_EXTRA_CA_CERTS")
        .stdin(Stdio::piped());
    #[cfg(windows)]
    {
        use std::os::windows::process::CommandExt;
        command.creation_flags(0x0800_0000);
    }
    let mut child = command.spawn().map_err(|_| "Node runtime unavailable")?;
    let sent = child
        .stdin
        .take()
        .ok_or("No stdin")?
        .write_all(program.as_bytes());
    let status = child.wait().map_err(|_| "Instrument process failed")?;
    if sent.is_err() || !status.success() {
        return Err("Instrument process failed. Inspect local trials.".into());
    }
    Ok(())
}

#[test]
fn second_writer_waits_for_release() {
    let root = std::env::temp_dir().join(format!(
        "lower-lock-{}-{}",
        std::process::id(),
        std::time::SystemTime::now()
            .duration_since(std::time::UNIX_EPOCH)
            .unwrap()
            .as_nanos()
    ));
    std::fs::create_dir_all(root.join("data/gut")).unwrap();
    let lock = trial_guard(&root).unwrap();
    assert!(trial_guard(&root).is_err());
    drop(lock);
    drop(trial_guard(&root).unwrap());
    std::fs::remove_file(root.join("data/gut/lower-trials.lock")).unwrap();
    for p in [root.join("data/gut"), root.join("data"), root] {
        std::fs::remove_dir(p).unwrap()
    }
}
