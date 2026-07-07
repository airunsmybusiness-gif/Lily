import type { Metadata } from 'next'
import React from 'react'

import { DateRail } from '@/components/DateRail'
import { Evidence } from '@/components/Evidence'
import { LedgerEntry } from '@/components/LedgerEntry'
import { getUpdates } from '@/lib/queries'

export const metadata: Metadata = {
  title: 'Ledger',
  description: 'The chronological record of everything being built.',
}

export default async function LedgerPage() {
  const updates = await getUpdates()
  return (
    <div className="pt-16 md:pt-24">
      <DateRail />
      <h1 className="label">Ledger</h1>
      <p
        className="mt-4 max-w-2xl font-serif text-3xl leading-snug tracking-tight md:text-4xl"
        style={{ fontVariationSettings: "'SOFT' 40" }}
      >
        Everything, in the order it actually happened.
      </p>
      <div className="mt-6">
        <Evidence />
      </div>
      <div className="mt-14">
        {updates.map((update) => (
          <LedgerEntry key={update.id} update={update} />
        ))}
      </div>
    </div>
  )
}
