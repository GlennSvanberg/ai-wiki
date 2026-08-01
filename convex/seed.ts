import { v } from "convex/values";
import { mutation } from "./_generated/server";
import { findEdgeByKey, findEntityBySlug } from "./lib/merge";
import type { Doc } from "./_generated/dataModel";
import type { ProposedEdge, ProposedEntity } from "./lib/types";
import { SEED_EDGES, SEED_ENTITIES } from "./seedData";

async function upsertEntity(
  ctx: Parameters<typeof findEntityBySlug>[0],
  entity: ProposedEntity,
): Promise<void> {
  const existing = await findEntityBySlug(ctx, entity.slug);
  const payload = {
    slug: entity.slug,
    name: entity.name,
    type: entity.type,
    summary: entity.summary,
    contentMarkdown: entity.contentMarkdown ?? "",
    tags: entity.tags ?? [],
    avatarUrl: entity.avatarUrl,
  };

  if (!existing) {
    await ctx.db.insert("entities", payload);
    return;
  }

  const patch: Partial<Doc<"entities">> = {
    name: payload.name,
    type: payload.type,
    summary: payload.summary,
    contentMarkdown: payload.contentMarkdown,
    tags: payload.tags,
  };

  if (payload.avatarUrl !== undefined) {
    patch.avatarUrl = payload.avatarUrl;
  }

  await ctx.db.patch("entities", existing._id, patch);
}

async function upsertEdge(
  ctx: Parameters<typeof findEdgeByKey>[0],
  edge: ProposedEdge,
): Promise<void> {
  const existing = await findEdgeByKey(
    ctx,
    edge.sourceSlug,
    edge.targetSlug,
    edge.relation,
  );

  if (!existing) {
    await ctx.db.insert("edges", edge);
    return;
  }

  await ctx.db.patch("edges", existing._id, {
    startYear: edge.startYear,
    endYear: edge.endYear,
    notes: edge.notes,
  });
}

export const seedSampleData = mutation({
  args: {},
  returns: v.object({
    entityCount: v.number(),
    edgeCount: v.number(),
  }),
  handler: async (ctx) => {
    for (const entity of SEED_ENTITIES) {
      await upsertEntity(ctx, entity);
    }

    for (const edge of SEED_EDGES) {
      await upsertEdge(ctx, edge);
    }

    return {
      entityCount: SEED_ENTITIES.length,
      edgeCount: SEED_EDGES.length,
    };
  },
});
