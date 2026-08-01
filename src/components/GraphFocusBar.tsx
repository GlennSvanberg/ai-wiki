import { Link } from '@tanstack/react-router'
import type { Doc } from '../../convex/_generated/dataModel'

type Entity = Doc<'entities'>

type GraphFocusBarProps = {
  entity: Entity
  connectionCount: number
  onClear: () => void
}

export function GraphFocusBar({
  entity,
  connectionCount,
  onClear,
}: GraphFocusBarProps) {
  const connectionLabel =
    connectionCount === 0
      ? 'No connections'
      : `${connectionCount} connection${connectionCount === 1 ? '' : 's'}`

  return (
    <div className="shrink-0 border-t border-border bg-bg-elevated pb-[env(safe-area-inset-bottom)]">
      <div className="flex min-h-[48px] items-center gap-3 px-3 py-2 sm:px-4">
        <div className="min-w-0 flex-1">
          <div className="flex min-w-0 flex-wrap items-baseline gap-x-2 gap-y-0.5">
            <span className="truncate text-sm font-medium text-text-primary">
              {entity.name}
            </span>
            <span className="shrink-0 text-xs capitalize text-text-muted">
              {entity.type}
            </span>
            <span className="shrink-0 text-xs text-text-muted">
              · {connectionLabel}
            </span>
          </div>
          {entity.summary ? (
            <p className="mt-0.5 truncate text-xs text-text-secondary">
              {entity.summary}
            </p>
          ) : null}
        </div>

        <div className="flex shrink-0 items-center gap-1 sm:gap-2">
          <Link
            to="/wiki/$slug"
            params={{ slug: entity.slug }}
            className="flex min-h-[44px] items-center px-2 text-sm text-accent hover:text-accent-hover sm:px-3"
          >
            Open article
          </Link>
          <button
            type="button"
            onClick={onClear}
            className="flex min-h-[44px] items-center px-2 text-sm text-text-muted hover:text-text-secondary sm:px-3"
          >
            Show all
          </button>
        </div>
      </div>
    </div>
  )
}
