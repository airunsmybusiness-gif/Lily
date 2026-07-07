import Link from 'next/link'
import React from 'react'

import type { Project, Update } from '@/payload-types'

import { KIND_LABEL, stamp } from '@/lib/format'

export function LedgerEntry({ update }: { update: Update }) {
  const project = typeof update.project === 'object' ? (update.project as Project | null) : null
  const isLaunch = update.kind === 'launch' || update.kind === 'milestone'

  return (
    <article
      className="reveal-parent border-b border-line py-4 first:border-t"
      data-ledger-date={stamp(update.date)}
    >
      <div className="grid grid-cols-[6.5rem_1fr] items-baseline gap-4 md:grid-cols-[6.5rem_1fr_auto]">
        <time className="label tabular-nums" dateTime={update.date}>
          {stamp(update.date)}
        </time>
        <p className="text-lg leading-snug">
          {update.title}
          {project?.slug ? (
            <>
              {' '}
              <Link
                href={`/work/${project.slug}`}
                className="label ml-2 align-middle transition-colors hover:text-accent"
              >
                {project.title}
              </Link>
            </>
          ) : null}
        </p>
        <span className={`label hidden md:block ${isLaunch ? 'text-accent' : ''}`}>
          {KIND_LABEL[update.kind] ?? update.kind}
        </span>
      </div>
      {update.detail ? (
        <div className="reveal">
          <div>
            <p className="pt-2 pl-[6.5rem] text-base leading-relaxed text-muted">{update.detail}</p>
          </div>
        </div>
      ) : null}
    </article>
  )
}
