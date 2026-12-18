// SPDX-License-Identifier: AGPL-3.0-or-later
use std::path::PathBuf;
fn main() -> Result<(), String> {
    let mut args = std::env::args_os().skip(1);
    let root = args
        .next()
        .map(PathBuf::from)
        .ok_or("Expected nest workspace and optional capture directory")?;
    let dir = args.next().map(PathBuf::from);
    if args.next().is_some() {
        return Err("Too many arguments".into());
    }
    let (added, total) = if dir.as_deref() == Some(std::path::Path::new("--producer-stdin")) {
        use std::io::Read;
        let mut bytes = Vec::new();
        std::io::stdin()
            .take(2 * 1024 * 1024 + 1)
            .read_to_end(&mut bytes)
            .map_err(|_| "Failed to read producer")?;
        petal_tongue_ui::ide::repair_hud_runs(&root, &bytes)?
    } else {
        petal_tongue_ui::ide::sync_hud_runs(&root, dir.as_deref())?
    };
    println!("15 HUD lab windows checked · {added} new desk receipts · {total} archived");
    Ok(())
}
