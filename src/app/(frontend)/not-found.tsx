import Link from 'next/link'
import React from 'react'

export default function NotFound() {
  return (
    <div className="flex min-h-[60svh] flex-col items-start justify-center">
      <p className="label">404</p>
      <h1
        className="mt-4 font-serif text-4xl leading-tight tracking-tight md:text-5xl"
        style={{ fontVariationSettings: "'SOFT' 60" }}
      >
        Not built yet.
      </h1>
      <Link href="/" className="label mt-8 transition-colors hover:text-ink">
        ← Back to the record
      </Link>
    </div>
  )
}
