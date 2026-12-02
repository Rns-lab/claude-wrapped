# Claude Wrapped

## 🇮🇹 Guida rapida in italiano

Skill di [@pietropigaai](https://www.tiktok.com/@pietropigaai). Crea il tuo Wrapped di Claude: un video verticale da pubblicare su TikTok o Instagram, con i **tuoi** dati e il **tuo** nome.

### Cosa ti serve

- Un computer (non il telefono).
- [Claude Code](https://claude.com/claude-code), nel terminale oppure nella scheda **Code** dell'app desktop di Claude. La chat normale non basta.
- Di averlo già usato su quel computer: la skill riassume la cronologia che trova lì.
- [Node.js](https://nodejs.org) 18 o più recente.
- [Git](https://git-scm.com/downloads).
- Google Chrome aggiornato, per scaricare il video in MP4.

### Passaggi

**1. Installa.** Apri Claude Code e incolla questo messaggio:

```text
Installa la skill da https://github.com/Rns-lab/claude-wrapped nella cartella .claude/skills/claude-wrapped della mia home. Se mancano Node.js o Git, dimmi come installarli.
```

Claude ti chiede il permesso di eseguire i comandi: accetta.

**2. Apri una nuova chat** e scrivi (con il tuo nome):

```text
/claude-wrapped Chiamami Marco, in italiano
```

**3. Scarica il video.** Si apre una pagina nel browser. Premi **Scarica video**, lascia la scheda in primo piano per circa 40 secondi, poi premi **Salva il file**. Per salvare una singola schermata come immagine, toccala in fondo alla pagina.

**4. Pubblica** il video e tagga **@pietropigaai**.

### Se qualcosa non va

| Problema | Soluzione |
|---|---|
| `/claude-wrapped` non compare | Chiudi e riapri Claude Code, poi apri una nuova chat |
| La pagina non si apre da sola | Chiedi a Claude: "dimmi dov'è il file claude-wrapped e aprilo". È nella cartella `claude-wrapped` della tua home |
| La pagina si apre in un altro browser | Apri il file `.html` con Google Chrome |
| Il video è `.webm` invece di `.mp4` | Usa Google Chrome aggiornato |
| "No history" o numeri a zero | Su quel computer non c'è cronologia di Claude Code per l'anno |
| I numeri sembrano bassi | Claude Code di base cancella le sessioni dopo 30 giorni. Vedi sotto |

### Prima di pubblicare

Nessuna schermata mostra i tuoi prompt, i nomi dei progetti o i titoli delle chat. I **nomi delle skill e dei comandi** invece compaiono: guarda il video prima di postarlo.

La cronologia viene letta sul tuo computer. La pagina scarica solo un font da Google Fonts.

### Aggiornare

```text
Aggiorna la skill claude-wrapped con git pull
```

### Per avere l'anno completo la prossima volta

Aggiungi `"cleanupPeriodDays": 400` a `.claude/settings.json` nella tua home, oppure chiedi a Claude di farlo.

---

## English

Your year with Claude as a 38-second vertical film, made to be posted. Type `/claude-wrapped` in Claude Code: the history already on your computer becomes ten animated scenes in black and white. Press **Save video**, wait for the recording, then **Save the file** for a 1080x1920 MP4 with sound, or tap any frame to save it as PNG.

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

MIT, see [LICENSE](LICENSE). Skill by [@pietropigaai](https://www.tiktok.com/@pietropigaai). History reader by Nate Herk. Type is [Archivo](https://fonts.google.com/specimen/Archivo).
