# Inject Frametanium + FramePort stage + awesome-steam-frame via USB tether.
# Law: USB = chair inject. milkGate = remote cast. No root unlock.
param(
  [switch]$SkipFrametanium,
  [switch]$LaunchFramePort
)
$ErrorActionPreference = 'Stop'
$Root = 'N:\Gaia\depot\steam-frame'
$Adb = 'adb'
$Serial = 'frame'

function Adb([string[]]$Args) {
  & $Adb -s $Serial @Args
  if ($LASTEXITCODE -ne 0) { throw "adb failed: $($Args -join ' ')" }
}

Write-Host "◆ Frame steam-tools inject (USB tether)"
Adb @('get-state') | Out-Host

if (-not $SkipFrametanium) {
  $tg = Join-Path $Root 'releases\frametanium-steam-frame-arm64.tar.gz'
  Adb @('shell', 'mkdir -p /tmp/frametanium-install /home/steamos/.gaia/depot/steam-frame')
  Adb @('push', $tg, '/tmp/frametanium-install/frametanium-steam-frame-arm64.tar.gz')
  Adb @('shell', 'cd /tmp/frametanium-install && tar -xzf frametanium-steam-frame-arm64.tar.gz && sh install.sh')
}

Adb @('shell', 'mkdir -p /home/steamos/.gaia/depot/steam-frame/awesome /home/steamos/.gaia/depot/steam-frame/frameport /home/steamos/.gaia/gut')
Adb @('push', (Join-Path $Root 'src\awesome-steam-frame\README.md'), '/home/steamos/.gaia/depot/steam-frame/awesome/README.md')
Adb @('push', (Join-Path $Root 'src\frameport\bootstrap\setup.sh'), '/home/steamos/.gaia/depot/steam-frame/frameport/setup.sh')
Adb @('push', (Join-Path $Root 'src\frameport\bootstrap\bootstrap.sh'), '/home/steamos/.gaia/depot/steam-frame/frameport/bootstrap.sh')

$fpExe = Join-Path $Root 'releases\FramePort-windows-x64\FramePort.exe'
Write-Host "  FramePort chair: $fpExe"
if ($LaunchFramePort -and (Test-Path $fpExe)) {
  Start-Process $fpExe
  Write-Host "  FramePort launched — Steam Frame → Start setup, then on Frame Konsole:"
  Write-Host "    bash ~/.gaia/depot/steam-frame/frameport/setup.sh --pc 10.86.200.234"
}

Adb @('shell', 'systemctl --user is-active frametanium.service; ls /home/steamos/devkit-game/Frametanium 2>/dev/null | head')
Write-Host "◆ done · cast stays milkGate · USB stays inject"
