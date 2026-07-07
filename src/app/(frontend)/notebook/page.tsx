import type { Metadata } from 'next'
import Link from 'next/link'
import React from 'react'

import { stamp } from '@/lib/format'
import { getNotes } from '@/lib/queries'

export const metadata: Metadata = {
  title: 'Notebook',
  description: 'Thoughts, experiments and lessons, written plainly.',
}

export default async function NotebookPage() {
  const notes = await getNotes()
  return (
    <div className="pt-16 md:pt-24">
      <h1 className="label">Notebook</h1>
      <p
        className="mt-4 max-w-2xl font-serif text-3xl leading-snug tracking-tight md:text-4xl"
        style={{ fontVariationSettings: "'SOFT' 40" }}
      >
        Not a blog. Working notes — thoughts, experiments and lessons, kept as they happen.
      </p>
      <div className="mt-14">
        {notes.map((note) => (
          <Link
            key={note.id}
            href={`/notebook/${note.slug}`}
            className="reveal-parent group block border-b border-line py-6 transition-colors first:border-t hover:bg-raised"
          >
            <div className="grid grid-cols-[6.5rem_1fr] items-baseline gap-4">
              <time className="label tabular-nums" dateTime={note.publishedAt}>
                {stamp(note.publishedAt)}
              </time>
              <h2
                className="font-serif text-2xl leading-snug tracking-tight transition-colors group-hover:text-accent"
                style={{ fontVariationSettings: "'SOFT' 40" }}
              >
                {note.title}
              </h2>
            </div>
            {note.summary ? (
              <div className="reveal">
                <div>
                  <p className="pt-2 pl-[6.5rem] text-base leading-relaxed text-muted">
                    {note.summary}
                  </p>
                </div>
              </div>
            ) : null}
          </Link>
        ))}
      </div>
    </div>
  )
}
