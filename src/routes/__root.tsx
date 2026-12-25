import {
  HeadContent,
  Link,
  Outlet,
  Scripts,
  createRootRouteWithContext,
} from '@tanstack/react-router'
import * as React from 'react'
import type { QueryClient } from '@tanstack/react-query'
import { Logo } from '~/components/Logo'
import appCss from '~/styles/app.css?url'

export const Route = createRootRouteWithContext<{
  queryClient: QueryClient
}>()({
  head: () => ({
    meta: [
      {
        charSet: 'utf-8',
      },
      {
        name: 'viewport',
        content: 'width=device-width, initial-scale=1',
      },
      {
        title: 'AI Wiki',
      },
    ],
    links: [
      { rel: 'stylesheet', href: appCss },
      {
        rel: 'apple-touch-icon',
        sizes: '180x180',
        href: '/apple-touch-icon.png',
      },
      {
        rel: 'icon',
        type: 'image/png',
        sizes: '32x32',
        href: '/favicon-32x32.png',
      },
      {
        rel: 'icon',
        type: 'image/png',
        sizes: '16x16',
        href: '/favicon-16x16.png',
      },
      { rel: 'manifest', href: '/site.webmanifest', color: '#191919' },
      { rel: 'icon', href: '/favicon.ico' },
    ],
    scripts: [
      {
        defer: true,
        src: 'https://umami.glennsvanberg.se/script.js',
        'data-website-id': '0ab70750-8068-45a6-8615-dcb5d143df56',
      },
    ],
  }),
  notFoundComponent: () => <div>Route not found</div>,
  component: RootComponent,
})

function RootComponent() {
  return (
    <RootDocument>
      <header className="shrink-0 border-b border-border bg-bg-elevated">
        <nav className="flex h-12 items-center gap-2 overflow-x-auto px-3 sm:gap-6 sm:px-4">
          <Link
            to="/"
            className="flex shrink-0 items-center gap-2 rounded-md px-1 py-2 text-sm font-semibold text-text-primary min-h-[44px] hover:text-text-primary"
            activeOptions={{ exact: true }}
          >
            <Logo size={22} />
            <span>AI Wiki</span>
          </Link>
          <Link
            to="/"
            className="flex shrink-0 items-center rounded-md px-2 py-2 text-sm text-text-secondary hover:text-text-primary min-h-[44px] [&.active]:font-medium [&.active]:text-text-primary"
            activeOptions={{ exact: true }}
          >
            Explore
          </Link>
          <Link
            to="/chat"
            className="flex shrink-0 items-center rounded-md px-2 py-2 text-sm text-text-secondary hover:text-text-primary min-h-[44px] [&.active]:font-medium [&.active]:text-text-primary"
          >
            Chat
          </Link>
          <Link
            to="/admin"
            className="flex shrink-0 items-center rounded-md px-2 py-2 text-sm text-text-secondary hover:text-text-primary min-h-[44px] [&.active]:font-medium [&.active]:text-text-primary"
          >
            Admin
          </Link>
        </nav>
      </header>
      <main className="h-[calc(100dvh-3rem)] min-h-0 overflow-hidden">
        <Outlet />
      </main>
    </RootDocument>
  )
}

function RootDocument({ children }: { children: React.ReactNode }) {
  return (
    <html>
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  )
}
