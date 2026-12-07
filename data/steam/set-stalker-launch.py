#!/usr/bin/env python3
import os, time, subprocess, pathlib

LAUNCH = '-ResX=2560 -ResY=1440 -Fullscreen -ForceRes'
p = pathlib.Path(r'C:\Program Files (x86)\Steam\userdata\42292409\config\localconfig.vdf')
text = p.read_text(encoding='utf-8', errors='replace')
lines = text.splitlines(True)

# Prefer the Apps block: a line that is exactly the key "1643320" (with tabs), then LaunchOptions soon after
idx = None
for i, line in enumerate(lines):
    if line.strip() == '"1643320"':
        chunk = lines[i:i + 35]
        if any('LaunchOptions' in x for x in chunk):
            idx = i
            break

if idx is None:
    raise SystemExit('no 1643320 LaunchOptions block found')

changed = False
for j in range(idx, min(idx + 35, len(lines))):
    if '"LaunchOptions"' in lines[j]:
        lines[j] = '\t\t\t\t\t\t"LaunchOptions"\t\t"%s"\n' % LAUNCH
        changed = True
        print('set line', j + 1, lines[j].rstrip())
        break

if not changed:
    raise SystemExit('LaunchOptions key not found in block')

bak = p.with_suffix('.vdf.bak-gaia2')
if not bak.exists():
    bak.write_text(text, encoding='utf-8')
p.write_text(''.join(lines), encoding='utf-8')
print('wrote', p)

# Engine.ini
eng = pathlib.Path(os.environ['LOCALAPPDATA']) / 'Stalker2' / 'Saved' / 'Config' / 'Windows' / 'Engine.ini'
subprocess.run(['attrib', '-R', str(eng)], capture_output=True)
eng.write_text('; Gaia force landscape\n[SystemSettings]\nr.SetRes=2560x1440wf\n', encoding='utf-8')
subprocess.run(['attrib', '+R', str(eng)], capture_output=True)
print('engine.ini ok')

for name in ('Stalker2', 'Stalker2-Win64-Shipping'):
    subprocess.run(['taskkill', '/IM', name + '.exe', '/F'], capture_output=True)
time.sleep(2)
os.startfile('steam://rungameid/1643320')
print('relaunched steam://rungameid/1643320')
