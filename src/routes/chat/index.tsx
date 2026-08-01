import { createFileRoute, Link } from '@tanstack/react-router'
import { useMutation, useQuery } from 'convex/react'
import { useEffect, useRef, useState } from 'react'
import { api } from '../../../convex/_generated/api'
import type { FunctionReturnType } from 'convex/server'
import { WikilinkText } from '../../components/WikilinkText'

type ChatEdit = FunctionReturnType<typeof api.ingest.listChatEdits>[number]

export const Route = createFileRoute('/chat/')({
  component: ChatPage,
})

function ChatPage() {
  const turns = useQuery(api.ingest.listChatEdits, {})
  const startChatEdit = useMutation(api.ingest.startChatEdit)

  const [prompt, setPrompt] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const bottomRef = useRef<HTMLDivElement>(null)

  const isBusy = turns?.some((turn) => turn.status === 'pending') ?? false

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [turns?.length, turns?.[turns.length - 1]?.status])

  async function handleSubmit(event: React.FormEvent) {
    event.preventDefault()
    const trimmed = prompt.trim()
    if (trimmed.length === 0 || submitting || isBusy) {
      return
    }

    setError(null)
    setSubmitting(true)
    try {
      await startChatEdit({ prompt: trimmed })
      setPrompt('')
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to start chat edit')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="flex h-full flex-col">
      <div className="mx-auto flex w-full max-w-2xl flex-1 flex-col px-4 py-6">
        <header className="mb-6 shrink-0">
          <h1 className="text-2xl font-semibold text-text-primary">Chat to edit</h1>
          <p className="mt-1 text-sm text-text-secondary">
            Ask the AI to add or update articles. It researches the web (GPT-5.6),
            writes in storytelling style with links into your graph, and applies
            changes automatically.
          </p>
        </header>

        <div className="min-h-0 flex-1 space-y-4 overflow-y-auto pr-1">
          {!turns ? (
            <p className="text-sm text-text-muted">Loading…</p>
          ) : turns.length === 0 ? (
            <div className="rounded-lg border border-border-subtle bg-bg-elevated px-4 py-6 text-sm text-text-secondary">
              <p className="mb-2 font-medium text-text-primary">Try asking:</p>
              <ul className="list-inside list-disc space-y-1 text-text-muted">
                <li>Add Elon Musk and link him to relevant companies</li>
                <li>Add the latest Claude model release from Anthropic</li>
                <li>Create an article about Mistral AI and connect it to open-source LLMs</li>
              </ul>
            </div>
          ) : (
            turns.map((turn) => <ChatTurn key={turn._id} turn={turn} />)
          )}
          <div ref={bottomRef} />
        </div>

        <form
          onSubmit={(event) => void handleSubmit(event)}
          className="mt-4 shrink-0 space-y-2 border-t border-border-subtle pt-4"
        >
          {error && <p className="text-sm text-error">{error}</p>}
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end">
            <label className="block flex-1 text-sm font-medium text-text-secondary">
              <span className="sr-only">Message</span>
              <textarea
                value={prompt}
                onChange={(event) => setPrompt(event.target.value)}
                rows={2}
                placeholder="Add an article, person, product, or release…"
                disabled={submitting || isBusy}
                className="input min-h-[44px] resize-none"
                onKeyDown={(event) => {
                  if (event.key === 'Enter' && !event.shiftKey) {
                    event.preventDefault()
                    void handleSubmit(event)
                  }
                }}
              />
            </label>
            <button
              type="submit"
              disabled={prompt.trim().length === 0 || submitting || isBusy}
              className="btn-primary w-full sm:w-auto"
            >
              {isBusy ? 'Working…' : 'Send'}
            </button>
          </div>
          {isBusy && (
            <p className="text-xs text-text-muted">
              Researching, writing, and linking — this can take a couple of minutes.
            </p>
          )}
        </form>
      </div>
    </div>
  )
}

function ChatTurn({ turn }: { turn: ChatEdit }) {
  return (
    <div className="space-y-2">
      <div className="ml-8 rounded-lg bg-bg-surface px-3 py-2 text-sm text-text-primary sm:ml-16">
        {turn.prompt}
      </div>

      <div className="mr-8 rounded-lg border border-border bg-bg-elevated px-3 py-3 text-sm sm:mr-16">
        {turn.status === 'pending' && (
          <p className="text-text-muted">
            Researching the web, writing in house style, and linking the graph…
          </p>
        )}

        {turn.status === 'failed' && (
          <p className="text-error">
            {turn.errorMessage ?? 'Something went wrong.'}
          </p>
        )}

        {turn.status === 'discarded' && (
          <p className="text-text-muted">Discarded.</p>
        )}

        {(turn.status === 'approved' || turn.status === 'ready') && (
          <div className="space-y-3">
            {turn.resultSummary ? (
              <div className="prose-chat text-text-secondary">
                <WikilinkText content={turn.resultSummary} />
              </div>
            ) : (
              <p className="text-text-muted">Done.</p>
            )}

            {turn.proposedEntities.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {turn.proposedEntities.map((entity) => (
                  <Link
                    key={entity.slug}
                    to="/wiki/$slug"
                    params={{ slug: entity.slug }}
                    className="rounded-md border border-border px-2 py-1 text-xs text-accent hover:bg-bg-surface"
                  >
                    {entity.name}
                  </Link>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  )
}
