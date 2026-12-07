# Gaia MACM fan bridge — apply C:\ProgramData\Gaia\fan-target.json via Afterburner shared memory.
# Persistent (chair thin). Gaia owns fan %; nvidia-smi owns watts. CREATE_NO_WINDOW parent.
$ErrorActionPreference = 'Continue'
$FanPath = 'C:\ProgramData\Gaia\fan-target.json'
$StatusPath = 'C:\ProgramData\Gaia\macm-fan-status.json'
$AbExe = 'C:\Program Files (x86)\MSI Afterburner\MSIAfterburner.exe'

Add-Type -TypeDefinition @"
using System;
using System.IO.MemoryMappedFiles;
using System.Runtime.InteropServices;

public static class GaiaMacm {
  const uint COMMAND_FLUSH = 0x00AB0001;
  const uint FLAG_FAN = 0x00000008;
  const uint FAN_AUTO = 0x00000001;
  const uint SIG_MACM = 0x4D41434D; // 'MACM'

  [DllImport("kernel32.dll", SetLastError=true)]
  static extern IntPtr OpenMutex(uint access, bool inherit, string name);
  [DllImport("kernel32.dll")] static extern bool ReleaseMutex(IntPtr h);
  [DllImport("kernel32.dll")] static extern uint WaitForSingleObject(IntPtr h, uint ms);
  [DllImport("kernel32.dll")] static extern bool CloseHandle(IntPtr h);
  const uint MUTEX_ALL = 0x1F0001;
  const uint WAIT_OK = 0;

  public static string ApplyFan(int pct) {
    pct = Math.Max(0, Math.Min(100, pct));
    IntPtr mtx = OpenMutex(MUTEX_ALL, false, "Global\\Access_MACMSharedMemory");
    bool locked = false;
    try {
      if (mtx != IntPtr.Zero) {
        locked = WaitForSingleObject(mtx, 500) == WAIT_OK;
      }
      using (var mmf = MemoryMappedFile.OpenExisting("MACMSharedMemory", MemoryMappedFileRights.ReadWrite))
      using (var acc = mmf.CreateViewAccessor(0, 0, MemoryMappedFileAccess.ReadWrite)) {
        uint sig = acc.ReadUInt32(0);
        if (sig != SIG_MACM) return "bad_sig=" + sig.ToString("X");
        uint ver = acc.ReadUInt32(4);
        uint headerSize = acc.ReadUInt32(8);
        uint numGpu = acc.ReadUInt32(12);
        uint entrySize = acc.ReadUInt32(16);
        uint master = acc.ReadUInt32(20);
        if (numGpu == 0 || entrySize == 0) return "no_gpu_entries";
        if (master >= numGpu) master = 0;
        long entryOff = headerSize + master * entrySize;
        uint flags = acc.ReadUInt32(entryOff + 0);
        if ((flags & FLAG_FAN) == 0) return "fan_not_controllable flags=" + flags.ToString("X");
        int fanOff = (int)entryOff + 52;
        int fanFlagsOff = (int)entryOff + 56;
        acc.Write(fanOff, (uint)pct);
        uint fanFlags = acc.ReadUInt32(fanFlagsOff);
        fanFlags &= ~FAN_AUTO; // manual
        acc.Write(fanFlagsOff, fanFlags);
        acc.Write(32, COMMAND_FLUSH);
        return "ok fan=" + pct + " ver=0x" + ver.ToString("X") + " hdr=" + headerSize;
      }
    } catch (Exception ex) {
      return "err " + ex.GetType().Name + ": " + ex.Message;
    } finally {
      if (locked && mtx != IntPtr.Zero) ReleaseMutex(mtx);
      if (mtx != IntPtr.Zero) CloseHandle(mtx);
    }
  }
}
"@ -ErrorAction Stop

function Ensure-Afterburner {
  if (-not (Get-Process MSIAfterburner -ErrorAction SilentlyContinue)) {
    if (Test-Path $AbExe) {
      Start-Process -FilePath $AbExe -WindowStyle Minimized
      Start-Sleep 3
    }
  }
}

function Read-FanTarget {
  if (-not (Test-Path $FanPath)) { return $null }
  try {
    $j = Get-Content -Raw $FanPath | ConvertFrom-Json
    return [int]$j.fan_target_pct
  } catch { return $null }
}

$last = -1
Ensure-Afterburner
while ($true) {
  Ensure-Afterburner
  $t = Read-FanTarget
  if ($null -ne $t) {
    # re-apply every ~8s even if unchanged (AB / driver sometimes drifts auto)
    $force = (([int][double]::Parse((Get-Date -UFormat %s))) % 8 -eq 0)
    if ($t -ne $last -or $force) {
      $r = [GaiaMacm]::ApplyFan($t)
      $last = $t
      @{ ok = ($r -like 'ok*'); result = $r; target = $t; ts = [int][double]::Parse((Get-Date -UFormat %s)); plane = 'macm_persist' } |
        ConvertTo-Json -Compress | Set-Content -Path $StatusPath -Encoding utf8
    }
  }
  Start-Sleep -Seconds 2
}
