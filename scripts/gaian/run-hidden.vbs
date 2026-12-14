' Silent launcher for ScheduledTask PowerShell — no console flash.
' Usage: wscript.exe //B //nologo run-hidden.vbs <path-to.ps1> [args...]
Option Explicit
Dim sh, cmd, i, a
If WScript.Arguments.Count < 1 Then WScript.Quit 1
Set sh = CreateObject("WScript.Shell")
cmd = "powershell.exe -NoProfile -NonInteractive -ExecutionPolicy Bypass -WindowStyle Hidden -File """ & WScript.Arguments(0) & """"
For i = 1 To WScript.Arguments.Count - 1
  a = WScript.Arguments(i)
  If InStr(a, " ") > 0 Then a = """" & a & """"
  cmd = cmd & " " & a
Next
' 0 = hidden window, False = do not wait
sh.Run cmd, 0, False
WScript.Quit 0
