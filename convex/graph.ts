import { v } from "convex/values";
import { query } from "./_generated/server";
import { edgeDocValidator, entityDocValidator } from "./lib/validators";

export const getGraph = query({
  args: {},
  returns: v.object({
    entities: v.array(entityDocValidator),
    edges: v.array(edgeDocValidator),
  }),
  handler: async (ctx) => {
    const entities = await ctx.db.query("entities").collect();
    const edges = await ctx.db.query("edges").collect();
    return { entities, edges };
  },
});
