# Claude Wrapped

Your year with Claude as a 38-second vertical film, made to be posted. Type `/claude-wrapped` in Claude Code: the history already on your computer becomes ten animated scenes in black and white. Press **Save video** for a 1080x1920 MP4 with sound, or tap any frame to save it as PNG.

Unofficial fan project, not affiliated with Anthropic or Spotify.

![The ten scenes, with sample data](docs/preview.jpg)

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
| `--safe` | also strip prompts, project names and chat titles from the files |
| `--include-automated` | count Agent SDK sessions too |
| `--out <dir>` | default `~/claude-wrapped/` |
| `--no-open` | do not open the browser |

## Scenes

The year assembles itself, a drum of your genres, models and skills, your hours, tokens, active days and streak, your top model, most used skills, your peak hour, your Claude personality, and a final summary card.

Video is recorded by your browser, so there is nothing else to install. Current Chrome and Safari make MP4; other browsers may only make WebM. Keep the tab in front while it records.

## What changed from the original

Built on [nateherkai/claude-wrapped](https://github.com/nateherkai/claude-wrapped) by Nate Herk (MIT). The history reader is theirs, with these changes:

- **Automated sessions are skipped.** Memory plugins and Agent SDK scripts write transcripts that look like your prompts and can multiply your numbers.
- **`/stats` daily totals are left out**, because they mix automated runs in with yours.
- **Bare `/model` or `/clear` is no longer "your first prompt of the year".**
- **New animated page**, drawn on one canvas, with video and PNG export.
- **Every frame is safe to post:** no prompt text, project names or chat titles on screen.
- **English and Italian**, and tests.

## Privacy

The history is read on your computer and the script makes no network calls. The page loads one font from Google Fonts. No frame shows prompt text, project names or chat titles; skill and command names do appear, so look before you post. The HTML and JSON files still contain your data, including project names unless you use `--safe`. If you ask Claude to publish an Artifact, the page is uploaded to your claude.ai account as a private artifact, built with `--safe`.

## Full year next time

Claude Code deletes old sessions after 30 days by default. To keep more, add to `~/.claude/settings.json`:

```json
{ "cleanupPeriodDays": 400 }
```

## Credits and license

MIT, see [LICENSE](LICENSE). History reader by Nate Herk. Type is [Archivo](https://fonts.google.com/specimen/Archivo).
