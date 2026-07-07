import type { Metadata } from 'next'
import Image from 'next/image'
import { notFound } from 'next/navigation'
import React from 'react'

import type { Media } from '@/payload-types'

import { LedgerEntry } from '@/components/LedgerEntry'
import { Prose } from '@/components/Prose'
import { Progress, Status } from '@/components/Status'
import { monthYear } from '@/lib/format'
import { getProject, getUpdates } from '@/lib/queries'

type Args = { params: Promise<{ slug: string }> }

export async function generateMetadata({ params }: Args): Promise<Metadata> {
  const { slug } = await params
  const project = await getProject(slug)
  if (!project) return {}
  return { title: project.title, description: project.oneLiner }
}

function Section({
  n,
  title,
  children,
}: {
  n: number
  title: string
  children: React.ReactNode
}) {
  return (
    <section className="border-t border-line pt-10 pb-16">
      <h2 className="label tabular-nums">
        {String(n).padStart(2, '0')} — {title}
      </h2>
      <div className="mt-6">{children}</div>
    </section>
  )
}

export default async function ProjectPage({ params }: Args) {
  const { slug } = await params
  const project = await getProject(slug)
  if (!project) notFound()

  const updates = await getUpdates({ projectId: project.id })
  const cover = typeof project.cover === 'object' ? (project.cover as Media | null) : null

  let n = 0
  const next = () => ++n

  return (
    <div className="pt-16 md:pt-24">
      <header className="pb-14">
        <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
          <Status status={project.status} />
          <Progress value={project.progress} />
          {project.startedAt ? (
            <span className="label tabular-nums">since {monthYear(project.startedAt)}</span>
          ) : null}
        </div>
        <h1
          className="mt-6 font-serif text-5xl leading-[1.05] tracking-tight md:text-7xl"
          style={{ fontVariationSettings: "'SOFT' 60" }}
        >
          {project.title}
        </h1>
        <p className="mt-4 max-w-2xl text-xl leading-relaxed text-muted">{project.oneLiner}</p>
        {project.liveUrl ? (
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noreferrer noopener"
            className="label mt-6 inline-flex items-center gap-2 border border-line px-4 py-2 transition-colors hover:border-accent hover:text-accent"
          >
            Visit the product →
          </a>
        ) : null}
      </header>

      {cover?.url ? (
        <div className="mb-16 overflow-hidden rounded-lg border border-line">
          <Image
            src={cover.url}
            alt={cover.alt || project.title}
            width={cover.width || 1600}
            height={cover.height || 900}
            className="w-full"
            priority
          />
        </div>
      ) : null}

      {project.problem ? (
        <Section n={next()} title="The problem">
          <Prose data={project.problem} />
        </Section>
      ) : null}

      {project.approach ? (
        <Section n={next()} title="How it works">
          <Prose data={project.approach} />
        </Section>
      ) : null}

      {project.architectureNote || (project.stack?.length ?? 0) > 0 ? (
        <Section n={next()} title="Architecture">
          <Prose data={project.architectureNote} />
          {(project.stack?.length ?? 0) > 0 ? (
            <dl className="mt-8 grid gap-px overflow-hidden rounded-lg border border-line bg-line sm:grid-cols-2">
              {project.stack!.map((s) => (
                <div key={s.id ?? s.name} className="bg-raised p-5">
                  <dt className="label">{s.name}</dt>
                  {s.role ? <dd className="mt-1 text-base text-muted">{s.role}</dd> : null}
                </div>
              ))}
            </dl>
          ) : null}
        </Section>
      ) : null}

      {(project.gallery?.length ?? 0) > 0 ? (
        <Section n={next()} title="In the wild">
          <div className="grid gap-6 md:grid-cols-2">
            {project.gallery!.map((g) => {
              const img = typeof g.image === 'object' ? (g.image as Media) : null
              if (!img?.url) return null
              return (
                <figure key={g.id ?? img.url}>
                  <div className="overflow-hidden rounded-lg border border-line">
                    <Image
                      src={img.url}
                      alt={img.alt || g.caption || project.title}
                      width={img.width || 1200}
                      height={img.height || 800}
                      className="w-full"
                    />
                  </div>
                  {g.caption ? (
                    <figcaption className="label mt-2 normal-case tracking-normal">
                      {g.caption}
                    </figcaption>
                  ) : null}
                </figure>
              )
            })}
          </div>
        </Section>
      ) : null}

      {project.journey ? (
        <Section n={next()} title="Build journey">
          <Prose data={project.journey} />
        </Section>
      ) : null}

      {(project.roadmap?.length ?? 0) > 0 ? (
        <Section n={next()} title="Roadmap">
          <ul className="max-w-2xl">
            {project.roadmap!.map((r) => (
              <li
                key={r.id ?? r.item}
                className="flex items-baseline gap-4 border-b border-line py-3 first:border-t"
              >
                <span
                  className={`label ${r.done ? 'text-accent' : ''}`}
                  aria-label={r.done ? 'done' : 'planned'}
                >
                  {r.done ? '■' : '□'}
                </span>
                <span className={`text-lg ${r.done ? 'text-muted line-through' : ''}`}>
                  {r.item}
                </span>
              </li>
            ))}
          </ul>
        </Section>
      ) : null}

      {project.lessons ? (
        <Section n={next()} title="Lessons learned">
          <Prose data={project.lessons} />
        </Section>
      ) : null}

      {project.vision ? (
        <Section n={next()} title="Where it goes">
          <Prose data={project.vision} />
        </Section>
      ) : null}

      {updates.length > 0 ? (
        <Section n={next()} title="From the ledger">
          <div>
            {updates.map((u) => (
              <LedgerEntry key={u.id} update={u} />
            ))}
          </div>
        </Section>
      ) : null}
    </div>
  )
}
