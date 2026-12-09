# CASCADE local pull — Willis WAN mirror → polaris/eastgate depot + plasmidBin
# Shared beardog genetic: vertical (GitHub→Willis→local) + lateral (gates follow Willis)
param(
  [string]$WillisHost = "170.64.190.68",
  [string]$SshKey = "$env:USERPROFILE\.ssh\id_ed25519_vps",
  [string]$RemoteBin = "/home/gaia/tower/bin",
  [string]$RemoteDepot = "/opt/Gaia/depot/ecoprimal-nucleus",
  [switch]$AlsoRefreshPlasmid,
  [switch]$FromGitHub
)

$ErrorActionPreference = "Stop"
$Root = Split-Path -Parent (Split-Path -Parent $MyInvocation.MyCommand.Path)
if (-not (Test-Path (Join-Path $Root "depot"))) { $Root = (Get-Location).Path }

$LinuxDepot = Join-Path $Root "depot\ecoprimal-nucleus\linux-x86_64"
$WinDepot = Join-Path $Root "depot\ecoprimal-nucleus\windows-x86_64"
$CascadeLaw = Join-Path $Root "data\zk-public\nucleus-cascade.json"
New-Item -ItemType Directory -Force -Path $LinuxDepot | Out-Null

function Invoke-Ssh([string]$cmd) {
  & ssh -i $SshKey -o BatchMode=yes -o IdentitiesOnly=yes "root@$WillisHost" $cmd
}

if ($FromGitHub) {
  Write-Host "pull linux pack from GitHub release (fallback)" -ForegroundColor Cyan
  $tag = (gh release list -R protoKarya/Gaia --limit 20 | Select-String "ecoprimal-nucleus-cascade-" | Select-Object -First 1)
  if (-not $tag) { throw "no cascade release on GitHub" }
  # parse tag token
  $tagName = ($tag.ToString() -split "\s+")[2]
  if (-not $tagName) { $tagName = ($tag.ToString() -split "\s+")[0] }
  $tmp = Join-Path $env:TEMP "nucleus-cascade-local"
  New-Item -ItemType Directory -Force -Path $tmp | Out-Null
  Push-Location $tmp
  gh release download $tagName -R protoKarya/Gaia --pattern "ecoprimal-nucleus-linux-x86_64-*.zip" --pattern "nucleus-cascade.json" --clobber
  $zip = Get-ChildItem "ecoprimal-nucleus-linux-x86_64-*.zip" | Select-Object -First 1
  Expand-Archive -Force $zip.FullName -DestinationPath (Join-Path $tmp "unpack")
  Copy-Item -Force (Join-Path $tmp "unpack\*") $LinuxDepot
  if (Test-Path "nucleus-cascade.json") { Copy-Item -Force "nucleus-cascade.json" $CascadeLaw }
  Pop-Location
} else {
  Write-Host "pull from Willis $WillisHost ($RemoteBin + depot)" -ForegroundColor Cyan
  # law + linux depot mirror from Willis
  scp -i $SshKey -o BatchMode=yes -o IdentitiesOnly=yes "root@${WillisHost}:/opt/Gaia/data/zk-public/nucleus-cascade.json" $CascadeLaw 2>$null
  scp -i $SshKey -o BatchMode=yes -o IdentitiesOnly=yes "root@${WillisHost}:${RemoteBin}/*" $LinuxDepot
  # if Willis has depot zips, grab latest
  $remoteZips = Invoke-Ssh "ls -1t $RemoteDepot/ecoprimal-nucleus-linux-x86_64-*.zip 2>/dev/null | head -1"
  if ($remoteZips) {
    $zipName = $remoteZips.Trim()
    $localZip = Join-Path (Join-Path $Root "depot\ecoprimal-nucleus") (Split-Path $zipName -Leaf)
    scp -i $SshKey -o BatchMode=yes -o IdentitiesOnly=yes "root@${WillisHost}:$zipName" $localZip
    Write-Host "zip ← $zipName" -ForegroundColor Green
  }
}

$bins = Get-ChildItem $LinuxDepot -File | Where-Object { $_.Extension -notin ".json", ".md", ".zip" }
Write-Host ("linux depot: {0} files · {1:N1} MB" -f $bins.Count, (($bins | Measure-Object Length -Sum).Sum / 1MB)) -ForegroundColor Green

if ($AlsoRefreshPlasmid) {
  $plasmid = Join-Path $Root "plasmidBin\primals"
  $alt = Join-Path $Root "primals\biomeOS\plasmidBin\primals"
  if (Test-Path $alt) { $plasmid = $alt }
  New-Item -ItemType Directory -Force -Path $plasmid | Out-Null
  # Windows local gates prefer windows depot; linux bins go under linux-musl / target folder
  $linuxPlasmid = Join-Path $plasmid "x86_64-unknown-linux-gnu"
  New-Item -ItemType Directory -Force -Path $linuxPlasmid | Out-Null
  Copy-Item -Force (Join-Path $LinuxDepot "*") $linuxPlasmid
  if (Test-Path $WinDepot) {
    Get-ChildItem $WinDepot -File | Where-Object { $_.Extension -in ".exe", "" -or $_.Name -match "NUCLEUS|README" } | ForEach-Object {
      try {
        Copy-Item -Force $_.FullName (Join-Path $plasmid $_.Name) -ErrorAction Stop
      } catch {
        Write-Host ("LOCK  {0} — re-run when primal stopped" -f $_.Exception.Message) -ForegroundColor Yellow
      }
    }
  }
  Write-Host "plasmid refreshed → $plasmid (+ linux gnu subdir)" -ForegroundColor Cyan
}

# receipt
$receipt = [ordered]@{
  ts = (Get-Date).ToUniversalTime().ToString("o")
  from = if ($FromGitHub) { "github" } else { "willis:$WillisHost" }
  linux_count = $bins.Count
  linux_depot = $LinuxDepot
  law = "shared beardog genetic · vertical cascade · lateral gate follow"
}
$receiptPath = Join-Path $Root "data\neutron\nucleus-cascade-local-pull.json"
$receipt | ConvertTo-Json | Set-Content -Encoding utf8 $receiptPath
Write-Host "receipt → $receiptPath"
Write-Host "LOCAL_PULL_OK"
