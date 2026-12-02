---
name: claude-wrapped
description: Use when someone says "claude wrapped", "/claude-wrapped", "my year with Claude", "il mio anno con Claude", or asks for a Spotify Wrapped style recap of how they used Claude. Reads the local Claude Code history (plus an optional claude.ai export), builds an animated 9:16 black and white film with MP4 and PNG export for Instagram, and can publish it as a private Claude Artifact.
argument-hint: [--year 2026] [--name Alex] [--lang en|it] [--chat <export zip>] [--safe]
---

# Claude Wrapped

## Run it

1. `node --version` must be 18 or newer. If missing, point to nodejs.org and stop.
2. Pick `--lang it` if the user writes Italian, otherwise `--lang en`. The name appears on the film: pass `--name` with what they like to be called. If they did not say and you do not know, ask them once before running. Never use the name of the skill's author.
3. A claude.ai export is optional (`--chat <zip, folder or conversations.json>`). If they say they downloaded it but give no path, find the newest `data-*.zip` in Downloads, name it, and confirm before reading it.
4. Run:

   ```bash
   node "<this skill folder>/scripts/wrapped.mjs" --lang en
   ```

   This opens the page in their browser. stdout is the page path. Files go to `~/claude-wrapped/` (`--out <dir>` changes it). Large histories take a minute or two.
5. Tell them: press **Save video** (Italian: **Scarica video**), keep the tab in front for about 40 seconds, then press **Save the file** (**Salva il file**) to get the MP4, or tap a frame for a PNG. Skill names appear on screen, so they should look before posting. Give their hours and top model without spoiling the personality. Relay any "Skipped N automated sessions" line.
6. If `coverage.partial` is true in the JSON, say the history starts on `coverage.codeFirstDay`, and that `"cleanupPeriodDays": 400` in `~/.claude/settings.json` keeps a full year. Do not edit their settings unless asked.

## Publish as an Artifact

Only when they ask for an artifact or a link, and the Artifact tool is available.

1. Build with `--safe`. It removes the first prompt, project names, chat titles, MCP servers, subagent types and `plugin:skill` names. Leave `--safe` out only if they ask for the full version.
2. Read the JSON next to the page and check nothing sensitive is left (skill and command names are still listed).
3. Publish `claude-wrapped-<year>[-safe].artifact.html` (the `.artifact.html` file, not the `.html` one) with `capabilities: {"downloads": true}` so video and frames can be saved. It starts private.

## What is counted

- Sessions started through the Agent SDK (memory observers, bots, scripts) are skipped. `--include-automated` counts them.
- `stats-cache.json` daily totals mix in automated runs, so they only count with `--include-automated`.
- Built-in commands typed alone (`/model`, `/clear`) are not prompts.
- Hours are wall-clock time with gaps over 10 minutes removed.
- API value uses list prices hardcoded in `scripts/wrapped.mjs`; it is an estimate, not what a subscriber pays. Update the table when prices change.
- "please", "thank you" and the other receipts are matched in English only.

## Privacy

Reads `~/.claude/projects/**.jsonl`, `history.jsonl`, `stats-cache.json` (or `CLAUDE_CONFIG_DIR`) and the export you point it at. The script makes no network calls.

## Files

- `scripts/`: scanner and stats (Node, no dependencies).
- `assets/template.html`: scenes, player, sound and export, all drawn on one canvas. Open it unfilled to see sample data. Text, project names and prompts from the history must never be drawn on a frame.
- `test/`: `node --test test/*.test.mjs`
