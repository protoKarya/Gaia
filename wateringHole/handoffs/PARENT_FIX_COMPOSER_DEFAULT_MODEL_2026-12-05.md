# PARENT FIX · “does not support custom API keys” · 2026-12-05

**Cause:** `featureModelConfigs.composer.defaultModel` was **`default`** (routes to Claude) while `useOpenAIKey=true` + Override tip. Claude rejects BYOK → Bad Request.

**Fix applied:** force `defaultModel` = `gaia-tissue-code:2026-12-05`, populate `availableAPIKeyModels`, tip `https://silver-files-repair.loca.lt/v1` (NW 59).

**Kevin:** Reload Window → confirm picker shows **gaia-tissue-code:2026-12-05** (not Auto/Claude) → `Reply exactly: GREEN`.
