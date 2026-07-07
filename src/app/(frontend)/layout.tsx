import type { Metadata } from 'next'
import React from 'react'

import '@fontsource-variable/fraunces'
import '@fontsource/ibm-plex-mono/400.css'
import '@fontsource/ibm-plex-mono/500.css'
import './styles.css'

import { Footer } from '@/components/Footer'
import { Header } from '@/components/Header'
import { getSettings } from '@/lib/queries'

export const dynamic = 'force-dynamic'

export async function generateMetadata(): Promise<Metadata> {
  const settings = await getSettings().catch(() => null)
  const title = settings?.siteName ?? 'Lily'
  const tagline = settings?.tagline ?? 'One Person. Infinite Leverage.'
  return {
    metadataBase: new URL(process.env.NEXT_PUBLIC_SERVER_URL || 'http://localhost:3000'),
    title: { default: `${title} — ${tagline}`, template: `%s · ${title}` },
    description: settings?.metaDescription || tagline,
    alternates: { types: { 'application/rss+xml': '/feed.xml' } },
  }
}

// Applies the saved theme before first paint so there is never a flash.
const themeScript = `(function(){try{var t=localStorage.getItem('lily-theme');if(!t){t=window.matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'}document.documentElement.setAttribute('data-theme',t)}catch(e){}})()`

export default async function FrontendLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="flex min-h-svh flex-col">
        <Header />
        <main className="enter mx-auto w-full max-w-5xl flex-1 px-6 md:px-8">{children}</main>
        <Footer />
      </body>
    </html>
  )
}
