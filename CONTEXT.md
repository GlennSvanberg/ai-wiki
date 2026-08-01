# AI Wiki – project context

Personal knowledge wiki + filterable graph for mapping people, companies, products, events, places, and other nodes in the AI field. This file is the product truth. Read [`AGENTS.md`](./AGENTS.md) for how coding agents should work in this repo.

**Not affiliated with Fiwe.** Solo tool. English content and docs.

## Why it exists

Total control over a living map of AI history and connections — explore in a graph, deepen in articles, grow the graph with an AI writing partner. References that feel right: Obsidian’s graph, Neo4j neighborhood views, Notion’s calm reading surface.

Not a multiplayer product. Not a public wiki brand. For one human who wants to vibe-build and verify.

## Core product loop

1. **Explore** — three lenses on the same catalog: graph (default), timeline, and search.
2. **Read / verify** — one Markdown article per entity; `[[wikilinks]]` between nodes.
3. **Grow** — two modes:
   - **Chat to edit** — prompt → web research → auto-apply entities/edges into the live graph; response summarizes what was added. Primary everyday flow.
   - **Admin staging** — prompt → research → staging preview → approve → upsert. Use when you want to review before merge.

## Surfaces

| Surface | Role |
|---------|------|
| **Explore (primary)** | One page with three lenses: **Graph** (force network, 1-hop neighborhood filter), **Timeline** (chronological dated edges), **Search** (entity list ranked like a search engine). Shared free-text + type chips. Graph node click focuses the neighborhood; Open article goes to the full wiki page. Timeline/Search selection opens the article panel. |
| **Wiki article** | One page per entity. Markdown + `[[slug]]` links. Calm, Notion-like reading UI — not a block editor. |
| **Chat to edit** | Simple text input. AI reads the current wiki catalog, browses the web, writes articles with bidirectional `[[wikilinks]]` + edges, and applies them. Shows a summary of what changed. |
| **Admin / staging** | Careful ingest with preview + approve, plus manual CRUD. |

### Explore UX (v1)

Three interchangeable views on `/` (URL: `?view=graph|timeline|search`, `?q=…`, `?focus=…`):

- **Graph (default)** — free-text finds entities and filters the canvas to their **1-hop neighborhood**. Type chips narrow further. Force-directed layout.
- **Timeline** — vertical chronology of **dated edges** (`startYear` / `endYear`). Each row shows source · relation · target · year range; click either entity to open the article panel. Undated edges hidden by default (toggle to show).
- **Search** — Google-like entity list: name, type, summary snippet. Matches entities only (no 1-hop expand). Empty query = alphabetical browse.

Shared across all views:

- Type filters (person, company, product, …) as chips.
- **Timeline / Search:** selecting an entity opens / syncs its article in the side panel (`?focus=`).
- **Graph:** selecting a node focuses its **1-hop neighborhood** (`?focus=`); an **Open article** control goes to the full wiki page. Does not auto-open the side panel.
- **Show all nodes** in graph view, including stubs with little or no article body.

### Graph UX (detail)

- Free-text box finds entities and filters the canvas (e.g. type `openai` → show that node’s neighborhood).
- Type filters (person, company, product, …) as chips or equivalent.
- “Connected to X” means **1 hop** only.
- **Click a node** → focus that node, zoom/center, and filter the canvas to its 1-hop neighborhood. A full-width bottom bar shows name/summary with quiet **Open article** / **Show all** actions. Tap empty canvas to clear focus.
- **Double-click a node** → focus and open the full article (`/wiki/$slug`).
- Typing in the search box while focused clears node focus so free-text 1-hop filtering takes over again.
- **Show all nodes**, including stubs with little or no article body.

### Articles

- Every note **is** a graph node. No orphan pages outside the graph.
- AI is the primary writer; the human verifies and edits lightly.
- Wikilinks (`[[entity-slug]]`) are enough for navigation — no Notion block editor.
- **Tone:** storytelling over bullet dumps. Open with scene, background, or a concrete moment; weave people, places, and rivalries into narrative prose so reading feels closer to a short book chapter than a résumé. Keep short bullet lists for scannable facts (key contributions, products, dates) — never let bullets replace the story. Include surprising connections, context, and “why it mattered” alongside the what.

## Domain model (intent, not frozen schema)

Grow-as-you-go. Prefer reuse of existing labels over inventing near-duplicates.

### Entities

| Field (intent) | Notes |
|----------------|--------|
| `slug` | Stable URL-friendly id (`openai`, `geoffrey-hinton`) |
| `name` | Display name |
| `type` | Free text with autocomplete / reuse (person, company, product, event, place, …). Not a closed enum. |
| `summary` | Short blurb for graph hover / cards |
| `contentMarkdown` | Full article; may be empty for stubs |
| `tags` | Optional free-text labels with reuse |
| `avatarUrl` | Optional |

**Do not** model a fixed “era” dimension. Time lives on edges (and in article prose) instead.

### Edges

| Field (intent) | Notes |
|----------------|--------|
| `sourceSlug` / `targetSlug` | References entity slugs |
| `relation` | Free text with autocomplete / reuse (`co-founded`, `advised`, …) |
| `startYear` / `endYear` (or equivalent) | Time matters |
| `notes` | Optional edge annotation |

Merge carefully on ingest: match by slug; do not blindly overwrite rich articles with thinner AI drafts.

## AI writing partner

- **Chat to edit (default):** multi-pass GPT-5.6 pipeline → auto-merge → summary of what changed.
  1. **Research** (`gpt-5.6-terra` + web search) — facts, candidate entities, catalog slug matches, proposed relations
  2. **Write** (`gpt-5.6-sol`) — storytelling articles with style guide + gold excerpts; full focus-article bodies; 1-hop neighborhood pack; append-only for existing content
  3. **Critic** (`gpt-5.6-sol`) — prose rewrite pass without changing facts/slugs
  4. **Validate** — remap near-duplicate slugs, drop broken edges, stub missing `[[wikilink]]` targets
- **Admin staging:** same pipeline, but lands in a staging draft for preview → approve → upsert.
- Style rules live in [`STYLE.md`](./STYLE.md) and `convex/lib/wikiStyle.ts` (keep in sync).
- Citations in articles are **optional**.
- Prefer reusing existing slugs and relation labels from the catalog.

## Auth (later)

- Public **view** without login.
- Editing: hardcoded single admin (e.g. env password) — **skip for now**; add when deploying.
- Until then, treat admin routes as local/dev-only or ungated in development.

## Tech stack

| Layer | Choice |
|-------|--------|
| App | TanStack Start (React, TypeScript, file-based routing, SSR) |
| Backend | Convex (schema, queries, mutations, actions, realtime) |
| Graph UI | Force-directed graph (e.g. `react-force-graph-2d`) |
| Articles | Markdown + custom `[[wikilink]]` rendering |
| Style | Tailwind; calm Notion-like UI + graph |
| AI | GPT-5.6 family (Terra research + Sol write/critic) via OpenAI Responses API + web search; structured outputs |

Convex coding rules: always follow `convex/_generated/ai/guidelines.md` when touching Convex.

## Out of scope (for now)

- Multiplayer / real auth providers
- Query languages (Cypher etc.) — free text only
- Closed type/relation enums and “era” fields
- Block editors, public branding, Fiwe design system
- Multi-hop pathfinding as a first-class filter

## Success for an early slice

A usable personal loop: seed some entities + edges → filterable 1-hop graph → open articles via wikilinks → AI staging draft → approve into live data. Polish and auth come after that feels good.
