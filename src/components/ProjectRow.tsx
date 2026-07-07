import Link from 'next/link'
import React from 'react'

import type { Project } from '@/payload-types'

import { monthYear } from '@/lib/format'
import { Progress, Status } from './Status'

export function ProjectRow({ project, index }: { project: Project; index: number }) {
  return (
    <Link
      href={`/work/${project.slug}`}
      className="reveal-parent group block border-b border-line py-6 outline-none transition-colors first:border-t hover:bg-raised focus-visible:bg-raised"
    >
      <div className="grid grid-cols-[2.5rem_1fr_auto] items-baseline gap-4 md:grid-cols-[3.5rem_1fr_auto_auto]">
        <span className="label tabular-nums">{String(index + 1).padStart(2, '0')}</span>
        <span>
          <span
            className="font-serif text-2xl leading-tight tracking-tight transition-colors group-hover:text-accent md:text-3xl"
            style={{ fontVariationSettings: "'SOFT' 40" }}
          >
            {project.title}
          </span>
          <span className="mt-1 block text-base text-muted">{project.oneLiner}</span>
        </span>
        <span className="hidden md:block">
          <Progress value={project.progress} />
        </span>
        <Status status={project.status} />
      </div>
      <div className="reveal">
        <div>
          <p className="label pt-3 pl-[2.5rem] normal-case tracking-normal md:pl-[3.5rem]">
            {project.startedAt ? `building since ${monthYear(project.startedAt)} · ` : ''}
            read the case study →
          </p>
        </div>
      </div>
    </Link>
  )
}
