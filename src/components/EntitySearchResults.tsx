import type { Doc } from '../../convex/_generated/dataModel'

type Entity = Doc<'entities'>

type EntitySearchResultsProps = {
  entities: Array<Entity>
  selectedSlug?: string
  search: string
  onSelect: (slug: string) => void
}

export function EntitySearchResults({
  entities,
  selectedSlug,
  search,
  onSelect,
}: EntitySearchResultsProps) {
  if (entities.length === 0) {
    return (
      <div className="flex h-full items-center justify-center px-4 py-12 text-center">
        <div>
          <p className="text-sm text-text-secondary">
            {search.trim()
              ? 'No entities match your search.'
              : 'No entities in the catalog yet.'}
          </p>
          {search.trim() && (
            <p className="mt-2 text-xs text-text-muted">
              Try a different term or clear type filters.
            </p>
          )}
        </div>
      </div>
    )
  }

  return (
    <ul className="mx-auto max-w-2xl divide-y divide-border-subtle px-3 py-2 sm:px-4">
      {entities.map((entity) => {
        const isSelected = entity.slug === selectedSlug
        return (
          <li key={entity._id}>
            <button
              type="button"
              onClick={() => onSelect(entity.slug)}
              className={[
                'w-full px-2 py-4 text-left transition-colors min-h-[44px]',
                isSelected ? 'bg-bg-surface' : 'hover:bg-bg-surface/60',
              ].join(' ')}
            >
              <div className="flex flex-wrap items-baseline gap-x-2 gap-y-1">
                <span className="text-base font-medium text-accent hover:underline">
                  {entity.name}
                </span>
                <span className="text-xs text-text-muted">{entity.type}</span>
              </div>
              {entity.summary && (
                <p className="mt-1 line-clamp-2 text-sm leading-relaxed text-text-secondary">
                  {entity.summary}
                </p>
              )}
              {entity.tags.length > 0 && (
                <p className="mt-1 text-xs text-text-muted">
                  {entity.tags.map((tag) => `#${tag}`).join(' ')}
                </p>
              )}
            </button>
          </li>
        )
      })}
    </ul>
  )
}
