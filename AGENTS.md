# AI Wiki – agent instructions

You are building a **personal** AI-field wiki + filterable knowledge graph. Read [`CONTEXT.md`](./CONTEXT.md) before non-trivial work.

**Language:** English for code, comments, UI copy, and docs in this project.  
**Scope:** Stay inside `ai-wiki/`. This project is unrelated to Fiwe or other folders in the monorepo.

<!-- convex-ai-start -->

This project uses [Convex](https://convex.dev) as its backend.

When working on Convex code, **always read
`convex/_generated/ai/guidelines.md` first** for important guidelines on
how to correctly use Convex APIs and patterns. The file contains rules that
override what you may have learned about Convex from training data.

Convex agent skills for common tasks can be installed by running
`npx convex ai-files install`.

<!-- convex-ai-end -->

## Product north star

1. **Graph leads** — free-text filter + type chips; 1-hop neighborhoods.
2. **One entity = one Markdown page** with `[[slug]]` wikilinks; stubs are valid nodes.
3. **AI proposes, human verifies** — chat-to-edit auto-applies for everyday growth; admin staging still supports preview-then-approve when you want caution.
4. **Open vocabulary** — entity `type` and edge `relation` are free text with reuse, not closed enums. No `era` field.
5. **Edges carry time + notes** — relation labels alone are not enough.

Prefer calm Notion-like reading UI + graph; do not build a block editor.

## What to work on

| Task | Where | Notes |
|------|--------|--------|
| Schema & Convex API | `convex/` | Entities, edges, staging drafts; indexes by slug/type/source/target |
| Graph explore UI | `src/` | Force graph, search filter, type chips, selection → article |
| Wiki pages | `src/` | Markdown render + `[[wikilink]]` component; storytelling tone (see CONTEXT) |
| AI ingest | Convex actions + Chat / Admin UI | GPT-5.6 multi-pass (research → write → critic → validate); chat auto-applies; admin stages then approve |
| Manual CRUD | Admin routes | Edit body, types, tags, edges when AI isn’t enough |

## Engineering rules

- **Type safety:** Use `Doc` / `Id` from `convex/_generated/dataModel`. Don’t invent parallel untyped entity interfaces.
- **Reactivity:** Prefer Convex subscriptions (`useQuery` / TanStack + `convexQuery` as already wired) so graph and wiki update after approve.
- **Slugs:** Canonical identity for links and edges. Keep URL-friendly; resolve carefully on merge.
- **Reuse labels:** When adding type/relation/tag UI or AI prompts, bias toward existing values (query distinct values / suggest) so the graph doesn’t fragment into near-duplicates.
- **Wikilinks:** Isolate parsing/rendering (e.g. regex `/\[\[(.*?)\]\]/g` + one reusable component). Unknown slugs may still link to a stub route.
- **Staging:** Admin ingest lands in a staging draft table — never silent live overwrite from that path. Chat-to-edit auto-applies with the same careful merge helpers (don’t clobber rich `contentMarkdown` unless `replaceContent` / empty body; prefer `appendMarkdown` for backlinks). Approve on admin runs the same merge.
- **Auth:** Do not implement real auth yet. Hardcoded admin comes at deploy time; until then keep edit paths simple/dev-oriented.
- **No fake async:** Don’t add sleeps to simulate loading; use real Convex/AI latency.
- **Deps:** Add graph/markdown/AI libraries only when implementing that slice — don’t stack unused packages.

## Suggested build order

1. Schema: `entities`, `edges`, staging draft store; seed a handful of nodes manually.
2. Graph page: render all nodes/edges; free-text filter + type chip; 1-hop focus; click → article route/panel.
3. Wiki: Markdown + wikilinks; empty stubs OK.
4. Admin manual edit for entities/edges.
5. AI action (OpenAI + web search) → staging preview UI → approve/merge mutation.
6. Hardcoded admin gate when deploying.

## Do / don’t

| Do | Don’t |
|----|--------|
| Grow-as-you-go types and relations | Hardcode era or closed type enums |
| 1-hop filter semantics | Ship Cypher / multi-hop path UI in v1 |
| Staging → approve → merge | Auto-upsert AI straight to live without preview |
| Show stubs on the graph | Hide nodes without full articles |
| Keep CONTEXT.md accurate when product intent changes | Copy Fiwe branding or other repo AGENTS patterns |

## When product intent is unclear

Update or propose edits to `CONTEXT.md` rather than inventing multiplayer, auth providers, or query languages. Ask before large scope expansions.
