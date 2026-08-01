import { Link, createFileRoute } from '@tanstack/react-router'
import { Suspense } from 'react'
import { WikiArticle } from '~/components/WikiArticle'

export const Route = createFileRoute('/wiki/$slug')({
  component: WikiSlugPage,
})

function WikiSlugPage() {
  const { slug } = Route.useParams()

  return (
    <div className="h-full overflow-y-auto overflow-x-hidden bg-bg-base">
      <div className="mx-auto flex max-w-2xl items-center justify-between gap-3 px-4 py-2 sm:px-6 sm:py-3">
        <Link
          to="/"
          search={{ focus: slug }}
          className="flex min-h-[44px] shrink-0 items-center text-sm text-text-secondary hover:text-text-primary"
        >
          ← Back to explore
        </Link>
        <span className="truncate font-mono text-xs text-text-muted">{slug}</span>
      </div>
      <Suspense
        fallback={
          <div className="flex h-40 items-center justify-center text-sm text-text-muted">
            Loading article…
          </div>
        }
      >
        <WikiArticle slug={slug} />
      </Suspense>
    </div>
  )
}
