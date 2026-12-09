@echo off
title GAIA · USER CHAIR (thin) · lub-DUB
color 0A
echo.
echo   ========================================
echo   == GAIA · THE USER CHAIR (THIN)      ==
echo   == 9950X3D + RTX 5090 + 96GB DDR5    ==
echo   == Gaming + AMOEBA + Gaia Client     ==
echo   == NUCLEUS lives on biomeGate heart  ==
echo   == Tamison · ecoPrimals · attsi      ==
echo   == lub-DUB                           ==
echo   ========================================
echo.

cd /d C:\Users\mokke\Desktop\Gaia

REM Identity for client-only (no local tower bootstrap)
set FAMILY_ID=gaia-pi
set NODE_ID=polaris-chair
set GAIA_HEART=http://192.168.4.114:8096
set GAIA_WILLIS=https://hud.primals.eco
set STEAM_PUBLIC_KEY=76561198002558137
set STEAM_PERSONA=Tamison
set STEAM_LIBRARY=M:\SteamLibrary

REM === GPU PREFS · RTX 5090 for games (chair owns silicon ACT via GaiaGpuEnvelope) ===
echo   [GPU] Setting game preferences to RTX 5090...
powershell -NoProfile -ExecutionPolicy Bypass -WindowStyle Hidden -Command "try { $p='HKCU:\Software\Microsoft\DirectX\UserGpuPreferences'; if(Test-Path $p){ Get-ChildItem 'M:\SteamLibrary\steamapps\common' -Directory -EA SilentlyContinue | ForEach-Object { Get-ChildItem $_.FullName -Recurse -Include *.exe -EA SilentlyContinue | Select-Object -First 3 | ForEach-Object { Set-ItemProperty $p -Name $_.FullName -Value 'GpuPreference=2;' -EA SilentlyContinue } } }; Write-Host '  GPU prefs set' } catch { Write-Host '  GPU prefs skipped' }"

REM Ensure PCIe ACT + fan plane (SYSTEM/login tasks) — do NOT start local NUCLEUS
powershell -NoProfile -ExecutionPolicy Bypass -WindowStyle Hidden -Command "Start-ScheduledTask GaiaGpuEnvelope -EA SilentlyContinue; Start-ScheduledTask GaiaMacmFanBridge -EA SilentlyContinue"

REM === HEART · biomeGate owns NUCLEUS / Tor / Ollama / primals ===
echo   [HEART] probing biomeGate .114 ...
powershell -NoProfile -ExecutionPolicy Bypass -Command "try { $r=Invoke-WebRequest -UseBasicParsing -TimeoutSec 4 'http://192.168.4.114:8096/'; if($r.StatusCode -eq 200){ Write-Host '  [HEART] biomeGate FootPrint LIVE' } else { Write-Host '  [HEART] unexpected' $r.StatusCode } } catch { Write-Host '  [HEART] OFFLINE — mesh later; gaming still OK' }"

echo   [TOR] Svartalfheim owned by biomeGate — chair does NOT start Tor/NUCLEUS/Ollama/primals.
echo   [BIOME] local tower DISABLED on chair — drink from heart / Willis.

REM === AMOEBA (RustDesk mesh) — gaming chair pipe ===
echo   [AMOEBA] RustDesk service · relay through eastGate...
net start RustDesk >nul 2>&1
echo   [AMOEBA] chair client only · peers via mesh

REM === WATER ===
echo   [WATER] Steam IS the water pressure · persona Tamison · key %STEAM_PUBLIC_KEY%
echo   [WATER] Reservoir: %STEAM_LIBRARY%

echo.
echo   ========================================
echo   == CHAIR THIN · READY TO GAME        ==
echo   == HEART: biomeGate .114             ==
echo   == MIRROR: Willis WAN                ==
echo   == PCIe ACT: GaiaGpuEnvelope         ==
echo   == NO local NUCLEUS / Ollama boot    ==
echo   == lub-DUB                           ==
echo   ========================================
echo.
timeout /t 4 /nobreak >nul
