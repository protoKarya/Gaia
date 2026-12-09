"""Tests for P0 infrastructure: YAML config, git/data provenance, JSONL tracking, sync."""
from __future__ import annotations

import argparse
import json
from pathlib import Path

from flydrone.config import load_yaml_config, parse_with_yaml_config
from flydrone.tracking import (
    ExperimentTracker,
    compute_data_hash,
    get_git_info,
    summarize_runs,
    sync_directory,
    write_meta,
)


def test_yaml_config_and_cli_override(tmp_path: Path):
    cfg_file = tmp_path / 'exp.yaml'
    cfg_file.write_text('episodes: 42\nlr: 0.002\ncity: true\n', encoding='utf-8')
    assert load_yaml_config(cfg_file)['episodes'] == 42

    ap = argparse.ArgumentParser()
    ap.add_argument('--config', default=None)
    ap.add_argument('--episodes', type=int, default=10)
    ap.add_argument('--lr', type=float, default=1e-3)
    ap.add_argument('--city', action='store_true')

    args_yaml = parse_with_yaml_config(ap, ['--config', str(cfg_file)])
    assert args_yaml.episodes == 42
    assert args_yaml.lr == 0.002
    assert args_yaml.city is True

    args_override = parse_with_yaml_config(ap, ['--config', str(cfg_file), '--episodes', '7'])
    assert args_override.episodes == 7
    assert args_override.lr == 0.002


def test_tracking_meta_sync_and_summary(tmp_path: Path):
    f1 = tmp_path / 'data1.bin'
    f1.write_bytes(b'hello-connectome')
    h1 = compute_data_hash([f1])
    assert len(h1) == 16
    assert compute_data_hash([f1]) == h1

    run_dir = tmp_path / 'run1'
    sync_dir = tmp_path / 'drive_mirror' / 'run1'
    meta = write_meta(run_dir, {'seed': 0}, data_paths=[f1], config_path='configs/p3_hover.yaml')
    assert meta['data_hash'] == h1
    assert 'git_hash' in get_git_info()
    assert (run_dir / 'meta.json').exists()

    tracker = ExperimentTracker(run_dir, sync_dir=sync_dir)
    tracker.log({'episode': 0, 'phase': 'train', 'loss_full': 0.5, 'rate_hz': 12.0})
    tracker.log({'episode': 0, 'phase': 'eval', 'crash_free_rate': 0.99, 'mean_survival_steps': 750.0, 'loss_full': 0.01, 'rate_hz': 15.2})
    (run_dir / 'best_ckpt.pkl').write_bytes(b'fake-ckpt')
    copied = tracker.sync()
    assert 'meta.json' in copied
    assert 'metrics.jsonl' in copied
    assert 'best_ckpt.pkl' in copied
    assert (sync_dir / 'best_ckpt.pkl').exists()

    out_csv = tmp_path / 'summary.csv'
    md = summarize_runs([run_dir], out_csv=out_csv)
    assert 'run1' in md
    assert '0.990' in md
    assert out_csv.exists()
