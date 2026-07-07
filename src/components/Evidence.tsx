import React from 'react'

import { getCounts } from '@/lib/queries'
import { monthYear } from '@/lib/format'

// The evidence strip. Every figure is counted from the live database —
// if the work doesn't exist, neither does the number.
export async function Evidence() {
  const counts = await getCounts()
  const items: string[] = [
    `${counts.projects} ${counts.projects === 1 ? 'product' : 'products'}`,
    `${counts.updates} ledger ${counts.updates === 1 ? 'entry' : 'entries'}`,
    `${counts.notes} ${counts.notes === 1 ? 'note' : 'notes'}`,
  ]
  if (counts.since) items.push(`on record since ${monthYear(counts.since)}`)

  return (
    <p className="label flex flex-wrap gap-x-3 gap-y-1 tabular-nums">
      {items.map((item, i) => (
        <span key={item} className="flex items-center gap-3">
          {i > 0 ? <span aria-hidden="true">·</span> : null}
          {item}
        </span>
      ))}
    </p>
  )
}
