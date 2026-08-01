import type { Doc } from '../../convex/_generated/dataModel'

type Entity = Doc<'entities'>
type Edge = Doc<'edges'>

function expandNeighborhood(
  matchedSlugs: ReadonlySet<string>,
  edges: Array<Edge>,
): Set<string> {
  const neighborhoodSlugs = new Set(matchedSlugs)
  for (const edge of edges) {
    if (matchedSlugs.has(edge.sourceSlug)) {
      neighborhoodSlugs.add(edge.targetSlug)
    }
    if (matchedSlugs.has(edge.targetSlug)) {
      neighborhoodSlugs.add(edge.sourceSlug)
    }
  }
  return neighborhoodSlugs
}

export function filterGraph(
  entities: Array<Entity>,
  edges: Array<Edge>,
  search: string,
  selectedTypes: ReadonlySet<string>,
  focusSlug?: string,
): { nodes: Array<Entity>; edges: Array<Edge> } {
  const typeFiltered =
    selectedTypes.size === 0
      ? entities
      : entities.filter((entity) => selectedTypes.has(entity.type))

  const visibleSlugs = new Set(typeFiltered.map((entity) => entity.slug))

  const typeFilteredEdges = edges.filter(
    (edge) =>
      visibleSlugs.has(edge.sourceSlug) && visibleSlugs.has(edge.targetSlug),
  )

  // Focused node: show its 1-hop neighborhood (type filters still apply).
  if (focusSlug) {
    if (!visibleSlugs.has(focusSlug)) {
      return { nodes: [], edges: [] }
    }

    const neighborhoodSlugs = expandNeighborhood(
      new Set([focusSlug]),
      typeFilteredEdges,
    )
    const nodes = typeFiltered.filter((entity) =>
      neighborhoodSlugs.has(entity.slug),
    )
    const nodeSlugs = new Set(nodes.map((entity) => entity.slug))
    const filteredEdges = typeFilteredEdges.filter(
      (edge) =>
        nodeSlugs.has(edge.sourceSlug) && nodeSlugs.has(edge.targetSlug),
    )
    return { nodes, edges: filteredEdges }
  }

  const term = search.trim().toLowerCase()
  if (!term) {
    return { nodes: typeFiltered, edges: typeFilteredEdges }
  }

  const matchedSlugs = new Set<string>()
  for (const entity of typeFiltered) {
    if (
      entity.name.toLowerCase().includes(term) ||
      entity.slug.toLowerCase().includes(term)
    ) {
      matchedSlugs.add(entity.slug)
    }
  }

  const neighborhoodSlugs = expandNeighborhood(matchedSlugs, typeFilteredEdges)
  const nodes = typeFiltered.filter((entity) =>
    neighborhoodSlugs.has(entity.slug),
  )
  const nodeSlugs = new Set(nodes.map((entity) => entity.slug))
  const filteredEdges = typeFilteredEdges.filter(
    (edge) =>
      nodeSlugs.has(edge.sourceSlug) && nodeSlugs.has(edge.targetSlug),
  )

  return { nodes, edges: filteredEdges }
}
