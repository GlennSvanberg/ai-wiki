import { v } from "convex/values";
import { query } from "./_generated/server";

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

export const listRelations = query({
  args: {},
  returns: v.array(v.string()),
  handler: async (ctx) => {
    const edges = await ctx.db.query("edges").collect();
    const relations = new Set<string>();
    for (const edge of edges) {
      if (edge.relation.trim().length > 0) {
        relations.add(edge.relation);
      }
    }
    return [...relations].sort();
  },
});

export const listTags = query({
  args: {},
  returns: v.array(v.string()),
  handler: async (ctx) => {
    const entities = await ctx.db.query("entities").collect();
    const tags = new Set<string>();
    for (const entity of entities) {
      for (const tag of entity.tags) {
        if (tag.trim().length > 0) {
          tags.add(tag);
        }
      }
    }
    return [...tags].sort();
  },
});
