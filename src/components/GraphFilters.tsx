export type ExploreView = 'graph' | 'timeline' | 'search'

const EXPLORE_VIEWS: Array<ExploreView> = ['graph', 'timeline', 'search']

type GraphFiltersProps = {
  view: ExploreView
  onViewChange: (view: ExploreView) => void
  search: string
  onSearchChange: (value: string) => void
  types: Array<string>
  selectedTypes: ReadonlySet<string>
  onToggleType: (type: string) => void
  onClearTypes: () => void
  statsLabel: string
  searchPlaceholder: string
}

export function GraphFilters({
  view,
  onViewChange,
  search,
  onSearchChange,
  types,
  selectedTypes,
  onToggleType,
  onClearTypes,
  statsLabel,
  searchPlaceholder,
}: GraphFiltersProps) {
  return (
    <div className="shrink-0 border-b border-border bg-bg-elevated px-3 py-2 sm:px-4 sm:py-3">
      <div className="flex flex-col gap-2 sm:gap-3">
        <div
          className="inline-flex w-fit rounded-md border border-border p-0.5"
          role="tablist"
          aria-label="Explore view"
        >
          {EXPLORE_VIEWS.map((option) => {
            const active = view === option
            return (
              <button
                key={option}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => onViewChange(option)}
                className={[
                  'rounded px-3 py-1.5 text-xs font-medium capitalize transition-colors min-h-[36px]',
                  active
                    ? 'bg-bg-surface text-text-primary'
                    : 'text-text-muted hover:text-text-secondary',
                ].join(' ')}
              >
                {option}
              </button>
            )
          })}
        </div>

        <div className="flex flex-wrap items-center gap-2 sm:gap-3">
          <input
            type="search"
            value={search}
            onChange={(event) => onSearchChange(event.target.value)}
            placeholder={searchPlaceholder}
            className="input min-h-[44px] min-w-0 flex-1 basis-full sm:basis-auto sm:min-w-[200px]"
          />
          <span className="shrink-0 text-xs text-text-muted">{statsLabel}</span>
        </div>

        {types.length > 0 && (
          <div className="-mx-3 flex items-center gap-2 overflow-x-auto px-3 pb-1 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0 sm:pb-0">
            <span className="shrink-0 text-xs font-medium text-text-muted">
              Types
            </span>
            {types.map((type) => {
              const active = selectedTypes.has(type)
              return (
                <button
                  key={type}
                  type="button"
                  onClick={() => onToggleType(type)}
                  className={[
                    'shrink-0 rounded-full border px-3 py-2 text-xs transition-colors min-h-[36px]',
                    active
                      ? 'border-text-primary bg-text-primary text-bg-base'
                      : 'border-border bg-bg-surface text-text-secondary hover:border-text-muted hover:text-text-primary',
                  ].join(' ')}
                >
                  {type}
                </button>
              )
            })}
            {selectedTypes.size > 0 && (
              <button
                type="button"
                onClick={onClearTypes}
                className="shrink-0 px-2 py-2 text-xs text-text-muted underline min-h-[36px] hover:text-text-secondary"
              >
                Clear types
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  )
}
