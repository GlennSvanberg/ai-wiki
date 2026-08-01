import { v } from "convex/values";

export const entityFields = {
  slug: v.string(),
  name: v.string(),
  type: v.string(),
  summary: v.string(),
  contentMarkdown: v.string(),
  tags: v.array(v.string()),
  avatarUrl: v.optional(v.string()),
};

export const entityPayloadValidator = v.object(entityFields);

export const entityDocValidator = v.object({
  _id: v.id("entities"),
  _creationTime: v.number(),
  ...entityFields,
});

export const edgeFields = {
  sourceSlug: v.string(),
  targetSlug: v.string(),
  relation: v.string(),
  startYear: v.optional(v.number()),
  endYear: v.optional(v.number()),
  notes: v.optional(v.string()),
};

export const edgePayloadValidator = v.object(edgeFields);

export const edgeDocValidator = v.object({
  _id: v.id("edges"),
  _creationTime: v.number(),
  ...edgeFields,
});

export const ingestDraftStatusValidator = v.union(
  v.literal("pending"),
  v.literal("ready"),
  v.literal("failed"),
  v.literal("approved"),
  v.literal("discarded"),
);

export const proposedEntityValidator = v.object({
  slug: v.string(),
  name: v.string(),
  type: v.string(),
  summary: v.string(),
  contentMarkdown: v.optional(v.string()),
  appendMarkdown: v.optional(v.string()),
  tags: v.optional(v.array(v.string())),
  avatarUrl: v.optional(v.string()),
  replaceContent: v.optional(v.boolean()),
});

export const proposedEdgeValidator = v.object({
  sourceSlug: v.string(),
  targetSlug: v.string(),
  relation: v.string(),
  startYear: v.optional(v.number()),
  endYear: v.optional(v.number()),
  notes: v.optional(v.string()),
});

export const ingestDraftDocValidator = v.object({
  _id: v.id("ingestDrafts"),
  _creationTime: v.number(),
  prompt: v.string(),
  status: ingestDraftStatusValidator,
  proposedEntities: v.array(proposedEntityValidator),
  proposedEdges: v.array(proposedEdgeValidator),
  errorMessage: v.optional(v.string()),
  modelNotes: v.optional(v.string()),
  autoApply: v.optional(v.boolean()),
  resultSummary: v.optional(v.string()),
});
