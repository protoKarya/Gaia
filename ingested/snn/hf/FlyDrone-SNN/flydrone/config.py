"""Config-as-code YAML loader with CLI override support."""
from __future__ import annotations

import argparse
from pathlib import Path
from typing import Sequence

import yaml


def load_yaml_config(path: str | Path) -> dict:
    """Load an experiment YAML file as a flat or nested dict."""
    p = Path(path)
    if not p.exists():
        raise FileNotFoundError(f'Config file not found: {p}')
    data = yaml.safe_load(p.read_text(encoding='utf-8'))
    if data is None:
        return {}
    if not isinstance(data, dict):
        raise ValueError(f'Config root must be a mapping, got {type(data).__name__}')
    return data


def parse_with_yaml_config(
    parser: argparse.ArgumentParser,
    argv: Sequence[str] | None = None,
) -> argparse.Namespace:
    """Parse CLI args with optional `--config file.yaml` providing defaults.

    Precedence: CLI flags > YAML config values > parser defaults.
    """
    pre = argparse.ArgumentParser(add_help=False)
    pre.add_argument('--config', type=str, default=None)
    pre_args, _ = pre.parse_known_args(argv)

    if pre_args.config:
        cfg = load_yaml_config(pre_args.config)
        # Flatten top-level or `params:` section if present
        flat = dict(cfg.get('params', {})) if isinstance(cfg.get('params'), dict) else {}
        for k, v in cfg.items():
            if k != 'params' and not isinstance(v, dict):
                flat[k] = v
        valid_dests = {a.dest for a in parser._actions}
        unknown = [k for k in flat if k not in valid_dests]
        if unknown:
            raise ValueError(f'Unknown config keys in {pre_args.config}: {unknown}')
        parser.set_defaults(**flat)

    args = parser.parse_args(argv)
    return args
