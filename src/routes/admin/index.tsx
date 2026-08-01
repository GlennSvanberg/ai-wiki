import { createFileRoute, Link } from '@tanstack/react-router'
import { useMutation, useQuery } from 'convex/react'
import { useState } from 'react'
import { api } from '../../../convex/_generated/api'
import type { Id } from '../../../convex/_generated/dataModel'
import type { FunctionReturnType } from 'convex/server'

type DraftList = FunctionReturnType<typeof api.ingest.listDrafts>
type Draft = DraftList[number]
type ProposedEntity = Draft['proposedEntities'][number]
type ProposedEdge = Draft['proposedEdges'][number]

export const Route = createFileRoute('/admin/')({
  component: AdminPage,
})

const EMPTY_ENTITY = {
  slug: '',
  name: '',
  type: '',
  summary: '',
  contentMarkdown: '',
  tags: '' as string,
}

const EMPTY_EDGE = {
  sourceSlug: '',
  targetSlug: '',
  relation: '',
  startYear: '',
  endYear: '',
  notes: '',
}

function AdminPage() {
  const drafts = useQuery(api.ingest.listDrafts, {})
  const types = useQuery(api.labels.listTypes, {})
  const relations = useQuery(api.labels.listRelations, {})

  const startIngest = useMutation(api.ingest.startIngest)
  const approveDraft = useMutation(api.ingest.approveDraft)
  const discardDraft = useMutation(api.ingest.discardDraft)
  const seedSampleData = useMutation(api.seed.seedSampleData)
  const upsertEntity = useMutation(api.entities.upsert)
  const upsertEdge = useMutation(api.edges.upsert)

  const [prompt, setPrompt] = useState('')
  const [ingestError, setIngestError] = useState<string | null>(null)
  const [selectedDraftId, setSelectedDraftId] = useState<Id<'ingestDrafts'> | null>(
    null,
  )
  const [replaceContent, setReplaceContent] = useState(false)
  const [actionMessage, setActionMessage] = useState<string | null>(null)

  const [entityForm, setEntityForm] = useState(EMPTY_ENTITY)
  const [edgeForm, setEdgeForm] = useState(EMPTY_EDGE)
  const [entityError, setEntityError] = useState<string | null>(null)
  const [edgeError, setEdgeError] = useState<string | null>(null)

  const selectedDraft: Draft | null =
    drafts?.find((draft: Draft) => draft._id === selectedDraftId) ??
    drafts?.find(
      (draft: Draft) => draft.status === 'ready' || draft.status === 'pending',
    ) ??
    null

  const activeDraftId = selectedDraft?._id ?? selectedDraftId

  async function handleStartIngest(event: React.FormEvent) {
    event.preventDefault()
    setIngestError(null)
    setActionMessage(null)
    try {
      const draftId = await startIngest({ prompt })
      setSelectedDraftId(draftId)
      setPrompt('')
      setActionMessage('Ingest started — draft is pending.')
    } catch (error) {
      setIngestError(error instanceof Error ? error.message : 'Failed to start ingest')
    }
  }

  async function handleApprove(draftId: Id<'ingestDrafts'>) {
    setActionMessage(null)
    try {
      const result = await approveDraft({ draftId, replaceContent })
      setActionMessage(
        `Approved: ${result.entityIds.length} entities, ${result.edgeIds.length} edges.`,
      )
      setSelectedDraftId(null)
    } catch (error) {
      setActionMessage(error instanceof Error ? error.message : 'Approve failed')
    }
  }

  async function handleDiscard(draftId: Id<'ingestDrafts'>) {
    setActionMessage(null)
    try {
      await discardDraft({ draftId })
      if (selectedDraftId === draftId) {
        setSelectedDraftId(null)
      }
      setActionMessage('Draft discarded.')
    } catch (error) {
      setActionMessage(error instanceof Error ? error.message : 'Discard failed')
    }
  }

  async function handleSeed() {
    setActionMessage(null)
    try {
      const result = await seedSampleData({})
      setActionMessage(
        `Seeded ${result.entityCount} entities and ${result.edgeCount} edges.`,
      )
    } catch (error) {
      setActionMessage(error instanceof Error ? error.message : 'Seed failed')
    }
  }

  async function handleEntitySubmit(event: React.FormEvent) {
    event.preventDefault()
    setEntityError(null)
    try {
      await upsertEntity({
        entity: {
          slug: entityForm.slug.trim(),
          name: entityForm.name.trim(),
          type: entityForm.type.trim(),
          summary: entityForm.summary.trim(),
          contentMarkdown: entityForm.contentMarkdown,
          tags: entityForm.tags
            .split(',')
            .map((tag) => tag.trim())
            .filter((tag) => tag.length > 0),
        },
      })
      setEntityForm(EMPTY_ENTITY)
      setActionMessage('Entity saved.')
    } catch (error) {
      setEntityError(error instanceof Error ? error.message : 'Entity save failed')
    }
  }

  async function handleEdgeSubmit(event: React.FormEvent) {
    event.preventDefault()
    setEdgeError(null)
    try {
      await upsertEdge({
        edge: {
          sourceSlug: edgeForm.sourceSlug.trim(),
          targetSlug: edgeForm.targetSlug.trim(),
          relation: edgeForm.relation.trim(),
          startYear: edgeForm.startYear ? Number(edgeForm.startYear) : undefined,
          endYear: edgeForm.endYear ? Number(edgeForm.endYear) : undefined,
          notes: edgeForm.notes.trim() || undefined,
        },
      })
      setEdgeForm(EMPTY_EDGE)
      setActionMessage('Edge saved.')
    } catch (error) {
      setEdgeError(error instanceof Error ? error.message : 'Edge save failed')
    }
  }

  return (
    <div className="h-full overflow-y-auto overflow-x-hidden">
      <div className="mx-auto max-w-4xl space-y-8 px-4 py-6 sm:space-y-10 sm:py-8">
        <header>
          <h1 className="text-2xl font-semibold text-text-primary">
            Admin
          </h1>
          <p className="mt-1 text-sm text-text-secondary">
            Staging ingest with preview, manual edits, and seed data. For
            everyday auto-apply editing, use{' '}
            <Link to="/chat" className="link">
              Chat
            </Link>
            .
          </p>
        </header>

        {actionMessage && (
          <p className="rounded-md border border-border bg-bg-surface px-3 py-2 text-sm text-accent">
            {actionMessage}
          </p>
        )}

        <section className="space-y-4 rounded-lg border border-border bg-bg-elevated p-4 sm:p-5">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
            <h2 className="text-lg font-medium text-text-primary">
              AI ingest
            </h2>
            <button
              type="button"
              onClick={() => void handleSeed()}
              className="w-full rounded-md border border-border px-3 py-2.5 text-sm text-text-secondary hover:bg-bg-surface min-h-[44px] sm:w-auto"
            >
              Seed sample data
            </button>
          </div>

          <form onSubmit={(event) => void handleStartIngest(event)} className="space-y-3">
            <label className="block text-sm font-medium text-text-secondary">
              Research prompt
              <textarea
                value={prompt}
                onChange={(event) => setPrompt(event.target.value)}
                rows={4}
                placeholder="e.g. Map the key people and products behind Mistral AI and their ties to Meta and open-source LLMs"
                className="input mt-1 min-h-[44px]"
              />
            </label>
            {ingestError && (
              <p className="text-sm text-error">{ingestError}</p>
            )}
            <button
              type="submit"
              disabled={prompt.trim().length === 0}
              className="btn-primary w-full min-h-[44px] sm:w-auto"
            >
              Start ingest
            </button>
          </form>
        </section>

        <section className="space-y-4 rounded-lg border border-border bg-bg-elevated p-4 sm:p-5">
          <h2 className="text-lg font-medium text-text-primary">
            Staging drafts
          </h2>

          {!drafts ? (
            <p className="text-sm text-text-muted">Loading drafts…</p>
          ) : drafts.length === 0 ? (
            <p className="text-sm text-text-muted">No drafts yet.</p>
          ) : (
            <ul className="space-y-2">
              {drafts.map((draft: Draft) => (
                <li key={draft._id}>
                  <button
                    type="button"
                    onClick={() => setSelectedDraftId(draft._id)}
                    className={`w-full rounded-md border px-3 py-3 text-left text-sm min-h-[44px] ${
                      activeDraftId === draft._id
                        ? 'border-text-primary bg-bg-surface'
                        : 'border-border hover:bg-bg-surface'
                    }`}
                  >
                    <span className="font-medium">{draft.status}</span>
                    <span className="mx-2 text-text-muted">·</span>
                    <span className="text-text-secondary">
                      {draft.prompt.length > 80
                        ? `${draft.prompt.slice(0, 80)}…`
                        : draft.prompt}
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          )}

          {selectedDraft && (
            <div className="max-h-[60vh] space-y-4 overflow-y-auto border-t border-border-subtle pt-4 sm:max-h-none sm:overflow-visible">
              <div>
                <h3 className="text-sm font-medium text-text-primary">
                  Prompt
                </h3>
                <p className="mt-1 text-sm text-text-secondary">
                  {selectedDraft.prompt}
                </p>
              </div>

              <p className="text-sm">
                Status:{' '}
                <span className="font-medium">{selectedDraft.status}</span>
              </p>

              {selectedDraft.status === 'pending' && (
                <p className="text-sm text-text-muted">
                  Researching and drafting… This may take a minute.
                </p>
              )}

              {selectedDraft.modelNotes && (
                <p className="text-sm text-text-secondary">
                  Model notes: {selectedDraft.modelNotes}
                </p>
              )}

              {selectedDraft.errorMessage && (
                <p className="text-sm text-error">
                  {selectedDraft.errorMessage}
                </p>
              )}

              {selectedDraft.status === 'ready' && (
                <>
                  <div>
                    <h3 className="text-sm font-medium text-text-primary">
                      Proposed entities ({selectedDraft.proposedEntities.length})
                    </h3>
                    <ul className="mt-2 space-y-2">
                      {selectedDraft.proposedEntities.map((entity: ProposedEntity) => (
                        <li
                          key={entity.slug}
                          className="rounded-md border border-border-subtle px-3 py-2 text-sm"
                        >
                          <span className="font-medium">{entity.name}</span>
                          <span className="text-text-muted"> ({entity.type})</span>
                          <p className="text-text-secondary">
                            {entity.summary}
                          </p>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h3 className="text-sm font-medium text-text-primary">
                      Proposed edges ({selectedDraft.proposedEdges.length})
                    </h3>
                    <ul className="mt-2 space-y-1 text-sm text-text-secondary">
                      {selectedDraft.proposedEdges.map((edge: ProposedEdge, index: number) => (
                        <li key={`${edge.sourceSlug}-${edge.relation}-${edge.targetSlug}-${index}`}>
                          {edge.sourceSlug}{' '}
                          <span className="text-text-muted">—[{edge.relation}]→</span>{' '}
                          {edge.targetSlug}
                          {edge.startYear !== undefined && (
                            <span className="text-text-muted">
                              {' '}
                              ({edge.startYear}
                              {edge.endYear !== undefined ? `–${edge.endYear}` : ''})
                            </span>
                          )}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <label className="flex items-center gap-2 text-sm text-text-secondary">
                    <input
                      type="checkbox"
                      checked={replaceContent}
                      onChange={(event) => setReplaceContent(event.target.checked)}
                    />
                    Replace existing article content on approve
                  </label>

                  <div className="flex flex-col gap-2 sm:flex-row">
                    <button
                      type="button"
                      onClick={() => void handleApprove(selectedDraft._id)}
                      className="w-full rounded-md bg-success px-4 py-2.5 text-sm font-medium text-bg-base hover:opacity-90 min-h-[44px] sm:w-auto"
                    >
                      Approve
                    </button>
                    <button
                      type="button"
                      onClick={() => void handleDiscard(selectedDraft._id)}
                      className="btn-secondary w-full min-h-[44px] sm:w-auto"
                    >
                      Discard
                    </button>
                  </div>
                </>
              )}

              {(selectedDraft.status === 'pending' ||
                selectedDraft.status === 'failed') && (
                <button
                  type="button"
                  onClick={() => void handleDiscard(selectedDraft._id)}
                  className="btn-secondary w-full min-h-[44px] sm:w-auto"
                >
                  Discard
                </button>
              )}
            </div>
          )}
        </section>

        <section className="space-y-4 rounded-lg border border-border bg-bg-elevated p-4 sm:p-5">
          <h2 className="text-lg font-medium text-text-primary">
            Manual entity editor
          </h2>
          <form onSubmit={(event) => void handleEntitySubmit(event)} className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <Field
              label="Slug"
              value={entityForm.slug}
              onChange={(value) => setEntityForm((form) => ({ ...form, slug: value }))}
            />
            <Field
              label="Name"
              value={entityForm.name}
              onChange={(value) => setEntityForm((form) => ({ ...form, name: value }))}
            />
            <Field
              label="Type"
              value={entityForm.type}
              onChange={(value) => setEntityForm((form) => ({ ...form, type: value }))}
              list="entity-types"
            />
            <datalist id="entity-types">
              {types?.map((type: string) => (
                <option key={type} value={type} />
              ))}
            </datalist>
            <Field
              label="Tags (comma-separated)"
              value={entityForm.tags}
              onChange={(value) => setEntityForm((form) => ({ ...form, tags: value }))}
              className="sm:col-span-2"
            />
            <label className="sm:col-span-2 text-sm font-medium text-text-secondary">
              Summary
              <textarea
                value={entityForm.summary}
                onChange={(event) =>
                  setEntityForm((form) => ({ ...form, summary: event.target.value }))
                }
                rows={2}
                className="input mt-1 min-h-[44px]"
              />
            </label>
            <label className="sm:col-span-2 text-sm font-medium text-text-secondary">
              Content (Markdown)
              <textarea
                value={entityForm.contentMarkdown}
                onChange={(event) =>
                  setEntityForm((form) => ({
                    ...form,
                    contentMarkdown: event.target.value,
                  }))
                }
                rows={8}
                className="input mt-1 font-mono"
              />
            </label>
            {entityError && (
              <p className="sm:col-span-2 text-sm text-error">
                {entityError}
              </p>
            )}
            <button
              type="submit"
              className="btn-primary w-full min-h-[44px] sm:col-span-2 sm:w-fit"
            >
              Save entity
            </button>
          </form>
        </section>

        <section className="space-y-4 rounded-lg border border-border bg-bg-elevated p-4 sm:p-5">
          <h2 className="text-lg font-medium text-text-primary">
            Manual edge editor
          </h2>
          <form onSubmit={(event) => void handleEdgeSubmit(event)} className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <Field
              label="Source slug"
              value={edgeForm.sourceSlug}
              onChange={(value) =>
                setEdgeForm((form) => ({ ...form, sourceSlug: value }))
              }
            />
            <Field
              label="Target slug"
              value={edgeForm.targetSlug}
              onChange={(value) =>
                setEdgeForm((form) => ({ ...form, targetSlug: value }))
              }
            />
            <Field
              label="Relation"
              value={edgeForm.relation}
              onChange={(value) =>
                setEdgeForm((form) => ({ ...form, relation: value }))
              }
              list="edge-relations"
            />
            <datalist id="edge-relations">
              {relations?.map((relation: string) => (
                <option key={relation} value={relation} />
              ))}
            </datalist>
            <Field
              label="Start year"
              value={edgeForm.startYear}
              onChange={(value) =>
                setEdgeForm((form) => ({ ...form, startYear: value }))
              }
              type="number"
            />
            <Field
              label="End year"
              value={edgeForm.endYear}
              onChange={(value) =>
                setEdgeForm((form) => ({ ...form, endYear: value }))
              }
              type="number"
            />
            <label className="sm:col-span-2 text-sm font-medium text-text-secondary">
              Notes
              <textarea
                value={edgeForm.notes}
                onChange={(event) =>
                  setEdgeForm((form) => ({ ...form, notes: event.target.value }))
                }
                rows={2}
                className="input mt-1 min-h-[44px]"
              />
            </label>
            {edgeError && (
              <p className="sm:col-span-2 text-sm text-error">
                {edgeError}
              </p>
            )}
            <button
              type="submit"
              className="btn-primary w-full min-h-[44px] sm:col-span-2 sm:w-fit"
            >
              Save edge
            </button>
          </form>
        </section>
      </div>
    </div>
  )
}

function Field({
  label,
  value,
  onChange,
  list,
  type = 'text',
  className,
}: {
  label: string
  value: string
  onChange: (value: string) => void
  list?: string
  type?: string
  className?: string
}) {
  return (
    <label className={`text-sm font-medium text-text-secondary ${className ?? ''}`}>
      {label}
      <input
        type={type}
        value={value}
        list={list}
        onChange={(event) => onChange(event.target.value)}
        className="input mt-1 min-h-[44px]"
      />
    </label>
  )
}
