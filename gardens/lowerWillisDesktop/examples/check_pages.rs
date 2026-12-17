// SPDX-License-Identifier: AGPL-3.0-or-later
//! Exercise the actual native windows' shared pages. No save or model calls.
use petal_tongue_ui::{egui, ide};
use std::{
    sync::Arc,
    thread,
    time::{Duration, Instant},
};

struct Harness {
    state: ide::state::State,
    session: Option<ide::Session>,
}
impl Harness {
    fn take_in(&mut self) {
        if let Some(s) = &mut self.session {
            std::mem::swap(&mut self.state, &mut s.state);
            s.take_in();
            std::mem::swap(&mut self.state, &mut s.state);
        }
    }
    fn carry_out(&mut self, actions: Vec<ide::state::Action>) {
        if let Some(s) = &mut self.session {
            std::mem::swap(&mut self.state, &mut s.state);
            s.carry_out(actions);
            std::mem::swap(&mut self.state, &mut s.state);
        }
    }
}
fn frame(
    ctx: &egui::Context,
    s: &mut Harness,
    events: Vec<egui::Event>,
) -> Vec<(String, egui::Pos2)> {
    s.take_in();
    let input = egui::RawInput {
        screen_rect: Some(egui::Rect::from_min_size(
            egui::Pos2::ZERO,
            egui::vec2(1500., 950.),
        )),
        events,
        ..Default::default()
    };
    let out = ctx.run(input, |ctx| {
        let actions = ide::view::draw(ctx, &mut s.state);
        s.carry_out(actions);
    });
    out.shapes
        .iter()
        .filter_map(|sh| {
            if let egui::Shape::Text(t) = &sh.shape {
                Some((t.galley.text().to_string(), t.pos + t.galley.size() * 0.5))
            } else {
                None
            }
        })
        .collect()
}
fn wait(ctx: &egui::Context, s: &mut Harness, label: &str) -> egui::Pos2 {
    let start = Instant::now();
    loop {
        if let Some((_, p)) = frame(ctx, s, vec![])
            .iter()
            .find(|(t, _)| t.contains(label))
        {
            return *p;
        }
        assert!(start.elapsed() < Duration::from_secs(15), "Missing {label}");
        thread::sleep(Duration::from_millis(80));
    }
}
fn main() -> Result<(), String> {
    let ctx = egui::Context::default();
    ide::view::style(&ctx);
    let mut s = Harness {
        state: ide::state::State::new(Some(r"N:\Gaia".into()), None),
        session: None,
    };
    if std::env::args().any(|a| a == "--offline-render") {
        println!("Renderer test with fixture connection state, real workspace files");
        s.state.server = ide::state::Server::Offline("fixture".into());
        wait(&ctx, &mut s, "Local files · read only");
        println!("Disconnected view shows read-only local files");
        s.state.server = ide::state::Server::Ready("fixture".into());
    } else {
        s.session = Some(ide::Session::new(
            ide::IdeOptions {
                workspace: Some(r"N:\Gaia".into()),
                ..Default::default()
            },
            Arc::new(|| {}),
        )?);
    }
    s.state.asked_home = true;
    wait(&ctx, &mut s, "lineage");
    for name in ["experiments", "mesh middle"] {
        let mut actions = vec![];
        ide::view::choose(&mut s.state, &mut actions, name);
        s.carry_out(actions);
        wait(&ctx, &mut s, "Last appended");
        let r = frame(&ctx, &mut s, vec![]);
        assert!(r.iter().any(|(t, _)| t.contains("catalogued labs")));
        println!("{name} rendered disk ledger and timestamp");
    }
    let mut a = vec![];
    ide::view::choose(&mut s.state, &mut a, "thread 7");
    s.carry_out(a);
    let pos = wait(&ctx, &mut s, "Working note");
    for pressed in [true, false] {
        frame(
            &ctx,
            &mut s,
            vec![
                egui::Event::PointerMoved(pos),
                egui::Event::PointerButton {
                    pos,
                    button: egui::PointerButton::Primary,
                    pressed,
                    modifiers: Default::default(),
                },
            ],
        );
    }
    wait(&ctx, &mut s, "thread-07.md");
    assert!(s.state.board.is_empty());
    let b = s.state.buffer().expect("thread note");
    if b.dirty() {
        assert!(b.text.contains("Anderson"));
    }
    println!("Thread 7 opened in editor, no save issued");
    Ok(())
}
