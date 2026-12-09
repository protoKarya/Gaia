#!/usr/bin/env python3
"""Fix STALKER 2 portrait residue (1440x2560) → primary 2560x1440. Never kill Steam."""
import os, re, time, subprocess, pathlib

APPID = "1643320"
RES = ("2560", "1440")
LAUNCH = "-ResX=2560 -ResY=1440 -Fullscreen -ForceRes"


def stop_stalker():
    for name in ("Stalker2", "Stalker2-Win64-Shipping"):
        subprocess.run(["taskkill", "/IM", f"{name}.exe", "/F"], capture_output=True)
    time.sleep(2)


def set_launch_options():
    p = pathlib.Path(r"C:\Program Files (x86)\Steam\userdata\42292409\config\localconfig.vdf")
    raw = p.read_text(encoding="utf-8", errors="replace")
    bak = p.with_suffix(".vdf.bak-gaia")
    if not bak.exists():
        bak.write_text(raw, encoding="utf-8")
    # Only the Apps block entry that already has LaunchOptions key
    pat = re.compile(
        r'("1643320"\s*\{)(.*?)("LaunchOptions"\s*")([^"]*)(")',
        re.S,
    )
    m = pat.search(raw)
    if not m:
        print("LaunchOptions pattern miss")
        return False
    raw2, n = pat.subn(rf'\1\2\3{LAUNCH}\5', raw, count=1)
    p.write_text(raw2, encoding="utf-8")
    print(f"LaunchOptions updated ({n}): {LAUNCH}")
    return True


def lock_ini():
    ini = (
        pathlib.Path(os.environ["LOCALAPPDATA"])
        / "Stalker2"
        / "Saved"
        / "Config"
        / "Windows"
        / "GameUserSettings.ini"
    )
    subprocess.run(["attrib", "-R", str(ini)], capture_output=True)
    c = ini.read_text(encoding="utf-8", errors="replace")
    repls = {
        "ResolutionSizeX": RES[0],
        "ResolutionSizeY": RES[1],
        "LastUserConfirmedResolutionSizeX": RES[0],
        "LastUserConfirmedResolutionSizeY": RES[1],
        "FullscreenMode": "1",
        "LastConfirmedFullscreenMode": "1",
        "PreferredFullscreenMode": "1",
        "DesiredScreenWidth": RES[0],
        "DesiredScreenHeight": RES[1],
        "LastUserConfirmedDesiredScreenWidth": RES[0],
        "LastUserConfirmedDesiredScreenHeight": RES[1],
    }
    for k, v in repls.items():
        c = re.sub(rf"{k}=\d+", f"{k}={v}", c)
    c = re.sub(r"bUseDesiredScreenHeight=\w+", "bUseDesiredScreenHeight=True", c)
    ini.write_text(c, encoding="utf-8")
    subprocess.run(["attrib", "+R", str(ini)], capture_output=True)
    print("INI locked read-only @ 2560x1440 borderless")
    eng = ini.with_name("Engine.ini")
    eng.write_text(
        "; Gaia — force primary landscape (Steam Frame portrait residue)\n"
        "[SystemSettings]\n"
        "r.SetRes=2560x1440wf\n",
        encoding="utf-8",
    )
    subprocess.run(["attrib", "+R", str(eng)], capture_output=True)
    print("Engine.ini locked r.SetRes=2560x1440wf")


def relaunch():
    os.startfile(f"steam://rungameid/{APPID}")
    print(f"relaunched steam://rungameid/{APPID} (Steam client kept)")


if __name__ == "__main__":
    stop_stalker()
    set_launch_options()
    lock_ini()
    relaunch()
    time.sleep(12)
    subprocess.run(
        [
            "powershell",
            "-NoProfile",
            "-Command",
            "Get-Process Stalker2,Stalker2-Win64-Shipping -ea 0 | Format-Table ProcessName,Id -AutoSize",
        ]
    )
