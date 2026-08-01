import { v } from "convex/values";
import { mutation, query } from "./_generated/server";
import { edgeDocValidator, edgePayloadValidator } from "./lib/validators";
import { findEdgeByKey } from "./lib/merge";
import type { Doc } from "./_generated/dataModel";

export const list = query({
  args: {},
  returns: v.array(edgeDocValidator),
  handler: async (ctx) => {
    return await ctx.db.query("edges").collect();
  },
});

export const listForEntity = query({
  args: {
    slug: v.string(),
  },
  returns: v.array(edgeDocValidator),
  handler: async (ctx, args) => {
    const asSource = await ctx.db
      .query("edges")
      .withIndex("by_source", (q) => q.eq("sourceSlug", args.slug))
      .collect();

    const asTarget = await ctx.db
      .query("edges")
      .withIndex("by_target", (q) => q.eq("targetSlug", args.slug))
      .collect();

    const byId = new Map<string, Doc<"edges">>();
    for (const edge of [...asSource, ...asTarget]) {
      byId.set(edge._id, edge);
    }

    return [...byId.values()];
  },
});

export const upsert = mutation({
  args: {
    edge: edgePayloadValidator,
  },
  returns: v.id("edges"),
  handler: async (ctx, args) => {
    const existing = await findEdgeByKey(
      ctx,
      args.edge.sourceSlug,
      args.edge.targetSlug,
      args.edge.relation,
    );

    if (!existing) {
      return await ctx.db.insert("edges", args.edge);
    }

    const patch: Partial<Doc<"edges">> = {
      startYear: args.edge.startYear,
      endYear: args.edge.endYear,
      notes: args.edge.notes,
    };

    await ctx.db.patch("edges", existing._id, patch);
    return existing._id;
  },
});

export const remove = mutation({
  args: {
    sourceSlug: v.string(),
    targetSlug: v.string(),
    relation: v.string(),
  },
  returns: v.null(),
  handler: async (ctx, args) => {
    const existing = await findEdgeByKey(
      ctx,
      args.sourceSlug,
      args.targetSlug,
      args.relation,
    );

    if (!existing) {
      throw new Error(
        `Edge not found: ${args.sourceSlug} -[${args.relation}]-> ${args.targetSlug}`,
      );
    }

    await ctx.db.delete("edges", existing._id);
    return null;
  },
});
