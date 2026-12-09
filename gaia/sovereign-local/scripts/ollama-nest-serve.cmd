@echo off
REM Portable nest serve — prefers OLLAMA_MODELS env, else N:\ollama\models, else %USERPROFILE%\.ollama\models
if "%OLLAMA_MODELS%"=="" (
  if exist "N:\ollama\models" (
    set OLLAMA_MODELS=N:\ollama\models
  ) else (
    set OLLAMA_MODELS=%USERPROFILE%\.ollama\models
  )
)
set OLLAMA_HOST=127.0.0.1:11434
where ollama >nul 2>&1
if %ERRORLEVEL%==0 (
  ollama serve
  goto :eof
)
if exist "%LOCALAPPDATA%\Programs\Ollama\ollama.exe" (
  "%LOCALAPPDATA%\Programs\Ollama\ollama.exe" serve
  goto :eof
)
echo ollama.exe not found
exit /b 2
