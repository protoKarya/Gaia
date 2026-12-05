# Windows twin of crates/gaia-ide/scripts/fetch-vendor.sh
$ErrorActionPreference = 'Stop'
$DEST = if ($args[0]) { $args[0] } elseif ($env:GAIA_IDE_VENDOR) { $env:GAIA_IDE_VENDOR } else {
  Join-Path $env:USERPROFILE '.local\share\gaia-ide\vendor'
}
$MONACO='0.52.2'; $XTERM='5.5.0'; $FIT='0.10.0'
$work = Join-Path $env:TEMP "gaia-ide-vendor-$(Get-Random)"
New-Item -ItemType Directory -Force -Path $work | Out-Null
Push-Location $work
try {
  npm pack --silent "monaco-editor@$MONACO" "@xterm/xterm@$XTERM" "@xterm/addon-fit@$FIT" | Out-Null
  New-Item -ItemType Directory -Force -Path monaco,xterm,fit | Out-Null
  tar -xzf "monaco-editor-$MONACO.tgz" -C monaco --strip-components=1
  tar -xzf "xterm-xterm-$XTERM.tgz" -C xterm --strip-components=1
  tar -xzf "xterm-addon-fit-$FIT.tgz" -C fit --strip-components=1
  $new = "$DEST.new"
  Remove-Item -Recurse -Force $new -EA SilentlyContinue
  New-Item -ItemType Directory -Force -Path "$new\monaco","$new\xterm" | Out-Null
  Copy-Item -Recurse "monaco\min\vs" "$new\monaco\vs"
  Copy-Item "monaco\LICENSE" "$new\monaco\LICENSE"
  Copy-Item "xterm\lib\xterm.js","xterm\css\xterm.css" "$new\xterm\"
  Copy-Item "fit\lib\addon-fit.js" "$new\xterm\"
  Copy-Item "xterm\LICENSE" "$new\xterm\LICENSE"
  "monaco-editor $MONACO`n@xterm/xterm $XTERM`n@xterm/addon-fit $FIT`nfetched $(Get-Date -AsUTC -Format o)" |
    Set-Content "$new\VERSIONS" -Encoding UTF8
  if (Test-Path $DEST) { Remove-Item -Recurse -Force $DEST }
  New-Item -ItemType Directory -Force -Path (Split-Path $DEST) | Out-Null
  Move-Item $new $DEST
  Write-Host "vendored → $DEST"
} finally { Pop-Location; Remove-Item -Recurse -Force $work -EA SilentlyContinue }
