# PARENT ACK · Override “does not support custom API keys” · 2026-12-05

**Symptom:** Bad Request — *This model does not support custom API keys.*  
**Cause:** Composer was on a **Cursor-native** model (Claude/GPT/Ultra) while Override + key `ollama` was set. Native models refuse BYOK.

**Fix:** In the model picker, choose **`gaia-tissue-code:2026-12-05`** (OpenAI-compatible / custom), not Claude. Tip still `runtime/gaia-openai-base.txt`.
