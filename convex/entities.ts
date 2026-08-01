import { v } from "convex/values";
import { mutation, query } from "./_generated/server";
import {
  entityDocValidator,
  entityPayloadValidator,
} from "./lib/validators";
import { findEntityBySlug } from "./lib/merge";
import type { Doc } from "./_generated/dataModel";

export const list = query({
  args: {
    type: v.optional(v.string()),
  },
  returns: v.array(entityDocValidator),
  handler: async (ctx, args) => {
    if (args.type !== undefined) {
      return await ctx.db
        .query("entities")
        .withIndex("by_type", (q) => q.eq("type", args.type!))
        .collect();
    }

    return await ctx.db.query("entities").collect();
  },
});

export const getBySlug = query({
  args: {
    slug: v.string(),
  },
  returns: v.union(entityDocValidator, v.null()),
  handler: async (ctx, args) => {
    return await ctx.db
      .query("entities")
      .withIndex("by_slug", (q) => q.eq("slug", args.slug))
      .unique();
  },
});

export const listTypes = query({
  args: {},
  returns: v.array(v.string()),
  handler: async (ctx) => {
    const entities = await ctx.db.query("entities").collect();
    const types = new Set<string>();
    for (const entity of entities) {
      if (entity.type.trim().length > 0) {
        types.add(entity.type);
      }
    }
    return [...types].sort();
  },
});

export const upsert = mutation({
  args: {
    entity: entityPayloadValidator,
  },
  returns: v.id("entities"),
  handler: async (ctx, args) => {
    const existing = await findEntityBySlug(ctx, args.entity.slug);

    if (!existing) {
      return await ctx.db.insert("entities", args.entity);
    }

    const patch: Partial<Doc<"entities">> = {
      name: args.entity.name,
      type: args.entity.type,
      summary: args.entity.summary,
      contentMarkdown: args.entity.contentMarkdown,
      tags: args.entity.tags,
    };

    if (args.entity.avatarUrl !== undefined) {
      patch.avatarUrl = args.entity.avatarUrl;
    }

    await ctx.db.patch("entities", existing._id, patch);
    return existing._id;
  },
});

export const remove = mutation({
  args: {
    slug: v.string(),
  },
  returns: v.null(),
  handler: async (ctx, args) => {
    const existing = await findEntityBySlug(ctx, args.slug);
    if (!existing) {
      throw new Error(`Entity not found: ${args.slug}`);
    }

    await ctx.db.delete("entities", existing._id);
    return null;
  },
});
