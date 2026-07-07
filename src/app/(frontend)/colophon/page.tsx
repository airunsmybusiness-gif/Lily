import type { Metadata } from 'next'
import React from 'react'

export const metadata: Metadata = {
  title: 'Colophon',
  description: 'How this site is made.',
}

const ROWS: Array<[string, string]> = [
  ['Framework', 'Next.js (App Router), React Server Components'],
  ['Content', 'Payload CMS, embedded in the same application'],
  ['Database', 'SQLite in development, Postgres in production — owned, portable, exportable'],
  ['Styling', 'Tailwind CSS on a hand-set token system'],
  ['Type', 'Fraunces for thinking, IBM Plex Mono for the machinery. Self-hosted.'],
  ['Motion', 'CSS only. Everything animates for a reason or not at all.'],
  ['Hosting', 'Any box that runs Node. No lock-in anywhere in the stack.'],
]

export default function ColophonPage() {
  return (
    <div className="mx-auto max-w-2xl pt-16 md:pt-24">
      <h1 className="label">Colophon</h1>
      <p
        className="mt-4 font-serif text-3xl leading-snug tracking-tight"
        style={{ fontVariationSettings: "'SOFT' 40" }}
      >
        This site is one of the products. It was designed and built the same way as
        everything else on it: by one person, with AI as leverage, to last.
      </p>
      <dl className="mt-14">
        {ROWS.map(([term, detail]) => (
          <div
            key={term}
            className="grid grid-cols-[7rem_1fr] gap-4 border-b border-line py-4 first:border-t md:grid-cols-[9rem_1fr]"
          >
            <dt className="label">{term}</dt>
            <dd className="text-base leading-relaxed">{detail}</dd>
          </div>
        ))}
      </dl>
      <p className="mt-10 text-base leading-relaxed text-muted">
        Every project page, ledger entry and note is managed from a private studio built into
        this site — written once, published everywhere, and stored in a database that can move
        anywhere. The site is meant to still be here, and still be fast, ten years from now.
      </p>
    </div>
  )
}
