import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import React from 'react'

import { Prose } from '@/components/Prose'
import { prettyDate } from '@/lib/format'
import { getNote } from '@/lib/queries'

type Args = { params: Promise<{ slug: string }> }

export async function generateMetadata({ params }: Args): Promise<Metadata> {
  const { slug } = await params
  const note = await getNote(slug)
  if (!note) return {}
  return { title: note.title, description: note.summary || undefined }
}

export default async function NotePage({ params }: Args) {
  const { slug } = await params
  const note = await getNote(slug)
  if (!note) notFound()

  return (
    <article className="mx-auto max-w-2xl pt-16 md:pt-24">
      <p className="label tabular-nums">{prettyDate(note.publishedAt)}</p>
      <h1
        className="mt-4 font-serif text-4xl leading-[1.15] tracking-tight md:text-5xl"
        style={{ fontVariationSettings: "'SOFT' 60" }}
      >
        {note.title}
      </h1>
      <div className="mt-10 border-t border-line pt-10">
        <Prose data={note.body} />
      </div>
      <p className="mt-16">
        <Link href="/notebook" className="label transition-colors hover:text-ink">
          ← Back to the notebook
        </Link>
      </p>
    </article>
  )
}
