import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";
import {
  ingestDraftStatusValidator,
  proposedEdgeValidator,
  proposedEntityValidator,
} from "./lib/validators";

export default defineSchema({
  entities: defineTable({
    slug: v.string(),
    name: v.string(),
    type: v.string(),
    summary: v.string(),
    contentMarkdown: v.string(),
    tags: v.array(v.string()),
    avatarUrl: v.optional(v.string()),
  })
    .index("by_slug", ["slug"])
    .index("by_type", ["type"]),

  edges: defineTable({
    sourceSlug: v.string(),
    targetSlug: v.string(),
    relation: v.string(),
    startYear: v.optional(v.number()),
    endYear: v.optional(v.number()),
    notes: v.optional(v.string()),
  })
    .index("by_source", ["sourceSlug"])
    .index("by_target", ["targetSlug"])
    .index("by_source_and_target", ["sourceSlug", "targetSlug"]),

  ingestDrafts: defineTable({
    prompt: v.string(),
    status: ingestDraftStatusValidator,
    proposedEntities: v.array(proposedEntityValidator),
    proposedEdges: v.array(proposedEdgeValidator),
    errorMessage: v.optional(v.string()),
    modelNotes: v.optional(v.string()),
    autoApply: v.optional(v.boolean()),
    resultSummary: v.optional(v.string()),
  }).index("by_status", ["status"]),
});
