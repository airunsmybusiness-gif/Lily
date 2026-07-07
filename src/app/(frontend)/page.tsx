import Link from 'next/link'
import React from 'react'

import { Evidence } from '@/components/Evidence'
import { LedgerEntry } from '@/components/LedgerEntry'
import { ProjectRow } from '@/components/ProjectRow'
import { prettyDate } from '@/lib/format'
import { getNotes, getProjects, getUpdates } from '@/lib/queries'

export default async function HomePage() {
  const [projects, updates, notes] = await Promise.all([
    getProjects(),
    getUpdates({ limit: 5 }),
    getNotes(3),
  ])

  return (
    <>
      {/* The hero says six words and nothing else. The scroll is the argument. */}
      <section className="flex min-h-[calc(100svh-3.5rem)] flex-col justify-center">
        <h1
          className="font-serif text-[clamp(3.25rem,11vw,9rem)] leading-[1.02] tracking-tight"
          style={{ fontVariationSettings: "'SOFT' 80" }}
        >
          One Person.
          <br />
          <em>Infinite Leverage.</em>
        </h1>
      </section>

      <div className="pb-4">
        <Evidence />
      </div>

      <section className="pt-20">
        <div className="flex items-baseline justify-between">
          <h2 className="label">Now building</h2>
          <Link href="/work" className="label transition-colors hover:text-ink">
            All work →
          </Link>
        </div>
        <div className="mt-6">
          {projects.map((project, i) => (
            <ProjectRow key={project.id} project={project} index={i} />
          ))}
        </div>
      </section>

      <section className="pt-20">
        <div className="flex items-baseline justify-between">
          <h2 className="label">Recent entries</h2>
          <Link href="/ledger" className="label transition-colors hover:text-ink">
            Full ledger →
          </Link>
        </div>
        <div className="mt-6">
          {updates.map((update) => (
            <LedgerEntry key={update.id} update={update} />
          ))}
        </div>
      </section>

      {notes.length > 0 ? (
        <section className="pt-20">
          <div className="flex items-baseline justify-between">
            <h2 className="label">From the notebook</h2>
            <Link href="/notebook" className="label transition-colors hover:text-ink">
              All notes →
            </Link>
          </div>
          <div className="mt-6 grid gap-px md:grid-cols-3">
            {notes.map((note) => (
              <Link
                key={note.id}
                href={`/notebook/${note.slug}`}
                className="group block border border-line bg-raised p-6 transition-colors hover:border-muted"
              >
                <p className="label tabular-nums">{prettyDate(note.publishedAt)}</p>
                <h3
                  className="mt-3 font-serif text-xl leading-snug transition-colors group-hover:text-accent"
                  style={{ fontVariationSettings: "'SOFT' 40" }}
                >
                  {note.title}
                </h3>
                {note.summary ? (
                  <p className="mt-2 text-base leading-relaxed text-muted">{note.summary}</p>
                ) : null}
              </Link>
            ))}
          </div>
        </section>
      ) : null}
    </>
  )
}
