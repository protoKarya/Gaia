# Forgejo / GitHub / wide AI tools · plug GaiaIDE+MCP in · 2026-12-07

How the FULL AI IDE + MCP stack rides our absorb loop and talks to the rest of the agent world.

## 1. Our forges (already live)

| Remote | URL | Role |
|---|---|---|
| `origin` | `git@github.com:protoKarya/Gaia.git` | public / Willis pull / CI-capable |
| `eastgate` | `http://192.168.4.248:3000/gaia/Gaia.git` | LAN Forgejo (brain absorb) |
| `forge-103` | `http://192.168.4.103:3000/gaia/Gaia.git` | alt eastGate forge |
| `forge-gaia` | `https://forge.primals.eco/gaia/Gaia.git` | WAN Forgejo face |
| `origin-shadow` | `https://origin.cursor.com/ecoprimal/Gaia.git` | Cursor Origin mirror |

**Absorb law (unchanged):**  
desk commit → `git push origin` (+ `eastgate`/`forge-gaia` as needed) → Forgejo hooks / Willis clone → eastGate `/opt/Gaia` → biomegate HEART.

IDE never bypasses git. Agents edit → human/Cline approve → push closes the loop.

## 2. Two layers every modern AI stack uses

```
┌─ Layer A · instructions (git-tracked) ─────────────────────┐
│  AGENTS.md     = vendor-neutral law (Cline/Kilo/OpenCode/  │
│                  Aider/Codex/Copilot/Zed all read this)    │
│  .cursor/rules = Cursor over-agent (keep)                  │
│  .continue/rules · CLAUDE.md · .aider.conf.yml = adapters  │
└────────────────────────────────────────────────────────────┘
┌─ Layer B · tools (MCP / CLI) ──────────────────────────────┐
│  squirrel + gaia-hands     = organism senses / file hands  │
│  forgejo-mcp (new)         = issues/PRs/releases on forge  │
│  gh / forgejo API          = PR comment / review from CI   │
│  ATOMIC :7780              = mouth for ALL local agents    │
└────────────────────────────────────────────────────────────┘
```

Bare Ollama does **not** speak MCP. Cline / Kilo / OpenCode / Continue / Cursor wrap the model and call tools.

## 3. Wide-world tool matrix → Gaia tip

| Tool | How it plugs in | Gaia action |
|---|---|---|
| **Cline / Kilo** (VS Code) | OpenAI base → ATOMIC · MCP → squirrel+gaia | DONE (desk) |
| **Continue** | FIM only · optional MCP | DONE · 1.5b FIM |
| **Aider** | `OPENAI_API_BASE=:7780/v1` · reads `AGENTS.md` via conf | HAVE wrapper · point conf at AGENTS |
| **OpenCode** | `opencode.json` → ATOMIC · project MCP | HAVE · add repo MCP block |
| **Cursor Ultra** | BIG BROTHER turbo only | DONE · free lane local |
| **Cursor Origin** | `origin-shadow` remote | mirror absorb · not mouth |
| **Claude Code / Codex / Gemini CLI** | read `AGENTS.md` (+ CLAUDE.md shim) | seed AGENTS law · optional later |
| **GitHub Copilot** | cloud leash | **OFF** house law |
| **forgejo-mcp** ([jerdog/forgejo-mcp](https://github.com/jerdog/forgejo-mcp)) | stdio MCP → Forgejo `/api/v1` | **ADD** next — issues/PRs from Cline |
| **gh** (installed) | GitHub PRs/reviews | desk PR helpers · Cline CLI review sample |
| **Cline CLI in Actions** | headless PR review → comment | **ADD** on self-hosted runner → ATOMIC/coliseum |
| **Forgejo Actions** | same as GHA, self-hosted by nature | prefer over GitHub-hosted (LAN mouth) |
| **WAN tip** | `https://ai.primals.eco/v1` | campus agents once `/models` is JSON |

## 4. Work it into Forgejo/GitHub — concrete sequence

### A. Desk (now)
1. One `AGENTS.md` law block: mouths, MCP, FREE lane, absorb remotes, tip tag.
2. Thin adapters (don’t fork rules 5×):
   - `.continue/rules/00-gaia.md` → “see AGENTS.md”
   - `.aider.conf.yml` → `read: [AGENTS.md]`
   - OpenCode / Cline pick up AGENTS natively or via handoff paste
3. MCP: keep squirrel+gaia; add **forgejo-mcp** pointed at `http://192.168.4.248:3000` (token in personal store, never repo).

### B. Forge absorb (already)
4. Push tip → origin + eastgate (existing loop).
5. Optional: Forgejo topic/label `gaia-ide` on PRs that change `IDE/` or `.vscode/mcp.json`.

### C. CI / wider world (next execute)
6. **Self-hosted Forgejo runner** on biomegate or chair (sees `:7780` / coliseum).
7. Workflow (Forgejo first, mirror to GitHub if wanted):
   - `pull_request` → job `review` (read-only) runs **Cline CLI** or OpenCode plan against ATOMIC
   - MCP allowlist: `gaia.read_*` + `squirrel.membrane_counts` + forgejo read tools — **no write MCP in CI**
   - job `post` writes review comment with bot token (split perms like Cline’s GHA sample)
8. GitHub Actions: only if runner can reach mouth (self-hosted) — **never** ship `OPENAI_API_KEY` cloud for house PRs.
9. Publish tip cards + `FULL_AI_IDE_MCP_EVOLVE` via RSS / gut so WAN rooms see law.

## 5. What NOT to do
- Don’t put Forgejo/GitHub tokens in git.
- Don’t run agent YOLO with write MCP in CI.
- Don’t make Copilot / Cloudflare MCP the bridge “to the world.”
- Don’t invent a second mouth — ATOMIC / coliseum / `ai.primals.eco` layers already exist.
- Don’t add `.github` cloud-only workflows that can’t see LAN mouth.

## 6. First files to touch when we EXECUTE
| Path | Why |
|---|---|
| `AGENTS.md` | vendor-neutral hub (upgrade Grok stub → Gaia law) |
| `.vscode/mcp.json` + Cline MCP | add forgejo-mcp |
| `IDE/ready/forgejo-mcp.txt` | tip: URL + env + token store key |
| `.forgejo/workflows/local-ai-pr-review.yml` | self-hosted Cline/OpenCode review |
| `wateringHole/handoffs/FULL_AI_IDE_MCP_EVOLVE_2026-12-07.md` | link this board as Tier 2.5 |

## Sources
- House loop: `LOOP_CLOSED_LOCAL_WILLIS_GITHUB_EAST_BIOME_2026-12-07.md`
- Cline CLI PR review (GHA pattern → adapt Forgejo)
- forgejo-mcp (Gitea/Forgejo `/api/v1`)
- ForgeKit / AGENTS.md hub pattern (one law → many hosts)
- Reddit local stack: Ollama + Continue/Cline + MCP git/fetch tools
