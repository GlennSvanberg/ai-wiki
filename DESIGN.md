# AI Wiki — Design System

Notion-inspired dark UI for the knowledge graph wiki. No light mode in v1 — all surfaces default to dark.

## Principles

- **Quiet and readable** — low-contrast borders, comfortable text hierarchy, no harsh whites.
- **Content-first** — chrome stays minimal; articles and graph are the focus.
- **Consistent tokens** — every surface uses the same palette via CSS custom properties.
- **Not Fiwe branding** — neutral dark workspace, not marketing-site colors.

## Color Palette

### Backgrounds

| Token | Hex | Usage |
|-------|-----|-------|
| `bg-base` | `#191919` | Page canvas, graph background, root body |
| `bg-elevated` | `#202020` | Header, side panels, filter bar |
| `bg-surface` | `#2f2f2f` | Cards, inputs, chips (inactive), code blocks |

### Borders

| Token | Hex | Usage |
|-------|-----|-------|
| `border` | `#373737` | Dividers, input outlines, card edges |
| `border-subtle` | `#2f2f2f` | Internal separators within elevated surfaces |

### Text

| Token | Hex | Usage |
|-------|-----|-------|
| `text-primary` | `#ebebeb` | Headings, body copy, nav labels (active) |
| `text-secondary` | `#9b9b9b` | Descriptions, metadata, nav links |
| `text-muted` | `#6b6b6b` | Placeholders, counts, disabled hints |

### Accent

| Token | Hex | Usage |
|-------|-----|-------|
| `accent` | `#529cca` | Links, wikilinks, interactive text |
| `accent-hover` | `#6badde` | Link hover, underline emphasis |

### Semantic

| Token | Hex | Usage |
|-------|-----|-------|
| `success` | `#4dab6d` | Approve actions |
| `error` | `#e56458` | Error messages |
| `info` | `#3d6a8a` | Info banners (bg tint over `bg-surface`) |

## Typography

**Font stack:** `system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif`

| Role | Size | Weight | Line height |
|------|------|--------|-------------|
| Nav / labels | `0.875rem` (14px) | 500 | 1.25 |
| Body / prose | `1rem` (16px) | 400 | 1.75 |
| Prose lead | `1.125rem` (18px) | 400 | 1.6 |
| Article title | `1.875rem` (30px) | 600 | 1.2 |
| Section heading | `1.125rem` (18px) | 600 | 1.3 |
| Caption / mono slug | `0.75rem` (12px) | 400 | 1.4 |

Monospace (slugs, code): `ui-monospace, SFMono-Regular, "SF Mono", Menlo, Consolas, monospace`

## Spacing

Base unit: **4px**. Common values:

| Token | Value | Usage |
|-------|-------|-------|
| `1` | 4px | Tight gaps (chip padding-y) |
| `2` | 8px | Inline gaps, small padding |
| `3` | 12px | Input padding, panel header |
| `4` | 16px | Standard padding, section gaps |
| `6` | 24px | Article padding, card padding |
| `8` | 32px | Large section spacing |
| `10` | 40px | Page vertical rhythm |

## Border Radius

| Token | Value | Usage |
|-------|-------|-------|
| `sm` | 4px | Buttons, small inputs |
| `md` | 6px | Inputs, cards, panels |
| `lg` | 8px | Large cards, connection blocks |
| `full` | 9999px | Type chips, tags |

## Component Patterns

### Cards

```
background: bg-surface (#2f2f2f)
border: 1px solid border (#373737)
border-radius: md (6px) or lg (8px)
padding: 16–20px
```

### Inputs

```
background: bg-base (#191919)
border: 1px solid border (#373737)
border-radius: md (6px)
padding: 8px 12px
text: text-primary
placeholder: text-muted
focus: border accent with no ring glow
```

### Buttons

**Primary** — `bg-text-primary` text `bg-base`, hover slightly dimmed white.

**Secondary** — `border border`, `text-secondary`, hover `bg-surface`.

**Ghost** — no border, `text-secondary`, hover `bg-surface`.

### Chips (type filters)

- **Inactive:** `bg-surface`, `border`, `text-secondary`
- **Active:** `bg-text-primary`, `text-bg-base` (inverted)
- Shape: `rounded-full`, `text-xs`, horizontal padding 10px

## Graph Colors

Rendered on `bg-base` (`#191919`).

### Node types

| Type | Color | Hex |
|------|-------|-----|
| person | Indigo | `#818cf8` |
| company | Sky | `#38bdf8` |
| product | Emerald | `#34d399` |
| event | Amber | `#fbbf24` |
| place | Pink | `#f472b6` |
| default | Slate | `#78716c` |

### Graph chrome

| Element | Color | Hex |
|---------|-------|-----|
| Background | Base | `#191919` |
| Links | Muted | `#4a4a4a` |
| Selected node | White | `#ebebeb` |
| Selected link | Lighter | `#6b6b6b` |

## Prose (Wiki Articles)

The `.wiki-prose` class styles markdown on dark backgrounds:

- Paragraphs: `text-primary`, 1.75 line height
- Headings: `text-primary`, semibold, generous top margin
- Links: `accent` with subtle underline
- Blockquotes: left border `border`, `text-secondary`
- Inline code: `bg-surface`, rounded, mono
- Code blocks: `bg-surface`, padded, scrollable
- Lists: standard disc/decimal, `text-primary`

## Layout Notes

- Header height: 48px (`h-12`)
- Main content: `calc(100vh - 3rem)`
- Article panel max width: `28rem` (448px)
- Article content max width: `42rem` (672px)
