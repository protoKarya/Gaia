"""Sync FlyDrone-SNN code, configs, notebooks, and checkpoints to Google Drive via ADC."""
from __future__ import annotations

import argparse
from pathlib import Path

import google.auth
from googleapiclient.discovery import build
from googleapiclient.http import MediaFileUpload


def get_drive_service():
    creds, _ = google.auth.default(scopes=['https://www.googleapis.com/auth/drive'])
    return build('drive', 'v3', credentials=creds)


def find_or_create_folder(svc, name: str, parent_id: str | None = None) -> str:
    q = f"name='{name}' and mimeType='application/vnd.google-apps.folder' and trashed=false"
    if parent_id:
        q += f" and '{parent_id}' in parents"
    res = svc.files().list(q=q, fields='files(id, name)').execute()
    files = res.get('files', [])
    if files:
        return files[0]['id']
    meta = {'name': name, 'mimeType': 'application/vnd.google-apps.folder'}
    if parent_id:
        meta['parents'] = [parent_id]
    created = svc.files().create(body=meta, fields='id').execute()
    return created['id']


def ensure_nested_folder(svc, root_id: str, rel_dir: Path) -> str:
    cur = root_id
    for part in rel_dir.parts:
        if part in ('', '.'):
            continue
        cur = find_or_create_folder(svc, part, parent_id=cur)
    return cur


def upload_file(svc, local_path: Path, parent_id: str) -> str:
    name = local_path.name
    q = f"name='{name}' and '{parent_id}' in parents and trashed=false"
    res = svc.files().list(q=q, fields='files(id, name)').execute()
    files = res.get('files', [])
    media = MediaFileUpload(str(local_path), resumable=True)
    if files:
        fid = files[0]['id']
        svc.files().update(fileId=fid, media_body=media).execute()
        return f'updated:{fid}'
    meta = {'name': name, 'parents': [parent_id]}
    created = svc.files().create(body=meta, media_body=media, fields='id').execute()
    return f"created:{created['id']}"


DEFAULT_SYNC_PATHS = [
    'docs/PLAN_E2E.md',
    'configs/p3_hover.yaml',
    'configs/p4_nav_slow_v2.yaml',
    'configs/p4_nav_full_v2.yaml',
    'configs/p5_rprop_v2.yaml',
    'notebooks/flydrone_e2e_v2.ipynb',
    'flydrone/config.py',
    'flydrone/tracking.py',
    'flydrone/interface.py',
    'flydrone/data_engine.py',
    'flydrone/envs.py',
    'flydrone/snn.py',
    'flydrone/train.py',
    'flydrone/scripts/diag_d1_tolerance.py',
    'flydrone/scripts/diag_d2_capacity.py',
    'flydrone/scripts/diag_d2_v2.py',
    'flydrone/scripts/diag_d3_latency.py',
    'flydrone/scripts/train_v2.py',
    'flydrone/scripts/train_p5_rprop.py',
    'flydrone/scripts/validate_p6.py',
    'flydrone/scripts/sync_drive.py',
    'flydrone/tests/test_infra.py',
    'flydrone/tests/test_p2_interface.py',
    'flydrone/ckpt/p3_hover_v2/best_ckpt.pkl',
    'flydrone/ckpt/p3_hover_v2/args.json',
    'flydrone/ckpt/p3_hover_v2/history.json',
    'flydrone/ckpt/p3_hover_v2/meta.json',
    'flydrone/ckpt/p3_hover_v2/metrics.jsonl',
]


def main():
    ap = argparse.ArgumentParser(description='Sync FlyDrone-SNN files to Google Drive via ADC')
    ap.add_argument('--drive_root', default='FlyDrone-SNN')
    ap.add_argument('--paths', nargs='*', default=None)
    args = ap.parse_args()

    svc = get_drive_service()
    root_id = find_or_create_folder(svc, args.drive_root)
    print(f'Drive root folder "{args.drive_root}" -> {root_id}', flush=True)

    paths = args.paths if args.paths else DEFAULT_SYNC_PATHS
    dir_cache: dict[str, str] = {}
    for rel in paths:
        lp = Path(rel)
        if not lp.exists():
            print(f'  SKIP (missing): {rel}', flush=True)
            continue
        parent_rel = lp.parent.as_posix()
        if parent_rel not in dir_cache:
            dir_cache[parent_rel] = ensure_nested_folder(svc, root_id, lp.parent)
        size_mb = lp.stat().st_size / (1024 * 1024)
        status = upload_file(svc, lp, dir_cache[parent_rel])
        print(f'  OK ({size_mb:6.2f} MB) {rel} -> {status}', flush=True)


if __name__ == '__main__':
    main()
