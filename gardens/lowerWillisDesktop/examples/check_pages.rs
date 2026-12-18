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
        let actions = ide::view::draw_in(ctx, None, &mut s.state, true);
        s.carry_out(actions);
    });
    let mut bars = [0_usize; 2];
    for sh in &out.shapes {
        if let egui::Shape::Rect(rect) = &sh.shape {
            if rect.fill == egui::Color32::from_rgb(130, 182, 251) {
                bars[0] += 1;
            }
            if rect.fill == egui::Color32::from_rgb(106, 219, 176) {
                bars[1] += 1;
            }
        }
    }
    ctx.data_mut(|d| d.insert_temp(egui::Id::new("chart-check"), bars));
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
fn click(ctx: &egui::Context, s: &mut Harness, pos: egui::Pos2) {
    for pressed in [true, false] {
        frame(
            ctx,
            s,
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
}
fn check_windows(ctx: &egui::Context, s: &mut Harness) {
    let labs = [
        "anderson-lab",
        "gonzales",
        "ltee",
        "gps-molsearch",
        "gps-zenodo",
        "gps-rcl",
        "gps4drug",
        "lithium-bioinformatics",
        "lithium-suite",
        "lithium-thesis",
        "lithium-pages",
        "tideglass",
        "tideglass-human",
        "tideglass-dog",
        "tideglass-cat",
    ];
    wait(ctx, s, "15/15 labs checked");
    let selected = |ctx: &egui::Context, s: &mut Harness| {
        frame(ctx, s, vec![])
            .into_iter()
            .find(|(t, _)| labs.contains(&t.as_str()))
            .expect("lab selector")
    };
    for lab in labs {
        let (current, pos) = selected(ctx, s);
        if current != lab {
            click(ctx, s, pos);
            for _ in 0..4 {
                frame(ctx, s, vec![]);
                thread::sleep(Duration::from_millis(40));
            }
            let pos = frame(ctx, s, vec![])
                .into_iter()
                .find(|(t, _)| t == lab)
                .unwrap_or_else(|| panic!("missing option {lab}"))
                .1;
            click(ctx, s, pos);
            for _ in 0..4 {
                frame(ctx, s, vec![]);
                thread::sleep(Duration::from_millis(40));
            }
        }
        assert_eq!(selected(ctx, s).0, lab);
        let r = frame(ctx, s, vec![]);
        let has = |label: &str| r.iter().any(|(t, _)| t.contains(label));
        assert!(has("matching desk receipts"), "{lab} missing count");
        if std::env::args().any(|a| a == "--linked") {
            assert!(
                has("Upper Willis → Lower Willis")
                    && has("15/15 feeds linked")
                    && has(if std::env::args().any(|a| a == "--captured") {
                        "capture"
                    } else {
                        "SongBird"
                    }),
                "{lab} unverified mirror"
            );
            assert!(!has("producer check needed"));
        }
        assert!(
            has("100 baseline") && has("1,000 retained"),
            "missing references for {lab}"
        );
        assert!(has("share per bin") || has("no spread"));
        if std::env::args().any(|a| a == "--trials") && s.state.board == "experiments" {
            assert!(
                has("Lower trials")
                    && has("verified on Upper")
                    && has("Run all 15")
                    && has("Reconcile")
                    && !has("Requires the installed NorthGate helper"),
                "no instrument controls for {lab}"
            );
        }
        if std::env::args().any(|a| a == "--verify-trials") && s.state.board == "experiments" {
            assert!(has("Lower retained"), "missing Lower marks for {lab}");
            assert!(
                r.iter().any(|(text, _)| text.split(" · ").any(|v| v
                    .strip_suffix(" verified on Upper")
                    .and_then(|n| n.parse::<usize>().ok())
                    .is_some_and(|n| n > 0))),
                "no confirmations for {lab}"
            );
            if lab == "gonzales" {
                assert!(has("1 rejected"), "missing observed rejection");
                let p = wait(ctx, s, "Individual receipts");
                click(ctx, s, p);
                wait(ctx, s, "above-band");
                click(ctx, s, p);
                println!("Gonzales rejection visible in receipt list");
            }
            if lab == "tideglass-cat" {
                let p = wait(ctx, s, "Reconcile");
                click(ctx, s, p);
                wait(ctx, s, "Working · reconcile");
                let disconnected = std::env::args().any(|a| a == "--expect-no-transport");
                let start = Instant::now();
                loop {
                    thread::sleep(Duration::from_millis(200));
                    let snapshot = frame(ctx, s, vec![]);
                    if disconnected
                        && snapshot
                            .iter()
                            .any(|(t, _)| t.contains("Incomplete · check"))
                    {
                        wait(ctx, s, "earlier confirmations preserved");
                        wait(ctx, s, "verified on Upper");
                        println!(
                            "Unavailable transport surfaced and prior confirmations preserved"
                        );
                        break;
                    }
                    if !disconnected
                        && snapshot
                            .iter()
                            .any(|(t, _)| t.contains("Finished · refreshing receipts"))
                    {
                        break;
                    }
                    assert!(
                        start.elapsed() < Duration::from_secs(120)
                            && !snapshot
                                .iter()
                                .any(|(t, _)| t.contains("Incomplete · check")),
                        "native reconciliation did not finish"
                    );
                }
                println!("Reconcile button finished");
            }
        }
        let chart = has("desk-") || has("run-");
        assert!(chart || has("No archived desk receipt"), "no status {lab}");
        let bars = ctx
            .data(|d| d.get_temp::<[usize; 2]>(egui::Id::new("chart-check")))
            .expect("plot data");
        assert!(bars.iter().all(|n| *n > 0), "{lab} missing histogram bars");
        if has("no spread") {
            assert_eq!(bars, [1, 1]);
        }
        let desk_count = r
            .iter()
            .find_map(|(t, _)| t.strip_suffix(" desk")?.parse::<usize>().ok())
            .expect("desk count");
        assert_eq!(chart, desk_count > 0);
        println!("{lab} baseline=100 retained=1000 bars={bars:?} desk={desk_count}");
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
        let experiments = name == "experiments" && std::env::args().any(|a| a == "--trials");
        wait(
            &ctx,
            &mut s,
            if experiments {
                "Lower trials"
            } else {
                "Last appended"
            },
        );
        let r = frame(&ctx, &mut s, vec![]);
        if !experiments {
            assert!(r.iter().any(|(t, _)| t.contains("catalogued labs")));
        }
        if std::env::args().any(|a| a == "--hud")
            && (name == "experiments" || !std::env::args().any(|a| a == "--windows"))
        {
            assert!(r.iter().any(|(t, _)| t.contains("desk receipts")));
            assert!(r.iter().any(|(t, _)| t.contains("1,000 retained")));
            assert!(r.iter().any(|(t, _)| t.contains("desk-")));
            println!("{name} rendered Willis chart and receipt ID");
        }
        if std::env::args().any(|a| a == "--watch") {
            let report = |ctx: &egui::Context, s: &mut Harness| {
                frame(ctx, s, vec![])
                    .into_iter()
                    .find(|(t, _)| t.contains("15/15 labs checked"))
                    .map(|(t, _)| t)
            };
            let before = report(&ctx, &mut s).expect("initial report");
            println!("{name} waiting for disk refresh {before}");
            let start = Instant::now();
            loop {
                thread::sleep(Duration::from_millis(200));
                if let Some(after) = report(&ctx, &mut s)
                    && after != before
                {
                    println!("{name} refreshed without click {after}");
                    break;
                }
                assert!(
                    start.elapsed() < Duration::from_secs(75),
                    "check did not update"
                );
            }
        }
        if std::env::args().any(|a| a == "--windows") {
            check_windows(&ctx, &mut s);
        }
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
