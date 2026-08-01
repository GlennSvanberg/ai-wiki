# Convex backend

Backend for AI Wiki: entities, edges, graph queries, AI ingest staging, and seed data.

## Modules

| File | Purpose |
|------|---------|
| `schema.ts` | `entities`, `edges`, `ingestDrafts` tables |
| `entities.ts` | Entity CRUD |
| `edges.ts` | Edge CRUD |
| `graph.ts` | Full graph query for explore UI |
| `labels.ts` | Distinct types and relations for autocomplete |
| `ingest.ts` | Staging draft mutations |
| `ingestActions.ts` | OpenAI + web search → staging draft |
| `seed.ts` | Sample data seed mutation |

## Regenerate types

After changing Convex functions:

```bash
npx convex dev
```

Or run `npx convex codegen` if the dev server is already running elsewhere.

See [Convex docs](https://docs.convex.dev) for function patterns.
