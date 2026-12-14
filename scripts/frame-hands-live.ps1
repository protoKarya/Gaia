# Frame Frametop hands LIVE — password once, then headless SSH (no CRLF bash).
# Usage: powershell -NoExit -File N:\Gaia\scripts\frame-hands-live.ps1
$key = "$env:USERPROFILE\.ssh\id_ed25519_vps"
$frame = "steamos@192.168.4.105"

$sec = Read-Host "Steam Frame sudo password (steamos)" -AsSecureString
$bstr = [Runtime.InteropServices.Marshal]::SecureStringToBSTR($sec)
$plain = [Runtime.InteropServices.Marshal]::PtrToStringAuto($bstr)
[Runtime.InteropServices.Marshal]::ZeroFreeBSTR($bstr)

$plain | ssh -i $key -o BatchMode=yes $frame "umask 077; mkdir -p ~/.gaia; cat > ~/.gaia/.steamos_root_pwd; chmod 600 ~/.gaia/.steamos_root_pwd; echo PW_STAGED"
$plain = $null
$sec = $null

Write-Host "Waiting for Frametop.zip, then installing hands+NPU..."
# One remote command — no multiline PowerShell heredoc (CRLF breaks bash)
ssh -i $key -o BatchMode=yes $frame 'bash -lc "for i in `$(seq 1 180); do if [ -f ~/.cache/frametop/release/Frametop.zip ]; then echo ZIP_READY; break; fi; sz=`$(stat -c%s ~/.cache/frametop/release/Frametop.zip.part 2>/dev/null || echo 0); echo wait `$i size=`$sz; sleep 10; done; test -f ~/.cache/frametop/release/Frametop.zip || exit 2; ~/.gaia/octopus/frametop/install-hands-live.sh"'
