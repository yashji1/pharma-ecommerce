# USK Pharma

React + Vite + Tailwind CSS website for USK Pharma.

## Development

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

## Automated pre-push review

This repo has a `pre-push` git hook (tracked in [`.githooks/`](.githooks/)) that runs an automated
Claude Code review on every push to `master`. It checks only for correctness bugs (logic errors,
crashes, broken behavior) and blocks the push if it finds one.

Since git does not track hook configuration automatically, enable it once per clone:

```bash
git config core.hooksPath .githooks
```

Requirements:
- [`@anthropic-ai/claude-code`](https://www.npmjs.com/package/@anthropic-ai/claude-code) installed globally and logged in (`npm i -g @anthropic-ai/claude-code`)

To skip the review for a single push (e.g. docs-only change): `git push --no-verify`.
