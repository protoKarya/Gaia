"""Experiment provenance, JSONL metric tracking, checkpoint metadata, and Drive sync."""
from __future__ import annotations

import csv
import hashlib
import json
import os
import shutil
import subprocess
import time
from pathlib import Path
from typing import Iterable


def get_git_info(repo_dir: str | Path | None = None) -> dict:
    """Return current git commit hash and dirty status (safe when git is unavailable)."""
    cwd = str(repo_dir) if repo_dir is not None else None
    try:
        sha = subprocess.check_output(
            ['git', 'rev-parse', 'HEAD'], cwd=cwd, stderr=subprocess.DEVNULL, text=True
        ).strip()
    except Exception:
        sha = 'unknown'
    try:
        status = subprocess.check_output(
            ['git', 'status', '--porcelain'], cwd=cwd, stderr=subprocess.DEVNULL, text=True
        ).strip()
        dirty = len(status) > 0
    except Exception:
        dirty = None
    return {'git_hash': sha, 'git_dirty': dirty}


def compute_data_hash(paths: Iterable[str | Path], chunk_bytes: int = 65536) -> str:
    """Fast deterministic content fingerprint (size + head + tail SHA-256) for data files."""
    h = hashlib.sha256()
    norm_paths = sorted(Path(p) for p in paths)
    for p in norm_paths:
        h.update(p.name.encode('utf-8'))
        if not p.exists():
            h.update(b':MISSING')
            continue
        size = p.stat().st_size
        h.update(f':{size}:'.encode('utf-8'))
        with open(p, 'rb') as f:
            head = f.read(chunk_bytes)
            h.update(head)
            if size > chunk_bytes:
                f.seek(max(0, size - chunk_bytes))
                h.update(f.read(chunk_bytes))
    return h.hexdigest()[:16]


def write_meta(
    run_dir: Path,
    args_dict: dict,
    data_paths: Iterable[str | Path] = (),
    config_path: str | None = None,
    extra: dict | None = None,
) -> dict:
    """Write meta.json with git hash, data hash, args, and timestamp."""
    run_dir = Path(run_dir)
    run_dir.mkdir(parents=True, exist_ok=True)
    meta = {
        'timestamp_utc': time.strftime('%Y-%m-%dT%H:%M:%SZ', time.gmtime()),
        **get_git_info(),
        'data_hash': compute_data_hash(data_paths) if data_paths else 'none',
        'config_path': str(config_path) if config_path else None,
        'args': args_dict,
    }
    if extra:
        meta.update(extra)
    (run_dir / 'meta.json').write_text(json.dumps(meta, indent=2, default=str))
    return meta


def sync_directory(
    src_dir: str | Path,
    dst_dir: str | Path,
    filenames: Iterable[str] = (
        'ckpt.pkl',
        'best_ckpt.pkl',
        'history.json',
        'args.json',
        'meta.json',
        'metrics.jsonl',
    ),
) -> list[str]:
    """Copy key checkpoint & tracking files from src_dir to dst_dir (e.g., Google Drive)."""
    src = Path(src_dir)
    dst = Path(dst_dir)
    dst.mkdir(parents=True, exist_ok=True)
    copied = []
    for name in filenames:
        s = src / name
        if s.exists():
            tmp = dst / f'.{name}.tmp'
            target = dst / name
            shutil.copy2(s, tmp)
            os.replace(tmp, target)
            copied.append(name)
    return copied


class ExperimentTracker:
    """Append-only JSONL metric logger with summary export."""

    def __init__(self, run_dir: str | Path, sync_dir: str | Path | None = None):
        self.run_dir = Path(run_dir)
        self.run_dir.mkdir(parents=True, exist_ok=True)
        self.sync_dir = Path(sync_dir) if sync_dir else None
        self.log_path = self.run_dir / 'metrics.jsonl'

    def log(self, record: dict) -> None:
        rec = {'ts': time.time(), **record}
        with open(self.log_path, 'a', encoding='utf-8') as f:
            f.write(json.dumps(rec, default=str) + '\n')

    def read_all(self) -> list[dict]:
        if not self.log_path.exists():
            return []
        rows = []
        with open(self.log_path, 'r', encoding='utf-8') as f:
            for line in f:
                line = line.strip()
                if line:
                    rows.append(json.loads(line))
        return rows

    def sync(self) -> list[str]:
        if self.sync_dir is None:
            return []
        return sync_directory(self.run_dir, self.sync_dir)


def summarize_runs(run_dirs: Iterable[str | Path], out_csv: Path | None = None) -> str:
    """Build a Markdown summary table (and optional CSV) across experiment run directories."""
    rows = []
    for rd in run_dirs:
        rd = Path(rd)
        meta_p = rd / 'meta.json'
        hist_p = rd / 'history.json'
        metrics_p = rd / 'metrics.jsonl'
        meta = json.loads(meta_p.read_text()) if meta_p.exists() else {}
        records = []
        if metrics_p.exists():
            with open(metrics_p, 'r', encoding='utf-8') as f:
                records = [json.loads(l) for l in f if l.strip()]
        elif hist_p.exists():
            records = json.loads(hist_p.read_text())
        eval_recs = [r for r in records if r.get('phase') == 'eval']
        last = eval_recs[-1] if eval_recs else (records[-1] if records else {})
        rows.append({
            'run': rd.name,
            'git': str(meta.get('git_hash', 'unknown'))[:8],
            'episode': last.get('episode', ''),
            'crash_free': f"{last['crash_free_rate']:.3f}" if 'crash_free_rate' in last else '',
            'survival_steps': f"{last['mean_survival_steps']:.1f}" if 'mean_survival_steps' in last else '',
            'loss_full': f"{last['loss_full']:.5f}" if 'loss_full' in last else '',
            'rate_hz': f"{last['rate_hz']:.2f}" if 'rate_hz' in last else '',
            'has_best': (rd / 'best_ckpt.pkl').exists(),
        })

    cols = ['run', 'git', 'episode', 'crash_free', 'survival_steps', 'loss_full', 'rate_hz', 'has_best']
    if out_csv is not None:
        out_csv.parent.mkdir(parents=True, exist_ok=True)
        with open(out_csv, 'w', newline='', encoding='utf-8') as f:
            w = csv.DictWriter(f, fieldnames=cols)
            w.writeheader()
            w.writerows(rows)

    header = '| ' + ' | '.join(cols) + ' |'
    sep = '| ' + ' | '.join(['---'] * len(cols)) + ' |'
    body = ['| ' + ' | '.join(str(r[c]) for c in cols) + ' |' for r in rows]
    return '\n'.join([header, sep, *body])
