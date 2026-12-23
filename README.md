# USK Pharma

E-commerce site for USK Pharma: React + Vite + Tailwind CSS frontend, Express API, Postgres (Neon).
Customers add medicines to a cart and place cash-on-delivery orders, which are stored in Postgres.

## Project layout

| Path | What it is |
|---|---|
| `src/` | React frontend (pages, components, cart context in `src/context/`) |
| `server/` | Express API (`app.js`), routes, database pool, schema and setup script |
| `api/index.js` | Vercel serverless entry that serves the Express app at `/api/*` |
| `shared/` | Code and data used by both sides: `catalog.json` (products and prices) and `pricing.js` |

## First-time setup

This repo is linked to the Neon project `dry-mountain-40410852` (config in `neon.ts`).

1. Install the Neon CLI and sign in: `npm i -g neon@latest`, then `neon login`.
2. Pull the database credentials into `.env.local`: `neon env pull`.
3. Put `ADMIN_API_KEY` in `.env` (see `.env.example`). Keep it out of `.env.local`, which `neon env pull` rewrites.
4. Create the tables and load the products:

```bash
npm install
npm run db:setup
```

Both `.env` and `.env.local` are git-ignored, and the scripts read both.

Re-run `npm run db:setup` whenever you change `shared/catalog.json` (it updates names and prices; stock is kept).

## Development

```bash
npm run dev
```

This starts the site on http://localhost:5173 and the API on http://localhost:4000 (Vite forwards `/api` to it).

## API

| Method | Path | Purpose |
|---|---|---|
| `GET` | `/api/health` | Checks the API can reach the database |
| `POST` | `/api/orders` | Place an order. Prices and stock are checked on the server |
| `GET` | `/api/orders/:id` | Order details for the confirmation page |
| `GET` | `/api/admin/orders` | List orders (needs `x-admin-key` header) |
| `PATCH` | `/api/admin/orders/:id` | Change status; cancelling returns items to stock (needs `x-admin-key`) |

Orders can be viewed and managed in the browser at `/admin/orders`.

## Changing products or prices

Edit `shared/catalog.json` (prices are in rupees), then run `npm run db:setup`. Product photos are mapped by slug in `src/data/products.js`.

## Deploying

Vercel deploys on every push to `master`. Set `DATABASE_URL` and `ADMIN_API_KEY` in the Vercel project's environment variables.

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
