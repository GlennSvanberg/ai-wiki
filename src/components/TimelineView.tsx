import { useMemo, useState } from 'react'
import type { Doc } from '../../convex/_generated/dataModel'
import { buildTimeline } from '~/lib/timelineEntries'

type Entity = Doc<'entities'>
type Edge = Doc<'edges'>

type TimelineViewProps = {
  entities: Array<Entity>
  edges: Array<Edge>
  search: string
  selectedTypes: ReadonlySet<string>
  selectedSlug?: string
  onSelect: (slug: string) => void
}

function EntityButton({
  name,
  slug,
  selectedSlug,
  onSelect,
}: {
  name: string
  slug: string
  selectedSlug?: string
  onSelect: (slug: string) => void
}) {
  const isSelected = slug === selectedSlug
  return (
    <button
      type="button"
      onClick={() => onSelect(slug)}
      className={[
        'font-medium text-accent hover:underline',
        isSelected ? 'underline' : '',
      ].join(' ')}
    >
      {name}
    </button>
  )
}

export function TimelineView({
  entities,
  edges,
  search,
  selectedTypes,
  selectedSlug,
  onSelect,
}: TimelineViewProps) {
  const [showUndated, setShowUndated] = useState(false)

  const { groups, datedCount, undatedCount } = useMemo(
    () =>
      buildTimeline(
        entities,
        edges,
        search,
        selectedTypes,
        showUndated,
      ),
    [entities, edges, search, selectedTypes, showUndated],
  )

  if (datedCount === 0 && undatedCount === 0) {
    return (
      <div className="flex h-full items-center justify-center px-4 py-12 text-center">
        <div>
          <p className="text-sm text-text-secondary">
            No dated connections match your filters.
          </p>
          <p className="mt-2 text-xs text-text-muted">
            Timeline shows relationships with start or end years. Add years to
            edges in Admin or via Chat.
          </p>
        </div>
      </div>
    )
  }

  if (datedCount === 0 && !showUndated) {
    return (
      <div className="flex h-full flex-col items-center justify-center gap-4 px-4 py-12 text-center">
        <div>
          <p className="text-sm text-text-secondary">
            No dated connections yet.
          </p>
          <p className="mt-2 text-xs text-text-muted">
            {undatedCount} undated connection{undatedCount === 1 ? '' : 's'}{' '}
            hidden. Add years to edges to see them on the timeline.
          </p>
        </div>
        {undatedCount > 0 && (
          <button
            type="button"
            onClick={() => setShowUndated(true)}
            className="btn-secondary text-sm"
          >
            Show undated ({undatedCount})
          </button>
        )}
      </div>
    )
  }

  return (
    <div className="h-full overflow-y-auto overscroll-contain">
      {undatedCount > 0 && (
        <div className="sticky top-0 z-10 border-b border-border-subtle bg-bg-base/95 px-4 py-2 backdrop-blur-sm">
          <label className="flex cursor-pointer items-center gap-2 text-xs text-text-muted">
            <input
              type="checkbox"
              checked={showUndated}
              onChange={(event) => setShowUndated(event.target.checked)}
              className="rounded border-border"
            />
            Show undated ({undatedCount})
          </label>
        </div>
      )}

      <div className="mx-auto max-w-2xl px-3 py-4 sm:px-4">
        {groups.length === 0 ? (
          <p className="py-8 text-center text-sm text-text-muted">
            No connections match your filters.
          </p>
        ) : (
          groups.map((group) => (
            <section key={String(group.year)} className="mb-8">
              <h2 className="sticky top-0 z-[1] -mx-3 bg-bg-base/95 px-3 py-2 text-sm font-semibold tracking-wide text-text-primary backdrop-blur-sm sm:-mx-4 sm:px-4">
                {group.year === 'undated' ? 'Undated' : group.year}
              </h2>
              <ul className="mt-1 space-y-3">
                {group.entries.map((entry) => (
                  <li
                    key={entry.edge._id}
                    className="border-b border-border-subtle pb-3 text-sm last:border-0"
                  >
                    <div className="flex flex-wrap items-center gap-x-1.5 gap-y-1">
                      <EntityButton
                        name={entry.source.name}
                        slug={entry.source.slug}
                        selectedSlug={selectedSlug}
                        onSelect={onSelect}
                      />
                      <span className="text-text-muted">·</span>
                      <span className="italic text-text-secondary">
                        {entry.edge.relation}
                      </span>
                      <span className="text-text-muted">·</span>
                      <EntityButton
                        name={entry.target.name}
                        slug={entry.target.slug}
                        selectedSlug={selectedSlug}
                        onSelect={onSelect}
                      />
                      {entry.yearRange && (
                        <>
                          <span className="text-text-muted">·</span>
                          <span className="text-text-muted">
                            {entry.yearRange}
                          </span>
                        </>
                      )}
                    </div>
                    {entry.edge.notes && (
                      <p className="mt-1.5 text-text-secondary">
                        {entry.edge.notes}
                      </p>
                    )}
                  </li>
                ))}
              </ul>
            </section>
          ))
        )}
      </div>
    </div>
  )
}
