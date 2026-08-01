import type { Doc } from '../../convex/_generated/dataModel'

type Entity = Doc<'entities'>

type EntitySearchResult = {
  entity: Entity
  score: number
}

function scoreEntity(entity: Entity, term: string): number {
  const name = entity.name.toLowerCase()
  const slug = entity.slug.toLowerCase()

  if (name.startsWith(term) || slug.startsWith(term)) {
    return 100
  }
  if (name.includes(term) || slug.includes(term)) {
    return 50
  }
  if (entity.summary.toLowerCase().includes(term)) {
    return 30
  }
  if (entity.tags.some((tag) => tag.toLowerCase().includes(term))) {
    return 20
  }
  return 0
}

export function searchEntities(
  entities: Array<Entity>,
  search: string,
  selectedTypes: ReadonlySet<string>,
): Array<Entity> {
  const typeFiltered =
    selectedTypes.size === 0
      ? entities
      : entities.filter((entity) => selectedTypes.has(entity.type))

  const term = search.trim().toLowerCase()

  if (!term) {
    return [...typeFiltered].sort((a, b) => a.name.localeCompare(b.name))
  }

  const results: Array<EntitySearchResult> = []
  for (const entity of typeFiltered) {
    const score = scoreEntity(entity, term)
    if (score > 0) {
      results.push({ entity, score })
    }
  }

  return results
    .sort((a, b) => {
      if (b.score !== a.score) {
        return b.score - a.score
      }
      return a.entity.name.localeCompare(b.entity.name)
    })
    .map((result) => result.entity)
}
