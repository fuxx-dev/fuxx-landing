import type { ReactNode } from 'react'
import { Outlet, createRootRoute, HeadContent, Scripts } from '@tanstack/react-router'
import css from '../styles/global.css?url'
import { INTRO_PENDING_SCRIPT } from '../lib/intro-pending'

const SITE = 'https://fuxx.fitzfitz.site'
// The search title and description (docs/superpowers/specs/2026-12-01-seo-design.md); the page's own
// tagline stays in the hero. Every claim here is in content/inventory.ts.
const TITLE = 'fuxx — a GPU terminal for AI coding agents on macOS'
const DESCRIPTION =
  'A native, GPU-fast macOS terminal for running Claude Code, agy, Codex and other AI coding agents side by side. It tells you which one needs you.'

/** schema.org data that marks the page as a macOS app for search results. */
const SOFTWARE_APPLICATION = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  name: 'fuxx',
  description: DESCRIPTION,
  url: SITE,
  image: `${SITE}/og.png`,
  operatingSystem: 'macOS',
  applicationCategory: 'DeveloperApplication',
  downloadUrl: `${SITE}/install`,
  offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
}

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: 'utf-8' },
      { name: 'viewport', content: 'width=device-width, initial-scale=1' },
      { title: TITLE },
      { name: 'description', content: DESCRIPTION },
      { name: 'theme-color', content: '#05070a' },
      { property: 'og:type', content: 'website' },
      { property: 'og:url', content: SITE },
      { property: 'og:title', content: TITLE },
      { property: 'og:description', content: DESCRIPTION },
      { property: 'og:image', content: `${SITE}/og.png` },
      { name: 'twitter:card', content: 'summary_large_image' },
      { name: 'twitter:title', content: TITLE },
      { name: 'twitter:description', content: DESCRIPTION },
      { name: 'twitter:image', content: `${SITE}/og.png` },
    ],
    links: [
      { rel: 'stylesheet', href: css },
      { rel: 'icon', href: '/favicon.svg', type: 'image/svg+xml' },
      { rel: 'canonical', href: SITE },
    ],
    scripts: [{ type: 'application/ld+json', children: JSON.stringify(SOFTWARE_APPLICATION) }],
  }),
  component: () => (
    <RootDocument>
      <Outlet />
    </RootDocument>
  ),
})

function RootDocument({ children }: Readonly<{ children: ReactNode }>) {
  return (
    // The head script adds a class to <html> before hydration (lib/intro-pending): expected, not a mismatch.
    <html lang="en" suppressHydrationWarning>
      <head>
        <HeadContent />
        <script dangerouslySetInnerHTML={{ __html: INTRO_PENDING_SCRIPT }} />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  )
}
