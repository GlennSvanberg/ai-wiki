import { Link } from '@tanstack/react-router'
import { Suspense } from 'react'
import { WikiArticle } from './WikiArticle'

type ArticlePanelProps = {
  slug: string
  onClose: () => void
}

export function ArticlePanel({ slug, onClose }: ArticlePanelProps) {
  return (
    <aside className="fixed inset-x-0 bottom-0 z-50 flex max-h-[55vh] w-full flex-col rounded-t-xl border border-border bg-bg-elevated shadow-xl md:relative md:inset-auto md:z-auto md:h-full md:max-h-none md:max-w-md md:shrink-0 md:rounded-none md:border-l md:border-t-0 md:shadow-none">
      <div className="relative flex shrink-0 items-center justify-between gap-3 border-b border-border-subtle px-4 py-2 md:py-3">
        <div
          className="absolute left-1/2 top-2 h-1 w-10 -translate-x-1/2 rounded-full bg-border md:hidden"
          aria-hidden
        />
        <Link
          to="/wiki/$slug"
          params={{ slug }}
          className="link flex min-h-[44px] items-center text-xs"
        >
          Open full article
        </Link>
        <button
          type="button"
          onClick={onClose}
          className="flex min-h-[44px] min-w-[44px] items-center justify-center rounded-md border border-border px-3 text-sm text-text-muted hover:bg-bg-surface"
          aria-label="Close article panel"
        >
          Close
        </button>
      </div>

      <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain">
        <Suspense
          fallback={
            <div className="flex h-32 items-center justify-center text-sm text-text-muted">
              Loading article…
            </div>
          }
        >
          <WikiArticle slug={slug} compact />
        </Suspense>
      </div>
    </aside>
  )
}
