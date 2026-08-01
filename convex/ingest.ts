import { v } from "convex/values";
import { internal } from "./_generated/api";
import type { MutationCtx } from "./_generated/server";
import {
  internalMutation,
  internalQuery,
  mutation,
  query,
} from "./_generated/server";
import type { ProposedEdge, ProposedEntity } from "./lib/types";
import {
  ingestDraftDocValidator,
  ingestDraftStatusValidator,
  proposedEdgeValidator,
  proposedEntityValidator,
} from "./lib/validators";
import { mergeEdgeFromDraft, mergeEntityFromDraft } from "./lib/merge";

function buildResultSummary(
  summaryMessage: string | undefined,
  modelNotes: string | undefined,
  entities: Array<{ slug: string; name: string; type: string }>,
  edges: Array<{
    sourceSlug: string;
    targetSlug: string;
    relation: string;
  }>,
): string {
  const parts: Array<string> = [];

  if (summaryMessage && summaryMessage.trim().length > 0) {
    parts.push(summaryMessage.trim());
  } else {
    parts.push(
      `Applied ${entities.length} entit${entities.length === 1 ? "y" : "ies"} and ${edges.length} edge${edges.length === 1 ? "" : "s"}.`,
    );
  }

  if (entities.length > 0) {
    parts.push("");
    parts.push("Entities:");
    for (const entity of entities) {
      parts.push(`- ${entity.name} (${entity.type}) — [[${entity.slug}]]`);
    }
  }

  if (edges.length > 0) {
    parts.push("");
    parts.push("Edges:");
    for (const edge of edges) {
      parts.push(
        `- ${edge.sourceSlug} —[${edge.relation}]→ ${edge.targetSlug}`,
      );
    }
  }

  if (modelNotes && modelNotes.trim().length > 0) {
    parts.push("");
    parts.push(`Notes: ${modelNotes.trim()}`);
  }

  return parts.join("\n");
}

async function mergeDraftContents(
  ctx: MutationCtx,
  proposedEntities: Array<ProposedEntity>,
  proposedEdges: Array<ProposedEdge>,
  replaceContentOverride?: boolean,
) {
  for (const proposed of proposedEntities) {
    await mergeEntityFromDraft(ctx, {
      ...proposed,
      // Chat / AI auto-apply never force-replaces article bodies.
      // Only the admin approve checkbox passes replaceContentOverride=true.
      replaceContent:
        replaceContentOverride === true
          ? true
          : replaceContentOverride === false
            ? false
            : proposed.replaceContent,
    });
  }

  for (const proposed of proposedEdges) {
    await mergeEdgeFromDraft(ctx, proposed);
  }
}

export const listDrafts = query({
  args: {
    status: v.optional(ingestDraftStatusValidator),
  },
  returns: v.array(ingestDraftDocValidator),
  handler: async (ctx, args) => {
    if (args.status !== undefined) {
      return await ctx.db
        .query("ingestDrafts")
        .withIndex("by_status", (q) => q.eq("status", args.status!))
        .order("desc")
        .collect();
    }

    return await ctx.db.query("ingestDrafts").order("desc").collect();
  },
});

export const listChatEdits = query({
  args: {},
  returns: v.array(ingestDraftDocValidator),
  handler: async (ctx) => {
    const drafts = await ctx.db.query("ingestDrafts").order("asc").collect();
    return drafts.filter((draft) => draft.autoApply === true);
  },
});

export const getDraft = query({
  args: {
    draftId: v.id("ingestDrafts"),
  },
  returns: v.union(ingestDraftDocValidator, v.null()),
  handler: async (ctx, args) => {
    return await ctx.db.get("ingestDrafts", args.draftId);
  },
});

export const createDraft = mutation({
  args: {
    prompt: v.string(),
  },
  returns: v.id("ingestDrafts"),
  handler: async (ctx, args) => {
    return await ctx.db.insert("ingestDrafts", {
      prompt: args.prompt,
      status: "pending",
      proposedEntities: [],
      proposedEdges: [],
    });
  },
});

export const startIngest = mutation({
  args: {
    prompt: v.string(),
  },
  returns: v.id("ingestDrafts"),
  handler: async (ctx, args) => {
    const trimmed = args.prompt.trim();
    if (trimmed.length === 0) {
      throw new Error("Prompt cannot be empty");
    }

    const draftId = await ctx.db.insert("ingestDrafts", {
      prompt: trimmed,
      status: "pending",
      proposedEntities: [],
      proposedEdges: [],
      autoApply: false,
    });

    await ctx.scheduler.runAfter(0, internal.ingestActions.runIngest, {
      draftId,
    });

    return draftId;
  },
});

export const startChatEdit = mutation({
  args: {
    prompt: v.string(),
  },
  returns: v.id("ingestDrafts"),
  handler: async (ctx, args) => {
    const trimmed = args.prompt.trim();
    if (trimmed.length === 0) {
      throw new Error("Prompt cannot be empty");
    }

    const draftId = await ctx.db.insert("ingestDrafts", {
      prompt: trimmed,
      status: "pending",
      proposedEntities: [],
      proposedEdges: [],
      autoApply: true,
    });

    await ctx.scheduler.runAfter(0, internal.ingestActions.runIngest, {
      draftId,
    });

    return draftId;
  },
});

export const getDraftInternal = internalQuery({
  args: {
    draftId: v.id("ingestDrafts"),
  },
  returns: v.union(ingestDraftDocValidator, v.null()),
  handler: async (ctx, args) => {
    return await ctx.db.get("ingestDrafts", args.draftId);
  },
});

const catalogEntityValidator = v.object({
  slug: v.string(),
  name: v.string(),
  type: v.string(),
  summary: v.string(),
  contentPreview: v.string(),
  contentLength: v.number(),
  hasContent: v.boolean(),
});

const catalogEdgeValidator = v.object({
  sourceSlug: v.string(),
  targetSlug: v.string(),
  relation: v.string(),
  startYear: v.optional(v.number()),
  endYear: v.optional(v.number()),
});

export const getWikiCatalog = internalQuery({
  args: {},
  returns: v.object({
    entities: v.array(catalogEntityValidator),
    edges: v.array(catalogEdgeValidator),
    types: v.array(v.string()),
    relations: v.array(v.string()),
  }),
  handler: async (ctx) => {
    const entities = await ctx.db.query("entities").collect();
    const edges = await ctx.db.query("edges").collect();

    const types = new Set<string>();
    const relations = new Set<string>();

    for (const entity of entities) {
      if (entity.type.trim().length > 0) {
        types.add(entity.type);
      }
    }
    for (const edge of edges) {
      if (edge.relation.trim().length > 0) {
        relations.add(edge.relation);
      }
    }

    return {
      entities: entities.map((entity) => {
        const content = entity.contentMarkdown ?? "";
        const previewLimit = 4000;
        return {
          slug: entity.slug,
          name: entity.name,
          type: entity.type,
          summary: entity.summary,
          contentPreview:
            content.length > previewLimit
              ? `${content.slice(0, previewLimit)}\n…`
              : content,
          contentLength: content.length,
          hasContent: content.trim().length > 0,
        };
      }),
      edges: edges.map((edge) => ({
        sourceSlug: edge.sourceSlug,
        targetSlug: edge.targetSlug,
        relation: edge.relation,
        startYear: edge.startYear,
        endYear: edge.endYear,
      })),
      types: [...types].sort(),
      relations: [...relations].sort(),
    };
  },
});

const fullArticleValidator = v.object({
  slug: v.string(),
  name: v.string(),
  type: v.string(),
  summary: v.string(),
  contentMarkdown: v.string(),
  tags: v.array(v.string()),
  hasContent: v.boolean(),
});

/** Full article bodies for focus entities (no truncation). */
export const getArticlesBySlugs = internalQuery({
  args: {
    slugs: v.array(v.string()),
  },
  returns: v.array(fullArticleValidator),
  handler: async (ctx, args) => {
    const results = [];
    const seen = new Set<string>();
    for (const raw of args.slugs) {
      const slug = raw.trim().toLowerCase();
      if (slug.length === 0 || seen.has(slug)) {
        continue;
      }
      seen.add(slug);
      const entity = await ctx.db
        .query("entities")
        .withIndex("by_slug", (q) => q.eq("slug", slug))
        .unique();
      if (!entity) {
        continue;
      }
      const content = entity.contentMarkdown ?? "";
      results.push({
        slug: entity.slug,
        name: entity.name,
        type: entity.type,
        summary: entity.summary,
        contentMarkdown: content,
        tags: entity.tags,
        hasContent: content.trim().length > 0,
      });
    }
    return results;
  },
});

export const completeDraft = internalMutation({
  args: {
    draftId: v.id("ingestDrafts"),
    proposedEntities: v.array(proposedEntityValidator),
    proposedEdges: v.array(proposedEdgeValidator),
    modelNotes: v.optional(v.string()),
    summaryMessage: v.optional(v.string()),
  },
  returns: v.null(),
  handler: async (ctx, args) => {
    const draft = await ctx.db.get("ingestDrafts", args.draftId);
    if (!draft) {
      return null;
    }

    const resultSummary = buildResultSummary(
      args.summaryMessage,
      args.modelNotes,
      args.proposedEntities,
      args.proposedEdges,
    );

    if (draft.autoApply === true) {
      // Auto-apply is append-only for existing articles.
      await mergeDraftContents(
        ctx,
        args.proposedEntities,
        args.proposedEdges,
        false,
      );
      await ctx.db.patch("ingestDrafts", args.draftId, {
        status: "approved",
        proposedEntities: args.proposedEntities,
        proposedEdges: args.proposedEdges,
        modelNotes: args.modelNotes,
        errorMessage: undefined,
        resultSummary,
      });
      return null;
    }

    await ctx.db.patch("ingestDrafts", args.draftId, {
      status: "ready",
      proposedEntities: args.proposedEntities,
      proposedEdges: args.proposedEdges,
      modelNotes: args.modelNotes,
      errorMessage: undefined,
      resultSummary: args.summaryMessage,
    });

    return null;
  },
});

export const failDraft = internalMutation({
  args: {
    draftId: v.id("ingestDrafts"),
    errorMessage: v.string(),
  },
  returns: v.null(),
  handler: async (ctx, args) => {
    await ctx.db.patch("ingestDrafts", args.draftId, {
      status: "failed",
      errorMessage: args.errorMessage,
    });
    return null;
  },
});

export const discardDraft = mutation({
  args: {
    draftId: v.id("ingestDrafts"),
  },
  returns: v.null(),
  handler: async (ctx, args) => {
    const draft = await ctx.db.get("ingestDrafts", args.draftId);
    if (!draft) {
      throw new Error("Draft not found");
    }

    if (draft.status === "approved") {
      throw new Error("Cannot discard an approved draft");
    }

    await ctx.db.patch("ingestDrafts", args.draftId, { status: "discarded" });
    return null;
  },
});

export const approveDraft = mutation({
  args: {
    draftId: v.id("ingestDrafts"),
    replaceContent: v.optional(v.boolean()),
  },
  returns: v.object({
    entityIds: v.array(v.id("entities")),
    edgeIds: v.array(v.id("edges")),
  }),
  handler: async (ctx, args) => {
    const draft = await ctx.db.get("ingestDrafts", args.draftId);
    if (!draft) {
      throw new Error("Draft not found");
    }

    if (draft.status !== "ready") {
      throw new Error(
        `Draft must be in ready status to approve (current: ${draft.status})`,
      );
    }

    const entityIds = [];
    for (const proposed of draft.proposedEntities) {
      const entityId = await mergeEntityFromDraft(ctx, {
        ...proposed,
        // Only the admin checkbox may force a full body replace.
        replaceContent: args.replaceContent === true,
      });
      entityIds.push(entityId);
    }

    const edgeIds = [];
    for (const proposed of draft.proposedEdges) {
      const edgeId = await mergeEdgeFromDraft(ctx, proposed);
      edgeIds.push(edgeId);
    }

    const resultSummary = buildResultSummary(
      draft.resultSummary,
      draft.modelNotes,
      draft.proposedEntities,
      draft.proposedEdges,
    );

    await ctx.db.patch("ingestDrafts", args.draftId, {
      status: "approved",
      resultSummary,
    });
    return { entityIds, edgeIds };
  },
});
