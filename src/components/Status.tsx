import React from 'react'

import { STATUS_LABEL } from '@/lib/format'

// The accent only ever means "alive". Live gets a filled mark,
// active development a breathing one, everything else stays quiet.
export function Status({ status }: { status: string }) {
  const mark =
    status === 'live' ? (
      <span className="inline-block h-1.5 w-1.5 rounded-full bg-accent" />
    ) : status === 'building' ? (
      <span className="relative inline-flex h-1.5 w-1.5">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60 motion-reduce:animate-none" />
        <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-accent" />
      </span>
    ) : (
      <span className="inline-block h-1.5 w-1.5 rounded-full border border-muted" />
    )

  return (
    <span className="label inline-flex items-center gap-2 whitespace-nowrap">
      {mark}
      {STATUS_LABEL[status] ?? status}
    </span>
  )
}

export function Progress({ value }: { value: number | null | undefined }) {
  if (value == null) return null
  return (
    <span className="inline-flex items-center gap-2" title={`${value}% built`}>
      <span className="h-px w-16 overflow-hidden bg-line">
        <span className="block h-full bg-accent" style={{ width: `${value}%` }} />
      </span>
      <span className="label tabular-nums">{value}%</span>
    </span>
  )
}
