import type { Metadata } from 'next'
import React from 'react'

import { ProjectRow } from '@/components/ProjectRow'
import { getProjects } from '@/lib/queries'

export const metadata: Metadata = {
  title: 'Work',
  description: 'Products built by one person, documented while it happens.',
}

export default async function WorkPage() {
  const projects = await getProjects()
  return (
    <div className="pt-16 md:pt-24">
      <h1 className="label">Work</h1>
      <p
        className="mt-4 max-w-2xl font-serif text-3xl leading-snug tracking-tight md:text-4xl"
        style={{ fontVariationSettings: "'SOFT' 40" }}
      >
        Products, not portfolio pieces. Each one is documented from the inside, while it is
        being built.
      </p>
      <div className="mt-14">
        {projects.map((project, i) => (
          <ProjectRow key={project.id} project={project} index={i} />
        ))}
      </div>
    </div>
  )
}
