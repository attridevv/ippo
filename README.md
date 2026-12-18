# Ippo · 一歩

**Japanese, one step a day.** A personal Japanese tutor and JLPT coach: from your first あ to fluency.

- **Today:** a daily plan sized to your study time (reviews → new lessons → handwriting → listen & shadow → Sensei conversation → reading → immersion), active-time tracking, streaks.
- **Path:** Hiragana → Katakana → N5 → N4 → N3 → N2, with progress per stage and the JLPT sitting you'd be ready for at your pace.
- **Lessons + reviews:** kana, ~300 N5 words, ~100 kanji and 70+ grammar points, woven into one path and one spaced-repetition deck. Kana are typed in romaji; word readings are typed in romaji and turn into kana as you type.
- **Sensei:** Claude (Opus 5.5) as a tutor that knows your stage, your words, your kanji and your weak spots. Modes: Ask, Talk (corrects you as you go), Fix my Japanese, Quiz me, Reading. Furigana, speech output, Japanese speech input.
- **Mock test:** 25 questions in JLPT question styles (kanji reading, orthography, vocabulary in context, grammar, listening).
- **Stats:** heatmap, deck strength, accuracy, test history. Export/import backup.

Static site (no build) + one serverless function (`api/sensei.js`). All progress lives in the browser (`localStorage` key `ippo-v1`).

## Run locally

```bash
npm install
ANTHROPIC_API_KEY=sk-ant-... npm run dev   # http://localhost:4895
npm run check                              # validate the study content
node test/e2e.mjs /tmp/ippo-shots          # Playwright walk-through (desktop + mobile)
```

Everything except Sensei works without an API key.

### Sensei credentials

Put settings in `.env.local` (gitignored; `npm run dev` loads it):

```bash
ANTHROPIC_API_KEY=sk-ant-...       # API key (or run `ant auth login` locally)
SENSEI_PASSCODE=pick-something     # optional: Sensei asks for it (enter it in Settings)
SENSEI_BACKEND=claude-code         # optional, local only: answer through the `claude` CLI
                                   # on your Claude plan instead of API credit
```

With `SENSEI_BACKEND=claude-code`, `api/sensei.js` runs `claude -p` with no tools, no MCP servers and no saved session, in an empty temp folder, and with any API key removed from its environment, so it uses your Claude Code login.

## Deploy (Vercel)

`vercel --prod` from this folder. Set `ANTHROPIC_API_KEY` in the project's environment. Optionally set `SENSEI_PASSCODE` so only you can use the AI (enter the same passcode in Settings).

## Content

`src/data/vocab.js`, `src/data/kanji.js`, `src/data/grammar.js`: plain ES modules, easy to extend. `npm run check` validates shape, ids and readings.
