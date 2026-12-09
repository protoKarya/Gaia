Write-Host ("C free: {0:N1} GB" -f ((Get-PSDrive C).Free / 1GB))
Write-Host 'Steam:'
Get-Process steam -ea 0 | Select-Object Id, ProcessName | Format-Table -AutoSize
Write-Host 'NUCLEUS-ish:'
Get-Process -ea 0 | Where-Object { $_.ProcessName -match 'biomeos|gaia_gate|plasmid|songBird|webpi' } |
  Select-Object Id, ProcessName | Format-Table -AutoSize
Write-Host 'fossil kept:'
$root = 'C:\Users\mokke\Desktop\Gaia\fossilRecord\crush-2026-12-03'
Get-ChildItem $root -Recurse -File -Force -ea 0 | Sort-Object Length -Descending | Select-Object -First 12 |
  ForEach-Object {
    $rel = $_.FullName.Substring($root.Length + 1)
    Write-Host ("{0,8:N1} MB  {1}" -f ($_.Length / 1MB), $rel)
  }
$p1 = 'C:\Users\mokke\Desktop\Gaia\data\gut\crush-cdrive-report.json'
$p2 = 'C:\Users\mokke\Desktop\Gaia\data\gut\crush-cdrive-report-phase2.json'
Write-Host '--- phase2 ---'
if (Test-Path $p2) { Get-Content $p2 -Raw }
# rewrite clean combined report
$combined = [ordered]@{
  ts = (Get-Date).ToUniversalTime().ToString('o')
  host = $env:COMPUTERNAME
  c_free_before_gb = 90.946
  c_free_after_gb  = [math]::Round((Get-PSDrive C).Free / 1GB, 3)
  reclaimed_gb     = [math]::Round(((Get-PSDrive C).Free / 1GB) - 90.946, 3)
  phases = @(
    'temp>2d crush (blind-librarian 16GB, cargo-tools, converge, atlas-look…)'
    'downloads dedup + ISO fossilize'
    'bak stamps + redox-archive-259 + eaten archaeology fossilize'
    'cargo debug delete (biomeOS/swarm/webb/bingo/hud)'
    'phase2: leftover temp scrap + crush regenerable gut clone mirrors after FOSSIL_CLONE_INDEX'
  )
  kept_fossil = @('ubuntu ISO', 'biomeos.bak stamps', 'archaeology', 'FOSSIL_CLONE_INDEX.json')
  untouched = @('Steam', 'live plasmidBin/NUCLEUS', 'Ollama models', 'cargo release bins')
  fossil_dir = $root
  law = 'dedup · crush · fossilize'
}
$out = 'C:\Users\mokke\Desktop\Gaia\data\gut\crush-cdrive-FINAL.json'
$combined | ConvertTo-Json -Depth 4 | Set-Content $out -Encoding utf8
Write-Host ("FINAL → {0}" -f $out)
