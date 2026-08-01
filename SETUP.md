# AI Wiki – setup

Personal knowledge graph + wiki for the AI field. See [`CONTEXT.md`](./CONTEXT.md) for product intent.

## Prerequisites

- Node.js 18+
- A [Convex](https://convex.dev) account (created on first `npm run dev`)

## Quick start

```bash
cd ai-wiki
npm install
npm run dev
```

This starts Convex and the Vite dev server together. Open the URL shown in the terminal (usually `http://localhost:5173`).

## OpenAI API key (AI ingest)

AI research and staging drafts require an OpenAI API key in your Convex deployment:

```bash
npx convex env set OPENAI_API_KEY sk-...
```

Without this key, manual CRUD and the graph still work; only AI ingest will fail.

## Seed data

**Option A — Admin UI:** Open `/admin` and click **Seed sample data**.

**Option B — CLI:**

```bash
npx convex run seed:seedSampleData
```

Then open `/` to explore the graph.

## Deploy to Vercel

The frontend uses TanStack Start with **Nitro** (zero-config on Vercel). Convex runs separately on Convex Cloud.

### 1. Deploy Convex (production backend)

From `ai-wiki/`:

```bash
npx convex deploy
```

Copy the production deployment URL (e.g. `https://your-prod.eu-west-1.convex.cloud`).

Set the OpenAI key on the **production** Convex deployment if you use AI ingest:

```bash
npx convex env set OPENAI_API_KEY sk-... --prod
```

### 2. Create the Vercel project

If this repo is a monorepo, set **Root Directory** to `ai-wiki` in Vercel project settings.

Default build settings work out of the box:

| Setting | Value |
|---------|--------|
| Framework Preset | Vite (or Other) |
| Build Command | `npm run build` |
| Install Command | `npm install` |
| Output Directory | *(leave empty — Nitro writes `.vercel/output` on Vercel)* |

### 3. Vercel environment variables

Add in the Vercel dashboard (Production + Preview):

| Variable | Example | Required |
|----------|---------|----------|
| `VITE_CONVEX_URL` | `https://your-prod.eu-west-1.convex.cloud` | Yes |

`VITE_*` vars must be set at build time so Vite embeds them in the client bundle.

### 4. Deploy

Connect the Git repo and deploy, or from `ai-wiki/`:

```bash
npx vercel
```

Nitro auto-detects Vercel during CI (`VERCEL=1`) and emits the correct serverless output.

## Scripts

| Command | Purpose |
|---------|---------|
| `npm run dev` | Convex + Vite dev server |
| `npm run build` | Production build + typecheck |
| `npm run lint` | ESLint + TypeScript |
| `npm run start` | Run local Node server after build (`node .output/server/index.mjs`) |

## Project layout

- `convex/` — schema, queries, mutations, AI ingest actions
- `src/routes/` — Explore (`/`), wiki (`/wiki/$slug`), admin (`/admin`)
- `src/components/` — graph, article panel, markdown + wikilinks
