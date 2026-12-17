// SPDX-License-Identifier: AGPL-3.0-or-later
//! Opt-in, read-only prompts to the local nest. No chat content is printed.
use petal_tongue_ui::ide::{
    self,
    state::{Item, StepState},
};
use std::{
    sync::Arc,
    thread,
    time::{Duration, Instant},
};
fn check(work: bool, model: &str) -> Result<bool, String> {
    let mut s = ide::Session::new(
        ide::IdeOptions {
            workspace: Some(r"N:\Gaia".into()),
            ..Default::default()
        },
        Arc::new(|| {}),
    )?;
    let start = Instant::now();
    loop {
        s.take_in();
        if s.state.models.iter().any(|m| m.name == model) {
            break;
        }
        if start.elapsed().as_secs() > 20 {
            return Err(format!("Unavailable model {model}"));
        }
        thread::sleep(Duration::from_millis(80));
    }
    s.state.model = model.into();
    s.state.input=if work{
 "Review gardens/lowerWillisDesktop/Cargo.toml. Read only that file with the read tool. Return only the package version. No edits, commands, or network requests."
 }else{"Which seat are you on in this window? Reply with the seat name only. No tools."}.into();
    let actions = s.state.ask();
    s.carry_out(actions);
    let mut blocked = false;
    while s.state.running {
        s.take_in();
        if s.state
            .chat
            .iter()
            .any(|v| matches!(v,Item::Step(t) if t.state==StepState::Asking))
            || start.elapsed().as_secs() > 145
        {
            s.carry_out(s.state.stop());
            blocked = true;
            break;
        }
        thread::sleep(Duration::from_millis(140));
    }
    let rows = &s.state.chat;
    let op = rows
        .iter()
        .any(|v| matches!(v,Item::Note(n) if n.contains("OpenCode")));
    let tools = rows
        .iter()
        .filter(|v| matches!(v,Item::Step(t) if t.state==StepState::Done(true)))
        .count();
    let correct=rows.iter().any(|v|matches!(v,Item::Gaia(t) if if work{t.contains("0.3.0")}else{t.to_lowercase().contains("lower")}));
    let errors = rows.iter().filter(|v| matches!(v, Item::Error(_))).count();
    println!(
        "{} {model} route={} OpenCode={op} successful_tools={tools} expected_answer={correct} errors={errors} stopped={blocked}",
        if work { "work" } else { "seat" },
        s.state.via
    );
    Ok(!blocked
        && errors == 0
        && correct
        && if work {
            op && tools > 0
        } else {
            !op && tools == 0
        })
}
fn main() -> Result<(), String> {
    let seat = check(false, "qwen3:8b")?;
    let work = check(true, "qwen3:8b")? || check(true, "hermes4:14b")?;
    if seat && work {
        Ok(())
    } else {
        Err("Route or answer unverified".into())
    }
}
