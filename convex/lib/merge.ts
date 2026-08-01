import type { MutationCtx } from "../_generated/server";
import type { Doc, Id } from "../_generated/dataModel";
import type { ProposedEdge, ProposedEntity } from "./types";

export async function findEntityBySlug(
  ctx: MutationCtx,
  slug: string,
): Promise<Doc<"entities"> | null> {
  return await ctx.db
    .query("entities")
    .withIndex("by_slug", (q) => q.eq("slug", slug))
    .unique();
}

export async function findEdgeByKey(
  ctx: MutationCtx,
  sourceSlug: string,
  targetSlug: string,
  relation: string,
): Promise<Doc<"edges"> | null> {
  const candidates = await ctx.db
    .query("edges")
    .withIndex("by_source_and_target", (q) =>
      q.eq("sourceSlug", sourceSlug).eq("targetSlug", targetSlug),
    )
    .collect();

  return candidates.find((edge) => edge.relation === relation) ?? null;
}

function appendIfMissing(existing: string, addition: string): string {
  const trimmed = addition.trim();
  if (trimmed.length === 0) {
    return existing;
  }
  if (existing.includes(trimmed)) {
    return existing;
  }
  if (existing.trim().length === 0) {
    return trimmed;
  }
  return `${existing.trimEnd()}\n\n${trimmed}`;
}

function mergeTags(
  existing: Array<string>,
  proposed: Array<string>,
): Array<string> {
  const seen = new Set<string>();
  const merged: Array<string> = [];
  for (const tag of [...existing, ...proposed]) {
    const trimmed = tag.trim();
    if (trimmed.length === 0) {
      continue;
    }
    const key = trimmed.toLowerCase();
    if (seen.has(key)) {
      continue;
    }
    seen.add(key);
    merged.push(trimmed);
  }
  return merged;
}

/**
 * Merge a proposed entity into the live wiki.
 *
 * Never clobbers a non-empty article unless `replaceContent` is explicitly true
 * (admin "replace content" checkbox). Additive updates use `appendMarkdown` only.
 */
export async function mergeEntityFromDraft(
  ctx: MutationCtx,
  proposed: ProposedEntity,
): Promise<Id<"entities">> {
  const existing = await findEntityBySlug(ctx, proposed.slug);
  const tags = proposed.tags ?? [];
  const contentMarkdown = proposed.contentMarkdown ?? "";
  const appendMarkdown = proposed.appendMarkdown?.trim() ?? "";

  if (!existing) {
    const initialContent =
      contentMarkdown.length > 0
        ? contentMarkdown
        : appendMarkdown.length > 0
          ? appendMarkdown
          : "";
    return await ctx.db.insert("entities", {
      slug: proposed.slug,
      name: proposed.name,
      type: proposed.type,
      summary: proposed.summary,
      contentMarkdown: initialContent,
      tags,
      avatarUrl: proposed.avatarUrl,
    });
  }

  const existingHasContent = existing.contentMarkdown.trim().length > 0;
  const forceReplace = proposed.replaceContent === true;

  const patch: Partial<Doc<"entities">> = {
    name: proposed.name.trim().length > 0 ? proposed.name : existing.name,
    type: proposed.type.trim().length > 0 ? proposed.type : existing.type,
    tags: mergeTags(existing.tags, tags),
  };

  // Keep an existing summary unless empty or the caller is doing a full replace.
  if (
    forceReplace ||
    existing.summary.trim().length === 0 ||
    proposed.summary.trim().length > existing.summary.trim().length
  ) {
    if (proposed.summary.trim().length > 0) {
      patch.summary = proposed.summary;
    }
  }

  if (!existingHasContent) {
    // Stub / empty article — safe to write body.
    if (contentMarkdown.length > 0) {
      patch.contentMarkdown = appendIfMissing(contentMarkdown, appendMarkdown);
    } else if (appendMarkdown.length > 0) {
      patch.contentMarkdown = appendMarkdown;
    }
  } else if (forceReplace && contentMarkdown.length > 0) {
    // Explicit admin replace only.
    patch.contentMarkdown = appendIfMissing(contentMarkdown, appendMarkdown);
  } else if (appendMarkdown.length > 0) {
    // Additive update — never touch the existing body except to append.
    patch.contentMarkdown = appendIfMissing(
      existing.contentMarkdown,
      appendMarkdown,
    );
  }
  // If the model sent a rewritten contentMarkdown without appendMarkdown and
  // without forceReplace, ignore the body entirely — do not wipe or duplicate.

  if (proposed.avatarUrl !== undefined) {
    patch.avatarUrl = proposed.avatarUrl;
  }

  await ctx.db.patch("entities", existing._id, patch);
  return existing._id;
}

export async function mergeEdgeFromDraft(
  ctx: MutationCtx,
  proposed: ProposedEdge,
): Promise<Id<"edges">> {
  const existing = await findEdgeByKey(
    ctx,
    proposed.sourceSlug,
    proposed.targetSlug,
    proposed.relation,
  );

  if (!existing) {
    return await ctx.db.insert("edges", {
      sourceSlug: proposed.sourceSlug,
      targetSlug: proposed.targetSlug,
      relation: proposed.relation,
      startYear: proposed.startYear,
      endYear: proposed.endYear,
      notes: proposed.notes,
    });
  }

  const patch: Partial<Doc<"edges">> = {};
  if (proposed.startYear !== undefined) {
    patch.startYear = proposed.startYear;
  }
  if (proposed.endYear !== undefined) {
    patch.endYear = proposed.endYear;
  }
  if (proposed.notes !== undefined) {
    patch.notes = proposed.notes;
  }

  if (Object.keys(patch).length > 0) {
    await ctx.db.patch("edges", existing._id, patch);
  }

  return existing._id;
}
