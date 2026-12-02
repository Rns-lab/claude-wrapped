# Claude Wrapped

Your year with Claude, as a story you tap through. Type `/claude-wrapped` in Claude Code and the history already on your computer becomes a page: hours, top model, projects, skills, your biggest day, the receipts, a Claude personality and a 1080x1920 share card.

Unofficial fan project, not affiliated with Anthropic or Spotify.

## Install

Needs [Claude Code](https://claude.com/claude-code) and Node 18 or newer.

```bash
git clone https://github.com/Rns-lab/claude-wrapped ~/.claude/skills/claude-wrapped
```

Then type `/claude-wrapped` in a new chat. Without Claude:

```bash
node ~/.claude/skills/claude-wrapped/scripts/wrapped.mjs
```

| Option | Effect |
|---|---|
| `--year 2025` | wrap an earlier year |
| `--name Alex` | name on the cover and card |
| `--lang it` | Italian (default follows `$LANG`) |
| `--chat <zip>` | add your claude.ai data export |
| `--safe` | no prompt text, project names or chat titles |
| `--include-automated` | count Agent SDK sessions too |
| `--out <dir>` | default `~/claude-wrapped/` |
| `--no-open` | do not open the browser |

## What changed from the original

Built on [nateherkai/claude-wrapped](https://github.com/nateherkai/claude-wrapped) by Nate Herk (MIT). The history reader is theirs, with these changes:

- **Automated sessions are skipped.** Memory plugins and Agent SDK scripts write transcripts that look like your prompts and can multiply your numbers.
- **`/stats` daily totals are left out**, because they mix automated runs in with yours.
- **Bare `/model` or `/clear` is no longer "your first prompt of the year".**
- **`--safe` mode** for pages you want to share.
- **English and Italian.**
- **New page:** Dark Matte and White Matte themes, a notch-style control bar, an activity pixel grid, a month-by-month chapter, and an "All" view with every chapter on one page.
- **Publishes as a Claude Artifact**, share card included.
- **Tests.**

## Privacy

Everything runs on your computer and the script makes no network calls. The full page shows your first prompt, project folder names and longest chat title. The share card shows none of them. If you ask Claude to publish an Artifact, the page is uploaded to your claude.ai account as a private artifact; the skill builds it with `--safe` unless you say otherwise.

## Full year next time

Claude Code deletes old sessions after 30 days by default. To keep more, add to `~/.claude/settings.json`:

```json
{ "cleanupPeriodDays": 400 }
```

## Credits and license

MIT, see [LICENSE](LICENSE). Scanner by Nate Herk. The look is inspired by [Pulsar](https://github.com/juliendesigncraft/pulsar) by juliendesigncraft; no Pulsar code or assets are included.
