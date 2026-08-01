import { Link } from '@tanstack/react-router'
import { useSuspenseQuery } from '@tanstack/react-query'
import { convexQuery } from '@convex-dev/react-query'
import { api } from '../../convex/_generated/api'
import { WikilinkText } from './WikilinkText'
import type { Doc } from '../../convex/_generated/dataModel'

type WikiArticleProps = {
  slug: string
  compact?: boolean
}

function formatYearRange(edge: Doc<'edges'>): string | null {
  if (edge.startYear !== undefined && edge.endYear !== undefined) {
    return `${edge.startYear}–${edge.endYear}`
  }
  if (edge.startYear !== undefined) {
    return `from ${edge.startYear}`
  }
  if (edge.endYear !== undefined) {
    return `until ${edge.endYear}`
  }
  return null
}

function EntitySlugLink({ slug, className }: { slug: string; className?: string }) {
  return (
    <Link
      to="/wiki/$slug"
      params={{ slug }}
      className={className ?? 'link font-medium no-underline hover:underline'}
    >
      {slug}
    </Link>
  )
}

function RelatedEdges({
  slug,
  edges,
}: {
  slug: string
  edges: Array<Doc<'edges'>>
}) {
  if (edges.length === 0) {
    return null
  }

  return (
    <section className="mt-10 border-t border-border pt-8">
      <h2 className="mb-4 text-sm font-medium uppercase tracking-wide text-text-muted">
        Connections
      </h2>
      <ul className="space-y-3">
        {edges.map((edge) => {
          const isSource = edge.sourceSlug === slug
          const otherSlug = isSource ? edge.targetSlug : edge.sourceSlug
          const direction = isSource ? '→' : '←'
          const yearRange = formatYearRange(edge)

          return (
            <li
              key={edge._id}
              className="rounded-lg border border-border bg-bg-surface px-4 py-3 text-sm"
            >
              <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                <EntitySlugLink slug={slug} />
                <span className="text-text-muted">{direction}</span>
                <span className="text-text-secondary">{edge.relation}</span>
                <span className="text-text-muted">{direction}</span>
                <EntitySlugLink slug={otherSlug} />
                {yearRange && (
                  <span className="text-text-muted">({yearRange})</span>
                )}
              </div>
              {edge.notes && (
                <p className="mt-2 text-text-secondary">{edge.notes}</p>
              )}
            </li>
          )
        })}
      </ul>
    </section>
  )
}

function WikiStub({ slug }: { slug: string }) {
  return (
    <article className="mx-auto max-w-2xl px-4 py-8 sm:px-6 sm:py-12">
      <p className="text-sm text-text-muted">Wiki article</p>
      <h1 className="mt-2 text-3xl font-semibold tracking-tight text-text-primary">
        {slug}
      </h1>
      <div className="mt-8 rounded-lg border border-dashed border-border bg-bg-surface px-6 py-8">
        <p className="text-text-secondary">
          No article yet for <span className="font-mono text-sm">{slug}</span>.
        </p>
        <p className="mt-2 text-sm text-text-muted">
          This slug is not in the graph yet. It may appear after ingest or manual
          creation.
        </p>
        <p className="mt-4 flex flex-wrap gap-4">
          <Link to="/" className="link text-sm">
            Back to explore
          </Link>
          <Link to="/admin" className="link text-sm">
            Create in Admin
          </Link>
        </p>
      </div>
    </article>
  )
}

export function WikiArticle({ slug, compact = false }: WikiArticleProps) {
  const { data: entity } = useSuspenseQuery(
    convexQuery(api.entities.getBySlug, { slug }),
  ) as { data: Doc<'entities'> | null }
  const { data: edges } = useSuspenseQuery(
    convexQuery(api.edges.listForEntity, { slug }),
  ) as { data: Array<Doc<'edges'>> }

  if (!entity) {
    return <WikiStub slug={slug} />
  }

  return (
    <article
      className={
        compact
          ? 'px-4 py-4 sm:py-6'
          : 'mx-auto max-w-2xl px-4 py-8 sm:px-6 sm:py-12'
      }
    >
      {!compact && (
        <p className="text-sm text-text-muted">Wiki article</p>
      )}
      <header className={compact ? 'mb-4' : 'mt-2 mb-8'}>
        <h1
          className={
            compact
              ? 'text-2xl font-semibold tracking-tight text-text-primary'
              : 'text-3xl font-semibold tracking-tight text-text-primary'
          }
        >
          {entity.name}
        </h1>
        <div className="mt-2 flex flex-wrap items-center gap-2 text-sm text-text-muted">
          <span className="rounded-full bg-bg-surface px-2.5 py-0.5 text-text-secondary">
            {entity.type}
          </span>
          {entity.tags.length > 0 && (
            <span className="text-text-muted">
              {entity.tags.map((tag) => `#${tag}`).join(' ')}
            </span>
          )}
        </div>
        {entity.summary && (
          <p className="mt-4 text-lg leading-relaxed text-text-secondary">
            {entity.summary}
          </p>
        )}
      </header>

      {entity.contentMarkdown.trim().length > 0 ? (
        <div className="wiki-prose">
          <WikilinkText content={entity.contentMarkdown} />
        </div>
      ) : (
        <p className="italic text-text-muted">
          No article body yet — this node is a stub.
        </p>
      )}

      <RelatedEdges slug={slug} edges={edges} />
    </article>
  )
}
