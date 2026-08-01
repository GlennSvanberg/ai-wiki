import type { Doc } from '../../convex/_generated/dataModel'

type Entity = Doc<'entities'>
type Edge = Doc<'edges'>

export type TimelineEntry = {
  edge: Edge
  source: Entity
  target: Entity
  sortYear: number | null
  yearRange: string
}

export type TimelineGroup = {
  year: number | 'undated'
  entries: Array<TimelineEntry>
}

export function formatEdgeYearRange(edge: Edge): string {
  if (edge.startYear !== undefined && edge.endYear !== undefined) {
    return `${edge.startYear}–${edge.endYear}`
  }
  if (edge.startYear !== undefined) {
    return `${edge.startYear}–`
  }
  if (edge.endYear !== undefined) {
    return `until ${edge.endYear}`
  }
  return ''
}

function getSortYear(edge: Edge): number | null {
  if (edge.startYear !== undefined) {
    return edge.startYear
  }
  if (edge.endYear !== undefined) {
    return edge.endYear
  }
  return null
}

function edgeMatchesSearch(
  edge: Edge,
  source: Entity,
  target: Entity,
  term: string,
): boolean {
  if (!term) {
    return true
  }
  return (
    source.name.toLowerCase().includes(term) ||
    source.slug.toLowerCase().includes(term) ||
    target.name.toLowerCase().includes(term) ||
    target.slug.toLowerCase().includes(term) ||
    edge.relation.toLowerCase().includes(term)
  )
}

function edgeMatchesTypes(
  source: Entity,
  target: Entity,
  selectedTypes: ReadonlySet<string>,
): boolean {
  if (selectedTypes.size === 0) {
    return true
  }
  return (
    selectedTypes.has(source.type) || selectedTypes.has(target.type)
  )
}

export function buildTimeline(
  entities: Array<Entity>,
  edges: Array<Edge>,
  search: string,
  selectedTypes: ReadonlySet<string>,
  showUndated: boolean,
): { groups: Array<TimelineGroup>; datedCount: number; undatedCount: number } {
  const entityBySlug = new Map(entities.map((entity) => [entity.slug, entity]))
  const term = search.trim().toLowerCase()

  const datedEntries: Array<TimelineEntry> = []
  const undatedEntries: Array<TimelineEntry> = []

  for (const edge of edges) {
    const source = entityBySlug.get(edge.sourceSlug)
    const target = entityBySlug.get(edge.targetSlug)
    if (!source || !target) {
      continue
    }

    if (!edgeMatchesTypes(source, target, selectedTypes)) {
      continue
    }
    if (!edgeMatchesSearch(edge, source, target, term)) {
      continue
    }

    const sortYear = getSortYear(edge)
    const entry: TimelineEntry = {
      edge,
      source,
      target,
      sortYear,
      yearRange: formatEdgeYearRange(edge),
    }

    if (sortYear === null) {
      undatedEntries.push(entry)
    } else {
      datedEntries.push(entry)
    }
  }

  const byYear = new Map<number, Array<TimelineEntry>>()
  for (const entry of datedEntries) {
    const year = entry.sortYear!
    const list = byYear.get(year) ?? []
    list.push(entry)
    byYear.set(year, list)
  }

  const groups: Array<TimelineGroup> = [...byYear.entries()]
    .sort(([yearA], [yearB]) => yearA - yearB)
    .map(([year, entries]) => ({
      year,
      entries: entries.sort((a, b) =>
        a.source.name.localeCompare(b.source.name),
      ),
    }))

  if (showUndated && undatedEntries.length > 0) {
    groups.push({
      year: 'undated',
      entries: undatedEntries.sort((a, b) =>
        a.source.name.localeCompare(b.source.name),
      ),
    })
  }

  return {
    groups,
    datedCount: datedEntries.length,
    undatedCount: undatedEntries.length,
  }
}
