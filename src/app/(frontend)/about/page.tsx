import type { Metadata } from 'next'
import React from 'react'

import { Prose } from '@/components/Prose'
import { getAbout } from '@/lib/queries'

export const metadata: Metadata = {
  title: 'About',
  description: 'The honest story.',
}

export default async function AboutPage() {
  const about = await getAbout().catch(() => null)
  return (
    <div className="mx-auto max-w-2xl pt-16 md:pt-24">
      <h1 className="label">About</h1>
      <div className="mt-10">
        <Prose data={about?.body} />
      </div>
      {about?.now ? (
        <aside className="mt-16 border border-line bg-raised p-6">
          <p className="label">Right now</p>
          <p className="mt-3 text-lg leading-relaxed">{about.now}</p>
        </aside>
      ) : null}
    </div>
  )
}
