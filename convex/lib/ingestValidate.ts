import type { ProposedEdge, ProposedEntity } from "./types";

const WIKILINK_RE = /\[\[([^\]]+)\]\]/g;

export function normalizeSlug(slug: string): string {
  return slug
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export function extractWikilinkSlugs(markdown: string): Array<string> {
  const slugs = new Set<string>();
  for (const match of markdown.matchAll(WIKILINK_RE)) {
    const raw = match[1]?.trim() ?? "";
    if (raw.length === 0) {
      continue;
    }
    const slug = normalizeSlug(raw.includes("|") ? raw.split("|")[0]! : raw);
    if (slug.length > 0) {
      slugs.add(slug);
    }
  }
  return [...slugs];
}

export type CatalogMatch = {
  slug: string;
  name: string;
  type: string;
  summary: string;
};

/** Prefer an existing catalog slug when names nearly match. */
export function findCatalogMatch(
  nameOrSlug: string,
  catalog: Array<CatalogMatch>,
): CatalogMatch | null {
  const normalized = normalizeSlug(nameOrSlug);
  const exact = catalog.find((entity) => entity.slug === normalized);
  if (exact) {
    return exact;
  }

  const lowerName = nameOrSlug.trim().toLowerCase();
  const byName = catalog.find(
    (entity) => entity.name.trim().toLowerCase() === lowerName,
  );
  if (byName) {
    return byName;
  }

  // Loose contains match when unambiguous
  const contains = catalog.filter((entity) => {
    const n = entity.name.toLowerCase();
    return n.includes(lowerName) || lowerName.includes(n);
  });
  if (contains.length === 1) {
    return contains[0]!;
  }

  return null;
}

export function preferExistingRelation(
  relation: string,
  existingRelations: Array<string>,
): string {
  const trimmed = relation.trim();
  if (trimmed.length === 0) {
    return "related-to";
  }
  const lower = trimmed.toLowerCase();
  const exact = existingRelations.find((r) => r.toLowerCase() === lower);
  if (exact) {
    return exact;
  }
  const normalized = normalizeSlug(trimmed);
  const bySlug = existingRelations.find(
    (r) => normalizeSlug(r) === normalized,
  );
  return bySlug ?? trimmed;
}

/**
 * Drop edges whose endpoints are unknown; ensure every wikilink has an entity
 * (create stubs for missing ones). Remap near-duplicate slugs to catalog hits.
 */
export function validateAndRepairIngest(
  entities: Array<ProposedEntity>,
  edges: Array<ProposedEdge>,
  catalog: Array<CatalogMatch>,
  existingRelations: Array<string>,
): {
  entities: Array<ProposedEntity>;
  edges: Array<ProposedEdge>;
  notes: Array<string>;
} {
  const notes: Array<string> = [];
  const catalogBySlug = new Map(catalog.map((e) => [e.slug, e]));
  const proposedBySlug = new Map<string, ProposedEntity>();

  for (const entity of entities) {
    const match = findCatalogMatch(entity.slug, catalog) ??
      findCatalogMatch(entity.name, catalog);
    const slug = match?.slug ?? normalizeSlug(entity.slug);
    if (match && match.slug !== normalizeSlug(entity.slug)) {
      notes.push(`Remapped slug ${entity.slug} → ${match.slug}`);
    }
    proposedBySlug.set(slug, {
      ...entity,
      slug,
      name: entity.name.trim() || match?.name || slug,
      type: entity.type.trim() || match?.type || "concept",
      summary: entity.summary.trim() || match?.summary || "",
    });
  }

  // Collect wikilinks from all bodies
  const linkedSlugs = new Set<string>();
  for (const entity of proposedBySlug.values()) {
    for (const slug of extractWikilinkSlugs(entity.contentMarkdown ?? "")) {
      linkedSlugs.add(slug);
    }
    for (const slug of extractWikilinkSlugs(entity.appendMarkdown ?? "")) {
      linkedSlugs.add(slug);
    }
  }

  for (const slug of linkedSlugs) {
    if (proposedBySlug.has(slug) || catalogBySlug.has(slug)) {
      continue;
    }
    const match = findCatalogMatch(slug, catalog);
    if (match) {
      // Will rewrite links? For now just ensure edge targets resolve via catalog.
      continue;
    }
    // Create a stub so the graph node exists
    proposedBySlug.set(slug, {
      slug,
      name: slug
        .split("-")
        .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
        .join(" "),
      type: "concept",
      summary: `Stub created from wikilink [[${slug}]].`,
      contentMarkdown: "",
      tags: ["stub"],
      replaceContent: false,
    });
    notes.push(`Created stub for missing wikilink target: ${slug}`);
  }

  const knownSlugs = new Set<string>([
    ...catalogBySlug.keys(),
    ...proposedBySlug.keys(),
  ]);

  const repairedEdges: Array<ProposedEdge> = [];
  const seenEdgeKeys = new Set<string>();

  for (const edge of edges) {
    let sourceSlug = normalizeSlug(edge.sourceSlug);
    let targetSlug = normalizeSlug(edge.targetSlug);

    const sourceMatch =
      findCatalogMatch(sourceSlug, catalog) ??
      (proposedBySlug.has(sourceSlug) ? { slug: sourceSlug } : null);
    const targetMatch =
      findCatalogMatch(targetSlug, catalog) ??
      (proposedBySlug.has(targetSlug) ? { slug: targetSlug } : null);

    if (sourceMatch && "slug" in sourceMatch) {
      sourceSlug = sourceMatch.slug;
    }
    if (targetMatch && "slug" in targetMatch) {
      targetSlug = targetMatch.slug;
    }

    if (!knownSlugs.has(sourceSlug) || !knownSlugs.has(targetSlug)) {
      notes.push(
        `Dropped edge ${sourceSlug}→${targetSlug} (unknown endpoint)`,
      );
      continue;
    }

    if (sourceSlug === targetSlug) {
      notes.push(`Dropped self-edge on ${sourceSlug}`);
      continue;
    }

    const relation = preferExistingRelation(edge.relation, existingRelations);
    const key = `${sourceSlug}|${relation}|${targetSlug}`;
    if (seenEdgeKeys.has(key)) {
      continue;
    }
    seenEdgeKeys.add(key);

    repairedEdges.push({
      ...edge,
      sourceSlug,
      targetSlug,
      relation,
    });
  }

  // Ensure every wikilink between known nodes has at least a soft related-to edge
  // if no edge was proposed — skip auto-edges to avoid graph noise; edges come from model.

  return {
    entities: [...proposedBySlug.values()],
    edges: repairedEdges,
    notes,
  };
}

export function entitiesMentionedInPrompt(
  prompt: string,
  entities: Array<{ slug: string; name: string }>,
): Array<{ slug: string; name: string }> {
  const lower = prompt.toLowerCase();
  return entities.filter((entity) => {
    if (lower.includes(entity.slug.toLowerCase())) {
      return true;
    }
    if (lower.includes(entity.name.toLowerCase())) {
      return true;
    }
    const tokens = entity.name
      .toLowerCase()
      .split(/[^a-z0-9]+/)
      .filter((token) => token.length >= 4);
    return tokens.length > 0 && tokens.every((token) => lower.includes(token));
  });
}

export function buildNeighborhoodPack(
  focusSlugs: Array<string>,
  entities: Array<{ slug: string; name: string; type: string; summary: string }>,
  edges: Array<{
    sourceSlug: string;
    targetSlug: string;
    relation: string;
    startYear?: number;
    endYear?: number;
  }>,
): string {
  if (focusSlugs.length === 0) {
    return "(no focus entities yet)";
  }

  const bySlug = new Map(entities.map((e) => [e.slug, e]));
  const blocks: Array<string> = [];

  for (const slug of focusSlugs.slice(0, 10)) {
    const entity = bySlug.get(slug);
    if (!entity) {
      continue;
    }
    const neighborEdges = edges.filter(
      (edge) => edge.sourceSlug === slug || edge.targetSlug === slug,
    );
    const lines = neighborEdges.slice(0, 30).map((edge) => {
      const other =
        edge.sourceSlug === slug ? edge.targetSlug : edge.sourceSlug;
      const otherEntity = bySlug.get(other);
      const label = otherEntity
        ? `${other} (${otherEntity.name}, ${otherEntity.type})`
        : other;
      const years =
        edge.startYear !== undefined
          ? ` (${edge.startYear}${edge.endYear !== undefined ? `–${edge.endYear}` : ""})`
          : "";
      return edge.sourceSlug === slug
        ? `  → [${edge.relation}] ${label}${years}`
        : `  ← [${edge.relation}] ${label}${years}`;
    });

    blocks.push(
      `### ${entity.slug} — ${entity.name} (${entity.type})\n${entity.summary}\nNeighbors:\n${lines.length > 0 ? lines.join("\n") : "  (none)"}`,
    );
  }

  return blocks.join("\n\n");
}
