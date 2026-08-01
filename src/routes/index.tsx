import { createFileRoute } from '@tanstack/react-router'
import { useSuspenseQuery } from '@tanstack/react-query'
import { convexQuery } from '@convex-dev/react-query'
import { useMutation } from 'convex/react'
import { useCallback, useMemo, useState } from 'react'
import { api } from '../../convex/_generated/api'
import type { FunctionReturnType } from 'convex/server'
import type { ExploreView } from '~/components/GraphFilters'
import { ArticlePanel } from '~/components/ArticlePanel'
import { EntitySearchResults } from '~/components/EntitySearchResults'
import { GraphCanvas } from '~/components/GraphCanvas'
import { GraphFilters } from '~/components/GraphFilters'
import { GraphFocusBar } from '~/components/GraphFocusBar'
import { TimelineView } from '~/components/TimelineView'
import { searchEntities } from '~/lib/entitySearch'
import { filterGraph } from '~/lib/graphFilter'
import { buildTimeline } from '~/lib/timelineEntries'

type ExploreSearch = {
  focus?: string
  view?: ExploreView
  q?: string
}

type GraphData = FunctionReturnType<typeof api.graph.getGraph>
type EntityTypes = FunctionReturnType<typeof api.labels.listTypes>

const EXPLORE_VIEWS = new Set<ExploreView>(['graph', 'timeline', 'search'])

function parseView(value: unknown): ExploreView {
  if (typeof value === 'string' && EXPLORE_VIEWS.has(value as ExploreView)) {
    return value as ExploreView
  }
  return 'graph'
}

export const Route = createFileRoute('/')({
  validateSearch: (search: Record<string, unknown>): ExploreSearch => ({
    focus: typeof search.focus === 'string' ? search.focus : undefined,
    view: parseView(search.view),
    q: typeof search.q === 'string' ? search.q : undefined,
  }),
  component: ExplorePage,
})

function ExplorePage() {
  const { focus, view: viewParam, q: qParam } = Route.useSearch()
  const navigate = Route.useNavigate()

  const view = viewParam ?? 'graph'
  const q = qParam ?? ''

  const { data: graph } = useSuspenseQuery(
    convexQuery(api.graph.getGraph, {}),
  ) as { data: GraphData }
  const { data: types } = useSuspenseQuery(
    convexQuery(api.labels.listTypes, {}),
  ) as { data: EntityTypes }

  const [selectedTypes, setSelectedTypes] = useState<Set<string>>(new Set())
  const [isSeeding, setIsSeeding] = useState(false)
  const seedSampleData = useMutation(api.seed.seedSampleData)

  const handleSeed = useCallback(async () => {
    setIsSeeding(true)
    try {
      await seedSampleData({})
    } finally {
      setIsSeeding(false)
    }
  }, [seedSampleData])

  const navigateExplore = useCallback(
    (patch: { view?: ExploreView; q?: string; focus?: string | null }) => {
      const nextView = patch.view ?? view
      const nextQ = patch.q ?? q
      const nextFocus =
        patch.focus === null ? undefined : (patch.focus ?? focus)

      void navigate({
        search: {
          view: nextView === 'graph' ? undefined : nextView,
          q: nextQ || undefined,
          focus: nextFocus,
        },
      })
    },
    [navigate, view, q, focus],
  )

  const graphFocusSlug = view === 'graph' ? focus : undefined

  const { nodes, edges } = useMemo(
    () =>
      filterGraph(
        graph.entities,
        graph.edges,
        q,
        selectedTypes,
        graphFocusSlug,
      ),
    [graph.entities, graph.edges, q, selectedTypes, graphFocusSlug],
  )

  const focusedEntity = useMemo(() => {
    if (!graphFocusSlug) return null
    return (
      graph.entities.find((entity) => entity.slug === graphFocusSlug) ?? null
    )
  }, [graph.entities, graphFocusSlug])

  const focusedConnectionCount = useMemo(() => {
    if (!graphFocusSlug) return 0
    return graph.edges.filter(
      (edge) =>
        edge.sourceSlug === graphFocusSlug ||
        edge.targetSlug === graphFocusSlug,
    ).length
  }, [graph.edges, graphFocusSlug])

  const searchResults = useMemo(
    () => searchEntities(graph.entities, q, selectedTypes),
    [graph.entities, q, selectedTypes],
  )

  const { datedCount } = useMemo(
    () =>
      buildTimeline(graph.entities, graph.edges, q, selectedTypes, false),
    [graph.entities, graph.edges, q, selectedTypes],
  )

  const statsLabel = useMemo(() => {
    switch (view) {
      case 'search':
        return `${searchResults.length} result${searchResults.length === 1 ? '' : 's'}`
      case 'timeline':
        return `${datedCount} event${datedCount === 1 ? '' : 's'}`
      default:
        return `${nodes.length} nodes · ${edges.length} edges`
    }
  }, [view, searchResults.length, datedCount, nodes.length, edges.length])

  const searchPlaceholder = useMemo(() => {
    switch (view) {
      case 'search':
        return 'Search articles…'
      case 'timeline':
        return 'Filter connections…'
      default:
        return 'Search entities…'
    }
  }, [view])

  const handleToggleType = useCallback((type: string) => {
    setSelectedTypes((current) => {
      const next = new Set(current)
      if (next.has(type)) {
        next.delete(type)
      } else {
        next.add(type)
      }
      return next
    })
  }, [])

  const handleClearTypes = useCallback(() => {
    setSelectedTypes(new Set())
  }, [])

  const handleViewChange = useCallback(
    (nextView: ExploreView) => {
      navigateExplore({ view: nextView })
    },
    [navigateExplore],
  )

  const handleSearchChange = useCallback(
    (value: string) => {
      // On graph, typing search exits node focus so free-text 1-hop takes over.
      if (view === 'graph' && focus) {
        navigateExplore({ q: value, focus: null })
        return
      }
      navigateExplore({ q: value })
    },
    [navigateExplore, view, focus],
  )

  const handleGraphNodeSelect = useCallback(
    (slug: string) => {
      navigateExplore({ focus: slug, q: '' })
    },
    [navigateExplore],
  )

  const handleGraphOpenArticle = useCallback(
    (slug: string) => {
      void navigate({
        to: '/wiki/$slug',
        params: { slug },
      })
    },
    [navigate],
  )

  const handlePanelSelect = useCallback(
    (slug: string) => {
      navigateExplore({ focus: slug })
    },
    [navigateExplore],
  )

  const handleClearFocus = useCallback(() => {
    navigateExplore({ focus: null })
  }, [navigateExplore])

  const showArticlePanel = Boolean(focus) && view !== 'graph'

  return (
    <div className="flex h-full min-h-0 flex-col">
      <GraphFilters
        view={view}
        onViewChange={handleViewChange}
        search={q}
        onSearchChange={handleSearchChange}
        types={types}
        selectedTypes={selectedTypes}
        onToggleType={handleToggleType}
        onClearTypes={handleClearTypes}
        statsLabel={statsLabel}
        searchPlaceholder={searchPlaceholder}
      />

      <div className="relative flex min-h-0 flex-1 flex-col md:flex-row">
        <div className="relative flex min-h-[50vh] min-w-0 flex-1 flex-col overflow-hidden md:min-h-0">
          {view === 'graph' && (
            <>
              <div className="min-h-0 min-w-0 flex-1 overflow-hidden">
                <GraphCanvas
                  nodes={nodes}
                  edges={edges}
                  totalNodeCount={graph.entities.length}
                  selectedSlug={focus}
                  onNodeSelect={handleGraphNodeSelect}
                  onNodeOpenArticle={handleGraphOpenArticle}
                  onClearFocus={handleClearFocus}
                  onSeedSampleData={() => void handleSeed()}
                  isSeeding={isSeeding}
                />
              </div>
              {focusedEntity && (
                <GraphFocusBar
                  entity={focusedEntity}
                  connectionCount={focusedConnectionCount}
                  onClear={handleClearFocus}
                />
              )}
            </>
          )}
          {view === 'timeline' && (
            <TimelineView
              entities={graph.entities}
              edges={graph.edges}
              search={q}
              selectedTypes={selectedTypes}
              selectedSlug={focus}
              onSelect={handlePanelSelect}
            />
          )}
          {view === 'search' && (
            <div className="h-full overflow-y-auto overscroll-contain bg-bg-base">
              <EntitySearchResults
                entities={searchResults}
                selectedSlug={focus}
                search={q}
                onSelect={handlePanelSelect}
              />
            </div>
          )}
        </div>

        {showArticlePanel && focus && (
          <>
            <button
              type="button"
              aria-label="Close article panel"
              onClick={handleClearFocus}
              className="fixed inset-0 z-40 bg-black/40 md:hidden"
            />
            <ArticlePanel slug={focus} onClose={handleClearFocus} />
          </>
        )}
      </div>
    </div>
  )
}
