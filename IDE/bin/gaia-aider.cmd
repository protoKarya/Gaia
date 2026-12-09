@echo off
set OPENAI_API_BASE=http://127.0.0.1:7780/v1
set OPENAI_API_KEY=ollama
set OPENAI_MODEL=gaia-tissue-code:2026-12-07
aider --model openai/gaia-tissue-code:2026-12-07 %*