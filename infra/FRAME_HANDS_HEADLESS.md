# Frame hands · headless from Polaris · 2026-12-10

Developer mode already on. Prefer SSH over in-headset Desktop.

## Blocker

`ft-camd` needs **one** `sudo` (`setcap`). steamos is wheel but password-required.

## From Polaris

1. Zip downloads on Frame: `~/.cache/frametop/release/Frametop.zip` (~1.3 GB)
2. Drop password once (never commit):

```powershell
# on Polaris — prompts, scp's, wipes local
$sec = Read-Host "Frame SteamOS password" -AsSecureString
$bstr = [Runtime.InteropServices.Marshal]::SecureStringToBSTR($sec)
$plain = [Runtime.InteropServices.Marshal]::PtrToStringAuto($bstr)
ssh steamos@192.168.4.105 "umask 077; mkdir -p ~/.gaia; cat > ~/.gaia/.steamos_root_pwd; chmod 600 ~/.gaia/.steamos_root_pwd" <<< $plain
# then:
ssh steamos@192.168.4.105 '~/.gaia/octopus/frametop/install-hands-live.sh'
```

Or on Frame after SSH: create `~/.gaia/.steamos_root_pwd` (one line) then run the script.

3. Script installs Frametop **0.4.2** from local zip with **hands + NPU**, skips voice/gaze/keyboard/together. Sets `HANDS_MODE=always`. Wipes password file.

## Minimal in-headset

Only if askpass fails: open Desktop once → enter password when sudo prompts. Prefer the file drop above.
