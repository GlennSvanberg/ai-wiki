import { Link } from '@tanstack/react-router'
import ReactMarkdown from 'react-markdown'
import type { Components } from 'react-markdown'

export const WIKILINK_REGEX = /\[\[(.*?)\]\]/g

export function preprocessWikilinks(markdown: string): string {
  return markdown.replace(WIKILINK_REGEX, (_, slug: string) => {
    const trimmed = slug.trim()
    const encoded = encodeURIComponent(trimmed)
    return `[${trimmed}](/wiki/${encoded})`
  })
}

const markdownComponents: Components = {
  a: ({ href, children }) => {
    if (href?.startsWith('/wiki/')) {
      const slug = decodeURIComponent(href.slice('/wiki/'.length))
      return (
        <Link to="/wiki/$slug" params={{ slug }} className="link">
          {children}
        </Link>
      )
    }

    return (
      <a href={href} className="link" target="_blank" rel="noreferrer">
        {children}
      </a>
    )
  },
  p: ({ children }) => (
    <p className="mb-4 leading-7 text-text-primary last:mb-0">{children}</p>
  ),
  h1: ({ children }) => (
    <h1 className="mb-4 mt-8 text-2xl font-semibold tracking-tight text-text-primary first:mt-0">
      {children}
    </h1>
  ),
  h2: ({ children }) => (
    <h2 className="mb-3 mt-7 text-xl font-semibold tracking-tight text-text-primary first:mt-0">
      {children}
    </h2>
  ),
  h3: ({ children }) => (
    <h3 className="mb-2 mt-6 text-lg font-semibold tracking-tight text-text-primary first:mt-0">
      {children}
    </h3>
  ),
  ul: ({ children }) => (
    <ul className="mb-4 list-disc space-y-1 pl-6 leading-7">{children}</ul>
  ),
  ol: ({ children }) => (
    <ol className="mb-4 list-decimal space-y-1 pl-6 leading-7">{children}</ol>
  ),
  li: ({ children }) => <li className="text-text-primary">{children}</li>,
  blockquote: ({ children }) => (
    <blockquote className="mb-4 border-l-2 border-border pl-4 text-text-secondary">
      {children}
    </blockquote>
  ),
  code: ({ children }) => (
    <code className="rounded bg-bg-surface px-1.5 py-0.5 font-mono text-sm text-text-primary">
      {children}
    </code>
  ),
  pre: ({ children }) => (
    <pre className="mb-4 overflow-x-auto rounded-lg bg-bg-surface p-4 text-sm">
      {children}
    </pre>
  ),
  hr: () => <hr className="my-8 border-border" />,
}

export function WikilinkText({ content }: { content: string }) {
  const processed = preprocessWikilinks(content)

  return (
    <ReactMarkdown components={markdownComponents}>{processed}</ReactMarkdown>
  )
}
