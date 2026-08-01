"use node";

import OpenAI from "openai";
import { v } from "convex/values";
import { internal } from "./_generated/api";
import { internalAction } from "./_generated/server";
import {
  buildNeighborhoodPack,
  entitiesMentionedInPrompt,
  normalizeSlug,
  validateAndRepairIngest,
} from "./lib/ingestValidate";
import type { ProposedEdge, ProposedEntity } from "./lib/types";
import { buildStyleGuideBlock } from "./lib/wikiStyle";

/** Research / linking — balanced GPT-5.6. */
const RESEARCH_MODEL = "gpt-5.6-terra";
/** Narrative writing + critic — flagship GPT-5.6. */
const WRITE_MODEL = "gpt-5.6-sol";

const RESEARCH_SCHEMA = {
  type: "object",
  properties: {
    facts: { type: "array", items: { type: "string" } },
    primaryTopics: {
      type: "array",
      items: {
        type: "object",
        properties: {
          name: { type: "string" },
          suggestedSlug: { type: "string" },
          type: { type: "string" },
          why: { type: "string" },
        },
        required: ["name", "suggestedSlug", "type", "why"],
        additionalProperties: false,
      },
    },
    relatedCatalogSlugs: { type: "array", items: { type: "string" } },
    relatedNewEntities: {
      type: "array",
      items: {
        type: "object",
        properties: {
          name: { type: "string" },
          suggestedSlug: { type: "string" },
          type: { type: "string" },
          summary: { type: "string" },
        },
        required: ["name", "suggestedSlug", "type", "summary"],
        additionalProperties: false,
      },
    },
    proposedRelations: {
      type: "array",
      items: {
        type: "object",
        properties: {
          sourceSlug: { type: "string" },
          targetSlug: { type: "string" },
          relation: { type: "string" },
          startYear: { type: "number" },
          endYear: { type: "number" },
          notes: { type: "string" },
        },
        required: [
          "sourceSlug",
          "targetSlug",
          "relation",
          "startYear",
          "endYear",
          "notes",
        ],
        additionalProperties: false,
      },
    },
    researchNotes: { type: "string" },
  },
  required: [
    "facts",
    "primaryTopics",
    "relatedCatalogSlugs",
    "relatedNewEntities",
    "proposedRelations",
    "researchNotes",
  ],
  additionalProperties: false,
} as const;

const INGEST_JSON_SCHEMA = {
  type: "object",
  properties: {
    summaryMessage: { type: "string" },
    entities: {
      type: "array",
      items: {
        type: "object",
        properties: {
          slug: { type: "string" },
          name: { type: "string" },
          type: { type: "string" },
          summary: { type: "string" },
          contentMarkdown: { type: "string" },
          appendMarkdown: { type: "string" },
          tags: { type: "array", items: { type: "string" } },
          replaceContent: { type: "boolean" },
        },
        required: [
          "slug",
          "name",
          "type",
          "summary",
          "contentMarkdown",
          "appendMarkdown",
          "tags",
          "replaceContent",
        ],
        additionalProperties: false,
      },
    },
    proposedEdges: {
      type: "array",
      items: {
        type: "object",
        properties: {
          sourceSlug: { type: "string" },
          targetSlug: { type: "string" },
          relation: { type: "string" },
          startYear: { type: "number" },
          endYear: { type: "number" },
          notes: { type: "string" },
        },
        required: [
          "sourceSlug",
          "targetSlug",
          "relation",
          "startYear",
          "endYear",
          "notes",
        ],
        additionalProperties: false,
      },
    },
    modelNotes: { type: "string" },
  },
  required: ["summaryMessage", "entities", "proposedEdges", "modelNotes"],
  additionalProperties: false,
} as const;

const CRITIC_SCHEMA = {
  type: "object",
  properties: {
    entities: {
      type: "array",
      items: {
        type: "object",
        properties: {
          slug: { type: "string" },
          summary: { type: "string" },
          contentMarkdown: { type: "string" },
          appendMarkdown: { type: "string" },
        },
        required: ["slug", "summary", "contentMarkdown", "appendMarkdown"],
        additionalProperties: false,
      },
    },
    critiqueNotes: { type: "string" },
  },
  required: ["entities", "critiqueNotes"],
  additionalProperties: false,
} as const;

type ResearchOutput = {
  facts: Array<string>;
  primaryTopics: Array<{
    name: string;
    suggestedSlug: string;
    type: string;
    why: string;
  }>;
  relatedCatalogSlugs: Array<string>;
  relatedNewEntities: Array<{
    name: string;
    suggestedSlug: string;
    type: string;
    summary: string;
  }>;
  proposedRelations: Array<{
    sourceSlug: string;
    targetSlug: string;
    relation: string;
    startYear: number;
    endYear: number;
    notes: string;
  }>;
  researchNotes: string;
};

type IngestModelOutput = {
  summaryMessage: string;
  entities: Array<{
    slug: string;
    name: string;
    type: string;
    summary: string;
    contentMarkdown: string;
    appendMarkdown: string;
    tags: Array<string>;
    replaceContent: boolean;
  }>;
  proposedEdges: Array<{
    sourceSlug: string;
    targetSlug: string;
    relation: string;
    startYear: number;
    endYear: number;
    notes: string;
  }>;
  modelNotes: string;
};

type CriticOutput = {
  entities: Array<{
    slug: string;
    summary: string;
    contentMarkdown: string;
    appendMarkdown: string;
  }>;
  critiqueNotes: string;
};

type CatalogEntity = {
  slug: string;
  name: string;
  type: string;
  summary: string;
  contentPreview: string;
  contentLength: number;
  hasContent: boolean;
};

type CatalogEdge = {
  sourceSlug: string;
  targetSlug: string;
  relation: string;
  startYear?: number;
  endYear?: number;
};

function extractOutputText(response: OpenAI.Responses.Response): string {
  if (response.output_text.length > 0) {
    return response.output_text;
  }

  const chunks: Array<string> = [];
  for (const item of response.output) {
    if (item.type !== "message") {
      continue;
    }
    for (const part of item.content) {
      if (part.type === "output_text") {
        chunks.push(part.text);
      }
    }
  }
  return chunks.join("");
}

async function runStructured<T>(
  openai: OpenAI,
  args: {
    model: string;
    system: string;
    user: string;
    schema: Record<string, unknown>;
    schemaName: string;
    useWebSearch?: boolean;
    reasoningEffort?: "low" | "medium" | "high";
  },
): Promise<T> {
  const response = await openai.responses.create({
    model: args.model,
    reasoning: { effort: args.reasoningEffort ?? "medium" },
    tools: args.useWebSearch ? [{ type: "web_search" }] : undefined,
    input: [
      { role: "system", content: args.system },
      { role: "user", content: args.user },
    ],
    text: {
      format: {
        type: "json_schema",
        name: args.schemaName,
        strict: true,
        schema: args.schema,
      },
    },
  });

  const outputText = extractOutputText(response);
  if (!outputText) {
    throw new Error(`Empty response from ${args.model} (${args.schemaName})`);
  }
  return JSON.parse(outputText) as T;
}

function buildCatalogIndex(
  entities: Array<CatalogEntity>,
  edges: Array<CatalogEdge>,
): string {
  const entityLines =
    entities.length === 0
      ? "(no entities yet)"
      : entities
          .map((entity) => {
            const flag = entity.hasContent ? "hasContent" : "stub";
            return `- ${entity.slug} | ${entity.name} | ${entity.type} | ${flag} (${entity.contentLength} chars) | ${entity.summary}`;
          })
          .join("\n");

  const edgeLines =
    edges.length === 0
      ? "(no edges yet)"
      : edges
          .slice(0, 400)
          .map((edge) => {
            const years =
              edge.startYear !== undefined
                ? ` (${edge.startYear}${edge.endYear !== undefined ? `–${edge.endYear}` : ""})`
                : "";
            return `- ${edge.sourceSlug} -[${edge.relation}]-> ${edge.targetSlug}${years}`;
          })
          .join("\n");

  const truncated =
    edges.length > 400 ? `\n(… ${edges.length - 400} more edges omitted)` : "";

  return `CURRENT WIKI ENTITIES (${entities.length}):
${entityLines}

CURRENT WIKI EDGES (${edges.length}):
${edgeLines}${truncated}`;
}

function buildResearchSystemPrompt(
  types: Array<string>,
  relations: Array<string>,
): string {
  return `You are the research pass for a personal AI-field knowledge wiki.

Use web search to gather accurate, up-to-date facts. Do not invent details you cannot verify.

Output a structured research brief ONLY — no article prose yet.

Goals:
1. List verified facts relevant to the user request.
2. Identify primary topics to create or update (with suggested URL-friendly slugs).
3. relatedCatalogSlugs: existing wiki slugs that should be linked (reuse exact slugs from the catalog).
4. relatedNewEntities: only entities NOT already in the catalog that are needed for a coherent graph.
5. proposedRelations: 3–12 edges using existing relation labels when they fit.
6. Prefer catalog types: ${types.join(", ") || "person, company, product, concept, event, place"}
7. Prefer catalog relations: ${relations.join(", ") || "co-founded, released, advised, acquired-by, ceo"}

Use 0 for unknown years and "" for empty notes.`;
}

function buildWriteSystemPrompt(
  types: Array<string>,
  relations: Array<string>,
): string {
  return `You are the writing pass for a personal AI-field knowledge wiki.

You receive: user request, research brief, wiki catalog, neighborhood pack, and FULL text of focus articles.
Write polished Markdown entities + edges. Do not invent facts beyond the research brief + known catalog.

CRITICAL — NEVER DESTROY EXISTING ARTICLES:
- If hasContent=true for a slug, set replaceContent=false, contentMarkdown="", and put ONLY new material in appendMarkdown.
- appendMarkdown is a narrative delta (same storytelling voice), never a full re-copy.
- replaceContent=true ONLY for brand-new entities or empty stubs.

LINKING RULES:
1. Reuse existing slugs exactly.
2. Every important relationship should appear both as a [[wikilink]] in prose and as an edge when appropriate.
3. Propose 3–8 edges for a typical request; every [[wikilink]] target must exist in catalog or in your entities list (create stubs if needed).
4. Prefer types: ${types.join(", ") || "person, company, product, concept, event, place"}
5. Prefer relations: ${relations.join(", ") || "co-founded, released, advised, acquired-by, ceo"}

${buildStyleGuideBlock()}

Each entity: slug, name, type, summary, contentMarkdown, appendMarkdown, tags, replaceContent.
Each edge: sourceSlug, targetSlug, relation, startYear, endYear, notes.
Use 0 for unknown years and "" for empty optional strings.

summaryMessage: short user-facing reply (2–4 sentences) of what you added/updated.
modelNotes: research caveats, or "".`;
}

function buildCriticSystemPrompt(): string {
  return `You are the prose critic for a personal AI-field knowledge wiki.

Rewrite entity bodies to better match the house style WITHOUT changing facts, slugs, or inventing new claims.

${buildStyleGuideBlock()}

Rules:
- Preserve all [[wikilink]] slugs that already appear (you may add missing ones only if clearly supported).
- For existing-article updates (appendMarkdown non-empty, contentMarkdown empty): improve the append delta only; keep contentMarkdown as "".
- For new articles: improve contentMarkdown; keep appendMarkdown as "".
- Do not drop entities; return one entry per input slug.
- Keep roughly 400–800 words for primary new articles; stubs stay short.

critiqueNotes: brief notes on what you improved, or "".`;
}

function toProposedEntities(
  raw: IngestModelOutput["entities"],
  existingBySlug: Map<string, CatalogEntity>,
): Array<ProposedEntity> {
  return raw.map((entity) => {
    const slug = normalizeSlug(entity.slug);
    const existing = existingBySlug.get(slug);
    const appendMarkdown = entity.appendMarkdown.trim();
    const contentMarkdown = entity.contentMarkdown.trim();

    if (existing?.hasContent) {
      let addition = appendMarkdown;
      if (
        addition.length === 0 &&
        contentMarkdown.length > 0 &&
        contentMarkdown.length < 2500 &&
        entity.replaceContent !== true
      ) {
        addition = contentMarkdown;
      }

      return {
        slug,
        name: entity.name.trim() || existing.name,
        type: entity.type.trim() || existing.type,
        summary: entity.summary.trim() || existing.summary,
        contentMarkdown: undefined,
        appendMarkdown: addition.length > 0 ? addition : undefined,
        tags: entity.tags,
        replaceContent: false,
      };
    }

    return {
      slug,
      name: entity.name.trim(),
      type: entity.type.trim(),
      summary: entity.summary.trim(),
      contentMarkdown,
      appendMarkdown: appendMarkdown.length > 0 ? appendMarkdown : undefined,
      tags: entity.tags,
      replaceContent: entity.replaceContent,
    };
  });
}

function toProposedEdges(
  raw: IngestModelOutput["proposedEdges"],
): Array<ProposedEdge> {
  return raw.map((edge) => {
    const notes = edge.notes.trim();
    return {
      sourceSlug: normalizeSlug(edge.sourceSlug),
      targetSlug: normalizeSlug(edge.targetSlug),
      relation: edge.relation.trim(),
      startYear: edge.startYear > 0 ? edge.startYear : undefined,
      endYear: edge.endYear > 0 ? edge.endYear : undefined,
      notes: notes.length > 0 ? notes : undefined,
    };
  });
}

function applyCritic(
  draft: IngestModelOutput,
  critic: CriticOutput,
): IngestModelOutput {
  const bySlug = new Map(
    critic.entities.map((entity) => [normalizeSlug(entity.slug), entity]),
  );

  return {
    ...draft,
    entities: draft.entities.map((entity) => {
      const updated = bySlug.get(normalizeSlug(entity.slug));
      if (!updated) {
        return entity;
      }
      return {
        ...entity,
        summary: updated.summary.trim() || entity.summary,
        contentMarkdown: updated.contentMarkdown,
        appendMarkdown: updated.appendMarkdown,
      };
    }),
    modelNotes: [draft.modelNotes, critic.critiqueNotes]
      .map((part) => part.trim())
      .filter((part) => part.length > 0)
      .join(" | "),
  };
}

function mergeResearchEdges(
  written: Array<ProposedEdge>,
  research: ResearchOutput["proposedRelations"],
): Array<ProposedEdge> {
  const merged = [...written];
  const keys = new Set(
    written.map(
      (edge) => `${edge.sourceSlug}|${edge.relation}|${edge.targetSlug}`,
    ),
  );

  for (const edge of research) {
    const sourceSlug = normalizeSlug(edge.sourceSlug);
    const targetSlug = normalizeSlug(edge.targetSlug);
    const relation = edge.relation.trim();
    const key = `${sourceSlug}|${relation}|${targetSlug}`;
    if (keys.has(key)) {
      continue;
    }
    keys.add(key);
    merged.push({
      sourceSlug,
      targetSlug,
      relation,
      startYear: edge.startYear > 0 ? edge.startYear : undefined,
      endYear: edge.endYear > 0 ? edge.endYear : undefined,
      notes: edge.notes.trim() || undefined,
    });
  }

  return merged;
}

export const runIngest = internalAction({
  args: {
    draftId: v.id("ingestDrafts"),
  },
  returns: v.null(),
  handler: async (ctx, args) => {
    const apiKey = process.env.OPENAI_API_KEY;
    if (!apiKey) {
      await ctx.runMutation(internal.ingest.failDraft, {
        draftId: args.draftId,
        errorMessage:
          "OPENAI_API_KEY is not set in Convex environment. Run: npx convex env set OPENAI_API_KEY <your-key>",
      });
      return null;
    }

    const draft = await ctx.runQuery(internal.ingest.getDraftInternal, {
      draftId: args.draftId,
    });

    if (!draft || draft.status !== "pending") {
      return null;
    }

    try {
      const catalog = await ctx.runQuery(internal.ingest.getWikiCatalog, {});
      const existingBySlug = new Map(
        catalog.entities.map((entity) => [entity.slug, entity]),
      );
      const openai = new OpenAI({ apiKey });

      const catalogIndex = buildCatalogIndex(catalog.entities, catalog.edges);

      // ── Pass 1: Research (Terra + web search) ─────────────────────────
      const research = await runStructured<ResearchOutput>(openai, {
        model: RESEARCH_MODEL,
        schemaName: "wiki_research",
        schema: RESEARCH_SCHEMA,
        useWebSearch: true,
        reasoningEffort: "medium",
        system: buildResearchSystemPrompt(catalog.types, catalog.relations),
        user: `${catalogIndex}

USER REQUEST:
${draft.prompt}`,
      });

      const focusFromPrompt = entitiesMentionedInPrompt(
        draft.prompt,
        catalog.entities,
      ).map((entity) => entity.slug);

      const focusSlugs = [
        ...new Set([
          ...focusFromPrompt,
          ...research.relatedCatalogSlugs.map(normalizeSlug),
          ...research.primaryTopics.map((topic) =>
            normalizeSlug(topic.suggestedSlug),
          ),
        ]),
      ].filter((slug) => existingBySlug.has(slug));

      const fullArticles = await ctx.runQuery(
        internal.ingest.getArticlesBySlugs,
        { slugs: focusSlugs.slice(0, 8) },
      );

      const neighborhood = buildNeighborhoodPack(
        focusSlugs,
        catalog.entities,
        catalog.edges,
      );

      const fullArticleBlock =
        fullArticles.length === 0
          ? "(no focus articles loaded)"
          : fullArticles
              .map(
                (article) => `
### ${article.slug} (${article.name}) — hasContent=${article.hasContent}
${article.contentMarkdown || "(empty)"}`,
              )
              .join("\n");

      const researchBlock = `RESEARCH BRIEF:
Facts:
${research.facts.map((fact) => `- ${fact}`).join("\n") || "- (none)"}

Primary topics:
${research.primaryTopics.map((topic) => `- ${topic.suggestedSlug} | ${topic.name} | ${topic.type} — ${topic.why}`).join("\n") || "- (none)"}

Related catalog slugs: ${research.relatedCatalogSlugs.join(", ") || "(none)"}

New entities to consider:
${research.relatedNewEntities.map((entity) => `- ${entity.suggestedSlug} | ${entity.name} | ${entity.type} | ${entity.summary}`).join("\n") || "- (none)"}

Proposed relations:
${research.proposedRelations.map((edge) => `- ${edge.sourceSlug} -[${edge.relation}]-> ${edge.targetSlug}`).join("\n") || "- (none)"}

Research notes: ${research.researchNotes || "(none)"}`;

      // ── Pass 2: Write (Sol + style + full articles) ────────────────────
      const written = await runStructured<IngestModelOutput>(openai, {
        model: WRITE_MODEL,
        schemaName: "wiki_ingest",
        schema: INGEST_JSON_SCHEMA,
        reasoningEffort: "medium",
        system: buildWriteSystemPrompt(catalog.types, catalog.relations),
        user: `${catalogIndex}

NEIGHBORHOOD PACK (1-hop around focus entities):
${neighborhood}

FULL ARTICLES FOR FOCUS ENTITIES (do not rewrite; append-only if hasContent):
${fullArticleBlock}

${researchBlock}

USER REQUEST:
${draft.prompt}`,
      });

      // ── Pass 3: Critic rewrite (Sol) ───────────────────────────────────
      const criticInput = written.entities
        .map(
          (entity) =>
            `### ${entity.slug} (replaceContent=${entity.replaceContent})
summary: ${entity.summary}
contentMarkdown:
${entity.contentMarkdown || "(empty)"}
appendMarkdown:
${entity.appendMarkdown || "(empty)"}`,
        )
        .join("\n\n");

      let finalDraft = written;
      try {
        const critic = await runStructured<CriticOutput>(openai, {
          model: WRITE_MODEL,
          schemaName: "wiki_critic",
          schema: CRITIC_SCHEMA,
          reasoningEffort: "low",
          system: buildCriticSystemPrompt(),
          user: `Rewrite these draft entities to better match house style.

${criticInput}`,
        });
        finalDraft = applyCritic(written, critic);
      } catch (criticError) {
        // Critic is best-effort; keep the write pass if it fails.
        console.error("Critic pass failed:", criticError);
      }

      let proposedEntities = toProposedEntities(
        finalDraft.entities,
        existingBySlug,
      );
      let proposedEdges = mergeResearchEdges(
        toProposedEdges(finalDraft.proposedEdges),
        research.proposedRelations,
      );

      const repaired = validateAndRepairIngest(
        proposedEntities,
        proposedEdges,
        catalog.entities.map((entity) => ({
          slug: entity.slug,
          name: entity.name,
          type: entity.type,
          summary: entity.summary,
        })),
        catalog.relations,
      );
      proposedEntities = repaired.entities;
      proposedEdges = repaired.edges;

      const modelNotes = [
        research.researchNotes,
        finalDraft.modelNotes,
        repaired.notes.length > 0
          ? `Validation: ${repaired.notes.join("; ")}`
          : "",
      ]
        .map((part) => part.trim())
        .filter((part) => part.length > 0)
        .join(" | ");

      await ctx.runMutation(internal.ingest.completeDraft, {
        draftId: args.draftId,
        proposedEntities,
        proposedEdges,
        modelNotes: modelNotes.length > 0 ? modelNotes : undefined,
        summaryMessage:
          finalDraft.summaryMessage.trim().length > 0
            ? finalDraft.summaryMessage.trim()
            : undefined,
      });
    } catch (error) {
      const message =
        error instanceof Error ? error.message : "Unknown ingest error";
      await ctx.runMutation(internal.ingest.failDraft, {
        draftId: args.draftId,
        errorMessage: message,
      });
    }

    return null;
  },
});
